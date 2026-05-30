import type { Directive } from 'vue'
import { reveal } from '@/composables/useScrollReveal'

interface RevealBinding {
  y?: number
  delay?: number
  stagger?: number
}

// 用法：<div v-reveal>  或  <ul v-reveal="{ stagger: 80 }">
export const vReveal: Directive<HTMLElement, RevealBinding | undefined> = {
  mounted(el, binding) {
    reveal(el, binding.value ?? {})
  },
}
