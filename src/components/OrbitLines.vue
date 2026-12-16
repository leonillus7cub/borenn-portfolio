<script setup>
import { ref } from 'vue'
import { motionOn, onScrollFrame } from '../lib/motion'

// Thin arcs that turn slowly around one centre, and a little faster while you scroll.
const rings = [
  { r: 190, dash: '24 76', color: '#7aa5ff', time: 70 },
  { r: 285, dash: '15 85', color: '#4cc38a', time: -95 },
  { r: 390, dash: '19 81', color: '#b08cff', time: 120 },
  { r: 500, dash: '11 89', color: '#e8a33d', time: -150 },
]
const svg = ref(null)
onScrollFrame(({ y }) => {
  svg.value.style.transform = motionOn.value ? `rotate(${y * 0.04}deg)` : ''
})
</script>

<template>
  <svg ref="svg" class="orbits" :class="!motionOn && 'still'" viewBox="-510 -510 1020 1020" aria-hidden="true">
    <g v-for="ring in rings" :key="ring.r">
      <circle :r="ring.r" stroke="#25282d" />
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
