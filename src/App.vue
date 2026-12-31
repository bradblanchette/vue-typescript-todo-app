<script setup lang="ts">
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import TodoChangeTheme from './components/TodoChangeTheme.vue'
</script>

<template>
  <div class="app">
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
        <TodoChangeTheme />
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.app main {
  flex: 1;
}
.app header .container h1 {
  margin-top: 2rem;
}
.app footer {
  margin-bottom: 2rem;
}
.app footer .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
