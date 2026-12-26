<script setup lang="ts">
import { useTemplateRef } from 'vue'
import type { Todo } from '@/types/todo'
import { useTodoStore } from '@/stores/todos'

const store = useTodoStore()
const contentInput = useTemplateRef('content-input')

const props = defineProps<{
  todo: Todo
}>()

function submit() {
  const content = contentInput.value?.value.trim()

  if (content) {
    store.updateTodo(props.todo.id, content)
    store.editTodo(props.todo.id)
  }
}
</script>

<template>
  <form @submit.prevent="submit">
    <fieldset role="group">
      <input ref="content-input" :value="todo.content" type="text" />
      <button><i class="fa-solid fa-check fa-fw"></i></button>
      <button @click="store.editTodo(todo.id)"><i class="fa-solid fa-xmark fa-fw"></i></button>
    </fieldset>
  </form>
</template>

<style scoped>
fieldset {
  margin-bottom: 0;
  border: 1px solid var(--pico-form-element-border-color);
}
input {
  border: none;
}
button {
  padding-inline: 0.5rem;
  background: var(--pico-form-element-background-color);
  border: none;
  color: var(--pico-primary);
}
[role='group']:has(input:not([type='submit'], [type='button']):focus, select:focus) button {
  box-shadow: none;
}
input:not(
    [type='submit'],
    [type='button'],
    [type='reset'],
    [type='checkbox'],
    [type='radio'],
    [readonly]
  ):is(:active, :focus) {
  background: var(--pico-form-element-background-color);
}
[role='group']:has(input:not([type='submit'], [type='button']):focus, select:focus) {
  box-shadow: 0 0 0 var(--pico-outline-width) var(--pico-form-element-focus-color);
}
input:not(
    [type='submit'],
    [type='button'],
    [type='reset'],
    [type='range'],
    [type='file'],
    [readonly]
  ):focus {
  box-shadow: none;
}
form {
  flex: 1;
  min-width: 0;
  margin-right: 0.5rem;
}
</style>
