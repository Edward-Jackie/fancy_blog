---
title: 深入 anime.js v4 的滚动驱动动画
date: 2026-05-20
excerpt: v4 的 onScroll 把动画进度绑定到滚动位置，让"滚动即叙事"成为可能。
cover: /images/post-anime.svg
---

## 从触发到绑定

过去我们用 IntersectionObserver 触发动画，本质是"进入视口就播放"。
anime.js v4 的 `onScroll` 更进一步——它把动画进度直接绑定到滚动位置。

```ts
animate('.title', {
  scale: [1, 1.4],
  autoplay: onScroll({ sync: true }),
})
```

> sync: true 时，滚动到哪，动画就播到哪。

这就是电影感视差的技术底座。
