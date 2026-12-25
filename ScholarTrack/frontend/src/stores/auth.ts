
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '../types'

interface AuthUser {
  id: string
  fullName: string
  email: string
  role: 'ADMIN' | 'STUDENT' | 'admin' | 'student'
}

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<User | null>(null)
  const loading = ref(false)
  const error = ref('')

  const isLoggedIn = computed(() => currentUser.value !== null)

  const isAdmin = computed(
    () => currentUser.value?.role === 'admin'
  )

  const isStudent = computed(
    () => currentUser.value?.role === 'student'
  )

  function initializeAuth() {
    try {
      const savedUser = localStorage.getItem('scholartrack_user')

      if (!savedUser) {
        currentUser.value = null
        return
      }

      const user = JSON.parse(savedUser) as AuthUser

      currentUser.value = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role.toLowerCase() as User['role'],
      }
    } catch (err) {
      console.error('Unable to restore user session:', err)
      logout()
    }
  }

  function setCurrentUser(user: AuthUser) {
    const normalizedUser: User = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role.toLowerCase() as User['role'],
    }

    currentUser.value = normalizedUser

    localStorage.setItem(
      'scholartrack_user',
      JSON.stringify(normalizedUser)
    )
  }

  function logout() {
    currentUser.value = null
    error.value = ''

    localStorage.removeItem('scholartrack_user')
    localStorage.removeItem('scholartrack_token')
  }

  return {
    currentUser,
    loading,
    error,
    isLoggedIn,
    isAdmin,
    isStudent,
    initializeAuth,
    setCurrentUser,
    logout,
  }
})
