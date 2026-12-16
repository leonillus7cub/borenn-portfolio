<script setup>
import { computed, onMounted, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { pick, t } from '../lib/lang'
import { loadSite, site } from '../lib/site'
import LoadGate from '../components/LoadGate.vue'
import NotFound from './NotFound.vue'
import SiteNav from '../components/SiteNav.vue'

const route = useRoute()
onMounted(loadSite)
const index = computed(() => site.value?.works.findIndex((w) => w.slug === route.params.slug) ?? -1)
const work = computed(() => site.value?.works[index.value])
const tall = computed(() => work.value?.images[0]?.height > work.value?.images[0]?.width)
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
    <SiteNav />
    <div class="edge py-14 md:py-20">
      <RouterLink to="/#work" class="label textlink text-dim">{{ t('back') }}</RouterLink>
      <h1 class="title mt-7 text-[clamp(2.4rem,6.4vw,5.25rem)]">{{ pick(work, 'title') }}</h1>
      <p v-if="work.wip" class="wip label mt-7">{{ t('wip') }}</p>
    </div>
    <div class="grid border-y border-line lg:grid-cols-2">
      <div class="edge py-10 md:py-14">
        <p class="max-w-[36rem] whitespace-pre-line text-lg">{{ pick(work, 'summary') }}</p>
        <a v-if="work.link" :href="work.link" target="_blank" rel="noopener" class="btn label mt-8">{{ t('visit') }}</a>
      </div>
      <dl class="border-t border-line lg:border-t-0 lg:border-l">
        <div v-if="work.client" class="fact edge"><dt class="label text-dim">{{ t('client') }}</dt><dd>{{ [work.client, work.year].filter(Boolean).join(', ') }}</dd></div>
        <div v-if="pick(work, 'result')" class="fact edge"><dt class="label text-dim">{{ t('result') }}</dt><dd>{{ pick(work, 'result') }}</dd></div>
        <div v-if="work.stack.length" class="fact edge"><dt class="label text-dim">{{ t('builtWith') }}</dt><dd>{{ work.stack.join(', ') }}</dd></div>
      </dl>
    </div>
    <div class="shots edge bg-raised" :class="tall && 'tall'">
      <img v-for="i in work.images" :key="i.key" :src="`/images/${i.key}`" :alt="i.alt" :width="i.width" :height="i.height" loading="lazy" />
    </div>
    <RouterLink v-if="next" :to="`/work/${next.slug}`" class="edge block border-t border-line py-12 hover:bg-raised">
      <span class="label text-dim">{{ t('next') }}</span>
      <span class="title title-xl mt-2 block">{{ pick(next, 'title') }}</span>
    </RouterLink>
  </main>
</template>

<style scoped>
.fact { display: grid; grid-template-columns: 8rem 1fr; gap: 1rem; padding-block: 1.35rem; }
.fact dt { padding-top: 0.2rem; }
.fact + .fact { border-top: 1px solid var(--color-line); }
.shots { display: grid; justify-items: center; gap: 2rem; padding-block: clamp(1.5rem, 5vw, 4.5rem); }
.shots img { width: 100%; max-width: 72rem; height: auto; border-radius: 10px; box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1); }
.tall { grid-template-columns: repeat(auto-fit, minmax(9.5rem, 20rem)); justify-content: center; align-items: start; }
.tall img { border-radius: 6% / 2.9%; }
</style>
