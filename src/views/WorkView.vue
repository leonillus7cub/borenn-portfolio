<script setup>
import { computed, onMounted, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { pick, t } from '../lib/lang'
import { loadSite, site } from '../lib/site'
import LoadGate from '../components/LoadGate.vue'
import NotFound from './NotFound.vue'
import SiteNav from '../components/SiteNav.vue'
import WorkShots from '../components/WorkShots.vue'

const route = useRoute()
onMounted(loadSite)
const index = computed(() => site.value?.works.findIndex((w) => w.slug === route.params.slug) ?? -1)
const work = computed(() => site.value?.works[index.value])
const next = computed(() => {
  const list = site.value?.works ?? []
  return list.length > 1 ? list[(index.value + 1) % list.length] : null
})
watchEffect(() => {
  if (work.value) document.title = `${pick(work.value, 'title')}, Morm Borenn`
})
</script>

<template>
  <LoadGate v-if="!site" />
  <NotFound v-else-if="!work" />
  <main v-else>
    <div class="on-light bg-yellow pb-14 text-night">
      <SiteNav />
      <div class="wrap pt-10">
        <RouterLink to="/#work" class="textlink">{{ t('back') }}</RouterLink>
        <h1 class="display mt-5 text-6xl text-red md:text-8xl">{{ pick(work, 'title') }}</h1>
        <p class="mt-3 text-lg font-medium">{{ [work.client, work.year].filter(Boolean).join(', ') }}</p>
      </div>
    </div>
    <div class="wrap on-light py-14 md:py-20">
      <div class="grid gap-10 md:grid-cols-[7fr_5fr] md:gap-20">
        <div>
          <p class="max-w-[38rem] whitespace-pre-line text-lg">{{ pick(work, 'summary') }}</p>
          <a v-if="work.link" :href="work.link" target="_blank" rel="noopener" class="btn btn-blue mt-7">{{ t('visit') }}</a>
        </div>
        <dl class="space-y-6">
          <div v-if="pick(work, 'result')"><dt class="text-ink/75">{{ t('result') }}</dt><dd class="text-lg font-bold">{{ pick(work, 'result') }}</dd></div>
          <div v-if="work.stack.length"><dt class="text-ink/75">{{ t('builtWith') }}</dt><dd class="text-lg">{{ work.stack.join(', ') }}</dd></div>
        </dl>
      </div>
      <WorkShots class="mt-14" :images="work.images" />
      <p v-if="next" class="mt-16">
        <span class="block text-ink/75">{{ t('next') }}</span>
        <RouterLink :to="`/work/${next.slug}`" class="display text-4xl text-blue hover:underline">{{ pick(next, 'title') }}</RouterLink>
      </p>
    </div>
  </main>
</template>
