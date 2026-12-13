<template>
  <div class="dashboard">
    <AppHeader />

    <main class="dashboard-main">
      <div v-if="error" class="task-error">{{ error }}</div>

      <NewTask />

      <div class="task-sections">
        <section class="task-section">
          <h2 class="section-title">
            To do
            <span class="section-count">{{ pendingTasks.length }}</span>
          </h2>

          <div v-if="loading && tasks.length === 0" class="task-loading">
            Loading your tasks…
          </div>
          <ul v-else-if="pendingTasks.length > 0" class="task-list">
            <TaskItem
              v-for="task in pendingTasks"
              :key="task.id"
              :task="task"
              @toggle="taskStore.toggleTask"
              @edit="taskStore.updateTaskTitle"
              @delete="taskStore.deleteTask"
            />
          </ul>
          <p v-else class="task-empty">
            Nothing here — enjoy the peace, or add something above.
          </p>
        </section>

        <section v-if="completedTasks.length > 0" class="task-section task-section--done">
          <h2 class="section-title">
            Done
            <span class="section-count">{{ completedTasks.length }}</span>
          </h2>
          <ul class="task-list">
            <TaskItem
              v-for="task in completedTasks"
              :key="task.id"
              :task="task"
              @toggle="taskStore.toggleTask"
              @edit="taskStore.updateTaskTitle"
              @delete="taskStore.deleteTask"
            />
          </ul>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '../store/task.js'
import AppHeader from '../components/AppHeader.vue'
import NewTask from '../components/NewTask.vue'
import TaskItem from '../components/TaskItem.vue'

const taskStore = useTaskStore()
const { tasks, pendingTasks, completedTasks, loading, error } = storeToRefs(taskStore)

onMounted(() => taskStore.fetchTasks())
</script>
