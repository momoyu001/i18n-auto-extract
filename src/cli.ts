#!/usr/bin/env node
import { I18nExtractor } from "./core/extractor.js";
import { program } from "commander";

program
  .option("-i, --input <pattern>", "输入文件模式", "./src/**/*.{vue,js,ts}")
  .option("-o, --output <path>", "输出文件路径", "./src/i18n/extracted.ts")
  .option("-r, --srcRoot <path>", "源码根目录", "./src")
  .action(async (options) => {
    const extractor = new I18nExtractor({
      input: options.input,
      output: options.output,
      srcRoot: options.srcRoot,
    });
    await extractor.extract();
  });

program.parse();
