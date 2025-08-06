<!-- scripts/i18n/test/vue-test.vue -->
<template>
  <!-- 基础文本 -->
  <div>你好世界</div>

  <!-- 属性中的中文 -->
  <input placeholder="请输入用户名" />

  <!-- 计算属性 -->
  <div>{{ computedMessage }}</div>

  <!-- 模板字符串 -->
  <div>{{ `当前时间: ${currentTime}` }}</div>
  <div>{{ `用户: ${user.name}, 年龄: ${user.age}` }}</div>

  <!-- 复杂表达式 -->
  <div>{{ isLoggedIn ? "欢迎回来" : "请登录" }}</div>
  <div>{{ items.length > 0 ? `共 ${items.length} 项` : "暂无数据" }}</div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from "vue";

// 基础文本变量
const baseText = "基础文本";
console.log(baseText);

// 基础 ref 响应式变量
const message = ref("欢迎使用Vue3");
const isLoggedIn = ref(true);
const currentTime = ref(new Date().toLocaleString());

// 基础 reactive 响应式变量
const baseReactiveText = reactive({
  text: "基础文本",
});
console.log(baseReactiveText);

// 用户数据
const user = ref({
  name: "李四",
  age: 25,
});

// 计算属性
const computedMessage = computed(() => {
  return `计算属性: ${message.value}`;
});

// 事件处理函数
const handleClick = () => {
  console.log("按钮被点击了");
  alert("操作成功");
};

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  console.log("输入内容:", target.value);
};

// 模板字符串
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

// 导出数据
export const exportedData = {
  title: "导出的标题",
  description: "导出的描述",
  items: ["项目A", "项目B", "项目C"],
};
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
