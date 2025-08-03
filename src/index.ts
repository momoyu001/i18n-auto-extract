export { I18nExtractor } from "./core/extractor";
export { VueParser } from "./parsers/vue-parser";
export { JsParser } from "./parsers/js-parser";
export { TsParser } from "./parsers/ts-parser";
export {
  getBabelConfigByFile,
  getVueBabelConfig,
  getTypeScriptBabelConfig,
  getJavaScriptBabelConfig,
} from "./config/babel-config";
export type { ExtractorOptions } from "./core/types";
