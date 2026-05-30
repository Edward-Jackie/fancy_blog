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
