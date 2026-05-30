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
