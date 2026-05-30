<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { parallax } from '@/composables/useParallax'

const props = withDefaults(defineProps<{ src: string; alt?: string; depth?: number }>(), {
  alt: '',
  depth: 80,
})
const wrap = ref<HTMLElement>()
const img = ref<HTMLImageElement>()
const loaded = ref(false)

onMounted(() => {
  if (img.value && wrap.value) parallax(img.value, props.depth, wrap.value)
})
</script>

<template>
  <div ref="wrap" class="cine">
    <img
      ref="img"
      :src="props.src"
      :alt="props.alt"
      :class="{ loaded }"
      @load="loaded = true"
    />
  </div>
</template>

<style scoped>
.cine {
  position: relative;
  overflow: hidden;
  background: var(--bg-1);
}
.cine img {
  width: 100%;
  height: 120%;            /* 多出的高度供视差位移 */
  object-fit: cover;
  opacity: 0;
  transform: scale(1.05);
  transition: opacity var(--dur-slow) var(--ease-out),
              transform var(--dur-slow) var(--ease-out);
}
.cine img.loaded { opacity: 1; transform: scale(1); }
</style>
