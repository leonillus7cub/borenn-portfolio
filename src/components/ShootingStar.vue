<script setup>
import { ref } from 'vue'

// One flight every 5 seconds. Each flight starts from a new place, so it never looks like a loop.
const random = (min, max) => min + Math.random() * (max - min)
// Start in the open sky, left or right of the portrait, so you always see it.
const flight = () => ({ left: `${Math.random() < 0.35 ? random(28, 36) : random(78, 102)}%`, top: `${random(16, 30)}%`, '--angle': `${random(148, 162)}deg` })
const path = ref(flight())
</script>

<template>
  <div class="path" :style="path"><div class="star" @animationiteration="path = flight()"></div></div>
</template>

<style scoped>
.path { position: absolute; width: 0; height: 0; transform: rotate(var(--angle)); }
.star { position: absolute; right: 0; width: 16rem; height: 2px; border-radius: 2px; opacity: 0; background: linear-gradient(90deg, transparent, #4d8dff 55%, #fff); animation: shoot 5s linear infinite; }
.star::after { content: ''; position: absolute; right: -3px; top: -2px; width: 6px; height: 6px; border-radius: 50%; background: #fff; box-shadow: 0 0 12px 4px #2f7bff; }
/* The flight takes the first second; the star is invisible for the other four. */
@keyframes shoot {
  0% { opacity: 0; transform: translateX(0) scaleX(0.3); }
  3% { opacity: 1; }
  14% { opacity: 1; }
  22%, 100% { opacity: 0; transform: translateX(44rem) scaleX(1); }
}
</style>
