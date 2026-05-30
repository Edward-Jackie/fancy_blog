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
