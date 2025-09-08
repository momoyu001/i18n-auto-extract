export interface TemplateVariable {
  original: string;     // 原始变量名，如 "item.label"
  paramName: string;    // 参数名，如 "label"
  fullMatch: string;    // 完整匹配，如 "{{ item.label }}"
}

export interface ProcessedText {
  hasVariables: boolean;
  originalText: string;
  processedText: string;  // 转换为 vue-i18n 格式的文本
  variables: TemplateVariable[];
  keyName: string;       // 生成的 key 名
}

export class TemplateVariableHandler {
  // Vue 模板变量的正则表达式：匹配 {{ variable }} 格式
  private readonly templateVariableRegex = /\{\{\s*([^}]+)\s*\}\}/g;

  /**
   * 处理包含模板变量的文案
   * @param text 原始文案
   * @returns 处理结果
   */
  processText(text: string): ProcessedText {
    const variables: TemplateVariable[] = [];
    let hasVariables = false;
    let processedText = text;

    // 查找所有模板变量
    let match;
    while ((match = this.templateVariableRegex.exec(text)) !== null) {
      hasVariables = true;
      const fullMatch = match[0];           // "{{ item.label }}"
      const variableExpr = match[1].trim(); // "item.label"
      
      const variable: TemplateVariable = {
        original: variableExpr,
        paramName: this.extractParamName(variableExpr),
        fullMatch: fullMatch
      };
      
      variables.push(variable);
    }

    // 如果有模板变量，转换为 vue-i18n 格式
    if (hasVariables) {
      processedText = this.convertToVueI18nFormat(text, variables);
    }

    // 生成 key 名
    const keyName = this.generateKeyName(text, variables);

    return {
      hasVariables,
      originalText: text,
      processedText,
      variables,
      keyName
    };
  }

  /**
   * 从变量表达式中提取参数名
   * 例如：item.label -> label, user.profile.name -> name
   */
  private extractParamName(variableExpr: string): string {
    // 分割并取最后一部分作为参数名
    const parts = variableExpr.split('.');
    return parts[parts.length - 1];
  }

  /**
   * 将模板变量转换为 vue-i18n 格式
   * 例如：请输入{{ item.label }} -> 请输入{label}
   */
  private convertToVueI18nFormat(text: string, variables: TemplateVariable[]): string {
    let result = text;
    
    variables.forEach(variable => {
      // 将 {{ item.label }} 替换为 {label}
      result = result.replace(variable.fullMatch, `{${variable.paramName}}`);
    });

    return result;
  }

  /**
   * 生成 key 名称
   * 对于有模板变量的文案，生成更友好的 key 名
   */
  private generateKeyName(text: string, variables: TemplateVariable[]): string {
    if (variables.length === 0) {
      // 无模板变量，使用原有逻辑
      return this.sanitizeKeyName(text);
    }

    // 有模板变量，生成描述性的 key
    let keyName = text;
    
    // 将模板变量替换为占位符描述，使用所有参数名避免冲突
    const paramNames = variables.map(v => v.paramName).sort().join('_');
    variables.forEach(variable => {
      keyName = keyName.replace(variable.fullMatch, '参数');
    });

    // 如果有不同的参数名，在 key 后面添加参数标识来区分
    const uniqueParams = [...new Set(variables.map(v => v.paramName))];
    if (uniqueParams.length > 1) {
      keyName = keyName + '_' + paramNames;
    } else if (uniqueParams.length === 1 && uniqueParams[0] !== 'label') {
      // 如果只有一个参数但不是常见的 label，也添加参数标识
      keyName = keyName + '_' + uniqueParams[0];
    }

    return this.sanitizeKeyName(keyName);
  }

  /**
   * 清理 key 名称
   */
  private sanitizeKeyName(text: string): string {
    return text
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, "")  // 移除特殊字符
      .replace(/\s+/g, "_")                         // 空格转下划线
      .substring(0, 50);                            // 限制长度
  }

  /**
   * 检查文本是否包含模板变量
   */
  hasTemplateVariables(text: string): boolean {
    return this.templateVariableRegex.test(text);
  }
}

// 导出单例
export const templateVariableHandler = new TemplateVariableHandler();
