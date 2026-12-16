<script setup>
import { ref } from 'vue'
import { motionOn, onScrollFrame } from '../lib/motion'

// Thin arcs that turn slowly around one centre, and a little faster while you scroll.
const rings = [
  { r: 190, dash: '24 76', color: '#7aa5ff', time: 55 },
  { r: 285, dash: '15 85', color: '#3f6fe0', time: -80 },
  { r: 390, dash: '19 81', color: '#8f86ff', time: 100 },
  { r: 500, dash: '11 89', color: '#4fb3d9', time: -125 },
]
const svg = ref(null)
onScrollFrame(({ y }) => {
  svg.value.style.transform = motionOn.value ? `rotate(${y * 0.04}deg)` : ''
})
</script>

<template>
  <svg ref="svg" class="orbits" :class="!motionOn && 'still'" viewBox="-510 -510 1020 1020" aria-hidden="true">
    <g v-for="ring in rings" :key="ring.r">
      <circle :r="ring.r" stroke="#2a3040" />
      <circle :r="ring.r" :stroke="ring.color" :stroke-dasharray="ring.dash" pathLength="100" stroke-linecap="round" class="arc" :style="{ animationDuration: `${Math.abs(ring.time)}s`, animationDirection: ring.time < 0 ? 'reverse' : 'normal' }" />
    </g>
  </svg>
</template>

<style scoped>
.orbits { pointer-events: none; overflow: visible; }
circle { fill: none; stroke-width: 1.6; }
.arc { animation: turn linear infinite; }
.still .arc { animation-play-state: paused; }
@keyframes turn { to { transform: rotate(360deg); } }
</style>
