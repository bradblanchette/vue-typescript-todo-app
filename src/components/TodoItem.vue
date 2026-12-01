<script setup lang="ts">
import type { Todo } from '@/types/todo'
import TodoDeleteButton from './TodoDeleteButton.vue'

const props = defineProps<{
  todo: Todo
}>()
</script>

<template>
  <li>
    <article>
      <span>{{ todo.content }}</span>
      <div>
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
</style>
