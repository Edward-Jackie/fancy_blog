# 电影沉浸风个人博客 — 设计文档

**日期**：2026-05-30
**状态**：已确认，待实现

## 1. 目标与定位

一个**纯前端**个人博客，核心诉求是**设计体验**。整体走"电影沉浸风"：全屏大图、视差滚动、戏剧化转场，让滚动本身成为一种叙事体验。深色为主题。

技术栈（已确定）：

- **Vue 3** + **TypeScript**
- **Vite** 构建
- **anime.js v4**（动画核心，使用其原生 `onScroll` 滚动驱动 API）
- **Lenis**（轻量惯性平滑滚动）
- **vue-router**（板块路由 + 转场）
- **markdown-it**（文章正文渲染）

非目标（YAGNI）：

- 无后端、无 CMS、无数据库
- 不引入 GSAP（anime.js v4 已覆盖需求）
- 暂不做评论、搜索、标签筛选、RSS（后续可加）
- 暂不做状态管理库（Pinia），用 composables 即可

## 2. 技术方案

**动画集成方案 A（已选定）**：anime.js v4 原生 `onScroll` + Lenis 平滑滚动。

- anime.js v4 内置 `onScroll()`，可把动画进度绑定到滚动位置，实现"滚动即叙事"的连续视差，而非简单的触发式进场。
- Lenis 提供惯性平滑滚动，是电影感的关键，并把滚动事件喂给 anime.js。
- 技术栈保持干净，只额外引入 ~5kb 的 Lenis。

## 3. 板块范围

| 板块 | 路由 | 说明 |
|------|------|------|
| 首页 Hero | `/` | 全屏开场、姓名/标语、滚动引导、文章预览 |
| 文章列表 | `/blog` | 文章卡片错落揭示 |
| 文章详情 | `/blog/:slug` | 渲染 Markdown，含阅读进度条 |
| 关于我 | `/about` | 叙事感滚动页：介绍、技能、联系方式 |
| 作品展示 | `/projects` | Portfolio 画廊；占位内容由开发方先编造 3–4 个虚构项目 |

## 4. 项目结构

```
animation/
├─ index.html
├─ vite.config.ts          # Vite + Vue + markdown 配置
├─ tsconfig.json
├─ package.json
├─ public/images/          # 占位大图（hero、作品配图）
├─ posts/                  # 博客文章，.md + frontmatter
│  ├─ anime-v4-deep-dive.md
│  ├─ vue3-ts-setup.md
│  └─ on-cinematic-web.md
└─ src/
   ├─ main.ts
   ├─ App.vue              # 根组件，挂载 Lenis
   ├─ router/index.ts      # 路由 + 过渡
   ├─ styles/
   │  ├─ tokens.css        # 设计令牌：色彩/字号/间距/缓动曲线
   │  └─ global.css
   ├─ composables/
   │  ├─ useLenis.ts
   │  ├─ useScrollReveal.ts
   │  ├─ useParallax.ts
   │  └─ useScrollProgress.ts
   ├─ directives/
   │  └─ vReveal.ts        # v-reveal 声明式进场动画
   ├─ content/
   │  ├─ posts.ts          # import.meta.glob 加载 posts/*.md
   │  └─ projects.ts       # 占位作品数据
   ├─ components/
   │  ├─ layout/           # AppNav、PageTransition、Footer
   │  ├─ hero/             # 首页全屏 Hero
   │  └─ ui/               # CinematicImage、RevealText 等
   └─ views/
      ├─ HomeView.vue
      ├─ BlogListView.vue
      ├─ PostView.vue
      ├─ AboutView.vue
      └─ ProjectsView.vue
```

**设计原则**：动画逻辑收敛在 `composables/` 和 `directives/`，视图只声明"要什么效果"，不写动画细节。每个单元职责单一、可独立测试、可复用。

## 5. 动画系统设计（四层）

**1. 设计令牌层（`tokens.css`）**
统一的缓动曲线、时长、间距、深色色板。所有动画从令牌取值，保证全站节奏一致。

**2. 基础能力层（composables）**

- `useLenis` — 全局平滑惯性滚动，将滚动事件接入 anime.js
- `useScrollReveal` — 元素进入视口时播放进场（淡入 + 位移 + 模糊消散）
- `useParallax` — 把元素 transform 绑定到滚动进度，做多层视差
- `useScrollProgress` — 输出 0→1 滚动进度，驱动 Hero 文字缩放、阅读进度条

**3. 声明式封装层（directive + 组件）**

- `v-reveal` 指令 — 元素加上即有进场动画，支持 `delay`、`stagger`
- `<CinematicImage>` — 全屏大图，内置视差 + 加载淡入
- `<RevealText>` — 文字逐字/逐行揭示（电影字幕感）
- `<PageTransition>` — 路由切换戏剧化转场（遮罩擦除/淡黑）

**4. 场景编排层（views）**
每个页面组合上述能力编排"导演镜头"。例：首页 Hero 文字随滚动放大淡出 → 背景大图视差上移 → 文章卡片错落揭示。

**无障碍**：全局尊重 `prefers-reduced-motion`，开启时降级为简单淡入，保证可用性。

## 6. 内容与数据流

- **文章**：`posts/*.md`，frontmatter 含 `title / date / excerpt / cover`。Vite `import.meta.glob` 构建时加载，`markdown-it` 渲染正文，代码块带语法高亮。
- **作品**：`projects.ts` 内编 3–4 个虚构项目（名称、描述、配图占位、标签），结构清晰便于替换。
- **路由**：vue-router 管理 4 板块，切换走 `<PageTransition>`。
- 纯静态，`vite build` 产出可部署静态站点。

## 7. 成功标准

- 首页加载即有电影感开场，滚动丝滑、视差连续
- 文章可从 Markdown 正确渲染（标题、代码块、引用、图片）
- 4 个板块路由切换有戏剧化转场
- 开启 `prefers-reduced-motion` 时动画优雅降级
- 类型安全，`vite build` 无错误产出静态站点
- 移动端布局可用、动画不卡顿
```

