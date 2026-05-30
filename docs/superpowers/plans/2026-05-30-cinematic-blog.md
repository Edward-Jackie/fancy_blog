# 电影沉浸风个人博客 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 用 Vue3 + TS + anime.js v4 + Lenis 构建一个电影沉浸风的纯前端个人博客（深色主题、视差滚动、戏剧化转场）。

**Architecture:** 动画逻辑收敛在 composables/directives，视图只声明效果。anime.js v4 原生 `onScroll` 绑定滚动进度，Lenis 提供惯性平滑滚动。文章用 Markdown + `import.meta.glob` 构建时加载。

**Tech Stack:** Vue 3、TypeScript、Vite、vue-router、anime.js v4、Lenis、markdown-it、vitest。

## 验证策略

本项目以视觉/动画为主。验证关口分两类：

- **逻辑层（content）**：写真实 vitest 单元测试。
- **视觉层（composables/组件/视图）**：以 `npm run type-check` 通过 + `npm run build` 成功 + 开发服务器目测为关口（计划里标注"目测检查点"）。

每个 Task 末尾提交一次。

## anime.js v4 API 速查（实现时严格按此）

```ts
import { animate, stagger, onScroll, utils } from 'animejs'

// 基础：属性 x/y/scale/rotate/opacity；缓动用 ease（非 easing）
animate('.el', { y: [40, 0], opacity: [0, 1], ease: 'outExpo', duration: 900 })

// 错落
animate('.cards > *', { y: [60, 0], opacity: [0, 1], delay: stagger(80), ease: 'outExpo' })

// 滚动驱动：autoplay 传 onScroll()
// sync: true   → 进度严格绑定滚动（视差/进度条）
// sync: 0.2    → 平滑追赶
// 省略 sync    → 进入视口时播放一次（进场揭示）
animate('.hero-title', {
  scale: [1, 1.4], opacity: [1, 0], ease: 'linear',
  autoplay: onScroll({ target: '.hero', enter: 'top top', leave: 'bottom top', sync: true })
})
```

---

### Task 1: 脚手架与依赖

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.ts`, `src/App.vue`, `src/env.d.ts`, `.gitignore`

- [ ] **Step 1: 创建 `.gitignore`**

```
node_modules
dist
*.local
.DS_Store
```

- [ ] **Step 2: 创建 `package.json`**

```json
{
  "name": "cinematic-blog",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc -b && vite build",
    "preview": "vite preview",
    "type-check": "vue-tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "animejs": "^4.0.0",
    "lenis": "^1.1.0",
    "markdown-it": "^14.1.0",
    "vue": "^3.5.0",
    "vue-router": "^4.4.0"
  },
  "devDependencies": {
    "@types/markdown-it": "^14.1.0",
    "@vitejs/plugin-vue": "^5.1.0",
    "typescript": "^5.6.0",
    "vite": "^5.4.0",
    "vitest": "^2.1.0",
    "vue-tsc": "^2.1.0"
  }
}
```

- [ ] **Step 3: 创建 `tsconfig.json` 和 `tsconfig.node.json`**

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "preserve",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "lib": ["ESNext", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["vite/client"],
    "paths": { "@/*": ["./src/*"] },
    "baseUrl": "."
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

`tsconfig.node.json`:
```json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "types": ["node"]
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 4: 创建 `vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // 让 posts/*.md 作为原始字符串可被 import.meta.glob 读取
  assetsInclude: ['**/*.md'],
})
```

- [ ] **Step 5: 创建 `src/env.d.ts`**

```ts
/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
```

- [ ] **Step 6: 创建 `index.html`**

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Jack — 设计与代码</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

- [ ] **Step 7: 创建占位 `src/App.vue` 和 `src/main.ts`**

`src/App.vue`:
```vue
<template>
  <div id="root">脚手架就绪</div>
</template>
```

`src/main.ts`:
```ts
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

- [ ] **Step 8: 安装依赖并验证**

Run: `npm install`
然后 Run: `npm run dev`（开发服务器应在 5173 启动，页面显示"脚手架就绪"）
然后 Ctrl-C，Run: `npm run type-check`
Expected: 类型检查无错误。

> 注意：anime.js v4 是较新版本。若 `npm install` 装到的实际版本导出名与本计划速查不符，以 `node_modules/animejs` 实际类型定义为准，并在使用处调整。

- [ ] **Step 9: 提交**

```bash
git add -A
git commit -m "chore: 初始化 Vite + Vue3 + TS 脚手架"
```

---

### Task 2: 设计令牌与全局样式

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/global.css`

- [ ] **Step 1: 创建 `src/styles/tokens.css`**

```css
:root {
  /* 深色色板 */
  --bg-0: #07080a;        /* 最深背景 */
  --bg-1: #0d0f13;        /* 卡片/分区背景 */
  --bg-2: #161a21;        /* 抬升表面 */
  --fg-0: #f4f5f7;        /* 主文字 */
  --fg-1: #9aa1ad;        /* 次要文字 */
  --fg-2: #5b626e;        /* 弱化文字 */
  --accent: #e8c07d;      /* 暖金强调色，电影感 */
  --line: rgba(255, 255, 255, 0.08);

  /* 字体 */
  --font-display: 'Georgia', 'Songti SC', serif;     /* 大标题，戏剧感 */
  --font-body: system-ui, -apple-system, 'PingFang SC', sans-serif;
  --font-mono: 'SF Mono', ui-monospace, monospace;

  /* 字号（流体） */
  --fs-hero: clamp(3rem, 10vw, 8rem);
  --fs-h1: clamp(2rem, 5vw, 3.5rem);
  --fs-h2: clamp(1.4rem, 3vw, 2rem);
  --fs-body: clamp(1rem, 1.4vw, 1.125rem);
  --fs-small: 0.875rem;

  /* 间距 */
  --sp-1: 0.5rem;  --sp-2: 1rem;  --sp-3: 2rem;
  --sp-4: 4rem;    --sp-5: 8rem;  --sp-6: 12rem;

  /* 动画节奏（全站统一，保证高级感） */
  --dur-fast: 0.4s;
  --dur-base: 0.7s;
  --dur-slow: 1.1s;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);     /* outExpo 近似，用于 CSS 过渡 */
  --ease-inout: cubic-bezier(0.65, 0, 0.35, 1);
}
```

- [ ] **Step 2: 创建 `src/styles/global.css`**

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: auto; }  /* 由 Lenis 接管平滑滚动 */

body {
  background: var(--bg-0);
  color: var(--fg-0);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }

h1, h2, h3 { font-family: var(--font-display); font-weight: 600; line-height: 1.1; }

::selection { background: var(--accent); color: var(--bg-0); }

/* 无障碍：尊重减弱动态偏好 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 3: 在 `src/main.ts` 引入样式**

```ts
import { createApp } from 'vue'
import App from './App.vue'
import './styles/tokens.css'
import './styles/global.css'

createApp(App).mount('#app')
```

- [ ] **Step 4: 目测检查点**

Run: `npm run dev`，确认背景变为深色、文字为浅色。

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: 设计令牌与全局深色样式"
```

---

### Task 3: 内容层 — 文章（Markdown）

**Files:**
- Create: `posts/anime-v4-deep-dive.md`, `posts/vue3-ts-setup.md`, `posts/on-cinematic-web.md`
- Create: `src/content/types.ts`, `src/content/posts.ts`
- Test: `src/content/posts.test.ts`

- [ ] **Step 1: 创建 3 篇示例文章**

`posts/anime-v4-deep-dive.md`:
```markdown
---
title: 深入 anime.js v4 的滚动驱动动画
date: 2026-05-20
excerpt: v4 的 onScroll 把动画进度绑定到滚动位置，让"滚动即叙事"成为可能。
cover: /images/post-anime.jpg
---

## 从触发到绑定

过去我们用 IntersectionObserver 触发动画，本质是"进入视口就播放"。
anime.js v4 的 `onScroll` 更进一步——它把动画进度直接绑定到滚动位置。

\`\`\`ts
animate('.title', {
  scale: [1, 1.4],
  autoplay: onScroll({ sync: true }),
})
\`\`\`

> sync: true 时，滚动到哪，动画就播到哪。

这就是电影感视差的技术底座。
```

`posts/vue3-ts-setup.md`:
```markdown
---
title: 我的 Vue3 + TypeScript 工程约定
date: 2026-05-10
excerpt: 把动画逻辑收敛进 composables，让视图只声明意图。
cover: /images/post-vue.jpg
---

## 关注点分离

视图组件不应该知道动画怎么实现，它只需要说"我要进场揭示"。

- composables 提供能力
- directives 提供声明式语法
- views 负责编排

这样每个单元都能被独立理解和替换。
```

`posts/on-cinematic-web.md`:
```markdown
---
title: 关于电影感网页
date: 2026-04-28
excerpt: 节奏，是业余与专业的分水岭。
cover: /images/post-cinematic.jpg
---

## 节奏即一切

劣质动画的破绽几乎总是节奏：时长随意、缓动不一致、什么都在动。

专业的做法是：建立一套缓动与时长令牌，全站只用它们。克制，比炫技更高级。
```

- [ ] **Step 2: 创建 `src/content/types.ts`**

```ts
export interface PostMeta {
  slug: string
  title: string
  date: string
  excerpt: string
  cover: string
}

export interface Post extends PostMeta {
  html: string  // 渲染后的正文 HTML
}
```

- [ ] **Step 3: 写失败测试 `src/content/posts.test.ts`**

```ts
import { describe, it, expect } from 'vitest'
import { parseFrontmatter } from './posts'

describe('parseFrontmatter', () => {
  it('从 markdown 原文解析出 frontmatter 和正文', () => {
    const raw = [
      '---',
      'title: 测试标题',
      'date: 2026-01-01',
      'excerpt: 一句话摘要',
      'cover: /images/x.jpg',
      '---',
      '',
      '## 正文标题',
      '内容',
    ].join('\n')

    const { meta, body } = parseFrontmatter(raw, 'my-slug')
    expect(meta.slug).toBe('my-slug')
    expect(meta.title).toBe('测试标题')
    expect(meta.date).toBe('2026-01-01')
    expect(meta.excerpt).toBe('一句话摘要')
    expect(meta.cover).toBe('/images/x.jpg')
    expect(body.trim().startsWith('## 正文标题')).toBe(true)
  })
})
```

- [ ] **Step 4: 运行测试确认失败**

Run: `npm test`
Expected: FAIL（`parseFrontmatter` 未定义）。

- [ ] **Step 5: 实现 `src/content/posts.ts`**

```ts
import MarkdownIt from 'markdown-it'
import type { Post, PostMeta } from './types'

const md = new MarkdownIt({ html: false, linkify: true, typographer: true })

/** 解析极简 frontmatter（key: value），返回元数据与正文 */
export function parseFrontmatter(
  raw: string,
  slug: string,
): { meta: PostMeta; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const fields: Record<string, string> = {}
  let body = raw
  if (match) {
    body = match[2]
    for (const line of match[1].split('\n')) {
      const idx = line.indexOf(':')
      if (idx === -1) continue
      const key = line.slice(0, idx).trim()
      const value = line.slice(idx + 1).trim()
      fields[key] = value
    }
  }
  return {
    meta: {
      slug,
      title: fields.title ?? slug,
      date: fields.date ?? '',
      excerpt: fields.excerpt ?? '',
      cover: fields.cover ?? '',
    },
    body,
  }
}

// 构建时加载 posts 目录下所有 markdown 原文
const modules = import.meta.glob('../../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}

const allPosts: Post[] = Object.entries(modules)
  .map(([path, raw]) => {
    const { meta, body } = parseFrontmatter(raw, slugFromPath(path))
    return { ...meta, html: md.render(body) }
  })
  .sort((a, b) => b.date.localeCompare(a.date))  // 新→旧

export function getPosts(): Post[] {
  return allPosts
}

export function getPost(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug)
}
```

- [ ] **Step 6: 运行测试确认通过**

Run: `npm test`
Expected: PASS。

- [ ] **Step 7: 提交**

```bash
git add -A
git commit -m "feat: 文章内容层（markdown 加载与 frontmatter 解析）"
```

---

### Task 4: 内容层 — 作品（占位数据）

**Files:**
- Create: `src/content/projects.ts`
- Test: `src/content/projects.test.ts`

- [ ] **Step 1: 写失败测试 `src/content/projects.test.ts`**

```ts
import { describe, it, expect } from 'vitest'
import { getProjects } from './projects'

describe('getProjects', () => {
  it('返回至少 3 个结构完整的占位项目', () => {
    const list = getProjects()
    expect(list.length).toBeGreaterThanOrEqual(3)
    for (const p of list) {
      expect(p.title).toBeTruthy()
      expect(p.description).toBeTruthy()
      expect(p.cover).toMatch(/^\//)
      expect(Array.isArray(p.tags)).toBe(true)
    }
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npm test`
Expected: FAIL（`getProjects` 未定义）。

- [ ] **Step 3: 实现 `src/content/projects.ts`**

```ts
export interface Project {
  title: string
  year: string
  description: string
  cover: string
  tags: string[]
  link?: string
}

// 占位虚构项目，便于后续替换为真实作品
const projects: Project[] = [
  {
    title: 'Aurora — 实时音频可视化',
    year: '2025',
    description: '基于 Web Audio 与 Canvas 的沉浸式音频可视化，声波驱动粒子流体。',
    cover: '/images/proj-aurora.jpg',
    tags: ['Canvas', 'Web Audio', '可视化'],
  },
  {
    title: 'Drift — 滚动叙事框架',
    year: '2024',
    description: '一个把长文转为电影感滚动叙事的轻量框架，逐段编排镜头。',
    cover: '/images/proj-drift.jpg',
    tags: ['TypeScript', 'anime.js', '叙事'],
  },
  {
    title: 'Monolith — 极简笔记应用',
    year: '2024',
    description: '本地优先、零干扰的写作环境，专注排版与节奏。',
    cover: '/images/proj-monolith.jpg',
    tags: ['Vue3', '本地优先', '产品'],
  },
  {
    title: 'Pulse — 部署监控面板',
    year: '2023',
    description: '为独立开发者打造的极简监控面板，实时脉冲式数据流。',
    cover: '/images/proj-pulse.jpg',
    tags: ['Dashboard', '实时', 'DX'],
  },
]

export function getProjects(): Project[] {
  return projects
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npm test`
Expected: PASS。

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: 作品占位数据"
```

---

### Task 5: Lenis 平滑滚动 + 减弱动态工具

**Files:**
- Create: `src/composables/useReducedMotion.ts`, `src/composables/useLenis.ts`

- [ ] **Step 1: 创建 `src/composables/useReducedMotion.ts`**

```ts
// 全局判断用户是否偏好减弱动态
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
```

- [ ] **Step 2: 创建 `src/composables/useLenis.ts`**

```ts
import { onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'
import { prefersReducedMotion } from './useReducedMotion'

// 在根组件调用一次。Lenis 使用原生 window 滚动，
// 因此 anime.js 的 onScroll 能正常监听滚动事件。
export function useLenis() {
  let lenis: Lenis | null = null
  let rafId = 0

  onMounted(() => {
    if (prefersReducedMotion()) return  // 降级为浏览器原生滚动

    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),  // 与 --ease-out 呼应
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
```

- [ ] **Step 3: 在 `src/App.vue` 挂载 Lenis（临时验证）**

```vue
<script setup lang="ts">
import { useLenis } from '@/composables/useLenis'
useLenis()
</script>

<template>
  <div style="height: 300vh; padding: 4rem">
    <h1 style="font-size: var(--fs-hero)">滚动测试</h1>
    <p style="margin-top: 250vh">底部</p>
  </div>
</template>
```

- [ ] **Step 4: 目测检查点**

Run: `npm run dev`，滚动页面应有惯性平滑效果（非生硬跳动）。
Run: `npm run type-check`，Expected: 无错误。

> 若 `lenis` 的默认导入报类型错误，确认包版本；v1 默认导出为 `Lenis` 类。

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: Lenis 平滑滚动与减弱动态工具"
```

---

### Task 6: 核心动画 composables 与 v-reveal 指令

**Files:**
- Create: `src/composables/useScrollReveal.ts`, `src/composables/useParallax.ts`, `src/composables/useScrollProgress.ts`
- Create: `src/directives/vReveal.ts`

- [ ] **Step 1: 创建 `src/composables/useScrollReveal.ts`**

```ts
import { animate, stagger } from 'animejs'
import { prefersReducedMotion } from './useReducedMotion'

interface RevealOptions {
  y?: number          // 起始位移
  delay?: number      // 起始延迟(ms)
  stagger?: number    // 子元素错落(ms)
  duration?: number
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

// 用 onScroll 但不 sync —— 进入视口播放一次
import { onScroll } from 'animejs'
function onEnter(target: HTMLElement) {
  return onScroll({ target, enter: 'bottom-=80 top', once: true })
}
```

> 实现注意：`once: true` 表示只触发一次。若实际 v4 选项名不同（如 `repeat: false`），以 node_modules 类型为准调整。

- [ ] **Step 2: 创建 `src/composables/useParallax.ts`**

```ts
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
```

- [ ] **Step 3: 创建 `src/composables/useScrollProgress.ts`**

```ts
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
```

- [ ] **Step 4: 创建 `src/directives/vReveal.ts`**

```ts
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
```

- [ ] **Step 5: 注册指令（`src/main.ts`）**

```ts
import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/vReveal'
import './styles/tokens.css'
import './styles/global.css'

createApp(App).directive('reveal', vReveal).mount('#app')
```

- [ ] **Step 6: 验证**

Run: `npm run type-check`
Expected: 无错误（若 anime.js 选项类型不符，按实际类型微调后再次运行至通过）。

- [ ] **Step 7: 提交**

```bash
git add -A
git commit -m "feat: 核心动画 composables 与 v-reveal 指令"
```

---

### Task 7: UI 组件（CinematicImage、RevealText）

**Files:**
- Create: `src/components/ui/CinematicImage.vue`, `src/components/ui/RevealText.vue`

- [ ] **Step 1: 创建 `src/components/ui/CinematicImage.vue`**

```vue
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
```

- [ ] **Step 2: 创建 `src/components/ui/RevealText.vue`**

逐词揭示，营造电影字幕感。

```vue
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
    autoplay: onScroll({ target: root.value, enter: 'bottom-=60 top', once: true }),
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
```

- [ ] **Step 3: 验证**

Run: `npm run type-check`
Expected: 无错误。

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "feat: CinematicImage 与 RevealText UI 组件"
```

---

### Task 8: 布局、路由与页面转场

**Files:**
- Create: `src/components/layout/AppNav.vue`, `src/components/layout/SiteFooter.vue`, `src/components/layout/PageTransition.vue`
- Create: `src/router/index.ts`
- Create: 占位视图 `src/views/HomeView.vue`, `BlogListView.vue`, `PostView.vue`, `AboutView.vue`, `ProjectsView.vue`
- Modify: `src/App.vue`, `src/main.ts`

- [ ] **Step 1: 创建 5 个占位视图**

每个文件内容（替换 NAME）：
```vue
<template><section style="min-height: 100vh; padding: var(--sp-5) var(--sp-3)"><h1>NAME</h1></section></template>
```
分别用 `Home` / `Blog` / `Post` / `About` / `Projects` 作为 NAME，文件名对应上面列表。

- [ ] **Step 2: 创建 `src/router/index.ts`**

```ts
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  { path: '/blog', name: 'blog', component: () => import('@/views/BlogListView.vue') },
  { path: '/blog/:slug', name: 'post', component: () => import('@/views/PostView.vue') },
  { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
  { path: '/projects', name: 'projects', component: () => import('@/views/ProjectsView.vue') },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }  // 路由切换回到顶部
  },
})
```

- [ ] **Step 3: 创建 `src/components/layout/AppNav.vue`**

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="nav">
    <RouterLink to="/" class="brand">Jack<span>.</span></RouterLink>
    <nav>
      <RouterLink to="/blog">文章</RouterLink>
      <RouterLink to="/projects">作品</RouterLink>
      <RouterLink to="/about">关于</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: var(--sp-2) var(--sp-3);
  mix-blend-mode: difference;  /* 在深浅区块上都可读 */
}
.brand { font-family: var(--font-display); font-size: 1.4rem; }
.brand span { color: var(--accent); }
nav { display: flex; gap: var(--sp-3); }
nav a { font-size: var(--fs-small); letter-spacing: 0.05em; opacity: 0.85; transition: opacity var(--dur-fast); }
nav a:hover, nav a.router-link-active { opacity: 1; }
</style>
```

- [ ] **Step 4: 创建 `src/components/layout/SiteFooter.vue`**

```vue
<template>
  <footer class="foot">
    <span>© 2026 Jack</span>
    <span>用 Vue3 · anime.js v4 打造</span>
  </footer>
</template>

<style scoped>
.foot {
  display: flex; justify-content: space-between;
  padding: var(--sp-3); border-top: 1px solid var(--line);
  color: var(--fg-2); font-size: var(--fs-small);
}
</style>
```

- [ ] **Step 5: 创建 `src/components/layout/PageTransition.vue`**

戏剧化的遮罩擦除转场，包裹 `<RouterView>`。

```vue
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
```

- [ ] **Step 6: 重写 `src/App.vue`**

```vue
<script setup lang="ts">
import { useLenis } from '@/composables/useLenis'
import AppNav from '@/components/layout/AppNav.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import PageTransition from '@/components/layout/PageTransition.vue'

useLenis()
</script>

<template>
  <AppNav />
  <main>
    <PageTransition />
  </main>
  <SiteFooter />
</template>
```

- [ ] **Step 7: 注册路由（`src/main.ts`）**

```ts
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { vReveal } from './directives/vReveal'
import './styles/tokens.css'
import './styles/global.css'

createApp(App).use(router).directive('reveal', vReveal).mount('#app')
```

- [ ] **Step 8: 目测检查点**

Run: `npm run dev`，确认：顶部导航存在、点击可在 5 个路由间切换、切换有淡入位移转场。
Run: `npm run type-check`，Expected: 无错误。

- [ ] **Step 9: 提交**

```bash
git add -A
git commit -m "feat: 布局、路由与戏剧化页面转场"
```

---

### Task 9: 首页 Hero（电影感开场）

**Files:**
- Modify: `src/views/HomeView.vue`
- Create: `src/components/hero/HeroIntro.vue`

- [ ] **Step 1: 创建 `src/components/hero/HeroIntro.vue`**

全屏 Hero：标题随滚动放大淡出（sync）、背景视差、滚动引导。

```vue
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
```

- [ ] **Step 2: 重写 `src/views/HomeView.vue`**

Hero + 最新文章预览（错落揭示）。

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroIntro from '@/components/hero/HeroIntro.vue'
import RevealText from '@/components/ui/RevealText.vue'
import { getPosts } from '@/content/posts'

const latest = getPosts().slice(0, 3)
</script>

<template>
  <HeroIntro />

  <section class="latest">
    <RevealText text="最新文章" tag="h2" />
    <ul class="list" v-reveal="{ stagger: 90 }">
      <li v-for="post in latest" :key="post.slug">
        <RouterLink :to="`/blog/${post.slug}`" class="row">
          <span class="date">{{ post.date }}</span>
          <span class="t">{{ post.title }}</span>
          <span class="arrow">→</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.latest { padding: var(--sp-5) var(--sp-3); max-width: 900px; margin: 0 auto; }
.latest h2 { font-size: var(--fs-h2); margin-bottom: var(--sp-3); color: var(--fg-1); }
.list { list-style: none; }
.row {
  display: grid; grid-template-columns: 7rem 1fr auto; align-items: baseline; gap: var(--sp-2);
  padding: var(--sp-3) 0; border-top: 1px solid var(--line);
  transition: padding-left var(--dur-base) var(--ease-out);
}
.row:hover { padding-left: var(--sp-2); }
.row:hover .arrow { color: var(--accent); transform: translateX(6px); }
.date { color: var(--fg-2); font-size: var(--fs-small); font-family: var(--font-mono); }
.t { font-size: var(--fs-h2); font-family: var(--font-display); }
.arrow { color: var(--fg-2); transition: color var(--dur-fast), transform var(--dur-fast) var(--ease-out); }
</style>
```

- [ ] **Step 3: 目测检查点**

Run: `npm run dev`，访问 `/`：Hero 满屏，向下滚动时标题放大淡出、背景轻微视差；继续滚动出现"最新文章"区，标题逐词揭示、列表错落进入。

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "feat: 首页 Hero 与最新文章预览"
```

---

### Task 10: 文章列表与详情页

**Files:**
- Modify: `src/views/BlogListView.vue`, `src/views/PostView.vue`
- Create: `src/components/ui/ReadingProgress.vue`

- [ ] **Step 1: 重写 `src/views/BlogListView.vue`**

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import RevealText from '@/components/ui/RevealText.vue'
import { getPosts } from '@/content/posts'

const posts = getPosts()
</script>

<template>
  <section class="wrap">
    <RevealText text="文章" tag="h1" class="page-title" />
    <ul class="grid" v-reveal="{ stagger: 100 }">
      <li v-for="post in posts" :key="post.slug">
        <RouterLink :to="`/blog/${post.slug}`" class="card">
          <span class="date">{{ post.date }}</span>
          <h3>{{ post.title }}</h3>
          <p>{{ post.excerpt }}</p>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.wrap { padding: var(--sp-5) var(--sp-3); max-width: 1100px; margin: 0 auto; }
.page-title { font-size: var(--fs-h1); margin-bottom: var(--sp-4); }
.grid { list-style: none; display: grid; gap: var(--sp-3); grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); }
.card {
  display: block; padding: var(--sp-3); height: 100%;
  background: var(--bg-1); border: 1px solid var(--line); border-radius: 4px;
  transition: transform var(--dur-base) var(--ease-out), border-color var(--dur-base);
}
.card:hover { transform: translateY(-6px); border-color: var(--accent); }
.card .date { font-family: var(--font-mono); font-size: var(--fs-small); color: var(--fg-2); }
.card h3 { font-size: var(--fs-h2); margin: var(--sp-1) 0; }
.card p { color: var(--fg-1); }
</style>
```

- [ ] **Step 2: 创建 `src/components/ui/ReadingProgress.vue`**

```vue
<script setup lang="ts">
import { useScrollProgress } from '@/composables/useScrollProgress'
const progress = useScrollProgress()
</script>

<template>
  <div class="bar" :style="{ transform: `scaleX(${progress})` }" />
</template>

<style scoped>
.bar {
  position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 200;
  background: var(--accent); transform-origin: left; transform: scaleX(0);
}
</style>
```

- [ ] **Step 3: 重写 `src/views/PostView.vue`**

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getPost } from '@/content/posts'
import CinematicImage from '@/components/ui/CinematicImage.vue'
import RevealText from '@/components/ui/RevealText.vue'
import ReadingProgress from '@/components/ui/ReadingProgress.vue'

const route = useRoute()
const post = computed(() => getPost(String(route.params.slug)))
</script>

<template>
  <article v-if="post" class="post">
    <ReadingProgress />
    <header class="cover">
      <CinematicImage :src="post.cover" :alt="post.title" :depth="60" />
      <div class="meta">
        <span class="date">{{ post.date }}</span>
        <RevealText :text="post.title" tag="h1" />
      </div>
    </header>
    <div class="body" v-html="post.html" />
    <RouterLink to="/blog" class="back">← 返回文章列表</RouterLink>
  </article>

  <section v-else class="missing">
    <p>文章不存在。</p>
    <RouterLink to="/blog">返回列表</RouterLink>
  </section>
</template>

<style scoped>
.cover { position: relative; height: 70vh; }
.cover :deep(.cine) { position: absolute; inset: 0; }
.cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 40%, var(--bg-0)); }
.meta { position: absolute; bottom: var(--sp-4); left: 0; right: 0; z-index: 2; padding: 0 var(--sp-3); max-width: 760px; margin: 0 auto; }
.meta .date { font-family: var(--font-mono); color: var(--accent); font-size: var(--fs-small); }
.meta h1 { font-size: var(--fs-h1); margin-top: var(--sp-1); }
.body { max-width: 720px; margin: var(--sp-5) auto; padding: 0 var(--sp-3); }
.body :deep(h2) { font-size: var(--fs-h2); margin: var(--sp-4) 0 var(--sp-2); }
.body :deep(p) { margin: var(--sp-2) 0; color: var(--fg-0); }
.body :deep(blockquote) { border-left: 2px solid var(--accent); padding-left: var(--sp-2); color: var(--fg-1); margin: var(--sp-3) 0; }
.body :deep(pre) { background: var(--bg-1); padding: var(--sp-2); border-radius: 4px; overflow-x: auto; font-family: var(--font-mono); font-size: var(--fs-small); }
.body :deep(code) { font-family: var(--font-mono); }
.back { display: inline-block; max-width: 720px; margin: 0 auto var(--sp-5); padding: 0 var(--sp-3); color: var(--fg-1); }
.missing { min-height: 60vh; display: grid; place-content: center; gap: var(--sp-2); text-align: center; }
</style>
```

- [ ] **Step 4: 目测检查点**

Run: `npm run dev`，访问 `/blog`：卡片网格错落进入、悬停上浮；点进一篇：封面大图视差、标题揭示、Markdown 正文（含代码块/引用）正确渲染、顶部阅读进度条随滚动增长。

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: 文章列表、详情页与阅读进度条"
```

---

### Task 11: 关于我页面（叙事滚动）

**Files:**
- Modify: `src/views/AboutView.vue`

- [ ] **Step 1: 重写 `src/views/AboutView.vue`**

```vue
<script setup lang="ts">
import RevealText from '@/components/ui/RevealText.vue'

const skills = ['Vue 3', 'TypeScript', 'anime.js', '动效设计', '排版', '产品']
</script>

<template>
  <section class="about">
    <div class="intro">
      <RevealText
        text="我是 Jack，一个在设计与工程之间游走的人。"
        tag="h1"
      />
      <RevealText
        text="我相信克制的动效、扎实的排版，以及代码里的节奏感。"
        tag="p"
        :delay="200"
      />
    </div>

    <div class="block" v-reveal>
      <h2>我做什么</h2>
      <p>构建有质感的前端体验——从滚动叙事到微交互，让界面拥有电影般的呼吸。</p>
    </div>

    <div class="block">
      <h2>技能</h2>
      <ul class="skills" v-reveal="{ stagger: 70 }">
        <li v-for="s in skills" :key="s">{{ s }}</li>
      </ul>
    </div>

    <div class="block" v-reveal>
      <h2>联系</h2>
      <p><a href="mailto:hello@example.com">hello@example.com</a></p>
    </div>
  </section>
</template>

<style scoped>
.about { max-width: 760px; margin: 0 auto; padding: var(--sp-6) var(--sp-3); }
.intro h1 { font-size: var(--fs-h1); }
.intro p { font-size: var(--fs-h2); color: var(--fg-1); margin-top: var(--sp-2); font-family: var(--font-display); }
.block { margin-top: var(--sp-5); }
.block h2 { font-size: var(--fs-small); text-transform: uppercase; letter-spacing: 0.2em; color: var(--fg-2); margin-bottom: var(--sp-2); }
.block p { font-size: var(--fs-h2); font-family: var(--font-display); line-height: 1.4; }
.skills { list-style: none; display: flex; flex-wrap: wrap; gap: var(--sp-2); }
.skills li { padding: var(--sp-1) var(--sp-2); border: 1px solid var(--line); border-radius: 999px; color: var(--fg-1); font-size: var(--fs-small); }
.block a { color: var(--accent); }
</style>
```

- [ ] **Step 2: 目测检查点**

Run: `npm run dev`，访问 `/about`：标题逐词揭示、各区块滚动进入、技能标签错落出现。

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "feat: 关于我叙事滚动页"
```

---

### Task 12: 作品展示页（画廊）

**Files:**
- Modify: `src/views/ProjectsView.vue`

- [ ] **Step 1: 重写 `src/views/ProjectsView.vue`**

```vue
<script setup lang="ts">
import RevealText from '@/components/ui/RevealText.vue'
import CinematicImage from '@/components/ui/CinematicImage.vue'
import { getProjects } from '@/content/projects'

const projects = getProjects()
</script>

<template>
  <section class="wrap">
    <RevealText text="作品" tag="h1" class="page-title" />
    <div class="gallery">
      <article v-for="(p, i) in projects" :key="p.title" class="proj" v-reveal>
        <div class="media"><CinematicImage :src="p.cover" :alt="p.title" :depth="50" /></div>
        <div class="info">
          <span class="idx">{{ String(i + 1).padStart(2, '0') }} · {{ p.year }}</span>
          <h3>{{ p.title }}</h3>
          <p>{{ p.description }}</p>
          <ul class="tags"><li v-for="t in p.tags" :key="t">{{ t }}</li></ul>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.wrap { padding: var(--sp-5) var(--sp-3); max-width: 1100px; margin: 0 auto; }
.page-title { font-size: var(--fs-h1); margin-bottom: var(--sp-4); }
.gallery { display: flex; flex-direction: column; gap: var(--sp-5); }
.proj { display: grid; grid-template-columns: 1.2fr 1fr; gap: var(--sp-3); align-items: center; }
.proj:nth-child(even) { grid-template-columns: 1fr 1.2fr; }
.proj:nth-child(even) .info { order: -1; }
.media { aspect-ratio: 4 / 3; border-radius: 4px; overflow: hidden; }
.idx { font-family: var(--font-mono); font-size: var(--fs-small); color: var(--accent); }
.info h3 { font-size: var(--fs-h2); margin: var(--sp-1) 0; }
.info p { color: var(--fg-1); }
.tags { list-style: none; display: flex; flex-wrap: wrap; gap: var(--sp-1); margin-top: var(--sp-2); }
.tags li { font-size: var(--fs-small); color: var(--fg-2); border: 1px solid var(--line); padding: 2px var(--sp-1); border-radius: 999px; }
@media (max-width: 720px) {
  .proj, .proj:nth-child(even) { grid-template-columns: 1fr; }
  .proj:nth-child(even) .info { order: 0; }
}
</style>
```

- [ ] **Step 2: 目测检查点**

Run: `npm run dev`，访问 `/projects`：项目左右交替布局、滚动进入、配图视差。

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "feat: 作品画廊展示页"
```

---

### Task 13: 占位图、响应式收尾与生产构建

**Files:**
- Create: `public/images/.gitkeep` 与占位图（或 README 说明）
- Modify: 视图中必要的移动端样式

- [ ] **Step 1: 处理占位图**

实际图片缺失时，CinematicImage 的容器背景 `--bg-1` 会兜底显示深色块，不影响布局。可选：放入任意占位 jpg 到 `public/images/`（文件名匹配 posts frontmatter 与 projects.ts 中的路径：`post-anime.jpg`、`post-vue.jpg`、`post-cinematic.jpg`、`proj-aurora.jpg`、`proj-drift.jpg`、`proj-monolith.jpg`、`proj-pulse.jpg`）。
创建 `public/images/.gitkeep` 占位空文件，保证目录入库。

- [ ] **Step 2: 移动端检查**

Run: `npm run dev`，用浏览器响应式模式（375px 宽）逐页检查：导航不溢出、Hero 标题不超框、文章网格单列、作品单列。如有溢出，在对应视图加 `@media (max-width: 720px)` 调整字号/间距。

- [ ] **Step 3: 全量类型检查与测试**

Run: `npm run type-check` → Expected: 无错误
Run: `npm test` → Expected: 全部 PASS

- [ ] **Step 4: 生产构建验证**

Run: `npm run build`
Expected: 构建成功，生成 `dist/`，无类型错误。
Run: `npm run preview`，访问预览地址，抽查首页/一篇文章/作品页正常。

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "chore: 占位图、响应式收尾与生产构建验证"
```

---

## Self-Review 结果

- **Spec 覆盖**：风格(深色令牌 T2/Hero T9)、4 板块(T9–12)、Markdown 数据(T3)、动画四层(令牌 T2 / composables T5-6 / 指令+组件 T6-7 / 视图编排 T9-12)、无障碍(global.css + 各动画 `prefersReducedMotion` 分支)、纯静态构建(T13) —— 均有对应任务。
- **类型一致性**：`getPosts/getPost/parseFrontmatter`(T3)、`getProjects/Project`(T4)、`reveal/parallax/useScrollProgress`(T5-6)、`vReveal`(T6) 在引用处签名一致。
- **占位符**：无 TODO/TBD；anime.js v4 选项处已注明"以 node_modules 实际类型为准"，因 v4 较新，属合理的实现期校准而非计划缺口。
```

