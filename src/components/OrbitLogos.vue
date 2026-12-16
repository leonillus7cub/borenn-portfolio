<script setup>
import { techLogos } from '../lib/techLogos'

// Each logo rides on one of the circles from OrbitLines, and `r` says which one.
// `time` is the seconds for one full turn (minus means the other way). `start` is where it begins, as a part of the turn.
// Small screens only have room for the inner circle, so there all logos share it, evenly spaced and at one speed.
// Three are evenly spaced on the inner circle, so some logos are always in view.
const riders = [
  { logo: 'vue', r: 190, time: 120, start: 0.77 },
  { logo: 'mysql', r: 190, time: 120, start: 0.103 },
  { logo: 'node', r: 190, time: 120, start: 0.437 },
  { logo: 'javascript', r: 285, time: -150, start: 0.27 },
  { logo: 'mongodb', r: 390, time: 190, start: 0.23 },
]
</script>

<!-- The arm turns, and the tile turns the other way at the same speed, so the logo always stays upright. -->
<template>
  <div class="orbit-logos">
    <div
      v-for="({ logo, r, time, start }, i) in riders"
      :key="logo"
      class="arm"
      :class="time < 0 && 'back'"
      :style="{ '--r': r, '--place': i / riders.length, '--time': `${Math.abs(time)}s`, '--delay': `${-start * Math.abs(time)}s`, '--glow': techLogos[logo].glow }"
    >
      <div class="trail"></div>
      <div class="seat">
        <div class="tile" :style="{ background: techLogos[logo].tile }">
          <svg viewBox="0 0 24 24" :style="{ width: techLogos[logo].size }">
            <path v-for="[color, d] in techLogos[logo].paths" :key="color" :fill="color" :d="d" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* OrbitLines draws 1020 units across 88rem (50rem on a phone), so one unit is this long. */
.orbit-logos { --unit: calc(88rem / 1020); --size: clamp(3.6rem, 5vw, 5.25rem); position: absolute; left: var(--stand); top: 34%; }
.arm { --reach: calc(var(--r) * var(--unit)); position: absolute; width: calc(var(--reach) * 2); height: calc(var(--reach) * 2); margin: calc(var(--reach) * -1) 0 0 calc(var(--reach) * -1); }
.arm, .tile { animation: turn var(--time) linear var(--delay) infinite; will-change: transform; }
.tile { animation-direction: reverse; }
.back { animation-direction: reverse; }
.back .tile { animation-direction: normal; }
@keyframes turn { to { transform: rotate(360deg); } }

/* A thin line that fades out behind the tile. */
.trail { position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from -60deg, transparent, var(--glow) 60deg, transparent 0); mask-image: radial-gradient(closest-side, transparent calc(100% - 3px), #000 calc(100% - 2px)); }
.back .trail { transform: scaleX(-1); }

.seat { position: absolute; left: 50%; top: 0; width: var(--size); height: var(--size); margin: calc(var(--size) / -2) 0 0 calc(var(--size) / -2); }
.tile { display: grid; place-items: center; width: 100%; height: 100%; overflow: hidden; border-radius: 24%; box-shadow: 0 0 0 1px color-mix(in srgb, var(--glow) 55%, transparent), 0 0 1.6rem color-mix(in srgb, var(--glow) 45%, transparent); }

@media (max-width: 1023px) {
  .orbit-logos { --unit: calc(50rem / 1020); --size: 2.9rem; top: 30%; }
  .arm { --reach: calc(190 * var(--unit)); }
  .arm, .tile { animation-duration: 110s; animation-delay: calc(var(--place) * -110s - 12s); }
  .back { animation-direction: normal; }
  .back .tile { animation-direction: reverse; }
  .back .trail { transform: none; }
}
</style>
