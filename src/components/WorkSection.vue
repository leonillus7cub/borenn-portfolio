<script setup>
import { pick, t } from '../lib/lang'
import RollShutter from './RollShutter.vue'
import WorkShots from './WorkShots.vue'

defineProps({ works: { type: Array, required: true } })
</script>

<template>
  <section v-if="works.length" id="work" class="on-light bg-wall-deep py-20 md:py-28">
    <div class="wrap">
      <h2 class="display mb-14 text-5xl md:text-6xl">{{ t('workTitle') }}</h2>
      <article v-for="w in works" :key="w.id" class="work">
        <div class="md:sticky md:top-8">
          <h3 class="display text-4xl md:text-[2.75rem]">{{ pick(w, 'title') }}</h3>
          <p class="mt-2 text-ink/75">{{ [w.client, w.year].filter(Boolean).join(', ') }}</p>
          <p v-if="pick(w, 'result')" class="mt-5 text-lg">{{ pick(w, 'result') }}</p>
          <RouterLink :to="`/work/${w.slug}`" class="textlink mt-5 inline-block py-1 text-blue">
            {{ t('openWork') }}<span class="sr-only">: {{ pick(w, 'title') }}</span>
          </RouterLink>
        </div>
        <RouterLink :to="`/work/${w.slug}`" tabindex="-1" aria-hidden="true">
          <RollShutter v-if="w.images.length"><WorkShots :images="w.images" preview /></RollShutter>
        </RouterLink>
      </article>
    </div>
  </section>
</template>

<style scoped>
.work { display: grid; gap: 1.75rem; }
.work + .work { margin-top: 5.5rem; }
@media (min-width: 768px) {
  .work { grid-template-columns: 4fr 8fr; gap: 3.5rem; align-items: start; }
}
</style>
