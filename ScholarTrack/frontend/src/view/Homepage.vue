<script setup lang="ts">
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div>
    <h1>Welcome to ScholarTrack</h1>

    <!-- Only admin can see this -->
    <button v-if="authStore.isAdmin">
      Add Opportunity
    </button>
  </div>
</template>