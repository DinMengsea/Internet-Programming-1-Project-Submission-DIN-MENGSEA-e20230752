
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createUser } from '../api/users'

const router = useRouter()

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const error = ref('')
const success = ref('')
const loading = ref(false)

function getErrorMessage(err: unknown): string {
  if (!(err instanceof Error)) {
    return 'Something went wrong. Please try again.'
  }

  const separator = err.message.indexOf(' - ')

  if (separator !== -1) {
    const responseText = err.message.slice(separator + 3)

    try {
      const response = JSON.parse(responseText)

      if (Array.isArray(response.message)) {
        return response.message.join(' ')
      }

      if (typeof response.message === 'string') {
        return response.message
      }
    } catch {
      // Use the original error message.
    }
  }

  return err.message
}

async function handleSubmit() {
  error.value = ''
  success.value = ''

  // Check required fields
  if (
    !fullName.value.trim() ||
    !email.value.trim() ||
    !password.value ||
    !confirmPassword.value
  ) {
    error.value = 'Please fill in all fields.'
    return
  }

  // Check password length
  if (password.value.length < 8) {
    error.value = 'Password must contain at least 8 characters.'
    return
  }

  // Check password confirmation
  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match.'
    return
  }

  loading.value = true

  try {
    // Send registration data to the backend
    const newUser = await createUser({
      fullName: fullName.value.trim(),
      email: email.value.trim(),
      password: password.value,
    })

    success.value = `Welcome to ScholarTrack, ${newUser.fullName}! Your account has been created successfully.`

    // Redirect to Explore after successful registration
    await router.push('/explore')

  } catch (err) {
    error.value = getErrorMessage(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="signup-page">
    <section class="signup-visual">
      <div class="visual-overlay"></div>

      <div class="visual-content">
        <RouterLink to="/login" class="brand">
          <span class="brand-icon">S</span>
          ScholarTrack
        </RouterLink>

        <div class="visual-message">
          <span class="eyebrow">YOUR JOURNEY STARTS HERE</span>

          <h1>Great opportunities begin with a single step.</h1>

          <p>
            Discover scholarships, explore possibilities, and
            build the future you've always imagined.
          </p>
        </div>

        <p class="visual-footer">
          Empowering students to reach further.
        </p>
      </div>
    </section>

    <section class="signup-form-section">
      <div class="form-container">
        <RouterLink to="/login" class="mobile-brand">
          <span class="brand-icon">S</span>
          ScholarTrack
        </RouterLink>

        <div class="form-heading">
          <span class="section-label">CREATE YOUR ACCOUNT</span>

          <h2>Join ScholarTrack</h2>

          <p>Start discovering opportunities for your future.</p>
        </div>

        <form @submit.prevent="handleSubmit">
          <!-- Full name -->
          <div class="form-group">
            <label for="fullName">Full name</label>

            <input
              id="fullName"
              v-model="fullName"
              type="text"
              placeholder="Enter your full name"
              autocomplete="name"
              :disabled="loading"
            />
          </div>

          <!-- Email -->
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

          <!-- Password -->
          <div class="form-group">
            <label for="password">Password</label>

            <div class="password-wrapper">
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="At least 8 characters"
                autocomplete="new-password"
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

          <!-- Confirm password -->
          <div class="form-group">
            <label for="confirmPassword">Confirm password</label>

            <div class="password-wrapper">
              <input
                id="confirmPassword"
                v-model="confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                placeholder="Re-enter your password"
                autocomplete="new-password"
                :disabled="loading"
              />

              <button
                type="button"
                class="toggle-password"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                {{ showConfirmPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
          </div>

          <!-- Error message -->
          <p v-if="error" class="message error-message" role="alert">
            {{ error }}
          </p>

          <!-- Success message -->
          <p v-if="success" class="message success-message">
            {{ success }}
          </p>

          <!-- Submit button -->
          <button
            type="submit"
            class="submit-button"
            :disabled="loading"
          >
            {{ loading ? 'Creating Account...' : 'Create Account' }}

            <span v-if="!loading">→</span>
          </button>
        </form>

        <p class="terms">
          By creating an account, you agree to use ScholarTrack
          responsibly.
        </p>

        <!-- Navigate to login -->
        <p class="back-link">
          Already have an account?
          <RouterLink to="/login">Login</RouterLink>
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.signup-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #f5f5ef;
  color: #263536;
}

/* Left visual panel */
.signup-visual {
  position: relative;
  min-height: 100vh;
  background:
    linear-gradient(
      135deg,
      rgba(23, 107, 104, 0.88),
      rgba(38, 53, 54, 0.83)
    ),
    url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85')
    center / cover;
  color: white;
  display: flex;
  align-items: center;
  padding: 55px 10%;
}

.visual-content {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 80vh;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  text-decoration: none;
  font-size: 23px;
  font-weight: 750;
}

.brand-icon {
  width: 38px;
  height: 38px;
  background: #e7a45b;
  color: #263536;
  display: grid;
  place-items: center;
  border-radius: 9px;
  font-weight: 800;
}

.visual-message {
  max-width: 500px;
}

.eyebrow,
.section-label {
  color: #e7a45b;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.visual-message h1 {
  font-size: clamp(36px, 4vw, 54px);
  line-height: 1.17;
  margin: 20px 0;
}

.visual-message p {
  color: rgba(255, 255, 255, 0.85);
  font-size: 16px;
  line-height: 1.9;
}

.visual-footer {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

/* Right form panel */
.signup-form-section {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 55px 8%;
}

.form-container {
  width: 100%;
  max-width: 440px;
}

.form-heading {
  margin-bottom: 32px;
}

.section-label {
  color: #176b68;
}

.form-heading h2 {
  font-size: 34px;
  margin: 13px 0 8px;
  color: #263536;
}

.form-heading p {
  color: #75817f;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 9px;
  font-size: 13px;
  font-weight: 700;
}

.form-group input {
  width: 100%;
  height: 49px;
  padding: 0 14px;
  border: 1px solid #dce3dc;
  border-radius: 6px;
  background: white;
  color: #263536;
  outline: none;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus {
  border-color: #176b68;
  box-shadow: 0 0 0 3px rgba(23, 107, 104, 0.1);
}

.form-group input::placeholder {
  color: #a4afaa;
}

.form-group input:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-right: 65px;
}

.toggle-password {
  position: absolute;
  right: 13px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: #176b68;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.submit-button {
  width: 100%;
  height: 51px;
  margin-top: 10px;
  padding: 0 20px;
  border: none;
  border-radius: 6px;
  background: #176b68;
  color: white;
  font-size: 14px;
  font-weight: 750;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: 0.25s ease;
}

.submit-button:hover:not(:disabled) {
  background: #125754;
  transform: translateY(-2px);
}

.submit-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
}

.submit-button span {
  color: #e7a45b;
  font-size: 20px;
}

.message {
  font-size: 13px;
  line-height: 1.5;
  margin: 12px 0;
}

.error-message {
  color: #bd413b;
}

.success-message {
  color: #176b68;
}

.terms {
  margin-top: 23px;
  color: #8b9691;
  text-align: center;
  font-size: 11px;
  line-height: 1.7;
}

/* Login navigation link */
.back-link {
  margin-top: 24px;
  text-align: center;
  color: #8b9691;
  font-size: 13px;
}

.back-link a {
  color: #176b68;
  font-weight: 700;
  text-decoration: none;
}

.back-link a:hover {
  color: #e7a45b;
}

.mobile-brand {
  display: none;
}

@media (max-width: 850px) {
  .signup-page {
    grid-template-columns: 1fr;
  }

  .signup-visual {
    display: none;
  }

  .signup-form-section {
    padding: 45px 7%;
  }

  .mobile-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 45px;
    color: #263536;
    font-size: 21px;
    font-weight: 750;
    text-decoration: none;
  }
}
</style>
