<script setup lang="ts">
import { useTodoStore } from '@/stores/todos'
import { useSettingsStore } from '@/stores/settings'
import TodoItem from './TodoItem.vue'
import TodoCompletedFilter from './TodoCompletedFilter.vue'

const todoStore = useTodoStore()
</script>

<template>
  <div class="list-controls-container">
    <TodoCompletedFilter v-if="todoStore.todos.some((todo) => todo.complete)" />
  </div>
  <ul>
    <TodoItem v-for="todo in todoStore.todos" :key="todo.id" :todo="todo" />
  </ul>
</template>

<style scoped>
ul {
  padding: 0;
}
.list-controls-container {
  height: 33.75px;
}
</style>
