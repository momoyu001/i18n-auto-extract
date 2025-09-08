<template>
  <div class="asset-detail">
    <h1>资产详情</h1>
    
    <el-descriptions :column="2" border>
      <el-descriptions-item label="资产编号">A001</el-descriptions-item>
      <el-descriptions-item label="资产名称">高端设备</el-descriptions-item>
      <el-descriptions-item label="资产类型">生产设备</el-descriptions-item>
      <el-descriptions-item label="购买日期">2023-01-15</el-descriptions-item>
      <el-descriptions-item label="资产状态">正常使用</el-descriptions-item>
      <el-descriptions-item label="维护记录">定期维护</el-descriptions-item>
    </el-descriptions>
    
    <div class="actions">
      <el-button type="primary">编辑资产</el-button>
      <el-button type="danger">删除资产</el-button>
      <el-button>返回列表</el-button>
    </div>
  </div>
</template>

<script setup>
const editAsset = () => {
  console.log('编辑资产信息')
}

const deleteAsset = () => {
  console.log('删除资产')
}
</script>
