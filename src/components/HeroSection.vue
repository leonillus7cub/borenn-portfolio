<script setup>
import { ref } from 'vue'
import { Pause, Play, Send } from '@lucide/vue'
import { pick, t } from '../lib/lang'
import { motionOn, onScrollFrame, toggleMotion } from '../lib/motion'
import SiteNav from './SiteNav.vue'
import SunRays from './SunRays.vue'

defineProps({ profile: { type: Object, required: true } })

// The portrait leaves more slowly than the page, so it seems to stand behind the edge.
const portrait = ref(null)
onScrollFrame(({ y, height }) => {
  if (portrait.value && y < height * 1.5) portrait.value.style.transform = motionOn.value ? `translateY(${y * 0.22}px)` : ''
})
</script>

<template>
  <section class="hero on-light">
    <SunRays />
    <SiteNav class="relative z-20" />
    <div class="wrap stage">
      <div id="main" class="copy">
        <h1 class="display headline">{{ pick(profile, 'headline') }}</h1>
        <p class="mt-6 max-w-[32rem] text-lg font-medium">{{ pick(profile, 'intro') }}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a v-if="profile.telegram" class="btn btn-blue" :href="`https://t.me/${profile.telegram}`" target="_blank" rel="noopener">
            <Send :size="18" aria-hidden="true" />{{ t('telegramCta') }}
          </a>
          <a href="#work" class="textlink">{{ t('seeWork') }}</a>
        </div>
      </div>
      <div v-if="profile.photo" ref="portrait" class="portrait">
        <img
          :class="motionOn && 'rise'"
          :src="`/images/${profile.photo.key}`"
          :alt="profile.photo.alt || profile.name"
          :width="profile.photo.width"
          :height="profile.photo.height"
          fetchpriority="high"
        />
      </div>
    </div>
    <button class="pause" :aria-label="t(motionOn ? 'pauseMotion' : 'playMotion')" :title="t(motionOn ? 'pauseMotion' : 'playMotion')" @click="toggleMotion">
      <component :is="motionOn ? Pause : Play" :size="18" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped>
.hero { --ray: #ffd954; --ray-x: min(79%, 50% + 370px); --ray-y: 42%; position: relative; display: flex; flex-direction: column; min-height: min(100svh, 58rem); overflow: hidden; background: var(--color-yellow); color: var(--color-night); }
.stage { position: relative; z-index: 10; flex: 1; display: grid; grid-template-columns: 1.15fr 1fr; align-items: center; gap: 2rem; }
.copy { position: relative; z-index: 2; padding-block: 1rem 4.5rem; }
.headline { font-size: clamp(3.4rem, 7.4vw, 6.9rem); color: var(--color-red); }
html[lang='km'] .headline { font-size: clamp(2.2rem, 4.5vw, 4.1rem); }
.portrait { align-self: end; justify-self: center; }
.portrait img { display: block; width: auto; height: min(80svh, 46rem); max-width: none; }
.rise { animation: rise 0.9s cubic-bezier(0.2, 0.8, 0.25, 1) both; }
@keyframes rise { from { transform: translateY(45%); } }
.pause { position: absolute; z-index: 20; right: 1.25rem; bottom: 1.25rem; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 6px; background: var(--color-night); color: #fff; }
.pause:hover { background: var(--color-blue); }

@media (max-width: 859px) {
  .hero { --ray-x: 50%; --ray-y: 76%; }
  .stage { grid-template-columns: 1fr; gap: 1.75rem; align-content: space-between; }
  .copy { padding-block: 1rem 0; }
  .portrait img { width: min(82vw, 26rem); height: auto; }
}
</style>
