<template>
  <div>
    <!-- 相同模板变量测试 -->
    <input placeholder="请输入{{ item.label }}" />
    <input placeholder="请输入{{ item.text }}" />
    
    <!-- 其他测试 -->
    <span>显示{{ user.name }}</span>
    <span>显示{{ user.email }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const user = ref({ name: '张三' })

// 这些 console 应该被过滤掉
console.log('这是console日志，不应该被提取')
console.error('这是错误日志，不应该被提取')

const showMessage = () => {
  console.log('函数中的console也不应该被提取')
  alert('这个alert应该被提取')
}
</script>
