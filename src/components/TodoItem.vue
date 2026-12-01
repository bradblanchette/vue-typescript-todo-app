<script setup lang="ts">
import type { Todo } from '@/types/todo'

const props = defineProps<{
  todo: Todo
}>()
</script>

<template>
  <li>
    <article>
      <span>{{ todo.content }}</span>
    </article>
  </li>
</template>

<style scoped>
li {
  list-style: none;
}
</style>
