<template>
  <div>
    <!-- 简单测试：只有一个模板变量的完整文案 -->
    <input placeholder="请输入{{ item.label }}" />
    <span title="当前用户是{{ user.name }}">用户信息</span>
    <div :alt="'文件大小为' + file.size + 'MB'">文件</div>
    
    <!-- 多个变量的文案 -->
    <p :title="'欢迎' + user.name + '，您有' + message.count + '条新消息'">消息提示</p>
    
    <!-- 模板变量在属性中 -->
    <input :placeholder="'搜索' + category.name" />
    <button :title="'删除' + item.title + '吗？'">删除</button>
    
    <!-- 纯中文，无模板变量 -->
    <h3>模板变量管理系统</h3>
    <button>保存模板设置</button>
  </div>
</template>

<script setup>
const showMessage = () => {
  console.log('请输入用户名')
  console.log('保存成功')
  console.log(`当前用户：${user.name}`)
}

const deleteItem = () => {
  console.log('确定要删除这个项目吗？')
  console.log('删除操作已确认')
}
</script>
