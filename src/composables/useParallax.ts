import { animate, onScroll } from 'animejs'
import { prefersReducedMotion } from './useReducedMotion'

// 把元素的纵向位移绑定到其所在区块的滚动进度，形成多层视差。
// depth 越大，移动越多（负值向上，正值向下）。
export function parallax(el: HTMLElement, depth = 80, container?: HTMLElement) {
  if (prefersReducedMotion()) return
  animate(el, {
    y: [-depth, depth],
    ease: 'linear',
    autoplay: onScroll({
      target: container ?? el,
      enter: 'top bottom',
      leave: 'bottom top',
      sync: true,
    }),
  })
}
