import { ElMessage } from 'element-plus'

/**
 * 显示成功消息
 */
export function showSuccess(message: string = '操作成功') {
  ElMessage.success(message)
}

/**
 * 显示错误消息
 */
export function showError(message: string = '操作失败') {
  ElMessage.error(message)
}

/**
 * 格式化日期
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 验证手机号
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

// 常用验证消息
export const VALIDATION_MESSAGES = {
  required: '此字段为必填项',
  email: '请输入正确的邮箱格式',
  phone: '请输入正确的手机号',
  minLength: '字符长度不能少于最小值',
  maxLength: '字符长度不能超过最大值'
}
