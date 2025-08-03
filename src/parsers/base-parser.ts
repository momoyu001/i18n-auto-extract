import type { I18nExtractor } from "../core/types";

export class BaseParser {
  public extractor: I18nExtractor;

  constructor(extractor: I18nExtractor) {
    this.extractor = extractor;
  }

  // 检查文本是否包含中文
  containsChinese(text: string): boolean {
    if (typeof text !== "string") return false;
    return /[\u4e00-\u9fa5]/.test(text);
  }

  // 添加提取的文本到对应文件
  addExtractedText(filePath: string, text: string): void {
    this.extractor.addExtractedText(filePath, text);
  }

  // 从文本中提取中文（后备方法）
  extractChineseFromText(text: string, filePath: string): void {
    const chineseRegex = /[\u4e00-\u9fa5]+/g;
    const matches = text.match(chineseRegex);
    if (matches) {
      matches.forEach((match) => {
        if (match.length > 1) {
          this.addExtractedText(filePath, match);
        }
      });
    }
  }
}
