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
      editing: false,
      createdDate: new Date(),
    })
  }

  function deleteTodo(id: string) {
    todos.value = todos.value.filter((t) => t.id !== id)
  }

  function editTodo(id: string) {
    const todo = todos.value.find((t) => t.id === id)

    if (todo) {
      todo.editing = !todo.editing
    }
  }

  function updateTodo(id: string, content: string) {
    const todo = todos.value.find((t) => t.id === id)

    if (todo) {
      todo.content = content
    }
  }

  function completeTodoToggle(id: string) {
    const todo = todos.value.find((t) => t.id === id)

    if (todo) {
      todo.complete = !todo.complete
    }
  }

  return { todos, addTodo, deleteTodo, editTodo, updateTodo, completeTodoToggle }
})
