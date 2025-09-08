<template>
  <div class="dashboard">
    <h1>仪表盘</h1>
    
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-title">今日访问</div>
        <div class="stat-value">1,234</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-title">新增用户</div>
        <div class="stat-value">89</div>
      </div>
      
      <div class="stat-card">
        <div class="stat-title">订单总数</div>
        <div class="stat-value">456</div>
      </div>
    </div>
    
    <div class="recent-activities">
      <h3>最近活动</h3>
      <div class="activity-item">
        <span class="time">5分钟前</span>
        <span class="content">用户张三完成了订单</span>
      </div>
      <div class="activity-item">
        <span class="time">10分钟前</span>
        <span class="content">新产品已上架</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  console.log('仪表盘页面已加载')
})
</script>
