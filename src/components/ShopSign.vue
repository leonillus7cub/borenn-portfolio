<script setup>
import { ref } from 'vue'
import { lang, pick, t } from '../lib/lang'
import { motionOn, onScrollFrame } from '../lib/motion'
import { topic } from '../lib/site'

const props = defineProps({ service: { type: Object, required: true }, side: { type: Number, default: 1 } })

// A pendulum: scrolling pushes the sign, gravity pulls it back, friction calms it down.
const sign = ref(null)
let angle = 0
let spin = 0
onScrollFrame(({ speed }) => {
  if (!motionOn.value) {
    angle = spin = 0
    sign.value.style.transform = ''
    return false
  }
  spin += Math.max(-60, Math.min(60, speed)) * 0.0025 * props.side - angle * 0.008 - spin * 0.035
  angle = Math.max(-2, Math.min(2, angle + spin))
  const moving = Math.abs(angle) > 0.02 || Math.abs(spin) > 0.004
  if (!moving) angle = spin = 0
  sign.value.style.transform = moving ? `rotate(${angle}deg)` : ''
  return moving
})
</script>

<template>
  <!-- Khmer large on top, English under it: the way shop signs are painted here. -->
  <article ref="sign" class="sign" :class="`sign-${service.color}`">
    <svg class="wire" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M12 40 50 3 88 40" /></svg>
    <h3>
      <span v-if="service.title_km" class="km" lang="km">{{ service.title_km }}</span>
      <span class="en" lang="en">{{ service.title_en }}</span>
    </h3>
    <p class="summary">{{ pick(service, 'summary') }}</p>
    <p v-if="pick(service, 'price')" class="price">{{ pick(service, 'price') }}</p>
    <a href="#contact" class="textlink ask" @click="topic = service.title_en">
      {{ t('ask') }}<span class="sr-only">: {{ lang === 'km' ? service.title_km : service.title_en }}</span>
    </a>
  </article>
</template>

<style scoped>
/* The nail is the pivot, so the sign swings from it. */
.sign { transform-origin: 50% -2.9rem; margin-top: 3rem; --bg: var(--color-blue); --edge: #102a72; --km: var(--color-yellow); --en: #fff; --text: #fff;
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  padding: 2.6rem 1.8rem 2.2rem; border-radius: 5px; background: var(--bg); color: var(--text); box-shadow: 0 9px 0 var(--edge); }
/* painted border line */
.sign::before { content: ''; position: absolute; inset: 10px; border: 3px solid var(--km); border-radius: 3px; pointer-events: none; }
.wire { position: absolute; left: 0; bottom: 100%; width: 100%; height: 3rem; overflow: visible; }
.wire path { fill: none; stroke: #43565a; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
.sign::after { content: ''; position: absolute; left: 50%; top: -3.15rem; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: #2b3a3d; }
.km { display: block; font-family: var(--font-sign); font-size: clamp(1.75rem, 4.1vw, 3.5rem); line-height: 1.45; color: var(--km); }
.en { display: block; font-family: var(--font-display); font-weight: 800; font-size: clamp(1.7rem, 2.7vw, 2.4rem); line-height: 1.05; color: var(--en); }
.summary { margin-top: 1rem; max-width: 26rem; }
.price { margin-top: 0.75rem; font-weight: 700; }
.ask { position: relative; margin-top: 0.9rem; padding-block: 0.4rem; }
.sign-yellow { --bg: var(--color-yellow); --edge: #c08e00; --km: var(--color-red); --en: var(--color-blue); --text: var(--color-night); }
.sign-red { --bg: var(--color-red); --edge: #840c10; --km: #fff; --en: var(--color-yellow); }
.sign-white { --bg: #fff; --edge: #9fb5ae; --km: var(--color-blue); --en: var(--color-red); --text: var(--color-ink); }
.sign-green { --bg: var(--color-green); --edge: #06452c; --km: var(--color-yellow); }
</style>
