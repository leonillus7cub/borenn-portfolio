<script setup>
import { motionOn } from '../lib/motion'
import OrbitLines from './OrbitLines.vue'
</script>

<!-- Three slow layers: soft light, floating points and turning arcs.
     Only `transform` is animated, so the browser can move them without repainting. -->
<template>
  <div class="backdrop" :class="!motionOn && 'still'" aria-hidden="true">
    <div class="light one"></div>
    <div class="light two"></div>
    <div class="light three"></div>
    <div class="points far"></div>
    <div class="points near"></div>
    <div class="arcs"><OrbitLines /></div>
  </div>
</template>

<style scoped>
.backdrop { position: absolute; z-index: -1; inset: 0; overflow: hidden; }
.light, .points { position: absolute; will-change: transform; }

.light { width: 62rem; height: 62rem; margin: -31rem 0 0 -31rem; border-radius: 50%; animation: 22s ease-in-out infinite alternate; }
.one { left: 30%; top: 40%; background: radial-gradient(closest-side, rgb(38 84 214 / 0.5), transparent); animation-name: drift-one; }
.two { left: 64%; top: 30%; background: radial-gradient(closest-side, rgb(92 70 200 / 0.36), transparent); animation-name: drift-two; animation-duration: 28s; }
.three { left: 48%; top: 80%; background: radial-gradient(closest-side, rgb(20 120 170 / 0.32), transparent); animation-name: drift-three; animation-duration: 34s; }
@keyframes drift-one { from { transform: translate(-14rem, -5rem); } to { transform: translate(15rem, 9rem) scale(1.15); } }
@keyframes drift-two { from { transform: translate(12rem, 8rem) scale(1.1); } to { transform: translate(-15rem, -6rem); } }
@keyframes drift-three { from { transform: translate(-18rem, 4rem); } to { transform: translate(18rem, -8rem); } }

/* Each layer is one tile bigger than the hero and moves by exactly one tile, so the loop has no jump. */
.points { inset: 0 0 calc(-1 * var(--tile)) calc(-1 * var(--tile)); background-size: var(--tile) var(--tile); animation: float linear infinite; }
.far { --tile: 340px; opacity: 0.5; animation-duration: 60s;
  background-image: radial-gradient(1.2px 1.2px at 12% 22%, #b9cdff, transparent), radial-gradient(1px 1px at 47% 71%, #b9cdff, transparent), radial-gradient(1.2px 1.2px at 83% 38%, #b9cdff, transparent), radial-gradient(1px 1px at 66% 8%, #b9cdff, transparent), radial-gradient(1px 1px at 28% 93%, #b9cdff, transparent); }
.near { --tile: 560px; opacity: 0.75; animation-duration: 48s;
  background-image: radial-gradient(2px 2px at 18% 64%, #7aa5ff, transparent), radial-gradient(1.6px 1.6px at 74% 27%, #7aa5ff, transparent), radial-gradient(2px 2px at 55% 88%, #7aa5ff, transparent); }
@keyframes float { to { transform: translate(var(--tile), calc(-1 * var(--tile))); } }

.arcs { position: absolute; inset: 0; mask-image: linear-gradient(#000 42%, transparent 68%); }
.arcs > * { position: absolute; left: var(--stand); top: 34%; width: 88rem; height: 88rem; margin: -44rem 0 0 -44rem; max-width: none; }

.still > * { animation-play-state: paused; }

@media (max-width: 1023px) {
  .light { width: 34rem; height: 34rem; margin: -17rem 0 0 -17rem; }
  .arcs > * { top: 30%; width: 50rem; height: 50rem; margin: -25rem 0 0 -25rem; }
}
</style>
