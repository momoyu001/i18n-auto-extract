<template>
  <div class="asset-list">
    <h1>资产列表</h1>
    <p>查看和管理供应商的资产信息</p>
    
    <el-table :data="assetList">
      <el-table-column prop="name" label="资产名称" />
      <el-table-column prop="type" label="资产类型" />
      <el-table-column prop="value" label="资产价值" />
      <el-table-column label="操作">
        <template #default>
          <el-button size="small">查看详情</el-button>
          <el-button size="small" type="warning">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const assetList = ref([])

const loadAssets = () => {
  console.log('加载资产列表数据')
}
</script>
