<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { animate, stagger, onScroll } from 'animejs'
import { prefersReducedMotion } from '@/composables/useReducedMotion'

const props = withDefaults(
  defineProps<{ text: string; tag?: string; delay?: number }>(),
  { tag: 'p', delay: 0 },
)
const root = ref<HTMLElement>()
const words = computed(() => props.text.split(/(\s+)/))  // 保留空格

onMounted(() => {
  if (!root.value) return
  const spans = root.value.querySelectorAll('.word > span')
  if (prefersReducedMotion()) {
    animate(spans, { opacity: [0, 1], duration: 1 })
    return
  }
  animate(spans, {
    y: ['110%', '0%'],
    opacity: [0, 1],
    ease: 'outExpo',
    duration: 1000,
    delay: stagger(40, { start: props.delay }),
    autoplay: onScroll({ target: root.value, enter: 'bottom-=60 top', repeat: false }),
  })
})
</script>

<template>
  <component :is="props.tag" ref="root" class="reveal-text">
    <span v-for="(w, i) in words" :key="i" class="word"><span>{{ w }}</span></span>
  </component>
</template>

<style scoped>
.reveal-text { overflow: hidden; }
.word { display: inline-block; overflow: hidden; vertical-align: top; }
.word > span { display: inline-block; will-change: transform; white-space: pre; }
</style>
