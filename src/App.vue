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
