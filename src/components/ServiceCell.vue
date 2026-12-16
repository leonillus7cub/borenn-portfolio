<script setup>
import { pick, t } from '../lib/lang'
import { topic } from '../lib/site'

defineProps({ service: { type: Object, required: true } })
const colors = { blue: '#7aa5ff', yellow: '#e8b04a', red: '#ff7a6b', white: '#f2f1ee', green: '#4cc38a' }
</script>

<template>
  <article class="cell" :style="{ '--c': colors[service.color] }">
    <h3 class="title text-2xl">{{ pick(service, 'title') }}</h3>
    <p class="mt-4 text-dim">{{ pick(service, 'summary') }}</p>
    <p v-if="pick(service, 'price')" class="mt-4">{{ pick(service, 'price') }}</p>
    <a href="#contact" class="label ask" @click="topic = service.title_en">
      {{ t('ask') }}<span class="sr-only">: {{ pick(service, 'title') }}</span>
    </a>
  </article>
</template>

<style scoped>
.cell { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 19rem; padding: 2.25rem var(--edge) 1.5rem; transition: background-color 0.2s; }
.cell::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: var(--c); transform: scaleX(0.16); transform-origin: 0 50%; transition: transform 0.35s ease-out; }
.cell:hover, .cell:focus-within { background: var(--color-raised); }
.cell:hover::before, .cell:focus-within::before { transform: none; }
.ask { margin-top: auto; padding-block: 1.25rem 0.6rem; color: var(--c); }
.ask:hover { text-decoration: underline; text-underline-offset: 5px; }
</style>
