<script setup>
import { onMounted, ref } from 'vue'

// The galaxy is drawn once. After that CSS only turns the finished picture, which costs almost nothing.
const canvas = ref(null)

function draw() {
  const el = canvas.value
  const size = el.clientWidth
  const scale = Math.min(2, window.devicePixelRatio || 1)
  el.width = el.height = size * scale
  const ctx = el.getContext('2d')
  ctx.scale(scale, scale)
  ctx.translate(size / 2, size / 2)
  ctx.globalCompositeOperation = 'lighter'

  const R = size / 2
  const arms = 3
  const colors = ['#ffffff', '#dbe6ff', '#9dbdff', '#5b8dff', '#a79bff']
  const spread = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5 // mostly near 0

  // A point on a spiral arm: the further out, the more it has turned.
  const place = (far, loose) => {
    const arm = (Math.floor(Math.random() * arms) / arms) * Math.PI * 2
    const angle = arm + far * 4.6 + spread() * loose
    return [Math.cos(angle) * far * R, Math.sin(angle) * far * R]
  }

  for (let i = 0; i < 260; i++) {
    const far = 0.06 + Math.random() * 0.8
    const [x, y] = place(far, 0.5)
    const r = R * (0.05 + Math.random() * 0.09)
    const dust = ctx.createRadialGradient(x, y, 0, x, y, r)
    dust.addColorStop(0, `rgba(${Math.random() < 0.7 ? '20, 92, 255' : '112, 84, 255'}, ${0.1 * (1 - far)})`)
    dust.addColorStop(1, 'transparent')
    ctx.fillStyle = dust
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  const count = size > 1000 ? 2600 : 1300
  for (let i = 0; i < count; i++) {
    const far = Math.pow(Math.random(), 0.75) * 0.98
    const [x, y] = place(far, i % 4 ? 0.75 : 4)
    const big = Math.random() < 0.05
    ctx.globalAlpha = (0.3 + Math.random() * 0.7) * (1 - far * 0.6)
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)]
    ctx.beginPath()
    ctx.arc(x, y, big ? 1.5 + Math.random() * 0.7 : 0.45 + Math.random() * 0.65, 0, Math.PI * 2)
    ctx.fill()
  }
}
onMounted(draw)
</script>

<template>
  <div class="tilt"><canvas ref="canvas" class="galaxy"></canvas></div>
</template>

<style scoped>
/* Seen from an angle, like a real photo of a galaxy. */
.tilt { position: absolute; left: var(--stand); top: 40%; width: 0; height: 0; transform: rotate(-16deg) scaleY(0.62); }
.galaxy { position: absolute; width: 104rem; height: 104rem; left: -52rem; top: -52rem; max-width: none; will-change: transform; animation: swirl 110s linear infinite; }
@keyframes swirl { to { transform: rotate(360deg); } }
@media (max-width: 1023px) { .galaxy { width: 58rem; height: 58rem; left: -29rem; top: -29rem; } }
</style>
