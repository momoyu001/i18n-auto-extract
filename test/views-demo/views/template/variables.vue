<template>
  <div>
    <h2>模板变量测试</h2>
    
    <!-- 简单模板变量 -->
    <input placeholder="请输入{{ item.label }}" />
    <span title="当前用户是{{ user.name }}">用户信息</span>
    <div>文件大小：{{ file.size }}MB，类型：{{ file.type }}</div>
    
    <!-- 复杂模板变量 -->
    <div>欢迎{{ user.profile.name }}，您有{{ message.count }}条新消息</div>
    <p>订单编号：{{ order.id }}，状态：{{ order.status.name }}</p>
    
    <!-- 混合文案 -->
    <button>保存{{ item.name }}的设置</button>
    <span>共找到{{ results.total }}条记录</span>
    
    <!-- 普通文案（无模板变量） -->
    <h3>用户管理</h3>
    <button>添加新用户</button>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const userInfo = reactive({
  name: '',
  email: ''
})

const getMessage = () => {
  console.log('获取消息列表')
  console.log(`用户${userInfo.name}的邮箱是${userInfo.email}`)
}

const validateForm = () => {
  if (!userInfo.name) {
    console.log('请填写用户名')
    return false
  }
  if (!userInfo.email) {
    console.log('请填写邮箱地址')  
    return false
  }
  console.log('表单验证通过')
  return true
}
</script>
