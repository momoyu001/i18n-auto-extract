<template>
  <button :class="buttonClass" @click="handleClick">
    <slot>{{ text || '默认按钮' }}</slot>
  </button>
</template>

<script setup>
const props = defineProps({
  text: String,
  type: {
    type: String,
    default: 'default'
  }
})

const emit = defineEmits(['click'])

const buttonClass = computed(() => {
  return `btn btn-${props.type}`
})

const handleClick = () => {
  emit('click')
  console.log('按钮被点击')
}
</script>
