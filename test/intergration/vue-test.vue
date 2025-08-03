<!-- scripts/i18n/test/vue-test.vue -->
<template>
  <!-- 基础文本 -->
  <div>你好世界</div>
  <p>这是一个测试组件</p>

  <!-- 属性中的中文 -->
  <input placeholder="请输入用户名" />
  <button title="点击提交">提交</button>
  <img alt="用户头像" src="/avatar.jpg" />

  <!-- 动态绑定 -->
  <div :title="dynamicTitle">动态标题</div>
  <span :class="className">动态样式</span>

  <!-- 条件渲染 -->
  <div v-if="showMessage">显示消息</div>
  <div v-else>隐藏消息</div>

  <!-- 列表渲染 -->
  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.name }}
    </li>
  </ul>

  <!-- 事件处理 -->
  <button @click="handleClick">点击处理</button>
  <input @input="handleInput" @blur="handleBlur" />

  <!-- 插槽 -->
  <slot name="header">默认头部</slot>
  <slot>默认内容</slot>
  <slot name="footer">默认底部</slot>

  <!-- 组件 -->
  <ChildComponent :message="parentMessage" />

  <!-- 计算属性 -->
  <div>{{ computedMessage }}</div>

  <!-- 过滤器（Vue 2 语法，Vue 3 中不常用） -->
  <div>{{ message | capitalize }}</div>

  <!-- 指令 -->
  <div v-text="textContent">原始内容</div>
  <div v-html="htmlContent">原始HTML</div>

  <!-- 表单绑定 -->
  <input v-model="formData.name" />
  <textarea v-model="formData.description"></textarea>
  <select v-model="formData.category">
    <option value="">请选择分类</option>
    <option value="tech">技术</option>
    <option value="design">设计</option>
  </select>

  <!-- 样式绑定 -->
  <div :style="{ color: textColor }">样式文本</div>

  <!-- 类绑定 -->
  <div :class="{ active: isActive, disabled: isDisabled }">类绑定</div>

  <!-- 模板字符串 -->
  <div>{{ `当前时间: ${currentTime}` }}</div>
  <div>{{ `用户: ${user.name}, 年龄: ${user.age}` }}</div>

  <!-- 复杂表达式 -->
  <div>{{ isLoggedIn ? "欢迎回来" : "请登录" }}</div>
  <div>{{ items.length > 0 ? `共 ${items.length} 项` : "暂无数据" }}</div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import ChildComponent from "./child-component.vue";

// 基础变量
const message = ref("欢迎使用Vue3");
const dynamicTitle = ref("动态标题内容");
const className = ref("custom-class");
const showMessage = ref(true);
const isActive = ref(true);
const isDisabled = ref(false);
const isLoggedIn = ref(true);
const textColor = ref("red");
const currentTime = ref(new Date().toLocaleString());

// 表单数据
const formData = ref({
  name: "张三",
  description: "这是一个描述",
  category: "tech",
});

// 用户数据
const user = ref({
  name: "李四",
  age: 25,
});

// 列表数据
const items = ref([
  { id: 1, name: "项目一" },
  { id: 2, name: "项目二" },
  { id: 3, name: "项目三" },
]);

// 计算属性
const computedMessage = computed(() => {
  return `计算属性: ${message.value}`;
});

// 父组件消息
const parentMessage = ref("来自父组件的消息");

// 文本内容
const textContent = ref("这是文本内容");
const htmlContent = ref("<span>这是HTML内容</span>");

// 事件处理函数
const handleClick = () => {
  console.log("按钮被点击了");
  alert("操作成功");
};

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  console.log("输入内容:", target.value);
};

const handleBlur = () => {
  console.log("失去焦点");
};

// 生命周期
onMounted(() => {
  console.log("组件已挂载");
  message.value = "组件已初始化";
});

// 工具函数
const formatMessage = (msg: string) => {
  return `格式化: ${msg}`;
};

const validateInput = (input: string) => {
  return input.length > 0 ? "输入有效" : "请输入内容";
};

// 常量
const CONSTANTS = {
  APP_NAME: "Vue3测试应用",
  VERSION: "1.0.0",
  AUTHOR: "开发者",
};

// 配置对象
const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retryCount: 3,
  messages: {
    success: "操作成功",
    error: "操作失败",
    loading: "加载中...",
    confirm: "确认删除吗？",
    cancel: "已取消",
  },
};

// 错误信息
const errorMessages = {
  network: "网络连接失败",
  server: "服务器错误",
  validation: "数据验证失败",
  permission: "权限不足",
};

// 成功信息
const successMessages = {
  save: "保存成功",
  delete: "删除成功",
  update: "更新成功",
  create: "创建成功",
};

// 提示信息
const tips = [
  "请确保网络连接正常",
  "数据会自动保存",
  "操作不可撤销",
  "如有问题请联系客服",
];

// 状态文本
const statusText = {
  pending: "待处理",
  processing: "处理中",
  completed: "已完成",
  failed: "处理失败",
};

// 导出数据
export const exportedData = {
  title: "导出的标题",
  description: "导出的描述",
  items: ["项目A", "项目B", "项目C"],
};

const TEST_CONSTANT = "测试常量";
</script>

<style scoped>
/* 样式注释中的中文 */
.custom-class {
  /* 自定义样式 */
  color: #333;
}

/* 媒体查询中的中文注释 */
@media (max-width: 768px) {
  /* 移动端样式 */
  .custom-class {
    font-size: 14px;
  }
}
</style>
