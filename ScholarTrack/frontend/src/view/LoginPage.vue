
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { post } from '../api/http'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')

interface LoginResponse {
  message: string
  accessToken: string
  user: {
    id: string
    fullName: string
    email: string
    role: 'ADMIN' | 'STUDENT'
  }
}

async function handleSubmit() {
  errorMessage.value = ''

  if (!email.value.trim() || !password.value) {
    errorMessage.value = 'Please enter your email and password.'
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }

  loading.value = true

  try {
    const response = await post<LoginResponse>('/auth/login', {
      email: email.value.trim().toLowerCase(),
      password: password.value,
    })

    // Save JWT token
    localStorage.setItem(
      'scholartrack_token',
      response.accessToken,
    )

    // Update Pinia authentication store
    authStore.setCurrentUser(response.user)

    // Redirect based on user role
    if (response.user.role === 'ADMIN') {
      await router.push('/admin/applications')
    } else {
      await router.push('/explore')
    }
  } catch (error) {
    console.error('Login failed:', error)

    const message =
      error instanceof Error ? error.message : ''

    if (message.includes('401')) {
      errorMessage.value = 'Invalid email or password.'
    } else {
      errorMessage.value =
        'Unable to connect to the server. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="login-page">
    <!-- Left panel -->
    <section class="visual-panel">
      <div class="visual-overlay"></div>

      <div class="brand">
        <div class="brand-icon">S</div>
        <span>ScholarTrack</span>
      </div>

      <div class="visual-content">
        <span class="eyebrow">YOUR FUTURE STARTS HERE</span>
        <h1>Every opportunity brings you one step closer.</h1>
        <p>
          Discover scholarships, explore opportunities, and take control
          of your academic journey.
        </p>
      </div>

      <div class="visual-footer">
        <span>Discover. Apply. Achieve.</span>
        <span>© 2026 ScholarTrack</span>
      </div>
    </section>

    <!-- Right panel -->
    <section class="form-panel">
      <div class="form-container">
        <div class="mobile-brand">
          <div class="brand-icon">S</div>
          <span>ScholarTrack</span>
        </div>

        <div class="form-heading">
          <span class="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p>Enter your details to continue your journey.</p>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="email">Email address</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              autocomplete="email"
              :disabled="loading"
            />
          </div>

          <div class="form-group">
            <div class="label-row">
              <label for="password">Password</label>
              <a href="#" @click.prevent>Forgot password?</a>
            </div>

            <div class="password-wrapper">
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Enter your password"
                autocomplete="current-password"
                :disabled="loading"
              />

              <button
                type="button"
                class="toggle-password"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
          </div>

          <p v-if="errorMessage" class="error-message" role="alert">
            {{ errorMessage }}
          </p>

          <button
            class="submit-button"
            type="submit"
            :disabled="loading"
          >
            {{ loading ? 'Logging in...' : 'Login' }}
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <div class="signup-link">
          Don't have an account?
          <RouterLink to="/signup">Create an account</RouterLink>
        </div>

        <div class="form-bottom">
          By continuing, you agree to ScholarTrack's
          <a href="#" @click.prevent>Terms of Service</a> and
          <a href="#" @click.prevent>Privacy Policy</a>.
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #f5f5ef;
  color: #263536;
  font-family: inherit;
}

/* Left visual panel */
.visual-panel {
  position: relative;
  min-height: 100vh;
  padding: 42px 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  color: white;
  background:
    linear-gradient(145deg, rgba(14, 67, 65, 0.78), rgba(23, 107, 104, 0.88)),
    url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=85&w=1400')
      center / cover;
}

.visual-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 45, 44, 0.15),
    rgba(10, 45, 44, 0.35)
  );
}

.brand,
.visual-content,
.visual-footer {
  position: relative;
  z-index: 1;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -0.5px;
}

.brand-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #e7a45b;
  color: #263536;
  font-size: 21px;
  font-weight: 800;
}

.visual-content {
  max-width: 520px;
  margin-bottom: 50px;
}

.eyebrow {
  display: block;
  margin-bottom: 18px;
  color: #79b7a8;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.visual-content h1 {
  margin: 0;
  font-size: clamp(36px, 4vw, 58px);
  line-height: 1.12;
  letter-spacing: -2px;
}

.visual-content p {
  max-width: 420px;
  margin-top: 24px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 15px;
  line-height: 1.8;
}

.visual-footer {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
}

/* Right form panel */
.form-panel {
  display: grid;
  place-items: center;
  padding: 48px 30px;
}

.form-container {
  width: 100%;
  max-width: 420px;
}

.mobile-brand {
  display: none;
  align-items: center;
  gap: 10px;
  margin-bottom: 55px;
  font-size: 20px;
  font-weight: 750;
}

.form-heading {
  margin-bottom: 38px;
}

.form-heading .eyebrow {
  color: #176b68;
  margin-bottom: 12px;
}

.form-heading h2 {
  margin: 0;
  font-size: 34px;
  letter-spacing: -1.2px;
}

.form-heading p {
  margin-top: 12px;
  color: #7c8987;
  font-size: 14px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 700;
}

.form-group input {
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 1px solid #dfe4dd;
  border-radius: 10px;
  outline: none;
  background: white;
  color: #263536;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus {
  border-color: #176b68;
  box-shadow: 0 0 0 3px rgba(23, 107, 104, 0.1);
}

.form-group input::placeholder {
  color: #a5aeaa;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label-row a,
.signup-link a,
.form-bottom a {
  color: #176b68;
  font-weight: 700;
  text-decoration: none;
}

.label-row a {
  font-size: 12px;
}

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-right: 65px;
}

.toggle-password {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #176b68;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.error-message {
  margin: 0 0 18px;
  color: #c44747;
  font-size: 13px;
}

.submit-button {
  width: 100%;
  height: 53px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: none;
  border-radius: 10px;
  background: #176b68;
  color: white;
  font-size: 14px;
  font-weight: 750;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.submit-button:hover:not(:disabled) {
  background: #125653;
  transform: translateY(-1px);
}

.submit-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.signup-link {
  margin-top: 28px;
  text-align: center;
  color: #7c8987;
  font-size: 13px;
}

.signup-link a {
  margin-left: 4px;
}

.form-bottom {
  margin-top: 65px;
  text-align: center;
  color: #929d98;
  font-size: 11px;
  line-height: 1.8;
}

.form-bottom a {
  font-size: inherit;
}

@media (max-width: 850px) {
  .login-page {
    grid-template-columns: 1fr;
  }

  .visual-panel {
    display: none;
  }

  .form-panel {
    min-height: 100vh;
    padding: 35px 24px;
  }

  .mobile-brand {
    display: flex;
  }
}

@media (max-width: 480px) {
  .form-heading h2 {
    font-size: 29px;
  }

  .form-bottom {
    margin-top: 45px;
  }
}
</style>
