<template>
  <span class="username-editor">
    <template v-if="!editing">
      <span class="username-display" :title="modelValue || 'Set a name'">
        {{ modelValue || 'Add your name' }}
      </span>
      <button class="btn-inline-edit" aria-label="Edit username" @click="startEdit">✎</button>
    </template>
    <template v-else>
      <input
        ref="inputRef"
        v-model="draft"
        type="text"
        class="username-input"
        maxlength="50"
        placeholder="Your name"
        @keydown.enter="save"
        @keydown.escape="cancel"
        @blur="save"
      />
    </template>
  </span>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' }
})
const emit = defineEmits(['update'])

const editing = ref(false)
const draft = ref('')
const inputRef = ref(null)

function startEdit() {
  draft.value = props.modelValue || ''
  editing.value = true
  nextTick(() => inputRef.value?.focus())
}

function save() {
  editing.value = false
  if (draft.value.trim() !== props.modelValue) {
    emit('update', draft.value.trim())
  }
}

function cancel() {
  editing.value = false
}
</script>
