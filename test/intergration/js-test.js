// scripts/i18n/test/js-test.js
// JavaScript 测试文件

// 基础变量
const message = "欢迎使用JavaScript";
const dynamicTitle = "动态标题内容";
const className = "样式类名";

// 对象字面量
const user = {
  name: "张三",
  description: "这是一个描述",
  avatar: "用户头像",
  projects: ["项目一", "项目二", "项目三"],
};

// 数组
const items = ["列表项一", "列表项二", "列表项三"];

// 函数
function handleClick() {
  console.log("按钮被点击了");
  alert("操作成功");
}

// 箭头函数
const handleInput = (value) => {
  console.log(`输入内容: ${value}`);
};

// 模板字符串
const templateString = `计算属性: ${message}`;
const multiLineString = `
  多行字符串
  包含中文内容
  这是第二行
`;

// 条件语句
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
async function fetchData() {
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
  constructor() {
    this.baseUrl = "https://api.example.com";
  }

  async getUser(id) {
    const response = await fetch(`${this.baseUrl}/users/${id}`);
    const user = await response.json();
    console.log("用户信息获取成功");
    return user;
  }

  updateUser(id, data) {
    console.log("更新用户信息");
    return fetch(`${this.baseUrl}/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }
}

// 模块导出
export const config = {
  title: "应用配置",
  version: "1.0.0",
  description: "这是一个测试应用",
};

export function formatMessage(msg) {
  return `格式化: ${msg}`;
}

// 默认导出
export default {
  message: "默认导出消息",
  handler: () => {
    console.log("默认处理函数");
  },
};
