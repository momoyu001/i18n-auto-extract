# 目录结构

i18n-extractor/
├── package.json
├── README.md
├── LICENSE
├── tsconfig.json
├── vitest.config.ts
├── .gitignore
├── .npmignore
│
├── src/
│ ├── index.ts # 主入口文件
│ ├── cli.ts # 命令行入口
│ │
│ ├── core/
│ │ ├── extractor.ts # 主提取器类
│ │ ├── types.ts # 类型定义
│ │ └── utils.ts # 工具函数
│ │
│ ├── parsers/
│ │ ├── base-parser.ts # 基础解析器
│ │ ├── vue-parser.ts # Vue 解析器
│ │ ├── js-parser.ts # JavaScript 解析器
│ │ └── ts-parser.ts # TypeScript 解析器
│ │
│ ├── config/
│ │ └── babel-config.ts # Babel 配置
│ │
│ └── utils/
│ ├── file-utils.ts # 文件操作工具
│ ├── ast-utils.ts # AST 工具
│ └── text-utils.ts # 文本处理工具
│
├── dist/ # 构建输出目录
│ ├── index.js
│ ├── index.d.ts
│ ├── cli.js
│ └── ...
│
├── test/ # 测试文件
│ ├── fixtures/ # 测试用例文件
│ │ ├── vue-test.vue
│ │ ├── ts-test.ts
│ │ └── js-test.js
│ │
│ ├── **tests**/
│ │ ├── extractor.test.ts
│ │ ├── vue-parser.test.ts
│ │ ├── js-parser.test.ts
│ │ ├── ts-parser.test.ts
│ │ ├── babel-config.test.ts
│ │ └── integration.test.ts
│ │
│ └── utils/
│ └── test-utils.ts # 测试工具函数
│
├── examples/ # 使用示例
│ ├── vue3-project/
│ ├── typescript-project/
│ └── javascript-project/
│
└── docs/ # 文档
├── api.md
├── configuration.md
└── examples.md
