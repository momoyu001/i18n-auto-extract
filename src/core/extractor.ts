// scripts/i18n/i18n-extractor.js
import fs from "fs";
import path from "path";
import { glob } from "glob";
import { VueParser } from "../parsers/vue-parser.js";
import { JsParser } from "../parsers/js-parser.js";
import { TsParser } from "../parsers/ts-parser.js";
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

  constructor(options: Partial<ExtractorOptions> = {}) {
    this.options = {
      input: "./{src,test}/**/*.{vue,js,ts}",
      output: "./src/i18n/extracted.ts",
      srcRoot: "./src",
      keyGenerator: this.defaultKeyGenerator,
      pagesDir: "views", // 默认页面目录为 'views'
      ...options,
    };

    // 存储提取的中文文案，按文件路径分组
    this.extractedTexts = new Map();

    // 初始化解析器
    this.vueParser = new VueParser(this);
    this.jsParser = new JsParser(this);
    this.tsParser = new TsParser(this);
  }

  // 默认的 key 生成器
  defaultKeyGenerator(text: string): string {
    return text
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, "")
      .replace(/\s+/g, "_")
      .substring(0, 30);
  }

  // 将文件路径转换为对象 key
  pathToKey(filePath: string): string {
    const relativePath = path.relative(this.options.srcRoot, filePath);
    const dir = path.dirname(relativePath);
    const name = path.basename(relativePath, path.extname(relativePath));

    // 获取路径各部分
    const pathParts = dir === "." ? [] : dir.split(path.sep);
    
    if (pathParts.length === 0) {
      // 如果文件在 src 根目录，直接使用文件名
      return name;
    }

    const firstDir = pathParts[0];
    
    // 判断是否为页面目录（pages 或 views）
    if (firstDir === this.options.pagesDir) {
      // 页面目录：使用第一层子目录作为 key
      if (pathParts.length >= 2) {
        // 例如：src/views/user/profile.vue -> user_profile
        const pageKey = pathParts[1];
        const restParts = pathParts.slice(2);
        restParts.push(name);
        return restParts.length > 0 ? `${pageKey}_${restParts.join("_")}` : pageKey;
      } else {
        // 例如：src/views/login.vue -> views_login
        return `${firstDir}_${name}`;
      }
    } else {
      // 其他目录：使用目录名作为 key
      // 例如：src/components/button.vue -> components_button
      pathParts.push(name);
      return pathParts.join("_");
    }
  }

  // 添加提取的文本到对应文件
  addExtractedText(filePath: string, text: string): void {
    if (!this.extractedTexts.has(filePath)) {
      this.extractedTexts.set(filePath, new Set());
    }
    this.extractedTexts.get(filePath)!.add(text);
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

      // 创建嵌套结构
      const keys = fileKey.split("_");
      let current: Record<string, any> = result;

      // 创建嵌套路径
      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!current[key]) {
          current[key] = {};
        }
        current = current[key];
      }

      // 在最后一级添加文本
      const finalKey = keys[keys.length - 1];
      current[finalKey] = {};

      // 为每个中文文案生成 key
      texts.forEach((text) => {
        const textKey = this.options.keyGenerator!(text);
        current[finalKey][textKey] = text;
      });
    });

    return result;
  }

  // 生成 TypeScript 文件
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

    const tsContent = `// 自动提取的中文文案
// 生成时间: ${formattedTime}
// 扫描文件数: ${this.extractedTexts.size}

const extractedTexts = ${JSON.stringify(structure, null, 2)} as const;

export default extractedTexts;

export type ExtractedKeys = keyof typeof extractedTexts;
`;

    // 确保输出目录存在
    const outputDir = path.dirname(this.options.output);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(this.options.output, tsContent);
    console.log(`✅ 已生成文件: ${this.options.output}`);

    // 统计信息
    let totalTexts = 0;
    this.extractedTexts.forEach((texts) => {
      totalTexts += texts.size;
    });
    console.log(
      `📊 扫描了 ${this.extractedTexts.size} 个文件，提取了 ${totalTexts} 个中文文案`
    );
  }

  // 主执行方法
  async extract(): Promise<void> {
    const files = glob.sync(this.options.input);
    console.log(`🔍 开始扫描 ${files.length} 个文件...`);

    // 改动：使用 for...of 循环来支持 async/await
    for (const file of files) {
      await this.parseFile(file);
    }

    this.generateTypeScriptFile();
  }
}

export default I18nExtractor;
