import type { I18nExtractor } from "../core/types.js";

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

  // 检查字符串是否在 console 调用中
  isInConsoleCall(node: any, parent?: any): boolean {
    if (!node) return false;

    // 检查当前节点是否是 console 调用
    if (node.type === "CallExpression") {
      const callee = node.callee;
      if (callee && callee.type === "MemberExpression") {
        const object = callee.object;
        if (
          object &&
          object.type === "Identifier" &&
          object.name === "console"
        ) {
          return true;
        }
      }
    }

    // 检查父节点是否是 console 调用
    if (parent && parent.type === "CallExpression") {
      const callee = parent.callee;
      if (callee && callee.type === "MemberExpression") {
        const object = callee.object;
        if (
          object &&
          object.type === "Identifier" &&
          object.name === "console"
        ) {
          return true;
        }
      }
    }

    return false;
  }

  // 检查字符串是否在注释中
  isInComment(node: any): boolean {
    if (!node) return false;

    // 检查当前节点是否是注释
    if (node.type === "CommentBlock" || node.type === "CommentLine") {
      return true;
    }

    return false;
  }

  // 添加提取的文本到对应文件（过滤 console 调用和注释）
  addExtractedText(filePath: string, text: string, node?: any): void {
    // 如果提供了节点信息，检查是否在 console 调用中
    if (node && this.isInConsoleCall(node)) {
      return; // 跳过 console 调用中的文本
    }

    // 如果提供了节点信息，检查是否在注释中
    if (node && this.isInComment(node)) {
      return; // 跳过注释中的文本
    }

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
