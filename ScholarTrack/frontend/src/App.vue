
<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()

onMounted(() => {
  authStore.loginAs('user-001')
})
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <RouterLink to="/" class="brand">
        <span class="brand-icon">S</span>
        <span>Scholar<span class="brand-highlight">Track</span></span>
      </RouterLink>

      <div class="header-right">
        <div v-if="authStore.currentUser" class="user-profile">
          <div class="avatar">
            {{ authStore.currentUser.fullName.charAt(0).toUpperCase() }}
          </div>

          <div class="user-details">
            <strong>{{ authStore.currentUser.fullName }}</strong>
            <span>{{ authStore.currentUser.role }}</span>
          </div>
        </div>

        <button
          v-if="authStore.currentUser"
          class="switch-button"
          :disabled="authStore.loading"
          @click="authStore.switchRole"
        >
          <span class="switch-icon">⇄</span>
          {{
            authStore.loading
              ? 'Switching...'
              : `Switch to ${authStore.isAdmin ? 'Student' : 'Admin'}`
          }}
        </button>
      </div>
    </header>

    <main class="page-content">
      <RouterView />
    </main>

    <div v-if="authStore.error" class="error-message">
      {{ authStore.error }}
    </div>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  font-family: Arial, Helvetica, sans-serif;
  background: #f5f7fc;
  color: #172554;
}

button {
  font-family: inherit;
}

.app-shell {
  min-height: 100vh;
  background:
    radial-gradient(circle at 10% 0%, #eaf1ff 0, transparent 32%),
    #f5f7fc;
}

.app-header {
  min-height: 76px;
  padding: 0 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: rgba(255, 255, 255, 0.92);
  border-bottom: 1px solid #e8edf5;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.035);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(14px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #172554;
  text-decoration: none;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.8px;
}

.brand-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: white;
  background: linear-gradient(135deg, #2563eb, #6366f1);
  box-shadow: 0 5px 12px rgba(37, 99, 235, 0.25);
}

.brand-highlight {
  color: #2563eb;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #e0eaff;
  color: #2563eb;
  font-size: 16px;
  font-weight: 800;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-details strong {
  font-size: 13px;
  color: #1e293b;
}

.user-details span {
  font-size: 11px;
  color: #64748b;
  text-transform: capitalize;
}

.switch-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border: 1px solid #dbe5f5;
  border-radius: 10px;
  background: white;
  color: #2563eb;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.switch-button:hover:not(:disabled) {
  background: #eff6ff;
  border-color: #93c5fd;
  transform: translateY(-1px);
}

.switch-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.switch-icon {
  font-size: 18px;
}

.page-content {
  width: 100%;
  min-height: calc(100vh - 76px);
}

.error-message {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px 18px;
  border-radius: 10px;
  background: #fee2e2;
  color: #b91c1c;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  z-index: 200;
}

@media (max-width: 600px) {
  .app-header {
    padding: 12px 4%;
    flex-wrap: wrap;
  }

  .brand {
    font-size: 19px;
  }

  .header-right {
    gap: 10px;
  }

  .user-details {
    display: none;
  }

  .switch-button {
    padding: 9px 11px;
    font-size: 12px;
  }
}
</style>
