<template>
  <li class="task-item" :class="{ 'task-item--done': task.completed }">
    <input
      type="checkbox"
      class="task-checkbox"
      :checked="task.completed"
      :aria-label="task.completed ? `Mark '${task.title}' as pending` : `Mark '${task.title}' as done`"
      @change="taskStore.toggleTask(task.id, task.completed)"
    />

    <!-- Edit mode: inline input replacing the title -->
    <input
      v-if="isEditing"
      ref="editInputRef"
      v-model="editValue"
      type="text"
      class="task-edit-input"
      maxlength="200"
      @keydown.enter="saveEdit"
      @keydown.escape="cancelEdit"
      @blur="saveEdit"
    />
    <span v-else class="task-title">{{ task.title }}</span>

    <div class="task-actions">
      <button
        v-if="!isEditing"
        class="btn-icon"
        aria-label="Edit task"
        :disabled="task.completed"
        @click="startEdit"
      >
        ✎
      </button>
      <button
        v-if="isEditing"
        class="btn-icon btn-icon--save"
        aria-label="Save changes"
        @click="saveEdit"
      >
        ✓
      </button>
      <button
        class="btn-icon btn-icon--delete"
        aria-label="Delete task"
        @click="taskStore.deleteTask(task.id)"
      >
        ✕
      </button>
    </div>
  </li>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { useTaskStore } from '../store/task.js'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const taskStore = useTaskStore()

const isEditing = ref(false)
const editValue = ref('')
const editInputRef = ref(null)

function startEdit() {
  editValue.value = props.task.title
  isEditing.value = true
  nextTick(() => editInputRef.value?.focus())
}

function cancelEdit() {
  isEditing.value = false
}

async function saveEdit() {
  if (!editValue.value.trim()) {
    cancelEdit()
    return
  }
  isEditing.value = false
  if (editValue.value.trim() !== props.task.title) {
    await taskStore.updateTaskTitle(props.task.id, editValue.value)
  }
}
</script>
