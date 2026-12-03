<template>
  <form class="auth-form" novalidate @submit.prevent="handleSubmit">
    <h2 class="auth-form-title">Welcome back</h2>

    <div class="field">
      <label for="signin-email">Email</label>
      <input
        id="signin-email"
        v-model="email"
        type="email"
        placeholder="you@example.com"
        autocomplete="email"
        required
      />
      <span v-if="fieldErrors.email" class="field-error">{{ fieldErrors.email }}</span>
    </div>

    <div class="field">
      <label for="signin-password">Password</label>
      <input
        id="signin-password"
        v-model="password"
        type="password"
        placeholder="Your password"
        autocomplete="current-password"
        required
      />
      <span v-if="fieldErrors.password" class="field-error">{{ fieldErrors.password }}</span>
    </div>

    <div v-if="storeError" class="auth-error">{{ storeError }}</div>

    <button type="submit" class="btn btn-primary btn-full" :disabled="userStore.loading">
      {{ userStore.loading ? 'Signing in…' : 'Sign in' }}
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user.js'
import { EMAIL_RE } from '../utils/validation.js'

const router = useRouter()
const userStore = useUserStore()
const { error: storeError } = storeToRefs(userStore)

const email = ref('')
const password = ref('')
const fieldErrors = ref({})

function validate() {
  const errors = {}
  if (!EMAIL_RE.test(email.value)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!password.value) {
    errors.password = 'Password is required.'
  }
  fieldErrors.value = errors
  return Object.keys(errors).length === 0
}

async function handleSubmit() {
  if (!validate()) return
  try {
    await userStore.signIn(email.value, password.value)
    router.push({ name: 'dashboard' })
  } catch {
    // signIn sets storeError; stay on the auth page
  }
}
</script>
