// scripts/i18n/parse/js-parser.js
import * as parser from "@babel/parser";
import { BaseParser } from "./base-parser.js";
import { getJavaScriptBabelConfig } from "../config/babel-config";

export class JsParser extends BaseParser {
  async parse(content: string, filePath: string): Promise<void> {
    try {
      console.log(` 解析 JavaScript 文件: ${filePath}`);

      // 使用统一的 Babel 配置解析 JavaScript 内容
      const babelConfig = getJavaScriptBabelConfig();
      const ast = parser.parse(content, babelConfig);

      console.log(`🔍 JavaScript AST body 长度: ${ast.program.body.length}`);

      // 使用 AST 遍历提取中文
      this.traverseJsAST(ast, filePath);

      console.log(`✅ 成功解析 JavaScript 文件: ${filePath}`);
    } catch (error: any) {
      console.warn(`解析 JavaScript 文件失败: ${filePath}`, error.message);
      // 如果 AST 解析失败，使用文本提取作为后备
      this.extractChineseFromText(content, filePath);
    }
  }

  // 使用 AST 遍历提取 JavaScript 中的中文
  traverseJsAST(ast: any, filePath: string): void {
    // 手动遍历 AST 节点
    this.processJsNodeRecursive(ast, filePath);
  }

  // 递归处理 JavaScript AST 节点
  processJsNodeRecursive(node: any, filePath: string): void {
    if (!node) return;

    // 处理字符串字面量
    if (node.type === "StringLiteral") {
      const value = node.value;
      if (this.containsChinese(value)) {
        console.log(`📝 从 JavaScript AST 提取中文: "${value}"`);
        this.addExtractedText(filePath, value);
      }
    }

    // 处理模板字面量
    if (node.type === "TemplateLiteral") {
      if (node.quasis) {
        node.quasis.forEach((quasi: any) => {
          const value = quasi.value.raw;
          if (this.containsChinese(value)) {
            console.log(`📝 从 JavaScript AST 模板字符串提取中文: "${value}"`);
            this.addExtractedText(filePath, value);
          }
        });
      }
    }

    // 处理 JSX 文本
    if (node.type === "JSXText") {
      const value = node.value.trim();
      if (value && this.containsChinese(value)) {
        console.log(`📝 从 JavaScript AST JSX 提取中文: "${value}"`);
        this.addExtractedText(filePath, value);
      }
    }

    // 处理 JSX 属性中的字符串
    if (node.type === "JSXAttribute") {
      const value = node.value;
      if (
        value &&
        value.type === "StringLiteral" &&
        this.containsChinese(value.value)
      ) {
        console.log(`📝 从 JavaScript AST JSX 属性提取中文: "${value.value}"`);
        this.addExtractedText(filePath, value.value);
      }
    }

    // 处理注释中的中文（可选，通常不建议提取注释）
    if (node.type === "CommentBlock" || node.type === "CommentLine") {
      const value = node.value;
      if (this.containsChinese(value)) {
        console.log(`📝 从 JavaScript AST 注释提取中文: "${value}"`);
        // 注意：通常不建议提取注释中的中文，这里仅作示例
        // this.addExtractedText(filePath, value);
      }
    }

    // 递归处理所有子节点
    for (const key in node) {
      if (node[key] && typeof node[key] === "object") {
        if (Array.isArray(node[key])) {
          node[key].forEach((child: any) => {
            this.processJsNodeRecursive(child, filePath);
          });
        } else {
          this.processJsNodeRecursive(node[key], filePath);
        }
      }
    }
  }
}
