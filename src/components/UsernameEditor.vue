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
  editing.value = true
  // Set draft and focus inside the same nextTick so the input is already
  // mounted when we write to it — assigning draft before editing=true means
  // the input doesn't exist yet and v-model can initialise from a stale ref.
  nextTick(() => {
    draft.value = props.modelValue || ''
    inputRef.value?.focus()
    inputRef.value?.select()
  })
}

function save() {
  const trimmed = draft.value.trim()
  editing.value = false
  // Only emit if there's something to save and it actually changed
  if (trimmed && trimmed !== props.modelValue) {
    emit('update', trimmed)
  }
}

function cancel() {
  editing.value = false
  // draft is intentionally not reset here — it gets overwritten on the next startEdit
}
</script>
