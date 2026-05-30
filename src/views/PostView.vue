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
