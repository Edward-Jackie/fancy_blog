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
