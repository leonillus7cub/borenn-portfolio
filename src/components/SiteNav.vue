<script>
let bars = 0 // how many top bars are on the page
</script>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { Volume2, VolumeX } from '@lucide/vue'
import { lang, t } from '../lib/lang'
import { autoMusic, chooseMusic, disarm, musicOn, setMusic } from '../lib/music'

const links = ['services', 'work', 'about', 'contact']

// Music keeps playing from page to page, but stops on pages that have no button to turn it off.
onMounted(() => {
  bars++
  autoMusic()
})
onUnmounted(() => {
  bars--
  setTimeout(() => {
    if (bars) return
    disarm()
    setMusic(false)
  })
})
</script>

<template>
  <header class="nav label">
    <RouterLink to="/" class="cell brand" aria-label="Borenn, home">
      <img src="/logo.svg" alt="" width="35" height="30" />
    </RouterLink>
    <nav class="hidden flex-1 items-stretch pl-2 md:flex">
      <RouterLink v-for="l in links" :key="l" :to="`/#${l}`" class="flex items-center px-4 text-dim hover:text-paper">{{ t(l) }}</RouterLink>
    </nav>
    <button data-music class="cell music ml-auto hover:bg-raised" :class="musicOn && 'playing'" :aria-label="t(musicOn ? 'stopMusic' : 'playMusic')" :title="t(musicOn ? 'stopMusic' : 'playMusic')" @click="chooseMusic(!musicOn)">
      <component :is="musicOn ? Volume2 : VolumeX" :size="18" aria-hidden="true" />
      <span class="hidden sm:inline">{{ t('music') }}</span>
    </button>
    <button class="cell hover:bg-raised" :lang="lang === 'km' ? 'en' : 'km'" @click="lang = lang === 'km' ? 'en' : 'km'">
      {{ lang === 'km' ? 'English' : 'ភាសាខ្មែរ' }}
    </button>
  </header>
</template>

<style scoped>
.nav { position: sticky; top: 0; z-index: 40; display: flex; align-items: stretch; height: var(--nav); border-bottom: 1px solid var(--color-line); background: rgb(18 19 22 / 0.94); backdrop-filter: blur(10px); }
.cell { display: flex; align-items: center; padding-inline: 1.15rem; border-left: 1px solid var(--color-line); }
.music { gap: 0.6rem; text-transform: inherit; letter-spacing: inherit; color: var(--color-dim); }
.music:hover { color: var(--color-paper); }
.music.playing { color: var(--color-accent); }
.brand { border-left: 0; border-right: 1px solid var(--color-line); }
</style>
