<script setup>
import { pick, t } from '../lib/lang'
import SectionBar from './SectionBar.vue'

defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section id="about">
    <SectionBar :title="t('about')" />
    <div class="grid lg:grid-cols-2">
      <div class="edge py-16 md:py-24">
        <h2 class="title title-xl">{{ t('aboutTitle') }}</h2>
        <p class="mt-8 max-w-[36rem] whitespace-pre-line text-lg text-dim">{{ pick(profile, 'about') }}</p>
      </div>
      <dl v-if="profile.history.length" class="flex flex-col border-t border-line lg:border-t-0 lg:border-l">
        <div v-for="(h, i) in profile.history" :key="i" class="row edge">
          <dt class="label pt-1 text-dim">{{ h.years }}</dt>
          <dd><span class="block text-lg font-semibold">{{ pick(h, 'role') }}</span><span class="text-dim">{{ h.place }}</span></dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.row { flex: 1; display: grid; grid-template-columns: 11.5rem 1fr; align-content: center; gap: 1rem; padding-block: 1.75rem; }
.row + .row { border-top: 1px solid var(--color-line); }
@media (max-width: 479px) { .row { grid-template-columns: 1fr; gap: 0.35rem; } }
</style>
