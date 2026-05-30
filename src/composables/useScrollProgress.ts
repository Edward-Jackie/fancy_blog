import { ref, onMounted, onUnmounted, type Ref } from 'vue'

// 返回 0→1 的页面滚动进度，用于阅读进度条等。
export function useScrollProgress(): Ref<number> {
  const progress = ref(0)
  const onScrollHandler = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? window.scrollY / max : 0
  }
  onMounted(() => {
    window.addEventListener('scroll', onScrollHandler, { passive: true })
    onScrollHandler()
  })
  onUnmounted(() => window.removeEventListener('scroll', onScrollHandler))
  return progress
}
