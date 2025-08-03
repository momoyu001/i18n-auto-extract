// scripts/i18n/parse/ts-parser.js
import * as parser from "@babel/parser";
import { BaseParser } from "./base-parser.js";
import { getTypeScriptBabelConfig } from "../config/babel-config";

export class TsParser extends BaseParser {
  async parse(content: string, filePath: string): Promise<void> {
    try {
      console.log(` 解析 TypeScript 文件: ${filePath}`);

      // 使用统一的 Babel 配置解析 TypeScript 内容
      const babelConfig = getTypeScriptBabelConfig();
      const ast = parser.parse(content, babelConfig);

      console.log(`🔍 TypeScript AST body 长度: ${ast.program.body.length}`);

      // 使用 AST 遍历提取中文
      this.traverseTsAST(ast, filePath);

      console.log(`✅ 成功解析 TypeScript 文件: ${filePath}`);
    } catch (error: any) {
      console.warn(`解析 TypeScript 文件失败: ${filePath}`, error.message);
      // 如果 AST 解析失败，使用文本提取作为后备
      this.extractChineseFromText(content, filePath);
    }
  }

  // 使用 AST 遍历提取 TypeScript 中的中文
  traverseTsAST(ast: any, filePath: string): void {
    // 手动遍历 AST 节点
    this.processTsNodeRecursive(ast, filePath);
  }

  // 递归处理 TypeScript AST 节点
  processTsNodeRecursive(node: any, filePath: string): void {
    if (!node) return;

    // 处理字符串字面量
    if (node.type === "StringLiteral") {
      const value = node.value;
      if (this.containsChinese(value)) {
        console.log(`📝 从 TypeScript AST 提取中文: "${value}"`);
        this.addExtractedText(filePath, value);
      }
    }

    // 处理模板字面量
    if (node.type === "TemplateLiteral") {
      if (node.quasis) {
        node.quasis.forEach((quasi: any) => {
          const value = quasi.value.raw;
          if (this.containsChinese(value)) {
            console.log(`📝 从 TypeScript AST 模板字符串提取中文: "${value}"`);
            this.addExtractedText(filePath, value);
          }
        });
      }
    }

    // 处理 JSX 文本
    if (node.type === "JSXText") {
      const value = node.value.trim();
      if (value && this.containsChinese(value)) {
        console.log(`📝 从 TypeScript AST JSX 提取中文: "${value}"`);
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
        console.log(`📝 从 TypeScript AST JSX 属性提取中文: "${value.value}"`);
        this.addExtractedText(filePath, value.value);
      }
    }

    // 处理 TypeScript 特有的节点类型
    if (node.type === "TSTypeLiteral") {
      // TypeScript 类型字面量
      if (node.members) {
        node.members.forEach((member: any) => {
          this.processTsNodeRecursive(member, filePath);
        });
      }
    }

    if (node.type === "TSPropertySignature") {
      // TypeScript 属性签名
      if (node.key && node.key.type === "StringLiteral") {
        const value = node.key.value;
        if (this.containsChinese(value)) {
          console.log(`📝 从 TypeScript AST 属性签名提取中文: "${value}"`);
          this.addExtractedText(filePath, value);
        }
      }
    }

    if (node.type === "TSMethodSignature") {
      // TypeScript 方法签名
      if (node.key && node.key.type === "StringLiteral") {
        const value = node.key.value;
        if (this.containsChinese(value)) {
          console.log(`📝 从 TypeScript AST 方法签名提取中文: "${value}"`);
          this.addExtractedText(filePath, value);
        }
      }
    }

    if (node.type === "TSInterfaceDeclaration") {
      // TypeScript 接口声明
      if (node.id && node.id.type === "Identifier") {
        const value = node.id.name;
        if (this.containsChinese(value)) {
          console.log(`📝 从 TypeScript AST 接口声明提取中文: "${value}"`);
          this.addExtractedText(filePath, value);
        }
      }
    }

    if (node.type === "TSTypeAliasDeclaration") {
      // TypeScript 类型别名声明
      if (node.id && node.id.type === "Identifier") {
        const value = node.id.name;
        if (this.containsChinese(value)) {
          console.log(`📝 从 TypeScript AST 类型别名提取中文: "${value}"`);
          this.addExtractedText(filePath, value);
        }
      }
    }

    // 处理装饰器中的字符串
    if (node.type === "Decorator") {
      if (node.expression && node.expression.type === "CallExpression") {
        node.expression.arguments.forEach((arg: any) => {
          if (arg.type === "StringLiteral" && this.containsChinese(arg.value)) {
            console.log(`📝 从 TypeScript AST 装饰器提取中文: "${arg.value}"`);
            this.addExtractedText(filePath, arg.value);
          }
        });
      }
    }

    // 处理注释中的中文（可选，通常不建议提取注释）
    if (node.type === "CommentBlock" || node.type === "CommentLine") {
      const value = node.value;
      if (this.containsChinese(value)) {
        console.log(`📝 从 TypeScript AST 注释提取中文: "${value}"`);
        // 注意：通常不建议提取注释中的中文，这里仅作示例
        // this.addExtractedText(filePath, value);
      }
    }

    // 递归处理所有子节点
    for (const key in node) {
      if (node[key] && typeof node[key] === "object") {
        if (Array.isArray(node[key])) {
          node[key].forEach((child: any) => {
            this.processTsNodeRecursive(child, filePath);
          });
        } else {
          this.processTsNodeRecursive(node[key], filePath);
        }
      }
    }
  }
}
