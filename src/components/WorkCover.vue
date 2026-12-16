<script setup>
import { computed, ref } from 'vue'
import { motionOn, onScrollFrame } from '../lib/motion'

const props = defineProps({
  images: { type: Array, required: true },
  cover: { type: Object, default: null },
})
const tall = computed(() => props.images[0]?.height > props.images[0]?.width)
const shown = computed(() => props.images.slice(0, tall.value ? 3 : 1))

// The screen lies back, then stands up to face you as it scrolls into view.
const box = ref(null)
const screen = ref(null)
onScrollFrame(({ height }) => {
  if (!screen.value) return
  const top = box.value.getBoundingClientRect().top
  if (top > height * 1.3 || top < -height) return
  const p = motionOn.value ? Math.min(1, Math.max(0, (height - top) / (height * 0.6))) : 1
  screen.value.style.transform = p < 1 ? `perspective(1100px) rotateX(${(1 - p) * 22}deg) scale(${0.9 + p * 0.1})` : ''
})
</script>

<template>
  <div ref="box" class="cover">
    <img v-if="cover" ref="screen" class="thumb" :src="`/images/${cover.key}`" :alt="cover.alt" :width="cover.width" :height="cover.height" loading="lazy" />
    <div v-else-if="shown.length" ref="screen" class="screen" :class="tall ? 'phones' : 'web'">
      <img v-for="i in shown" :key="i.key" :src="`/images/${i.key}`" :alt="i.alt" :width="i.width" :height="i.height" loading="lazy" />
    </div>
  </div>
</template>

<style scoped>
.cover { position: relative; overflow: hidden; aspect-ratio: 16 / 10; border-block: 1px solid var(--color-line); background: radial-gradient(80% 90% at 50% 110%, color-mix(in srgb, var(--c) 34%, transparent), transparent), var(--color-raised); }
.thumb { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 100%; }
.screen { position: absolute; inset: 9% 8% 0; transform-origin: 50% 100%; }
.web img { width: 100%; height: auto; border-radius: 8px; box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1); }
.phones { display: flex; justify-content: center; gap: 4%; }
.phones img { width: 27%; height: auto; align-self: flex-start; border-radius: 6% / 2.9%; box-shadow: 0 0 0 1px rgb(255 255 255 / 0.1); }
</style>
