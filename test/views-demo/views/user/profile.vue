<template>
  <div class="user-profile">
    <h1>用户资料</h1>
    <p>管理您的个人信息</p>

    <el-form :model="userForm">
      <!-- <el-form-item label="姓名111">
        <el-input v-model="userForm.name" placeholder="请输入姓名111" />
      </el-form-item>

      <el-form-item label="邮箱111">
        <el-input v-model="userForm.email" placeholder="请输入邮箱地址111" />
      </el-form-item> -->

      <div v-for="item in formList" :key="item.prop">
        <el-form-item :label="item.label">
          <el-input
            v-model="userForm[item.prop]"
            placeholder="请输入{{ item.label }}"
          />
        </el-form-item>
      </div>

      <el-form-item>
        <el-button type="primary" @click="saveProfile">保存</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from "vue";
import { ElMessage } from "element-plus";

const userForm = reactive({
  name: "",
  email: "",
});

const formList = computed(() => {
  return [
    { label: "姓名", prop: "name" },
    { label: "邮箱", prop: "email" },
  ];
});

const saveProfile = () => {
  if (!userForm.name) {
    ElMessage.error("请填写姓名");
    return;
  }

  if (!userForm.email) {
    ElMessage.error("请填写邮箱");
    return;
  }

  ElMessage.success("用户资料保存成功");
};

const resetForm = () => {
  userForm.name = "";
  userForm.email = "";
  ElMessage.info("表单已重置");
};
</script>
