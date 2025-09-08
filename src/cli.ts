#!/usr/bin/env node
import { I18nExtractor } from "./core/extractor.js";
import { program } from "commander";

program
  .option("-i, --input <pattern>", "输入文件模式", "./src/**/*.{vue,js,ts}")
  .option("-o, --output <dir>", "输出目录路径（会生成 zh.ts 和 en.ts）", "./src/i18n")
  .option("-r, --srcRoot <path>", "源码根目录", "./src")
  .option("-p, --pagesDir <name>", "页面目录名称（如 pages 或 views）", "views")
  .action(async (options) => {
    const extractor = new I18nExtractor({
      input: options.input,
      output: options.output,
      srcRoot: options.srcRoot,
      pagesDir: options.pagesDir,
    });
    await extractor.extract();
  });

program.parse();
