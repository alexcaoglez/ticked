import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../supabase.js'
import { useProfileStore } from './profile.js'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Verify the session against the server on mount so a revoked token doesn't
  // keep someone logged in. We fetch the profile in parallel since both are
  // needed to render the header.
  async function fetchUser() {
    const profileStore = useProfileStore()
    const [{ data, error: err }] = await Promise.all([
      supabase.auth.getUser(),
      profileStore.fetchProfile()
    ])
    if (err || !data.user) {
      user.value = null
    } else {
      user.value = data.user
    }
  }

  async function signUp(email, password) {
    loading.value = true
    error.value = null
    try {
      const { error: err } = await supabase.auth.signUp({ email, password })
      if (err) throw err
      // Don't fetchUser here — email isn't confirmed yet so getUser() returns null.
    } catch (err) {
      error.value = formatAuthError(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function signIn(email, password) {
    loading.value = true
    error.value = null
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password })
      if (err) throw err
      await fetchUser()
    } catch (err) {
      error.value = formatAuthError(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function signOut() {
    loading.value = true
    error.value = null
    try {
      const profileStore = useProfileStore()
      const { error: err } = await supabase.auth.signOut()
      if (err) throw err
      user.value = null
      profileStore.clearProfile()
    } catch (err) {
      error.value = formatAuthError(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  function formatAuthError(err) {
    const msg = err?.message || ''
    if (msg.toLowerCase().includes('email not confirmed')) {
      return 'You need to confirm your email before signing in. Check your inbox (and spam folder).'
    }
    if (msg.toLowerCase().includes('invalid login credentials')) {
      return 'Wrong email or password. Give it another try.'
    }
    if (msg.toLowerCase().includes('user already registered')) {
      return 'There\'s already an account with that email. Try signing in instead.'
    }
    if (msg.toLowerCase().includes('password should be')) {
      return 'Your password needs to be at least 6 characters.'
    }
    if (msg.toLowerCase().includes('unable to validate email')) {
      return 'That doesn\'t look like a valid email address.'
    }
    return msg || 'Something went wrong. Please try again.'
  }

  return { user, loading, error, fetchUser, signUp, signIn, signOut }
})
