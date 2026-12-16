<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { endIntro } from '../lib/intro'
import { t } from '../lib/lang'
import { motionOn } from '../lib/motion'
import { site, siteError } from '../lib/site'

const SHORTEST = 1400 // so it never just flashes on a fast connection
const LONGEST = 6000 // a slow photo should not keep people out
const FULL_RING = 750 // lets the eye see the finished ring before the page opens

// The ring follows real work: the start, the fonts, the content and the portrait.
const done = ref(1)
const ready = ref(false)
const leaving = ref(false)
const progress = computed(() => (ready.value ? 1 : done.value / 5))
const box = ref(null)
const timers = []
const wait = (ms) => new Promise((go) => timers.push(setTimeout(go, ms)))
const step = () => done.value++

const content = new Promise((go) => watch([site, siteError], () => (site.value || siteError.value) && go(), { immediate: true }))

async function portrait() {
  await content
  step()
  const photo = location.pathname === '/' && site.value?.profile?.photo
  if (photo) await Object.assign(new Image(), { src: `/images/${photo.key}` }).decode().catch(() => {})
  step()
}

onMounted(async () => {
  box.value.focus()
  const work = Promise.all([document.fonts.ready.then(step), portrait(), wait(SHORTEST)])
  await Promise.race([work, wait(LONGEST)])
  if (siteError.value) return leave() // the page behind has the message and a retry button
  ready.value = true
  await wait(FULL_RING)
  leave()
})
onUnmounted(() => timers.forEach(clearTimeout))

function leave() {
  leaving.value = true
  setTimeout(endIntro, motionOn.value ? 1000 : 0)
}
</script>

<template>
  <div ref="box" class="welcome" :class="{ ready, leaving }" role="dialog" aria-modal="true" aria-label="Morm Borenn" tabindex="-1" @wheel.prevent @touchmove.prevent>
    <div class="stage">
      <div class="orbit" role="progressbar" :aria-label="t('loading')" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="Math.round(progress * 100)">
        <svg viewBox="0 0 200 200" aria-hidden="true" :style="{ '--done': progress }">
          <circle class="track" cx="100" cy="100" r="92" />
          <circle class="ring" cx="100" cy="100" r="92" pathLength="1" />
          <g class="moon"><circle cx="100" cy="8" r="5" /></g>
        </svg>
        <img src="/logo.svg" alt="" width="84" height="72" />
      </div>
      <p class="label text-dim">{{ t('loading') }}</p>
    </div>
  </div>
</template>

<style>
/* Registered with a type so the browser can animate them. One number moves both the ring and the dot, so they stay together. */
@property --done { syntax: '<number>'; inherits: true; initial-value: 0; }
@property --hole { syntax: '<length>'; inherits: false; initial-value: 0px; }
</style>

<style scoped>
.welcome { --hole: 0px; position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: var(--color-ground); outline: 0; touch-action: none; }
.stage { display: grid; justify-items: center; gap: 2.5rem; transition: opacity 0.3s; }

.orbit { position: relative; display: grid; place-items: center; width: 12.5rem; height: 12.5rem; }
.orbit::before { content: ''; position: absolute; inset: -55%; background: radial-gradient(closest-side, rgb(0 92 255 / 0.5), rgb(0 70 235 / 0.16) 50%, transparent); opacity: 0.45; transition: opacity 1s; }
.ready .orbit::before { opacity: 1; }
.orbit svg { position: absolute; inset: 0; overflow: visible; transition: --done 0.7s cubic-bezier(0.3, 0, 0.2, 1); }
.orbit img { position: relative; }
circle { fill: none; stroke-width: 1.5; }
.track { stroke: var(--color-line); }
.ring { stroke: var(--color-accent); stroke-dasharray: 1; stroke-dashoffset: calc(1 - var(--done)); transform: rotate(-90deg); transform-origin: 100px 100px; }
.moon { transform: rotate(calc(var(--done) * 360deg)); transform-origin: 100px 100px; }
.moon circle { fill: var(--color-paper); }

.stage p { position: relative; transition: opacity 0.3s; }
.ready .stage p { opacity: 0; }

/* Leaving: a hole opens from the middle, where the portrait stands. */
.leaving { pointer-events: none; --hole: 120vmax; mask-image: radial-gradient(circle at 50% 50%, transparent var(--hole), #000 calc(var(--hole) + 2px)); transition: --hole 1s cubic-bezier(0.7, 0, 0.4, 1); }
.leaving .stage { opacity: 0; }
</style>
