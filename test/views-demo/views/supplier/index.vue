<template>
  <div class="supplier">
    <h1>供应商管理</h1>
    <p>管理系统中的所有供应商信息</p>
    
    <div class="actions">
      <el-button type="primary">添加供应商</el-button>
      <el-button>导出供应商列表</el-button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log('供应商管理页面已加载')
})
</script>
