<template>
  <form class="new-task-form" @submit.prevent="handleSubmit">
    <input
      v-model="title"
      type="text"
      class="new-task-input"
      placeholder="What needs doing?"
      maxlength="200"
      :disabled="loading"
    />
    <button type="submit" class="btn btn-primary" :disabled="!title.trim() || loading">
      Add
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '../store/task.js'

const taskStore = useTaskStore()
const { loading } = storeToRefs(taskStore)
const title = ref('')

async function handleSubmit() {
  await taskStore.addTask(title.value)
  title.value = ''
}
</script>
