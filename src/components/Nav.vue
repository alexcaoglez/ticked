<template>
  <nav class="app-nav">
    <span v-if="user" class="nav-email">{{ user.email }}</span>
    <button v-if="user" class="btn btn-ghost" :disabled="userStore.loading" @click="handleSignOut">
      Sign out
    </button>
  </nav>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user.js'

const router = useRouter()
const userStore = useUserStore()
const { user } = storeToRefs(userStore)

async function handleSignOut() {
  await userStore.signOut()
  router.push({ name: 'auth' })
}
</script>
