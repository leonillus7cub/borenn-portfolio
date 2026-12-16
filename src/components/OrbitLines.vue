<script setup>
import { ref } from 'vue'
import { motionOn, onScrollFrame } from '../lib/motion'

// Thin circles around one centre. The logos in OrbitLogos travel on the first three, and the last has an arc of its own.
const rings = [
  { r: 190 },
  { r: 285 },
  { r: 390 },
  { r: 500, dash: '11 89', color: '#4fb3d9', time: -56 },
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
      <circle v-if="ring.dash" :r="ring.r" :stroke="ring.color" :stroke-dasharray="ring.dash" pathLength="100" stroke-linecap="round" class="arc" :style="{ animationDuration: `${Math.abs(ring.time)}s`, animationDirection: ring.time < 0 ? 'reverse' : 'normal' }" />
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
