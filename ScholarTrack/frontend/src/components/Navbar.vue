
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const showAccountMenu = ref(false)

async function handleLogout() {
  showAccountMenu.value = false
  authStore.logout()
  await router.push('/')
}

function closeAccountMenu() {
  showAccountMenu.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="navbar-container">
      <!-- Brand -->
      <RouterLink to="/" class="brand" @click="closeAccountMenu">
        <span class="brand-icon">S</span>
        <span>
          Scholar<span class="brand-highlight">Track</span>
        </span>
      </RouterLink>

      <!-- Navigation -->
      <nav class="navigation">
        <RouterLink
          to="/"
          class="nav-link"
          @click="closeAccountMenu"
        >
          Home
        </RouterLink>

        <RouterLink
          to="/explore"
          class="nav-link"
          @click="closeAccountMenu"
        >
          Explore
        </RouterLink>

        <!-- Guest -->
        <RouterLink
          v-if="!authStore.isLoggedIn"
          to="/signup"
          class="signup-button"
        >
          Sign Up
        </RouterLink>

        <!-- Logged-in account -->
        <div v-else class="account-menu">
          <button
            class="account-button"
            :aria-expanded="showAccountMenu"
            aria-haspopup="true"
            @click="showAccountMenu = !showAccountMenu"
          >
            <span class="account-avatar">
              {{ authStore.currentUser?.fullName?.charAt(0).toUpperCase() }}
            </span>

            <span class="account-name">
              {{ authStore.currentUser?.fullName }}
            </span>

            <span class="dropdown-arrow">
              {{ showAccountMenu ? '⌃' : '⌄' }}
            </span>
          </button>

          <!-- Account dropdown -->
          <div v-if="showAccountMenu" class="dropdown-menu">
            <div class="account-info">
              <strong>{{ authStore.currentUser?.fullName }}</strong>
              <span>{{ authStore.currentUser?.email }}</span>

              <span
                v-if="authStore.isAdmin"
                class="admin-label"
              >
                ADMIN
              </span>

              <span
                v-else
                class="student-label"
              >
                STUDENT
              </span>
            </div>

            <div class="dropdown-divider"></div>

            <!-- Admin only -->
            <RouterLink
              v-if="authStore.isAdmin"
              to="/admin/applications"
              class="dropdown-item"
              @click="closeAccountMenu"
            >
              <span>▤</span>
              Manage Applications
            </RouterLink>

            <!-- Logout -->
            <button
              class="dropdown-logout"
              @click="handleLogout"
            >
              <span>↪</span>
              Logout
            </button>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  width: 100%;
  min-height: 76px;
  padding: 0 8%;
  display: flex;
  align-items: center;
  background: #ffffff;
  position: relative;
  z-index: 100;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.035);
}

.navbar-container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Brand */
.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #263536;
  text-decoration: none;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -1px;
}

.brand-icon {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  color: white;
  background: #176B68;
  border-radius: 13px;
  font-size: 25px;
  box-shadow: 0 5px 12px rgba(23, 107, 104, 0.2);
}

.brand-highlight {
  color: #176B68;
}

/* Navigation */
.navigation {
  display: flex;
  align-items: center;
  gap: 35px;
}

.nav-link {
  text-decoration: none;
  color: #53615F;
  font-size: 14px;
  font-weight: 600;
  transition: 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #176B68;
}

/* Sign Up */
.signup-button {
  text-decoration: none;
  color: white;
  background: #176B68;
  padding: 13px 27px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 700;
  transition: 0.2s;
}

.signup-button:hover {
  background: #105451;
  transform: translateY(-2px);
}

/* Account button */
.account-menu {
  position: relative;
}

.account-button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px 7px 7px;
  border: 1px solid #e5eae3;
  border-radius: 10px;
  background: white;
  color: #263536;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.account-button:hover {
  border-color: #79B7A8;
  background: #F8FBF8;
}

.account-avatar {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #176B68;
  color: white;
  font-size: 16px;
  font-weight: 700;
}

.account-name {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown-arrow {
  color: #687674;
  font-size: 17px;
}

/* Dropdown menu */
.dropdown-menu {
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  width: 245px;
  padding: 10px;
  background: white;
  border: 1px solid #e5eae3;
  border-radius: 12px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
  z-index: 200;
}

.account-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 12px;
}

.account-info strong {
  color: #263536;
  font-size: 14px;
}

.account-info > span:not(.admin-label):not(.student-label) {
  color: #84918E;
  font-size: 12px;
  overflow-wrap: anywhere;
}

.admin-label,
.student-label {
  width: fit-content;
  margin-top: 5px;
  padding: 4px 9px;
  border-radius: 5px;
  background: #E5F1E9;
  color: #176B68;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.7px;
}

.dropdown-divider {
  height: 1px;
  margin: 5px 0;
  background: #edf0eb;
}

/* Dropdown items */
.dropdown-item,
.dropdown-logout {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border: none;
  border-radius: 7px;
  background: transparent;
  text-align: left;
  text-decoration: none;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.dropdown-item {
  color: #176B68;
}

.dropdown-item:hover {
  background: #EAF3EE;
}

.dropdown-item.router-link-active {
  background: #EAF3EE;
}

.dropdown-logout {
  color: #C0392B;
}

.dropdown-logout:hover {
  background: #FFF0EE;
}

/* Responsive */
@media (max-width: 900px) {
  .navbar {
    padding: 0 5%;
  }

  .navigation {
    gap: 20px;
  }
}

@media (max-width: 600px) {
  .navbar {
    padding: 15px 5%;
  }

  .navbar-container {
    flex-wrap: wrap;
    gap: 15px;
  }

  .brand {
    font-size: 21px;
  }

  .brand-icon {
    width: 38px;
    height: 38px;
  }

  .navigation {
    width: 100%;
    justify-content: space-between;
    gap: 10px;
  }

  .nav-link {
    font-size: 12px;
  }

  .signup-button {
    padding: 10px 16px;
    font-size: 12px;
  }

  .account-name {
    max-width: 100px;
    font-size: 12px;
  }

  .account-button {
    gap: 6px;
  }

  .dropdown-menu {
    width: 220px;
  }
}
</style>
