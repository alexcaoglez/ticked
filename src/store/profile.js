import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../supabase.js'

export const useProfileStore = defineStore('profile', () => {
  const profile = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchProfile() {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('profiles')
        .select('*')
        .single()
      if (err) throw err
      profile.value = data
    } catch (err) {
      // .single() throws if no row exists yet — not a real error on first load
      if (err.code !== 'PGRST116') error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function updateUsername(username) {
    const trimmed = username.trim()
    error.value = null
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const { error: err } = await supabase
        .from('profiles')
        .update({ username: trimmed || null })
        .eq('id', session.user.id)
      if (err) throw err
      await fetchProfile()
    } catch (err) {
      error.value = err.message
    }
  }

  function clearProfile() {
    profile.value = null
  }

  return { profile, loading, error, fetchProfile, updateUsername, clearProfile }
})
