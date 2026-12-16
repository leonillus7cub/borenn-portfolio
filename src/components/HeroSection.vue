<script setup>
import { Send } from '@lucide/vue'
import { pick, t } from '../lib/lang'
import SiteNav from './SiteNav.vue'

defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section class="hero">
    <img
      v-if="profile.photo"
      class="portrait"
      :src="`/images/${profile.photo.key}`"
      :alt="profile.photo.alt || profile.name"
      :width="profile.photo.width"
      :height="profile.photo.height"
      fetchpriority="high"
    />
    <div class="relative z-10"><SiteNav /></div>
    <div id="main" class="wrap copy">
      <h1 class="display headline">{{ pick(profile, 'headline') }}</h1>
      <p class="mt-6 max-w-[34rem] text-lg text-white/85">{{ pick(profile, 'intro') }}</p>
      <div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a v-if="profile.telegram" class="btn btn-yellow" :href="`https://t.me/${profile.telegram}`" target="_blank" rel="noopener">
          <Send :size="18" aria-hidden="true" />{{ t('telegramCta') }}
        </a>
        <a href="#work" class="textlink">{{ t('seeWork') }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; display: flex; flex-direction: column; min-height: min(100svh, 56rem); overflow: hidden; background: var(--color-night); color: #fff; }
.copy { position: relative; z-index: 10; margin-block: auto; padding-block: 2rem 4.5rem; }
.headline { max-width: 11em; font-size: clamp(3.5rem, 7.6vw, 7rem); }
html[lang='km'] .headline { max-width: 11em; font-size: clamp(2.3rem, 4.6vw, 4.2rem); }
/* The one staged moment: the light comes up on the face. Fading from the night
   colour (which is the photo's own background) keeps the photo free of edges. */
.portrait { position: absolute; inset-block: 0; right: 0; width: 52%; height: 100%; object-fit: cover; object-position: 50% 32%; animation: light 1.2s ease-out both; }
@keyframes light { from { opacity: 0.15; } }

@media (max-width: 767px) {
  .hero { min-height: 0; }
  .portrait { position: relative; order: 1; width: 100%; height: 88vw; max-height: 30rem; object-position: 50% 30%; margin-top: -1rem; mask-image: linear-gradient(#000 65%, transparent); }
  .copy { order: 2; margin-block: -3.5rem 0; padding-block: 0 3.5rem; }
}
</style>
