
<script setup lang="ts">
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()

// Restore the logged-in user when the application starts.
authStore.initializeAuth()
</script>

<template>
  <div class="app-shell">
    <main class="page-content">
      <RouterView />
    </main>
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
}

button {
  font-family: inherit;
}

.app-shell {
  min-height: 100vh;
}

.page-content {
  width: 100%;
  min-height: 100vh;
}
</style>
