<script setup lang="ts">
import type { Todo } from '@/types/todo'
import { useTodoStore } from '@/stores/todos'

const store = useTodoStore()

const props = defineProps<{
  todo: Todo
}>()
</script>

<template>
  <button class="outline" @click="store.completeTodoToggle(todo.id)">
    <i class="fa-solid fa-check fa-fw" v-if="!todo.complete"></i>
    <i class="fa-solid fa-xmark fa-fw" v-else></i>
  </button>
</template>

<style scoped></style>
