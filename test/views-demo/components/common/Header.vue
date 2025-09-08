<template>
  <header class="app-header">
    <div class="logo">
      <span class="site-name">我的应用</span>
    </div>
    
    <nav class="navigation">
      <router-link to="/dashboard">首页</router-link>
      <router-link to="/products">产品管理</router-link>
      <router-link to="/users">用户管理</router-link>
    </nav>
    
    <div class="user-menu">
      <el-dropdown @command="handleCommand">
        <span class="user-info">
          <span class="username">{{ userName || '未登录' }}</span>
        </span>
        
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">个人设置</el-dropdown-item>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const userName = ref('管理员')

const handleCommand = (command: string) => {
  switch (command) {
    case 'profile':
      ElMessage.info('跳转到个人设置')
      break
    case 'logout':
      ElMessage.success('退出登录成功')
      break
  }
}
</script>
