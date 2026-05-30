<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { animate, onScroll } from 'animejs'
import { prefersReducedMotion } from '@/composables/useReducedMotion'

const hero = ref<HTMLElement>()
const title = ref<HTMLElement>()

onMounted(() => {
  if (!hero.value || !title.value || prefersReducedMotion()) return
  animate(title.value, {
    scale: [1, 1.5],
    opacity: [1, 0],
    ease: 'linear',
    autoplay: onScroll({ target: hero.value, enter: 'top top', leave: 'bottom top', sync: true }),
  })
})
</script>

<template>
  <section ref="hero" class="hero">
    <div class="bg" />
    <div ref="title" class="title">
      <h1>Jack</h1>
      <p>设计 · 代码 · 一切之间</p>
    </div>
    <div class="scroll-hint">向下滚动 ↓</div>
  </section>
</template>

<style scoped>
.hero {
  position: relative; height: 100vh;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  overflow: hidden;
}
.bg {
  position: absolute; inset: 0; z-index: -1;
  background:
    radial-gradient(circle at 50% 40%, rgba(232,192,125,0.12), transparent 60%),
    var(--bg-0);
}
.title { text-align: center; will-change: transform, opacity; }
.title h1 { font-size: var(--fs-hero); letter-spacing: -0.02em; }
.title p { margin-top: var(--sp-2); color: var(--fg-1); letter-spacing: 0.3em; text-transform: uppercase; font-size: var(--fs-small); }
.scroll-hint {
  position: absolute; bottom: var(--sp-3); color: var(--fg-2);
  font-size: var(--fs-small); letter-spacing: 0.2em; animation: bob 2s var(--ease-inout) infinite;
}
@keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
</style>
