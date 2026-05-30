<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition name="cine" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<style scoped>
.cine-enter-active, .cine-leave-active {
  transition: opacity var(--dur-base) var(--ease-inout),
              transform var(--dur-base) var(--ease-inout),
              filter var(--dur-base) var(--ease-inout);
}
.cine-enter-from { opacity: 0; transform: translateY(40px); filter: blur(10px); }
.cine-leave-to { opacity: 0; transform: translateY(-20px); filter: blur(10px); }
</style>
