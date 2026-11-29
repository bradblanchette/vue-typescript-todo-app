<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todos'

const store = useTodoStore()
const content = ref('')

function submit() {
  if (content.value.trim().length > 0) {
    store.addTodo(content.value)
    content.value = ''
  }
}
</script>

<template>
  <form @submit.prevent="submit">
    <fieldset role="group">
      <input v-model="content" type="text" name="query" placeholder="Enter your todo..." />
      <button type="submit">Add</button>
    </fieldset>
  </form>
</template>

<style scoped></style>
