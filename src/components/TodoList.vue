<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '@/stores/todos'
import { useSettingsStore } from '@/stores/settings'
import TodoItem from './TodoItem.vue'
import TodoCompletedFilter from './TodoCompletedFilter.vue'

const todoStore = useTodoStore()
const settingsStore = useSettingsStore()

const todos = computed(() =>
  todoStore.todos.filter((todo) => todo.complete === settingsStore.showCompleted),
)
</script>

<template>
  <div class="list-controls-container">
    <TodoCompletedFilter v-if="todoStore.todos.length > 0" />
  </div>
  <ul>
    <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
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
