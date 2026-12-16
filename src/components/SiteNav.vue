<script setup>
import { lang, t } from '../lib/lang'
import { site } from '../lib/site'

const links = ['services', 'work', 'about', 'contact']
</script>

<template>
  <header class="nav label">
    <RouterLink to="/" class="cell brand" aria-label="Borenn, home">
      <img src="/icon-192.png" alt="" width="26" height="26" />
    </RouterLink>
    <nav class="hidden flex-1 items-stretch pl-2 md:flex">
      <RouterLink v-for="l in links" :key="l" :to="`/#${l}`" class="flex items-center px-4 text-dim hover:text-paper">{{ t(l) }}</RouterLink>
    </nav>
    <button class="cell ml-auto hover:bg-raised" :lang="lang === 'km' ? 'en' : 'km'" @click="lang = lang === 'km' ? 'en' : 'km'">
      {{ lang === 'km' ? 'English' : 'ភាសាខ្មែរ' }}
    </button>
    <a v-if="site?.profile?.telegram" class="cell cta" :href="`https://t.me/${site.profile.telegram}`" target="_blank" rel="noopener">{{ t('telegram') }}</a>
  </header>
</template>

<style scoped>
.nav { position: sticky; top: 0; z-index: 40; display: flex; align-items: stretch; height: var(--nav); border-bottom: 1px solid var(--color-line); background: rgb(18 19 22 / 0.94); backdrop-filter: blur(10px); }
.cell { display: flex; align-items: center; padding-inline: 1.15rem; border-left: 1px solid var(--color-line); }
.brand { border-left: 0; border-right: 1px solid var(--color-line); }
.cta { border-left: 0; background: var(--color-paper); color: var(--color-ground); }
.cta:hover { background: var(--color-accent); }
</style>
