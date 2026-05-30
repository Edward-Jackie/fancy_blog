import { onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'
import { prefersReducedMotion } from './useReducedMotion'

// 在根组件调用一次。Lenis 使用原生 window 滚动，
// 因此 anime.js 的 onScroll 能正常监听滚动事件。
export function useLenis() {
  let lenis: Lenis | null = null
  let rafId = 0

  onMounted(() => {
    if (prefersReducedMotion()) return // 降级为浏览器原生滚动

    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3), // 与 --ease-out 呼应
      smoothWheel: true,
    })

    const raf = (time: number) => {
      lenis!.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
  })

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    lenis?.destroy()
    lenis = null
  })
}
