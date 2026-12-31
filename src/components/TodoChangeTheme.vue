<script setup lang="ts">
import { watchEffect } from 'vue'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', store.theme)
})
</script>

<template>
  <button class="outline" @click="store.toggleTheme">
    <i class="fa-solid fa-moon fa-fw" v-if="store.theme === 'light'"></i>
    <i class="fa-solid fa-sun fa-fw" v-else></i>
  </button>
</template>

<style scoped></style>
