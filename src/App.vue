<script setup lang="ts">
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
</script>

<template>
  <header>
    <div class="container">
      <h1>Todo App</h1>
      <TodoInput />
    </div>
  </header>
  <main>
    <div class="container">
      <TodoList />
    </div>
  </main>
  <footer>
    <div class="container">
      <small>Created by Brad Blanchette &copy; {{ new Date().getFullYear() }}</small>
    </div>
  </footer>
</template>

<style scoped>
header .container h1 {
  margin-top: 1rem;
}
</style>
