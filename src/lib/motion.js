import { onBeforeUnmount, onMounted, ref } from 'vue'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const saved = localStorage.getItem('motion')

// Off when the device asks for less motion, or when the visitor presses pause.
export const motionOn = ref(saved ? saved === 'on' : !reduced.matches)

export function toggleMotion() {
  motionOn.value = !motionOn.value
  localStorage.setItem('motion', motionOn.value ? 'on' : 'off')
  wake()
}

// One loop for the whole page. It sleeps when nothing moves, so an idle page costs nothing.
const jobs = new Set()
let frame = 0
let lastY = 0

function tick() {
  const y = window.scrollY
  const speed = y - lastY // pixels since the last frame
  lastY = y
  let busy = speed !== 0
  for (const job of jobs) if (job({ y, speed, height: window.innerHeight })) busy = true
  frame = busy ? requestAnimationFrame(tick) : 0
}
function wake() {
  if (frame) return
  frame = requestAnimationFrame(tick)
}

// `job` runs on every frame while the page moves. Return true to ask for another frame.
export function onScrollFrame(job) {
  onMounted(() => {
    if (!jobs.size) {
      lastY = window.scrollY
      addEventListener('scroll', wake, { passive: true })
      addEventListener('resize', wake)
    }
    jobs.add(job)
    wake()
  })
  onBeforeUnmount(() => {
    jobs.delete(job)
    if (!jobs.size) {
      removeEventListener('scroll', wake)
      removeEventListener('resize', wake)
    }
  })
}
