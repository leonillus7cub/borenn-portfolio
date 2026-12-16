<script setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import { Pause, Play, Send } from '@lucide/vue'
import { fullName, pick, t } from '../lib/lang'
import { motionOn, onScrollFrame, toggleMotion } from '../lib/motion'
import HeroBackdrop from './HeroBackdrop.vue'
import SocialIcons from './SocialIcons.vue'

const props = defineProps({ profile: { type: Object, required: true } })

// When the language changes, the old name slides behind the portrait and the new one comes out.
const shown = ref(fullName(props.profile))
const swapping = ref(false)
let timer
watch(() => fullName(props.profile), (name) => {
  clearTimeout(timer)
  if (!motionOn.value) return void (shown.value = name)
  swapping.value = true
  timer = setTimeout(() => {
    shown.value = name
    swapping.value = false
  }, 450)
})
onUnmounted(() => clearTimeout(timer))

// "Morm Borenn" becomes two words with the portrait standing between them.
const words = computed(() => {
  const [first, ...rest] = shown.value.split(' ')
  return [first, rest.join(' ')]
})
// How many letters wide the name is. In Khmer, vowels and letters under a ្ stack up instead of taking space, so only count the base letters.
const letters = computed(() => {
  const name = shown.value
  return name.match(/(?<!្)[ក-ឳ]/g)?.length ?? name.replace(/\s/g, '').length
})
const khmer = computed(() => /[ក-ឳ]/.test(shown.value))

const left = ref(null)
const right = ref(null)
const portrait = ref(null)
onScrollFrame(({ y, height }) => {
  if (y > height * 1.5) return
  const on = motionOn.value
  left.value.style.transform = on ? `translateX(${-y * 0.22}px)` : ''
  right.value.style.transform = on ? `translateX(${y * 0.22}px)` : ''
  if (portrait.value) portrait.value.style.transform = on ? `translateY(${y * 0.12}px)` : ''
})
</script>

<template>
  <section id="main" class="hero edge" :class="khmer && 'hero-km'" :style="{ '--letters': letters }">
    <HeroBackdrop />
    <p class="name" :class="swapping && 'swapping'" aria-hidden="true">
      <span ref="left">{{ words[0] }}</span><span ref="right">{{ words[1] }}</span>
    </p>

    <div class="figure" :class="!motionOn && 'still'">
      <div class="halo" aria-hidden="true"></div>
      <div ref="portrait" class="person">
        <img
          v-if="profile.photo"
          :src="`/images/${profile.photo.key}`"
          :alt="profile.photo.alt || profile.name"
          :width="profile.photo.width"
          :height="profile.photo.height"
          fetchpriority="high"
        />
      </div>
    </div>

    <dl class="facts">
      <div><dt class="label text-dim">{{ t('based') }}</dt><dd>{{ pick(profile, 'location') }}</dd></div>
      <div v-if="profile.history[0]"><dt class="label text-dim">{{ t('now') }}</dt><dd>{{ pick(profile.history[0], 'role') }}</dd></div>
      <div v-if="profile.phone"><dt class="label text-dim">{{ t('phone') }}</dt><dd><a class="textlink" :href="`tel:${profile.phone.replace(/\s/g, '')}`">{{ profile.phone }}</a></dd></div>
    </dl>

    <div class="pitch">
      <h1 class="title pitch-title">{{ pick(profile, 'headline') }}</h1>
      <p class="mt-5 text-dim">{{ pick(profile, 'intro') }}</p>
      <div class="mt-7 flex flex-wrap gap-3">
        <a v-if="profile.telegram" class="btn label" :href="`https://t.me/${profile.telegram}`" target="_blank" rel="noopener">
          <Send :size="16" aria-hidden="true" />{{ t('telegramCta') }}
        </a>
        <a href="#work" class="btn btn-line label">{{ t('seeWork') }}</a>
        <SocialIcons :links="profile.links" />
      </div>
    </div>

    <button class="pause" :aria-label="t(motionOn ? 'pauseMotion' : 'playMotion')" :title="t(motionOn ? 'pauseMotion' : 'playMotion')" @click="toggleMotion">
      <component :is="motionOn ? Pause : Play" :size="15" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped>
.hero { --gap: 19vw; --stand: 43.4%; --tall: max(38rem, min(calc(100svh - var(--nav)), 56rem)); position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: 1fr 24rem; align-items: end; gap: 2rem;
  min-height: var(--tall); padding-bottom: 3rem; }

/* Letter width is about 0.93em at this stretch, so the name always fills the row. */
.name { position: absolute; z-index: -1; inset: 13% var(--edge) auto; display: flex; justify-content: space-between; white-space: nowrap; text-transform: uppercase;
  font-family: var(--font-display); font-stretch: 125%; font-weight: 760; line-height: 0.8; letter-spacing: -0.03em; font-size: calc((100vw - 2 * var(--edge) - var(--gap)) / (var(--letters) * 0.93)); }
/* The scroll effect uses transform, so the language change uses translate and the two can run together. */
.name span { display: block; transition: translate 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease-out, filter 0.6s ease-out; }
.name.swapping span { translate: 17vw; opacity: 0; filter: blur(14px); transition: translate 0.45s cubic-bezier(0.6, 0, 0.9, 0.4), opacity 0.4s ease-in 0.05s, filter 0.45s ease-in; }
.name.swapping span:last-child { translate: -17vw; }
/* Khmer is wider per letter and stacks marks above and below, so it gets its own size and a taller line. */
/* A short Khmer name does not fill the row, so the words sit beside the head.
   The head is about 0.27 of the hero height wide. Raise 0.43 for more space around it. */
.hero-km { --head: calc(var(--tall) * 0.43); }
.hero-km .name { inset: 3% 0 auto; display: grid; grid-template-columns: calc(var(--stand) - var(--head) / 2) 1fr; column-gap: var(--head); justify-items: start; font-weight: 700; line-height: 1.5; letter-spacing: 0; font-size: min(calc((100vw - 2 * var(--edge) - var(--gap)) / (var(--letters) * 0.6)), 15vw, 30svh); }
.hero-km .name span:first-child { justify-self: end; }

.figure { position: absolute; z-index: -1; left: var(--stand); bottom: 0; height: 85%; aspect-ratio: 1122 / 1372; translate: -50% 0; transition: margin 0.75s cubic-bezier(0.16, 1, 0.3, 1); }
.person, .person img { position: relative; height: 100%; width: 100%; }

/* Backlight: a wide halo that breathes, and a tight glow that follows the outline of the photo. */
.halo { position: absolute; inset: -14% -38% -20%; background: radial-gradient(closest-side, rgb(0 92 255 / 0.75), rgb(0 70 235 / 0.34) 48%, transparent); animation: breathe 4s ease-in-out infinite alternate; }
.still .halo, .still .person img { animation-play-state: paused; }
@keyframes breathe { from { opacity: 0.7; transform: scale(0.96); } to { opacity: 1; transform: scale(1.05); } }
/* The photo grows and shrinks slowly from its bottom edge. It never goes above its normal size, so the head stays clear of the name. */
.person { will-change: transform; }
.person img { filter: drop-shadow(0 0 10px rgb(0 104 255 / 0.85)) drop-shadow(0 0 38px rgb(0 84 255 / 0.7)); transform-origin: 50% 100%; will-change: transform; animation: grow 6s ease-in-out infinite alternate; }
@keyframes grow { from { transform: scale(0.95); } to { transform: scale(1); } }

.facts { display: grid; gap: 1.1rem; max-width: 12.5rem; }
.pitch-title { font-size: clamp(1.7rem, 2.5vw, 2.2rem); line-height: 1.12; }
html[lang='km'] .pitch-title { font-size: clamp(1.45rem, 2vw, 1.8rem); }
.pause { position: absolute; right: var(--edge); top: 1.25rem; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border: 1px solid var(--color-line); background: var(--color-ground); color: var(--color-dim); }
.pause:hover { color: var(--color-paper); border-color: #5c6068; }

@media (max-width: 1023px) {
  .hero { --gap: 4vw; --stand: 50%; display: block; min-height: 0; padding-block: 4.75rem 2.5rem; }
  .name, .hero-km .name { position: relative; inset: auto; }
  .hero-km { --head: calc(min(80vw, 27rem) * 0.52); padding-top: 3.75rem; }
  .hero-km .name { margin-inline: calc(-1 * var(--edge)); }
  .figure { position: relative; left: 50%; height: auto; width: min(80vw, 27rem); margin-top: -0.3rem; }
  .hero-km .figure { margin-top: -28vw; } /* lifts the head between the two words; the negative margin of .person merges into this one */
  /* The padding leaves room for the glow, because a mask also cuts off what is outside the box. */
  .person { width: 160%; height: auto; margin: -15% -30% 0; padding: 15% 30% 0; mask-image: linear-gradient(#000 64%, transparent 97%); }
  .person img { height: auto; }
  .pitch { position: relative; margin-top: -4.5rem; }
  .pitch-title { font-size: clamp(1.75rem, 7.2vw, 2.4rem); }
  html[lang='km'] .pitch-title { font-size: clamp(1.45rem, 6vw, 2rem); }
  .facts { display: none; } /* the same details are in the contact section */
  .pause { top: 1rem; }
}
</style>
