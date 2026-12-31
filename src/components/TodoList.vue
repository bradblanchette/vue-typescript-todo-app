<script setup lang="ts">
import { useTodoStore } from '@/stores/todos'
import TodoItem from './TodoItem.vue'
import TodoCompletedFilter from './TodoCompletedFilter.vue'

const store = useTodoStore()
</script>

<template>
  <TodoCompletedFilter v-if="store.todos.some((todo) => todo.complete)" />
  <ul>
    <TodoItem v-for="todo in store.todos" :key="todo.id" :todo="todo" />
  </ul>
</template>

<style scoped>
ul {
  padding: 0;
}
</style>
