<template>
  <nav class="app-nav">
    <template v-if="user">
      <span class="nav-greeting">
        Hey, <UsernameEditor
          :model-value="profile?.username || ''"
          @update="profileStore.updateUsername"
        />
      </span>
      <button class="btn btn-ghost" :disabled="userStore.loading" @click="handleSignOut">
        Sign out
      </button>
    </template>
  </nav>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user.js'
import { useProfileStore } from '../store/profile.js'
import UsernameEditor from './UsernameEditor.vue'

const router = useRouter()
const userStore = useUserStore()
const profileStore = useProfileStore()
const { user } = storeToRefs(userStore)
const { profile } = storeToRefs(profileStore)

async function handleSignOut() {
  await userStore.signOut()
  router.push({ name: 'auth' })
}
</script>
