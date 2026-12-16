<script setup>
import { t } from '../lib/lang'
import SectionBar from './SectionBar.vue'
import ServiceCell from './ServiceCell.vue'

defineProps({ services: { type: Array, required: true } })
</script>

<template>
  <section v-if="services.length" id="services">
    <SectionBar :title="t('services')" />
    <h2 class="title title-xl edge py-16 md:py-24">{{ t('servicesTitle') }}</h2>
    <div class="cells" :style="{ '--n': Math.min(4, services.length) }">
      <ServiceCell v-for="s in services" :key="s.id" :service="s" />
    </div>
  </section>
</template>

<style scoped>
/* The 1px gaps show the line colour behind the cells, which draws the grid. */
.cells { display: grid; gap: 1px; border-top: 1px solid var(--color-line); background: var(--color-line); }
.cells > * { background-color: var(--color-ground); }
.cells > *:hover, .cells > *:focus-within { background-color: var(--color-raised); }
@media (min-width: 640px) { .cells { grid-template-columns: 1fr 1fr; } .cells > :last-child:nth-child(odd) { grid-column: 1 / -1; } }
@media (min-width: 1100px) { .cells { grid-template-columns: repeat(var(--n), 1fr); } .cells > :last-child:nth-child(odd) { grid-column: auto; } }
</style>
