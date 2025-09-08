// scripts/i18n/parse/vue-parser.js
import { parse } from "@vue/compiler-sfc";
import * as parser from "@babel/parser";
import { BaseParser } from "./base-parser.js";
import { getVueBabelConfig } from "../config/babel-config.js";

export class VueParser extends BaseParser {
  async parse(content: string, filePath: string): Promise<void> {
    try {
      console.log(` 解析 Vue 文件: ${filePath}`);

      // 使用 Vue 3 的编译器解析 SFC
      const { descriptor } = parse(content);

      // 添加调试信息
      console.log(`🔍 Template 存在: ${!!descriptor.template}`);
      console.log(`🔍 Script 存在: ${!!descriptor.script}`);
      console.log(`🔍 ScriptSetup 存在: ${!!descriptor.scriptSetup}`);

      // 解析 template 部分
      if (descriptor.template) {
        await this.parseVueTemplate(descriptor.template.content, filePath);
      }

      // 解析 script 部分
      if (descriptor.script) {
        console.log(`🔍 Script 内容长度: ${descriptor.script.content.length}`);
        console.log(
          `🔍 Script 内容前200字符: ${descriptor.script.content.substring(
            0,
            200
          )}`
        );
        await this.parseVueScript(descriptor.script.content, filePath);
      }

      // 解析 script setup 部分
      if (descriptor.scriptSetup) {
        console.log(
          `🔍 ScriptSetup 内容长度: ${descriptor.scriptSetup.content.length}`
        );
        console.log(
          `🔍 ScriptSetup 内容前200字符: ${descriptor.scriptSetup.content.substring(
            0,
            200
          )}`
        );
        await this.parseVueScript(descriptor.scriptSetup.content, filePath);
      }

      console.log(`✅ 成功解析 Vue 文件: ${filePath}`);
    } catch (error: any) {
      console.warn(`解析 Vue 文件失败: ${filePath}`, error.message);
      // 如果解析失败，使用简单的文本提取作为后备
      this.extractChineseFromText(content, filePath);
    }
  }

  async parseVueTemplate(
    templateContent: string,
    filePath: string
  ): Promise<void> {
    try {
      console.log(` 解析 Vue template: ${filePath}`);

      // 使用 Vue 3 的 DOM 编译器解析模板
      const { parse: parseTemplate } = await import("@vue/compiler-dom");
      const ast = parseTemplate(templateContent);

      // 遍历模板 AST
      this.traverseVueTemplateAST(ast, filePath);
      console.log(`✅ 成功解析 Vue template: ${filePath}`);
    } catch (error: any) {
      console.warn(`解析 Vue template 失败: ${filePath}`, error.message);
      // 如果 AST 解析失败，使用简单的文本提取作为后备
      this.extractChineseFromText(templateContent, filePath);
    }
  }

  traverseVueTemplateAST(ast: any, filePath: string): void {
    if (!ast.children) return;

    ast.children.forEach((node: any) => {
      this.processVueTemplateNode(node, filePath);
    });
  }

  processVueTemplateNode(node: any, filePath: string): void {
    // 处理文本节点
    if (node.type === 2) {
      // 文本节点
      const content = node.content.trim();
      if (content && this.containsChinese(content)) {
        console.log(`📝 从模板提取中文: "${content}"`);
        this.addExtractedText(filePath, content);
      }
    }

    // 处理元素节点
    if (node.type === 1) {
      // 元素节点
      // 处理属性中的文本
      if (node.props) {
        node.props.forEach((prop: any) => {
          if (
            prop.type === 6 &&
            prop.value &&
            this.containsChinese(prop.value.content)
          ) {
            console.log(`📝 从模板属性提取中文: "${prop.value.content}"`);
            this.addExtractedText(filePath, prop.value.content);
          }
        });
      }

      // 递归处理子节点
      if (node.children) {
        node.children.forEach((child: any) => {
          this.processVueTemplateNode(child, filePath);
        });
      }
    }
  }

  async parseVueScript(scriptContent: string, filePath: string): Promise<void> {
    try {
      console.log(` 解析 Vue script: ${filePath}`);

      // 使用 Babel 解析 script 内容
      const babelConfig = getVueBabelConfig();
      const ast = parser.parse(scriptContent, babelConfig);

      console.log(`🔍 Vue script AST body 长度: ${ast.program.body.length}`);

      // 使用 AST 遍历提取中文
      this.traverseScriptAST(ast, filePath);

      console.log(`✅ 成功解析 Vue script: ${filePath}`);
    } catch (error: any) {
      console.warn(`解析 Vue script 失败: ${filePath}`, error.message);
      // 如果 AST 解析失败，使用文本提取作为后备
      this.extractChineseFromText(scriptContent, filePath);
    }
  }

  // 使用 AST 遍历提取 script 中的中文
  traverseScriptAST(ast: any, filePath: string): void {
    // 手动遍历 AST 节点
    this.processScriptNodeRecursive(ast, filePath);
  }

  // 递归处理 script AST 节点
  processScriptNodeRecursive(node: any, filePath: string, parent?: any): void {
    if (!node) return;

    // 处理字符串字面量
    if (node.type === "StringLiteral") {
      const value = node.value;
      if (this.containsChinese(value)) {
        // 检查是否在 console 调用中
        if (this.isStringInConsoleCall(parent)) {
          return; // 跳过 console 中的文本
        }
        console.log(`📝 从 script AST 提取中文: "${value}"`);
        this.addExtractedText(filePath, value, node);
      }
    }

    // 处理模板字面量
    if (node.type === "TemplateLiteral") {
      if (node.quasis) {
        node.quasis.forEach((quasi: any) => {
          const value = quasi.value.raw;
          if (this.containsChinese(value)) {
            // 检查是否在 console 调用中
            if (this.isStringInConsoleCall(parent)) {
              return; // 跳过 console 中的文本
            }
            console.log(`📝 从 script AST 模板字符串提取中文: "${value}"`);
            this.addExtractedText(filePath, value, node);
          }
        });
      }
    }

    // 处理 JSX 文本
    if (node.type === "JSXText") {
      const value = node.value.trim();
      if (value && this.containsChinese(value)) {
        console.log(`📝 从 script AST JSX 提取中文: "${value}"`);
        this.addExtractedText(filePath, value, node);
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
        console.log(`📝 从 script AST JSX 属性提取中文: "${value.value}"`);
        this.addExtractedText(filePath, value.value, node);
      }
    }

    // 递归处理所有子节点
    for (const key in node) {
      if (node[key] && typeof node[key] === "object") {
        if (Array.isArray(node[key])) {
          node[key].forEach((child: any) => {
            this.processScriptNodeRecursive(child, filePath, node);
          });
        } else {
          this.processScriptNodeRecursive(node[key], filePath, node);
        }
      }
    }
  }

  // 检查字符串是否在 console 调用中
  private isStringInConsoleCall(parent: any): boolean {
    if (!parent) return false;
    
    // 检查父节点是否是 console 调用
    if (parent.type === "CallExpression") {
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
}
