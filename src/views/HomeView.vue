<script setup lang="ts">
import { RouterLink } from 'vue-router'
import HeroIntro from '@/components/hero/HeroIntro.vue'
import RevealText from '@/components/ui/RevealText.vue'
import { getPosts } from '@/content/posts'

const latest = getPosts().slice(0, 3)
</script>

<template>
  <div class="home">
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
  </div>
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
