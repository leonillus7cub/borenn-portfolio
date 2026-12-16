<script setup>
import { ref } from 'vue'
import { motionOn, onScrollFrame } from '../lib/motion'

// Painted sun rays. They turn slowly by themselves, and faster as you scroll.
const turn = ref(null)
onScrollFrame(({ y }) => {
  turn.value.style.transform = motionOn.value ? `rotate(${y * 0.05}deg)` : ''
})
</script>

<template>
  <div class="rays" aria-hidden="true">
    <div ref="turn" class="turn"><div class="disc" :class="!motionOn && 'still'"></div></div>
  </div>
</template>

<style scoped>
.rays { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.turn { position: absolute; left: var(--ray-x, 50%); top: var(--ray-y, 50%); width: 0; height: 0; }
.disc { position: absolute; width: 230vmax; height: 230vmax; left: -115vmax; top: -115vmax; border-radius: 50%; animation: spin 150s linear infinite;
  background: repeating-conic-gradient(var(--ray) 0 7.4deg, transparent 7.5deg 14.9deg, var(--ray) 15deg); }
.still { animation-play-state: paused; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
