<script setup>
import { ref } from 'vue'
import { onScrollFrame } from '../lib/motion'

defineProps({ title: { type: String, required: true }, note: { type: String, default: '' } })

// Sticks under the menu while you read a section. The line shows how far through it you are.
const bar = ref(null)
const line = ref(null)
onScrollFrame(() => {
  const box = bar.value.parentElement.getBoundingClientRect()
  const top = bar.value.offsetHeight + 52
  const done = (top - box.top) / Math.max(1, box.height - top)
  line.value.style.transform = `scaleX(${Math.min(1, Math.max(0, done))})`
})
</script>

<template>
  <div ref="bar" class="bar label edge">
    <span>{{ title }}</span>
    <span v-if="note" class="text-dim">{{ note }}</span>
    <span ref="line" class="line" aria-hidden="true"></span>
  </div>
</template>

<style scoped>
.bar { position: sticky; top: calc(var(--nav) - 1px); z-index: 30; display: flex; justify-content: space-between; gap: 1rem; padding-block: 0.7rem; border-block: 1px solid var(--color-line); background: rgb(18 19 22 / 0.94); backdrop-filter: blur(10px); }
.line { position: absolute; inset: auto 0 -1px; height: 1px; background: var(--color-accent); transform: scaleX(0); transform-origin: 0 50%; }
</style>
