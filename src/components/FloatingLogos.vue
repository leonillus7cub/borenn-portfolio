<script setup>
import { ref } from 'vue'
import { t } from '../lib/lang'
import { logos } from '../lib/logos'
import { motionOn } from '../lib/motion'

// Five places in the empty sky. Some hang over the edge of the hero, so they seem to drift in from outside.
// Each one shows a logo for a while, lets it blur away, then takes the next logo in the list.
const places = [
  { x: '-1.8%', y: '41%', dx: '1.6rem', dy: '-1.4rem', phone: true },
  { x: '83%', y: '29%', dx: '-1.2rem', dy: '1.4rem', phone: true },
  { x: '17.5%', y: '32%', dx: '1rem', dy: '1.6rem' },
  { x: '32%', y: '-4%', dx: '-1.8rem', dy: '0.6rem' },
  { x: '57%', y: '33%', dx: '1.4rem', dy: '-1rem' },
].slice(0, logos.length)

const shown = ref(places.map((_, i) => i))
let next = places.length
const swap = (i) => (shown.value[i] = next++ % logos.length)

const styles = places.map((p, i) => ({ '--x': p.x, '--y': p.y, '--dx': p.dx, '--dy': p.dy, animationDelay: `${-2 - i * 3.2}s` }))
</script>

<template>
  <div class="logos" :class="!motionOn && 'still'" aria-hidden="true">
    <div v-for="(p, i) in places" :key="i" class="tile" :class="{ phone: p.phone, full: logos[shown[i]].full }" :style="[styles[i], { '--tile': logos[shown[i]].tile, '--ink': logos[shown[i]].ink }]" @animationiteration="swap(i)">
      <svg viewBox="0 0 24 24"><path :d="logos[shown[i]].path" /></svg>
    </div>
  </div>
  <p class="sr-only">{{ t('tools') }}: {{ logos.map((l) => l.name).join(', ') }}</p>
</template>

<style scoped>
.logos { position: absolute; z-index: -1; inset: 0; pointer-events: none; }
.tile { position: absolute; left: var(--x); top: var(--y); display: grid; place-items: center; overflow: hidden; width: 4.75rem; height: 4.75rem; border-radius: 1.15rem; background: var(--tile); box-shadow: 0 0.4rem 2rem color-mix(in srgb, var(--tile) 45%, transparent), inset 0 0 0 1px rgb(255 255 255 / 0.14); animation: visit 16s linear infinite; }
svg { width: 54%; height: 54%; fill: var(--ink); }
.full svg { width: 100%; height: 100%; }
.still .tile { animation-play-state: paused; }
@keyframes visit {
  0% { opacity: 0; filter: blur(12px); transform: translate(0, 0) scale(0.88); }
  12% { opacity: 1; filter: blur(0); }
  84% { opacity: 1; filter: blur(0); }
  100% { opacity: 0; filter: blur(12px); transform: translate(var(--dx), var(--dy)) scale(1); }
}
@media (max-width: 1023px) {
  .tile { display: none; width: 3.4rem; height: 3.4rem; border-radius: 0.85rem; }
  .phone { display: grid; }
  .phone:nth-child(1) { left: -3%; top: 25%; }
  .phone:nth-child(2) { left: 84%; top: 19%; }
}
</style>
