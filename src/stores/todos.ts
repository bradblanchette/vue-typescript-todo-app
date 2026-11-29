import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Todo } from '@/types/todo'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])

  function addTodo(content: string) {
    todos.value.push({
      id: crypto.randomUUID(),
      content: content,
      complete: false,
      createdDate: new Date(),
    })
  }

  return { todos, addTodo }
})
