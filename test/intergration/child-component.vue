<!-- scripts/i18n/test/child-component.vue -->
<template>
  <div class="child-component">
    <h3>子组件标题</h3>
    <p>{{ message }}</p>
    <button @click="handleChildClick">子组件按钮</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface Props {
  message: string;
}

const props = defineProps<Props>();

const childMessage = ref("子组件内部消息");

const handleChildClick = () => {
  console.log("子组件按钮被点击");
  alert("子组件操作");
};

const TemplateElement = () => {
  const str1 = `<div>
                <span>【法定代表人变更】</span>
                原有的法定代表人章将失效；变更后请及时设置法定代表人
            </div>`;

  const str2 = `到期日：${expiredTime.format("YYYY-MM-DD").toString()}`;

  const str3 = `<svg class="icon" aria-hidden="true">
                            <use xlink:href="#icon-weixin"></use>
                        </svg> ${"使用微信扫码支付"}`;

  const str4 = `模板字符串template`;
};
</script>

<style scoped>
.child-component {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 10px 0;
}
</style>
