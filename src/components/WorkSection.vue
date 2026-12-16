<script setup>
import { pick, t } from '../lib/lang'
import SectionBar from './SectionBar.vue'
import WorkCover from './WorkCover.vue'

defineProps({ works: { type: Array, required: true } })
const colors = ['#7aa5ff', '#4cc38a', '#b5cc45', '#35c2b4', '#e8b04a']
</script>

<template>
  <section v-if="works.length" id="work">
    <SectionBar :title="t('work')" />
    <h2 class="title title-xl edge py-16 md:py-24">{{ t('workTitle') }}</h2>
    <div class="works">
      <RouterLink v-for="(w, i) in works" :key="w.id" :to="`/work/${w.slug}`" class="work" :style="{ '--c': colors[i % colors.length] }">
        <p class="label edge flex justify-between gap-4 py-3 text-dim"><span>{{ w.client }}</span><span>{{ w.year }}</span></p>
        <div class="relative">
          <span v-if="w.wip" class="wip label absolute bottom-4 left-4 z-10">{{ t('wip') }}</span>
          <WorkCover :images="w.images" :cover="w.cover" />
        </div>
        <div class="edge pt-7 pb-8">
          <h3 class="title text-3xl">{{ pick(w, 'title') }}</h3>
          <p v-if="pick(w, 'result')" class="mt-3 max-w-xl text-dim">{{ pick(w, 'result') }}</p>
          <p class="label open mt-6">{{ t('openWork') }}</p>
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.works { display: grid; gap: 1px; border-top: 1px solid var(--color-line); background: var(--color-line); }
.work { display: block; background: var(--color-ground); transition: background-color 0.2s; }
.work:hover { background: var(--color-raised); }
.work:focus-visible { outline-offset: -3px; }
.open { color: var(--c); }
.work:hover .open { text-decoration: underline; text-underline-offset: 5px; }
@media (min-width: 860px) {
  .works { grid-template-columns: 1fr 1fr; }
  /* With an odd number, the first project takes the full row so no hole is left. */
  .work:first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  .work:first-child:nth-last-child(odd) :deep(.cover) { aspect-ratio: 16 / 7.6; }
  .work:first-child:nth-last-child(odd) :deep(.web) { inset-inline: 17%; }
  .work:first-child:nth-last-child(odd) :deep(.phones img) { width: 17%; }
}
</style>
