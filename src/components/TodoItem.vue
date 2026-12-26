<script setup lang="ts">
import type { Todo } from '@/types/todo'
import TodoDeleteButton from './TodoDeleteButton.vue'
import TodoEditButton from './TodoEditButton.vue'
import TodoCompleteButton from './TodoCompleteButton.vue'
import TodoEditInput from './TodoEditInput.vue'

const props = defineProps<{
  todo: Todo
}>()
</script>

<template>
  <li>
    <article>
        <span v-if="!todo.editing">{{ todo.content }}</span>
        <TodoEditInput v-else :todo="todo" />
      <div class="controls">
        <TodoCompleteButton :todo="todo" />
        <TodoEditButton :todo="todo" />
        <TodoDeleteButton :todo="todo" />
      </div>
    </article>
  </li>
</template>

<style scoped>
li {
  list-style: none;
}
article {
  display: flex;
  justify-content: space-between;
}
article .controls {
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
}
</style>
