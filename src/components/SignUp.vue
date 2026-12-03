<template>
  <form class="auth-form" novalidate @submit.prevent="handleSubmit">
    <h2 class="auth-form-title">Create account</h2>

    <div class="field">
      <label for="signup-email">Email</label>
      <input
        id="signup-email"
        v-model="email"
        type="email"
        placeholder="you@example.com"
        autocomplete="email"
        required
      />
      <span v-if="fieldErrors.email" class="field-error">{{ fieldErrors.email }}</span>
    </div>

    <div class="field">
      <label for="signup-password">Password</label>
      <input
        id="signup-password"
        v-model="password"
        type="password"
        placeholder="At least 6 characters"
        autocomplete="new-password"
        required
      />
      <span v-if="fieldErrors.password" class="field-error">{{ fieldErrors.password }}</span>
    </div>

    <div class="field">
      <label for="signup-confirm">Confirm password</label>
      <input
        id="signup-confirm"
        v-model="confirmPassword"
        type="password"
        placeholder="Same again"
        autocomplete="new-password"
        required
      />
      <span v-if="fieldErrors.confirmPassword" class="field-error">{{ fieldErrors.confirmPassword }}</span>
    </div>

    <div v-if="storeError" class="auth-error">{{ storeError }}</div>

    <div v-if="successMessage" class="auth-success">{{ successMessage }}</div>

    <button type="submit" class="btn btn-primary btn-full" :disabled="userStore.loading">
      {{ userStore.loading ? 'Creating account…' : 'Sign up' }}
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../store/user.js'
import { storeToRefs } from 'pinia'
import { EMAIL_RE } from '../utils/validation.js'

const userStore = useUserStore()
const { error: storeError } = storeToRefs(userStore)

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const fieldErrors = ref({})
const successMessage = ref('')

function validate() {
  const errors = {}
  if (!EMAIL_RE.test(email.value)) {
    errors.email = 'Enter a valid email address.'
  }
  if (password.value.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  if (password.value !== confirmPassword.value) {
    errors.confirmPassword = 'Passwords don\'t match.'
  }
  fieldErrors.value = errors
  return Object.keys(errors).length === 0
}

async function handleSubmit() {
  successMessage.value = ''
  if (!validate()) return
  try {
    await userStore.signUp(email.value, password.value)
    successMessage.value = 'Almost there — check your inbox to confirm your email, then come back and sign in.'
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
  } catch {
    // signUp sets storeError on failure
  }
}
</script>
