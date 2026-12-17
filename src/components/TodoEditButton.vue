<script setup lang="ts">
import type { Todo } from '@/types/todo'
import { useTodoStore } from '@/stores/todos'

const store = useTodoStore()

const props = defineProps<{
  todo: Todo
}>()
</script>

<template>
  <button class="outline" @click="store.editTodo(todo.id)">
    <i class="fa-solid fa-pencil fa-fw"></i>
  </button>
</template>

<style scoped></style>
