// scripts/i18n/test/ts-test.ts
// TypeScript 测试文件

// 基础类型定义
interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
  description: string;
}

interface Config {
  title: string;
  version: string;
  description: string;
  features: string[];
}

// 枚举
enum Status {
  PENDING = "待处理",
  PROCESSING = "处理中",
  COMPLETED = "已完成",
  FAILED = "处理失败",
}

// 基础变量
const message: string = "欢迎使用TypeScript";
const dynamicTitle: string = "动态标题内容";
const className: string = "样式类名";

// 对象字面量
const user: User = {
  id: 1,
  name: "张三",
  email: "zhangsan@example.com",
  avatar: "用户头像",
  description: "这是一个描述",
};

// 数组
const items: string[] = ["列表项一", "列表项二", "列表项三"];

// 函数
function handleClick(): void {
  console.log("按钮被点击了");
  alert("操作成功");
}

// 箭头函数
const handleInput = (value: string): void => {
  console.log(`输入内容: ${value}`);
};

// 模板字符串
const templateString: string = `计算属性: ${message}`;
const multiLineString: string = `
  多行字符串
  包含中文内容
  这是第二行
`;

// 条件语句
const condition = true; // 添加 condition 变量
if (condition) {
  console.log("条件为真");
} else {
  console.log("条件为假");
}

// 循环
for (let i = 0; i < items.length; i++) {
  console.log(`处理项目: ${items[i]}`);
}

// 异步函数
async function fetchData(): Promise<any> {
  try {
    const response = await fetch("/api/data");
    const data = await response.json();
    console.log("数据获取成功");
    return data;
  } catch (error) {
    console.error("数据获取失败");
    throw error;
  }
}

// 类
class UserService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = "https://api.example.com";
  }

  async getUser(id: number): Promise<User> {
    const response = await fetch(`${this.baseUrl}/users/${id}`);
    const user = await response.json();
    console.log("用户信息获取成功");
    return user;
  }

  updateUser(id: number, data: Partial<User>): Promise<Response> {
    console.log("更新用户信息");
    return fetch(`${this.baseUrl}/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }
}

// 泛型函数
function formatMessageGeneric<T>(msg: T): string {
  return `格式化: ${msg}`;
}

// 模块导出
export const config: Config = {
  title: "应用配置",
  version: "1.0.0",
  description: "这是一个测试应用",
  features: ["功能一", "功能二", "功能三"],
};

export function formatMessage(msg: string): string {
  return `格式化: ${msg}`;
}

// 默认导出
export default {
  message: "默认导出消息",
  handler: (): void => {
    console.log("默认处理函数");
  },
};

// 类型断言
const someValue: unknown = "这是一个字符串";
const strLength: number = (someValue as string).length;

// 联合类型
type StatusType = "success" | "error" | "warning";
const status: StatusType = "success";

// 类型别名
type MessageHandler = (msg: string) => void;
const messageHandler: MessageHandler = (msg: string) => {
  console.log(`处理消息: ${msg}`);
};

export type TagType = "CONTRACT";

export class BaseRequest {
  name = "文件";
  tenantType: "TYPE1" | "TYPE2" = "TYPE1";
  batchs: any[] = [];
}

export type TBatchDownLoadContent = "ORIGIN" | "BRIEF" | "ATTACHMENT";

export enum EBatchOperation {
  TYPE1 = "类型1",
  TYPE2 = "类型2",
  TYPE3 = "类型3",
  TYPE4 = "类型4",
  TYPE5 = "类型5",
}
