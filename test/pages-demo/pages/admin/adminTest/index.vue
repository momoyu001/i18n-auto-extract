<template>
  <div class="admin-dashboard">
    <h1>管理测试</h1>
    <p>欢迎使用管理员测试文件</p>
    
    <div class="stats-overview">
      <div class="stat-item">
        <span class="label">总用户数测试</span>
        <span class="value">1,234</span>
      </div>
      <div class="stat-item">
        <span class="label">待处理订单测试</span>
        <span class="value">56</span>
      </div>
    </div>
    
    <div class="actions">
      <el-button type="primary" @click="viewReports">查看报表测试</el-button>
      <el-button @click="exportData">导出数据测试</el-button>
    </div>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

const viewReports = () => {
  ElMessage.info('跳转到报表页面测试')
}

const exportData = () => {
  ElMessage.success('数据导出成功测试')
}
</script>
