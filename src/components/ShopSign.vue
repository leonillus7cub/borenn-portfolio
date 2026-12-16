<script setup>
import { lang, pick, t } from '../lib/lang'
import { topic } from '../lib/site'

defineProps({ service: { type: Object, required: true } })
</script>

<template>
  <!-- Khmer large on top, English under it: the way shop signs are painted here. -->
  <article class="sign" :class="`sign-${service.color}`">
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
.sign { --bg: var(--color-blue); --edge: #102a72; --km: var(--color-yellow); --en: #fff; --text: #fff;
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  padding: 2.6rem 1.8rem 2.2rem; border-radius: 5px; background: var(--bg); color: var(--text); box-shadow: 0 9px 0 var(--edge); }
/* painted border line */
.sign::before { content: ''; position: absolute; inset: 10px; border: 3px solid var(--km); border-radius: 3px; pointer-events: none; }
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
