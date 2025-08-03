// scripts/i18n/config/babel-config.js
// 统一的 Babel 配置，适用于 Vue 3 + TypeScript 项目

/**
 * 获取 Babel 解析器配置
 * @param {Object} options - 配置选项
 * @param {boolean} options.allowImportExportEverywhere - 允许在任何位置使用 import/export
 * @param {boolean} options.allowReturnOutsideFunction - 允许在函数外使用 return
 * @param {boolean} options.allowAwaitOutsideFunction - 允许在函数外使用 await
 * @returns {Object} Babel 解析器配置
 */
export function getBabelParserConfig(
  options: {
    allowImportExportEverywhere?: boolean;
    allowReturnOutsideFunction?: boolean;
    allowAwaitOutsideFunction?: boolean;
  } = {}
) {
  const {
    allowImportExportEverywhere = true,
    allowReturnOutsideFunction = true,
    allowAwaitOutsideFunction = true,
  } = options;

  return {
    // 源代码类型：模块
    sourceType: "module" as const,

    // 插件配置 - 简化版本
    plugins: [
      // TypeScript 支持
      "typescript",

      // JSX 支持（Vue 3 可能使用 JSX）
      "jsx",

      // 类属性支持
      "classProperties",

      // 私有方法支持
      "privateMethods",

      // 可选链操作符
      "optionalChaining",

      // 空值合并操作符
      "nullishCoalescingOperator",

      // 逻辑赋值操作符
      "logicalAssignment",

      // 装饰器（新语法）
      "decorators",
    ] as any,

    // 解析器选项
    allowImportExportEverywhere,
    allowReturnOutsideFunction,
    allowAwaitOutsideFunction,

    // 严格模式
    strictMode: false, // 允许非严格模式代码

    // 错误恢复
    errorRecovery: true,

    // 令牌
    tokens: true,

    // 注释
    attachComment: true,
  } as any;
}

/**
 * 获取针对 Vue 文件的 Babel 配置
 * @returns {Object} Vue 特定的 Babel 配置
 */
export function getVueBabelConfig() {
  return getBabelParserConfig({
    allowImportExportEverywhere: true,
    allowReturnOutsideFunction: true,
    allowAwaitOutsideFunction: true,
  });
}

/**
 * 获取针对 TypeScript 文件的 Babel 配置
 * @returns {Object} TypeScript 特定的 Babel 配置
 */
export function getTypeScriptBabelConfig() {
  return getBabelParserConfig({
    allowImportExportEverywhere: true,
    allowReturnOutsideFunction: true,
    allowAwaitOutsideFunction: true,
  });
}

/**
 * 获取针对 JavaScript 文件的 Babel 配置
 * @returns {Object} JavaScript 特定的 Babel 配置
 */
export function getJavaScriptBabelConfig() {
  return getBabelParserConfig({
    allowImportExportEverywhere: true,
    allowReturnOutsideFunction: true,
    allowAwaitOutsideFunction: true,
  });
}

/**
 * 根据文件扩展名获取相应的 Babel 配置
 * @param {string} filePath - 文件路径
 * @returns {Object} 相应的 Babel 配置
 */
export function getBabelConfigByFile(filePath: string) {
  const ext = filePath.toLowerCase();

  if (ext.endsWith(".ts") || ext.endsWith(".tsx")) {
    return getTypeScriptBabelConfig();
  } else if (ext.endsWith(".js") || ext.endsWith(".jsx")) {
    return getJavaScriptBabelConfig();
  } else if (ext.endsWith(".vue")) {
    return getVueBabelConfig();
  } else {
    // 默认配置
    return getBabelParserConfig();
  }
}

/**
 * 获取所有支持的插件列表
 * @returns {Array} 插件列表
 */
export function getSupportedPlugins(): string[] {
  return ["typescript", "jsx"];
}

/**
 * 验证 Babel 配置是否有效
 * @param {Object} config - Babel 配置
 * @returns {boolean} 配置是否有效
 */
export function validateBabelConfig(config: any): boolean {
  const requiredFields = ["sourceType", "plugins"];
  return requiredFields.every((field) => config.hasOwnProperty(field));
}

// 默认导出
export default {
  getBabelParserConfig,
  getVueBabelConfig,
  getTypeScriptBabelConfig,
  getJavaScriptBabelConfig,
  getBabelConfigByFile,
  getSupportedPlugins,
  validateBabelConfig,
};
