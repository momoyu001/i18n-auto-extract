export interface ExtractorOptions {
  input: string;
  output: string; // 输出目录路径，会在此目录下生成 zh.ts 和 en.ts
  srcRoot: string;
  keyGenerator?: (text: string) => string;
  pagesDir?: string; // 页面目录名，如 'pages' 或 'views'，默认为 'views'
}

export interface I18nExtractor {
  options: ExtractorOptions;
  extractedTexts: Map<string, Set<string>>;
  vueParser: VueParser;
  jsParser: JsParser;
  tsParser: TsParser;
  defaultKeyGenerator: (text: string) => string;
  pathToKey: (filePath: string) => string;
  addExtractedText: (filePath: string, text: string) => void;
  parseFile: (filePath: string) => Promise<void>;
  generateNestedStructure: () => Record<string, any>;
  generateTypeScriptFile: () => void;
  extract: () => Promise<void>;
}

export interface BaseParser {
  extractor: I18nExtractor;
  containsChinese: (text: string) => boolean;
  addExtractedText: (filePath: string, text: string) => void;
  extractChineseFromText: (text: string, filePath: string) => void;
}

export interface VueParser extends BaseParser {
  parse: (content: string, filePath: string) => Promise<void>;
  parseVueTemplate: (
    templateContent: string,
    filePath: string
  ) => Promise<void>;
  traverseVueTemplateAST: (ast: any, filePath: string) => void;
  processVueTemplateNode: (node: any, filePath: string) => void;
  parseVueScript: (scriptContent: string, filePath: string) => Promise<void>;
  traverseScriptAST: (ast: any, filePath: string) => void;
  processScriptNodeRecursive: (node: any, filePath: string) => void;
}

export interface JsParser extends BaseParser {
  parse: (content: string, filePath: string) => Promise<void>;
  traverseJsAST: (ast: any, filePath: string) => void;
  processJsNodeRecursive: (node: any, filePath: string) => void;
}

export interface TsParser extends BaseParser {
  parse: (content: string, filePath: string) => Promise<void>;
  traverseTsAST: (ast: any, filePath: string) => void;
  processTsNodeRecursive: (node: any, filePath: string) => void;
}

export interface ASTNode {
  type: string;
  value?: string;
  raw?: string;
  quasis?: ASTNode[];
  children?: ASTNode[];
  props?: ASTNode[];
  [key: string]: any;
}
