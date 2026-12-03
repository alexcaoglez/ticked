import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '../supabase.js'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref([])
  const loading = ref(false)
  const error = ref(null)

  const pendingTasks = computed(() => tasks.value.filter(t => !t.completed))
  const completedTasks = computed(() => tasks.value.filter(t => t.completed))

  async function fetchTasks() {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: true })
      if (err) throw err
      tasks.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addTask(title) {
    const trimmed = title.trim()
    if (!trimmed) return
    error.value = null
    try {
      // getSession() reads the JWT from localStorage — no server round-trip needed
      const { data: { session } } = await supabase.auth.getSession()
      const { error: err } = await supabase
        .from('tasks')
        .insert({ title: trimmed, user_id: session.user.id, completed: false })
      if (err) throw err
      await fetchTasks()
    } catch (err) {
      error.value = err.message
    }
  }

  async function updateTaskTitle(id, title) {
    const trimmed = title.trim()
    if (!trimmed) return
    error.value = null
    try {
      const { error: err } = await supabase
        .from('tasks')
        .update({ title: trimmed })
        .eq('id', id)
      if (err) throw err
      await fetchTasks()
    } catch (err) {
      error.value = err.message
    }
  }

  async function toggleTask(id, completed) {
    error.value = null
    try {
      const { error: err } = await supabase
        .from('tasks')
        .update({ completed: !completed })
        .eq('id', id)
      if (err) throw err
      await fetchTasks()
    } catch (err) {
      error.value = err.message
    }
  }

  async function deleteTask(id) {
    error.value = null
    try {
      const { error: err } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)
      if (err) throw err
      await fetchTasks()
    } catch (err) {
      error.value = err.message
    }
  }

  return {
    tasks,
    loading,
    error,
    pendingTasks,
    completedTasks,
    fetchTasks,
    addTask,
    updateTaskTitle,
    toggleTask,
    deleteTask
  }
})
