<script setup>
import { ref } from 'vue'
import { motionOn, onScrollFrame } from '../lib/motion'

// A steel shop shutter over the content. It rolls up as you scroll, and stays open.
const box = ref(null)
const open = ref(motionOn.value ? 0 : 1)

onScrollFrame(({ height }) => {
  if (open.value === 1) return
  if (!motionOn.value) return void (open.value = 1)
  const top = box.value.getBoundingClientRect().top
  const progress = (height * 0.86 - top) / (height * 0.5)
  open.value = Math.max(open.value, Math.min(1, Math.max(0, progress)))
})
</script>

<template>
  <div ref="box" class="relative overflow-hidden rounded-xl">
    <slot />
    <div v-if="open < 1" class="shutter" :style="{ transform: `translateY(${-open * 101}%)` }" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.shutter { position: absolute; inset: -1px; border-bottom: 14px solid #3f565e; will-change: transform;
  background: repeating-linear-gradient(#8ba4ab 0 3px, #77929a 3px 15px, #5d7881 15px 19px, #47606a 19px 20px); }
.shutter::after { content: ''; position: absolute; bottom: 10px; left: 50%; width: 92px; height: 9px; margin-left: -46px; border-radius: 5px; background: #22333a; }
</style>
