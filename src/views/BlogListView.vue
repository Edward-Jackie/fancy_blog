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
