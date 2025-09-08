// 应用常量
export const APP_CONFIG = {
  name: '后台管理系统',
  version: '1.0.0'
}

// 状态映射
export const STATUS_MAP = {
  ACTIVE: { label: '启用', color: 'success' },
  INACTIVE: { label: '禁用', color: 'warning' },
  PENDING: { label: '待审核', color: 'info' }
}

// 消息提示
export const MESSAGES = {
  SUCCESS: {
    SAVE: '保存成功',
    UPDATE: '更新成功',
    DELETE: '删除成功'
  },
  ERROR: {
    NETWORK: '网络连接失败',
    PERMISSION: '权限不足',
    VALIDATION: '数据验证失败'
  },
  CONFIRM: {
    DELETE: '确定要删除吗？',
    LOGOUT: '确定要退出吗？'
  }
}

// 表单验证规则
export const VALIDATION_RULES = {
  REQUIRED: '此字段为必填项',
  EMAIL: '请输入正确的邮箱格式',
  PHONE: '请输入正确的手机号格式'
}
