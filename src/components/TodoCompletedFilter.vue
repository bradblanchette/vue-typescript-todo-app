<script setup lang="ts">
import type { Todo } from '@/types/todo'
import { useSettingsStore } from '@/stores/settings'

const store = useSettingsStore()
</script>

<template>
  <label>
    <input type="checkbox" id="showCompleted" name="showCompleted" v-model="store.showCompleted" />
    Show completed?
  </label>
</template>

<style scoped></style>
