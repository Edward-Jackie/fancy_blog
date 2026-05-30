<script setup lang="ts">
import { useScrollProgress } from '@/composables/useScrollProgress'
const progress = useScrollProgress()
</script>

<template>
  <div class="bar" :style="{ transform: `scaleX(${progress})` }" />
</template>

<style scoped>
.bar {
  position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 200;
  background: var(--accent); transform-origin: left; transform: scaleX(0);
}
</style>
