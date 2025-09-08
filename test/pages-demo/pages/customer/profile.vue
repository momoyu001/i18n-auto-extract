<template>
  <div class="customer-profile">
    <h1>客户资料</h1>
    
    <el-form :model="customerData" label-width="80px">
      <el-form-item label="客户姓名">
        <el-input v-model="customerData.name" placeholder="请输入客户姓名" />
      </el-form-item>
      
      <el-form-item label="联系电话">
        <el-input v-model="customerData.phone" placeholder="请输入联系电话" />
      </el-form-item>
      
      <el-form-item label="客户等级">
        <el-select v-model="customerData.level" placeholder="选择客户等级">
          <el-option label="普通客户" value="normal" />
          <el-option label="VIP客户" value="vip" />
          <el-option label="SVIP客户" value="svip" />
        </el-select>
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="saveCustomer">保存客户信息</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const customerData = reactive({
  name: '',
  phone: '',
  level: ''
})

const saveCustomer = () => {
  if (!customerData.name) {
    ElMessage.error('请填写客户姓名')
    return
  }
  
  ElMessage.success('客户信息保存成功')
}

const resetForm = () => {
  Object.assign(customerData, { name: '', phone: '', level: '' })
  ElMessage.info('表单已重置')
}
</script>
