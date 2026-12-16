import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '../types'
import { getUserById } from '../api/users'

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<User | null>(null)
  const loading = ref(false)
  const error = ref('')

  const isAdmin = computed(
    () => currentUser.value?.role === 'admin'
  )

  const isStudent = computed(
    () => currentUser.value?.role === 'student'
  )

  async function loginAs(userId: string) {
    loading.value = true
    error.value = ''

    try {
      currentUser.value = await getUserById(userId)
    } catch {
      error.value = 'Failed to load user.'
    } finally {
      loading.value = false
    }
  }

  async function switchRole() {
    if (!currentUser.value) {
      await loginAs('user-001')
      return
    }

    const nextUserId =
      currentUser.value.role === 'student'
        ? 'user-002'
        : 'user-001'

    await loginAs(nextUserId)
  }

  return {
    currentUser,
    loading,
    error,
    isAdmin,
    isStudent,
    loginAs,
    switchRole,
  }
})