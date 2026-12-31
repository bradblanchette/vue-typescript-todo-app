import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Theme } from '@/types/settings'

export const useSettingsStore = defineStore('settings', () => {
  const showCompleted = ref(false)
  const theme = ref<Theme>('light')

  function toggleShowCompleted() {
    showCompleted.value = !showCompleted.value
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return { showCompleted, toggleShowCompleted, theme, toggleTheme }
})
