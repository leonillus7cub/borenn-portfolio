<script setup>
import { ref } from 'vue'
import { t } from '../lib/lang'
import { logos } from '../lib/logos'
import { motionOn, onScrollFrame } from '../lib/motion'

// Where each logo floats, in % of the hero: [x, y, size in rem], then [x, y] on a phone.
// They sit in the empty sky, away from the name and the text. No phone spot means hidden there.
const spots = [
  [14, 30, 3.5, 4, 17], [4, 38, 3.2, 21, 22], [23, 41, 3, 5, 28.5], [91, 29, 3.5, 72, 16],
  [73, 29, 3.6, 86, 21.5], [56, 33, 3.3, 72, 27.5], [10, 52, 3.1, 85, 32.5], [65, 36, 3, 19, 34],
  [82, 37, 3.1], [21, 57, 2.7], [94, 42, 2.8], [7, 3.5, 2.7],
  [38, 3, 2.6], [60, 4, 2.7], [23, 4, 2.5], [79, 3.5, 2.6],
]
const items = logos.map((logo, i) => {
  const [x, y, size, px, py] = spots[i]
  return {
    ...logo,
    phone: px !== undefined,
    depth: (size - 2) * 0.16, // bigger logos are closer, so they move more when you scroll
    style: { '--x': `${x}%`, '--y': `${y}%`, '--px': `${px}%`, '--py': `${py}%`, '--size': `${size}rem`, '--c': logo.color, '--time': `${5 + (i % 5) * 0.9}s`, '--wait': `${-i * 1.3}s`, '--side': i % 2 ? -1 : 1 },
  }
})

const els = ref([])
onScrollFrame(({ y, height }) => {
  if (y > height * 1.5) return
  els.value.forEach((el, i) => (el.style.transform = motionOn.value ? `translateY(${-y * items[i].depth}px)` : ''))
})
</script>

<template>
  <ul class="logos" :class="!motionOn && 'still'" :aria-label="t('tools')">
    <li v-for="l in items" :key="l.name" ref="els" :class="!l.phone && 'wide-only'" :style="l.style">
      <span class="tile">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="l.path" /></svg>
        <span class="sr-only">{{ l.name }}</span>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.logos { position: absolute; z-index: -1; inset: 0; pointer-events: none; }
li { position: absolute; left: var(--x); top: var(--y); }
.tile { display: grid; place-items: center; width: var(--size); height: var(--size); border-radius: 24%; border: 1px solid color-mix(in srgb, var(--c) 38%, transparent); background: rgb(14 18 32 / 0.82); box-shadow: 0 0 1.6rem color-mix(in srgb, var(--c) 26%, transparent); animation: hover var(--time) ease-in-out var(--wait) infinite alternate; }
svg { width: 54%; height: 54%; fill: var(--c); }
.still .tile { animation-play-state: paused; }
@keyframes hover {
  from { transform: translate(calc(var(--side) * -7px), 11px) rotate(calc(var(--side) * -6deg)); }
  to { transform: translate(calc(var(--side) * 7px), -11px) rotate(calc(var(--side) * 6deg)); }
}
@media (max-width: 1023px) {
  .wide-only { display: none; }
  li { left: var(--px); top: var(--py); }
  .tile { width: 2.3rem; height: 2.3rem; }
}
</style>
