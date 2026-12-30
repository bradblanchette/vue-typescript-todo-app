import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', () => {
  const showCompleted = ref(false)

  function toggleShowCompleted() {
    showCompleted.value = !showCompleted.value
  }

  return { showCompleted, toggleShowCompleted }
})
