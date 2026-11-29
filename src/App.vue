<script setup lang="ts">
import TodoInput from './components/TodoInput.vue'
</script>

<template>
  <header>
    <div class="container">
      <h1>Todo App</h1>
      <TodoInput />
    </div>
  </header>
  <main></main>
  <footer></footer>
</template>

<style scoped>
header .container h1 {
  margin-top: 1rem;
}
</style>
