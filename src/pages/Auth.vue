<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-brand">
        <span class="auth-logo">✓</span>
        <h1 class="auth-brand-name">Ticked</h1>
        <p class="auth-tagline">Get things done, one tick at a time.</p>
      </div>

      <div class="auth-tabs">
        <button
          class="auth-tab"
          :class="{ 'auth-tab--active': activeTab === 'signin' }"
          @click="activeTab = 'signin'; clearErrors()"
        >
          Sign in
        </button>
        <button
          class="auth-tab"
          :class="{ 'auth-tab--active': activeTab === 'signup' }"
          @click="activeTab = 'signup'; clearErrors()"
        >
          Create account
        </button>
      </div>

      <SignIn v-if="activeTab === 'signin'" />
      <SignUp v-else />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../store/user.js'
import SignIn from '../components/SignIn.vue'
import SignUp from '../components/SignUp.vue'

const activeTab = ref('signin')
const userStore = useUserStore()

function clearErrors() {
  userStore.error = null
}
</script>
