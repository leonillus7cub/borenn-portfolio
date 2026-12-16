<script setup>
import { t } from '../lib/lang'
import ShopSign from './ShopSign.vue'

defineProps({ services: { type: Array, required: true } })
</script>

<template>
  <section v-if="services.length" id="services" class="wrap on-light py-20 md:py-28">
    <h2 class="display mb-6 text-5xl md:text-6xl">{{ t('servicesTitle') }}</h2>
    <div class="wall">
      <ShopSign v-for="(s, i) in services" :key="s.id" :service="s" :side="i % 2 ? -1 : 1" />
    </div>
  </section>
</template>

<style scoped>
/* Signs on a street are never the same width: wide, narrow, narrow, wide. */
.wall { display: grid; gap: 2rem; }
@media (min-width: 860px) {
  .wall { grid-template-columns: repeat(12, 1fr); }
  .wall > * { grid-column: span 5; }
  .wall > :nth-child(4n + 1), .wall > :nth-child(4n) { grid-column: span 7; }
  .wall > :last-child:nth-child(odd) { grid-column: span 12; }
}
</style>
