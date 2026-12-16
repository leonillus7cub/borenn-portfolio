<script setup>
import { lang, t } from '../lib/lang'

const links = ['services', 'work', 'about', 'contact']
</script>

<template>
  <header class="wrap flex items-center justify-between gap-4 py-5">
    <RouterLink to="/" class="display text-3xl" style="font-family: var(--font-display); font-weight: 800; line-height: 1">
      Borenn
    </RouterLink>
    <nav class="flex items-center gap-7">
      <RouterLink v-for="l in links" :key="l" :to="`/#${l}`" class="hidden font-medium hover:underline underline-offset-8 decoration-2 md:block">
        {{ t(l) }}
      </RouterLink>
      <button
        class="min-h-11 rounded-md border border-current px-3.5 font-medium hover:bg-night hover:text-white"
        :lang="lang === 'km' ? 'en' : 'km'"
        @click="lang = lang === 'km' ? 'en' : 'km'"
      >
        {{ lang === 'km' ? 'English' : 'ភាសាខ្មែរ' }}
      </button>
    </nav>
  </header>
</template>
