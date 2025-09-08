import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const currentUser = ref(null)
  const isLoggedIn = ref(false)

  const login = async (credentials: any) => {
    try {
      // 模拟登录
      if (credentials.username && credentials.password) {
        currentUser.value = { name: '管理员', role: 'admin' }
        isLoggedIn.value = true
        return { success: true, message: '登录成功' }
      } else {
        return { success: false, message: '用户名或密码错误' }
      }
    } catch (error) {
      return { success: false, message: '登录失败，请重试' }
    }
  }

  const logout = () => {
    currentUser.value = null
    isLoggedIn.value = false
    return { message: '退出登录成功' }
  }

  const updateProfile = async (data: any) => {
    try {
      // 模拟更新
      if (currentUser.value) {
        Object.assign(currentUser.value, data)
        return { success: true, message: '个人信息更新成功' }
      }
      return { success: false, message: '用户未登录' }
    } catch (error) {
      return { success: false, message: '更新失败，请重试' }
    }
  }

  return {
    currentUser,
    isLoggedIn,
    login,
    logout,
    updateProfile
  }
})
