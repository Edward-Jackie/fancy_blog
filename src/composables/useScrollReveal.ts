import { animate, stagger, onScroll } from 'animejs'
import { prefersReducedMotion } from './useReducedMotion'

interface RevealOptions {
  y?: number // 起始位移
  delay?: number // 起始延迟(ms)
  stagger?: number // 子元素错落(ms)
  duration?: number
}

// 用 onScroll 但不 sync —— 进入视口播放一次（repeat: false）。
// 注意：anime.js v4.4.1 没有 `once` 选项，"只触发一次" 用 `repeat: false`。
function onEnter(target: HTMLElement) {
  return onScroll({ target, enter: 'bottom-=80 top', repeat: false })
}

// 进入视口时，对元素（或其直接子元素）播放进场动画。
export function reveal(el: HTMLElement, opts: RevealOptions = {}) {
  const { y = 48, delay = 0, stagger: stg, duration = 900 } = opts
  const targets = stg ? Array.from(el.children) : el

  if (prefersReducedMotion()) {
    animate(targets, { opacity: [0, 1], duration: 1 })
    return
  }

  animate(targets, {
    y: [y, 0],
    opacity: [0, 1],
    filter: ['blur(8px)', 'blur(0px)'],
    ease: 'outExpo',
    duration,
    delay: stg ? stagger(stg, { start: delay }) : delay,
    autoplay: onEnter(el),
  })
}
