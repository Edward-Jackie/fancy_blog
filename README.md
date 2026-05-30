# fancy_blog

电影沉浸风的个人博客 —— 深色主题、视差滚动、戏剧化页面转场。

## 技术栈

- **Vue 3** + **TypeScript** + **Vite**
- **anime.js v4** —— 原生 `onScroll` 滚动驱动动画
- **Lenis** —— 惯性平滑滚动
- **vue-router** —— 板块路由与转场
- **markdown-it** —— 文章正文渲染

## 特性

- 全屏 Hero，标题随滚动放大淡出
- 文章用 `posts/*.md`（frontmatter）构建时加载
- 逐词文字揭示、多层视差、错落进场
- 阅读进度条、左右交替作品画廊
- 尊重 `prefers-reduced-motion`，无障碍降级
- 纯前端，`vite build` 产出静态站点

## 开发

```bash
npm install
npm run dev          # 开发服务器
npm run type-check   # 类型检查
npm test             # 单元测试
npm run build        # 生产构建
```

## 写文章

在 `posts/` 下新建 `.md`，顶部加 frontmatter：

```markdown
---
title: 标题
date: 2026-05-30
excerpt: 一句话摘要
cover: /images/your-cover.svg
---

正文…
```

## 项目结构

- `src/composables/` —— 动画能力层（Lenis、scroll reveal、parallax、进度）
- `src/directives/vReveal.ts` —— 声明式进场指令 `v-reveal`
- `src/components/` —— 布局、Hero、可复用 UI（CinematicImage、RevealText）
- `src/views/` —— 五个页面，负责镜头编排
- `src/content/` —— 文章与作品数据加载

设计与实现文档见 `docs/superpowers/`。
