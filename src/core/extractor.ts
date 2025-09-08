// scripts/i18n/i18n-extractor.js
import fs from "fs";
import path from "path";
import { glob } from "glob";
import { VueParser } from "../parsers/vue-parser.js";
import { JsParser } from "../parsers/js-parser.js";
import { TsParser } from "../parsers/ts-parser.js";
import { PathKeyGenerator } from "../utils/path-key-generator.js";
import { templateVariableHandler } from "../utils/template-variable-handler.js";
import type {
  ExtractorOptions,
  I18nExtractor as I18nExtractorInterface,
} from "./types";

export class I18nExtractor implements I18nExtractorInterface {
  public options: ExtractorOptions;
  public extractedTexts: Map<string, Set<string>>;
  public vueParser: VueParser;
  public jsParser: JsParser;
  public tsParser: TsParser;
  public pathKeyGenerator: PathKeyGenerator;
  public allFilePaths: string[] = []; // 存储所有文件路径

  constructor(options: Partial<ExtractorOptions> = {}) {
    this.options = {
      input: "./{src,test}/**/*.{vue,js,ts}",
      output: "./src/i18n", // 改为目录路径
      srcRoot: "./src",
      keyGenerator: this.defaultKeyGenerator,
      pagesDir: "views", // 默认页面目录为 'views'
      ...options,
    };

    // 存储提取的中文文案，按文件路径分组
    this.extractedTexts = new Map();

    // 初始化路径 key 生成器
    this.pathKeyGenerator = new PathKeyGenerator({
      srcRoot: this.options.srcRoot,
      pagesDir: this.options.pagesDir
    });

    // 初始化解析器
    this.vueParser = new VueParser(this);
    this.jsParser = new JsParser(this);
    this.tsParser = new TsParser(this);
  }

  // 默认的 key 生成器
  defaultKeyGenerator(text: string): string {
    // 处理模板变量文案，为不同的模板变量生成不同的 key
    const processed = templateVariableHandler.processText(text);
    
    if (processed.hasVariables) {
      // 对于模板变量文案，使用原始文本中的变量来区分
      const variables = processed.variables.map(v => v.paramName).sort().join('_');
      const baseKey = text
        .replace(/\{\{[^}]+\}\}/g, "参数")  // 将 {{ var }} 替换为 "参数"
        .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, "")
        .replace(/\s+/g, "_")
        .substring(0, 30);
      
      // 为不同的变量添加后缀
      return `${baseKey}_${variables}`;
    } else {
      // 普通文案使用原有逻辑
      return text
        .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, "")
        .replace(/\s+/g, "_")
        .substring(0, 30);
    }
  }

  // 将文件路径转换为对象 key
  pathToKey(filePath: string): string {
    return this.pathKeyGenerator.generateKey(filePath, this.allFilePaths);
  }

  // 添加提取的文本到对应文件
  addExtractedText(filePath: string, text: string): void {
    if (!this.extractedTexts.has(filePath)) {
      this.extractedTexts.set(filePath, new Set());
    }

    // 处理模板变量
    const processed = templateVariableHandler.processText(text);
    
    if (processed.hasVariables) {
      // 如果包含模板变量，存储原始文本用于生成唯一 key
      // 但是在最终输出时会转换为处理后的格式
      this.extractedTexts.get(filePath)!.add(text); // 存储原始文本
      console.log(`🔄 模板变量处理: "${text}" -> "${processed.processedText}"`);
    } else {
      // 普通文案，直接存储
      this.extractedTexts.get(filePath)!.add(text);
    }
  }

  // 解析单个文件
  async parseFile(filePath: string): Promise<void> {
    try {
      const content = fs.readFileSync(filePath, "utf-8");
      console.log(` 处理文件: ${filePath}`);

      const ext = filePath.toLowerCase();

      if (ext.endsWith(".vue")) {
        await this.vueParser.parse(content, filePath);
      } else if (ext.endsWith(".js") || ext.endsWith(".jsx")) {
        await this.jsParser.parse(content, filePath);
      } else if (ext.endsWith(".ts") || ext.endsWith(".tsx")) {
        await this.tsParser.parse(content, filePath);
      } else {
        console.log(`跳过非支持文件: ${filePath}`);
      }
    } catch (error: any) {
      console.warn(`解析文件失败: ${filePath}`, error.message);
    }
  }

  // 生成嵌套结构
  generateNestedStructure(): Record<string, any> {
    const result: Record<string, any> = {};

    this.extractedTexts.forEach((texts, filePath) => {
      const fileKey = this.pathToKey(filePath);

      // 创建嵌套结构，现在使用点分隔
      const keys = fileKey.split(".");
      let current: Record<string, any> = result;

      // 创建嵌套路径
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (!current[key]) {
          current[key] = {};
        }
        
        // 如果是最后一个 key，直接在这里添加文本
        if (i === keys.length - 1) {
          // 为每个中文文案生成 key
          texts.forEach((text) => {
            // 处理模板变量
            const processed = templateVariableHandler.processText(text);
            
            if (processed.hasVariables) {
              // 对于模板变量，使用原始文本生成唯一 key，使用处理后的文本作为 value
              const textKey = this.options.keyGenerator!(text);
              current[key][textKey] = processed.processedText;
            } else {
              // 普通文案，正常处理
              const textKey = this.options.keyGenerator!(text);
              current[key][textKey] = text;
            }
          });
        } else {
          current = current[key];
        }
      }
    });

    return result;
  }

  // 生成 TypeScript 文件（中文和英文两个文件）
  generateTypeScriptFile(): void {
    const structure = this.generateNestedStructure();

    // 格式化时间，使其更直观
    const now = new Date();
    const formattedTime = now.toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    // 确保输出目录存在
    const outputDir = this.options.output;
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // 生成中文文件
    const zhContent = this.generateLanguageFile(structure, formattedTime, 'zh', '中文文案');
    const zhFilePath = path.join(outputDir, 'zh.ts');
    fs.writeFileSync(zhFilePath, zhContent);
    console.log(`✅ 已生成中文文件: ${zhFilePath}`);

    // 生成英文文件（空值）
    const enStructure = this.generateEmptyStructure(structure);
    const enContent = this.generateLanguageFile(enStructure, formattedTime, 'en', '英文文案（待翻译）');
    const enFilePath = path.join(outputDir, 'en.ts');
    fs.writeFileSync(enFilePath, enContent);
    console.log(`✅ 已生成英文文件: ${enFilePath}`);

    // 统计信息
    let totalTexts = 0;
    this.extractedTexts.forEach((texts) => {
      totalTexts += texts.size;
    });
    console.log(
      `📊 扫描了 ${this.extractedTexts.size} 个文件，提取了 ${totalTexts} 个中文文案`
    );
  }

  // 生成指定语言的文件内容
  private generateLanguageFile(structure: Record<string, any>, formattedTime: string, lang: string, description: string): string {
    return `// 自动提取的${description}
// 生成时间: ${formattedTime}
// 扫描文件数: ${this.extractedTexts.size}

const ${lang} = ${JSON.stringify(structure, null, 2)} as const;

export default ${lang};

export type ExtractedKeys = keyof typeof ${lang};
`;
  }

  // 生成空值结构（用于英文文件）
  private generateEmptyStructure(structure: Record<string, any>): Record<string, any> {
    const result: Record<string, any> = {};
    
    for (const [key, value] of Object.entries(structure)) {
      if (typeof value === 'string') {
        // 直接的文案值，设为空字符串
        result[key] = "";
      } else if (typeof value === 'object' && value !== null) {
        // 嵌套对象，递归处理
        result[key] = this.generateEmptyStructure(value);
      }
    }
    
    return result;
  }

  // 主执行方法
  async extract(): Promise<void> {
    const files = glob.sync(this.options.input);
    this.allFilePaths = files; // 存储所有文件路径
    console.log(`🔍 开始扫描 ${files.length} 个文件...`);

    // 改动：使用 for...of 循环来支持 async/await
    for (const file of files) {
      await this.parseFile(file);
    }

    this.generateTypeScriptFile();
  }
}

export default I18nExtractor;
