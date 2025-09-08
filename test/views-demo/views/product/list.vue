<template>
  <div class="product-list">
    <div class="header">
      <h1>产品列表</h1>
      <el-button type="primary" @click="addProduct">添加产品</el-button>
    </div>
    
    <div class="search-bar">
      <el-input v-model="searchKey" placeholder="搜索产品名称" />
      <el-button @click="searchProducts">搜索</el-button>
    </div>
    
    <el-table :data="productList">
      <el-table-column prop="name" label="产品名称" />
      <el-table-column prop="price" label="价格" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="row.status === 'active' ? 'success' : 'warning'">
            {{ row.status === 'active' ? '上架' : '下架' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button size="small" @click="editProduct(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteProduct(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const searchKey = ref('')
const productList = ref([])

const addProduct = () => {
  ElMessage.info('跳转到添加产品页面')
}

const searchProducts = () => {
  ElMessage.success('搜索完成')
}

const editProduct = (row: any) => {
  ElMessage.info(`编辑产品: ${row.name}`)
}

const deleteProduct = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要删除这个产品吗？', '确认删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    ElMessage.success('删除成功')
  } catch {
    ElMessage.info('已取消删除')
  }
}
</script>
