<script setup>
import { motionOn } from '../lib/motion'
import GalaxyStars from './GalaxyStars.vue'
import OrbitLines from './OrbitLines.vue'
import OrbitLogos from './OrbitLogos.vue'
import ShootingStar from './ShootingStar.vue'
</script>

<!-- Layers, back to front: soft light, floating stars, a turning galaxy, arcs, logos that travel on the arcs, and a shooting star.
     Only `transform` is animated, so the browser can move them without repainting. -->
<template>
  <div class="backdrop" :class="!motionOn && 'still'" aria-hidden="true">
    <div class="light one"></div>
    <div class="light two"></div>
    <div class="light three"></div>
    <div class="sky">
      <div class="points far"></div>
      <div class="points near"></div>
      <GalaxyStars />
    </div>
    <div class="arcs"><OrbitLines /></div>
    <div class="logos"><OrbitLogos /></div>
    <ShootingStar v-if="motionOn" />
  </div>
</template>

<style scoped>
.backdrop { position: absolute; z-index: -1; inset: 0; overflow: hidden; }
.light, .points { position: absolute; will-change: transform; }

.light { width: 62rem; height: 62rem; margin: -31rem 0 0 -31rem; border-radius: 50%; animation: 11s ease-in-out infinite alternate; }
.one { left: 30%; top: 40%; background: radial-gradient(closest-side, rgb(38 84 214 / 0.5), transparent); animation-name: drift-one; }
.two { left: 64%; top: 30%; background: radial-gradient(closest-side, rgb(92 70 200 / 0.36), transparent); animation-name: drift-two; animation-duration: 14s; }
.three { left: 48%; top: 80%; background: radial-gradient(closest-side, rgb(20 120 170 / 0.32), transparent); animation-name: drift-three; animation-duration: 17s; }
@keyframes drift-one { from { transform: translate(-14rem, -5rem); } to { transform: translate(15rem, 9rem) scale(1.15); } }
@keyframes drift-two { from { transform: translate(12rem, 8rem) scale(1.1); } to { transform: translate(-15rem, -6rem); } }
@keyframes drift-three { from { transform: translate(-18rem, 4rem); } to { transform: translate(18rem, -8rem); } }

/* Each layer is one tile bigger than the hero and moves by exactly one tile, so the loop has no jump. */
.points { inset: 0 0 calc(-1 * var(--tile)) calc(-1 * var(--tile)); background-size: var(--tile) var(--tile); animation: float linear infinite; }
.far { --tile: 210px; opacity: 0.7; animation-duration: 28s;
  background-image: radial-gradient(1.2px 1.2px at 12% 22%, #b9cdff, transparent), radial-gradient(1px 1px at 47% 71%, #b9cdff, transparent), radial-gradient(1.2px 1.2px at 83% 38%, #b9cdff, transparent), radial-gradient(1px 1px at 66% 8%, #b9cdff, transparent), radial-gradient(1px 1px at 28% 93%, #b9cdff, transparent); }
.near { --tile: 380px; opacity: 0.75; animation-duration: 22s;
  background-image: radial-gradient(2px 2px at 18% 64%, #7aa5ff, transparent), radial-gradient(1.6px 1.6px at 74% 27%, #7aa5ff, transparent), radial-gradient(2px 2px at 55% 88%, #7aa5ff, transparent); }
@keyframes float { to { transform: translate(var(--tile), calc(-1 * var(--tile))); } }

/* Stars are dimmed behind the text so it stays easy to read. */
.sky { position: absolute; inset: 0; mask-image: radial-gradient(27rem 17rem at calc(100% - 14rem) 76%, rgb(0 0 0 / 0.22) 60%, #000); }

.arcs { position: absolute; inset: 0; mask-image: linear-gradient(#000 42%, transparent 68%); }
.arcs > * { position: absolute; left: var(--stand); top: 34%; width: 88rem; height: 88rem; margin: -44rem 0 0 -44rem; max-width: none; }

/* Logos fade out before they reach the text at the bottom right and bottom left. */
.logos { position: absolute; inset: 0; mask-image: radial-gradient(30rem 21rem at calc(100% - 13rem) 78%, transparent 72%, #000), radial-gradient(19rem 15rem at 6rem 84%, transparent 70%, #000); mask-composite: intersect; }

.still :deep(*) { animation-play-state: paused; }

@media (max-width: 1023px) {
  .sky { mask-image: linear-gradient(#000 48%, rgb(0 0 0 / 0.22) 62%); }
  .logos { mask-image: linear-gradient(#000 46%, transparent 58%); }
  .light { width: 34rem; height: 34rem; margin: -17rem 0 0 -17rem; }
  .arcs > * { top: 30%; width: 50rem; height: 50rem; margin: -25rem 0 0 -25rem; }
}
</style>
