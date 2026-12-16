import { ref } from 'vue'

// Calm space music that the browser plays from this code, so there is no audio file to download and no licence to pay for.
// It starts by itself as soon as the browser allows sound, unless the visitor turned it off before.
export const musicOn = ref(false)

const BAR = 9 // seconds each chord lasts
const VOLUME = 0.8
// Numbers are piano keys in MIDI: 60 is middle C and 69 is the A at 440 Hz.
const CHORDS = [
  [41, 48, 57, 64, 67], // F major 9, without the third low down so it stays clear
  [45, 52, 60, 64, 67], // A minor 7
  [38, 50, 57, 60, 64], // D minor 9
  [43, 50, 57, 60, 64], // G, left open
]
const BELLS = [69, 72, 74, 76, 79, 81, 84] // every one of these fits every chord above
const hertz = (key) => 440 * 2 ** ((key - 69) / 12)

// The "room": noise that fades away. Playing a sound through it gives a long echo, like a big empty hall.
function hall(ctx, seconds = 4.5) {
  const size = Math.floor(ctx.sampleRate * seconds)
  const buffer = ctx.createBuffer(2, size, ctx.sampleRate)
  for (let side = 0; side < 2; side++) {
    const data = buffer.getChannelData(side)
    for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 3
  }
  return new ConvolverNode(ctx, { buffer })
}

// Wires: notes -> soft filter -> dry sound and hall -> volume -> speakers. Works for live sound and for a test recording.
export function buildRig(ctx) {
  const master = new GainNode(ctx, { gain: 0 })
  const limit = new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 6 })
  const room = hall(ctx)
  const dry = new GainNode(ctx, { gain: 0.6 })
  const wet = new GainNode(ctx, { gain: 0.9 })
  const pad = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 750, Q: 0.4 })
  const bells = new GainNode(ctx, { gain: 1 })
  // The filter opens and closes slowly, so a held chord never sounds frozen.
  const sway = new OscillatorNode(ctx, { frequency: 0.045 })
  sway.connect(new GainNode(ctx, { gain: 300 })).connect(pad.frequency)
  sway.start()
  for (const source of [pad, bells]) {
    source.connect(dry)
    source.connect(room)
  }
  room.connect(wet)
  dry.connect(limit)
  wet.connect(limit)
  limit.connect(master).connect(ctx.destination)
  return { master, pad, bells }
}

function padNote(ctx, out, key, at) {
  const end = at + BAR + 5
  const gain = new GainNode(ctx, { gain: 0 })
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(0.05, at + 4)
  gain.gain.setValueAtTime(0.05, at + BAR - 1)
  gain.gain.linearRampToValueAtTime(0, end)
  gain.connect(out)
  // Two voices slightly out of tune with each other sound wide and warm.
  for (const detune of [-6, 6]) {
    const voice = new OscillatorNode(ctx, { type: 'sawtooth', frequency: hertz(key), detune })
    voice.connect(gain)
    voice.start(at)
    voice.stop(end)
  }
}

function bell(ctx, out, key, at) {
  const pan = new StereoPannerNode(ctx, { pan: Math.random() * 1.4 - 0.7 })
  pan.connect(out)
  for (const [times, loud] of [[1, 0.05], [2, 0.012]]) {
    const gain = new GainNode(ctx, { gain: 0 })
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(loud, at + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 3.5)
    const voice = new OscillatorNode(ctx, { frequency: hertz(key) * times })
    voice.connect(gain).connect(pan)
    voice.start(at)
    voice.stop(at + 3.6)
  }
}

// Writes one chord and a few random bells, like stars that blink. The bells differ each time, so the loop never repeats exactly.
export function playBar(ctx, rig, bar, at) {
  for (const key of CHORDS[bar % CHORDS.length]) padNote(ctx, rig.pad, key, at)
  for (let beat = 0; beat < 6; beat++) {
    if (Math.random() < 0.55) bell(ctx, rig.bells, BELLS[Math.floor(Math.random() * BELLS.length)], at + beat * 1.5 + Math.random() * 0.25)
  }
}

let ctx, rig, timer, resting
let armed = false
let bar = 0
let next = 0

// Keeps one bar ready ahead of time. Audio time stops while the sound is suspended, so nothing piles up.
function fill() {
  while (next < ctx.currentTime + 2) {
    playBar(ctx, rig, bar++, next)
    next += BAR
  }
}

function fade(to, seconds) {
  const { gain } = rig.master
  gain.cancelScheduledValues(ctx.currentTime)
  gain.setTargetAtTime(to, ctx.currentTime, seconds / 3)
}

function prepare() {
  if (ctx) return
  ctx = new AudioContext()
  rig = buildRig(ctx)
  next = ctx.currentTime + 0.1
  document.addEventListener('visibilitychange', () => {
    if (musicOn.value) document.hidden ? ctx.suspend() : ctx.resume()
  })
}

// For the buttons: plays or stops, and remembers the choice for the next visit.
export function chooseMusic(on) {
  localStorage.setItem('music', on ? 'on' : 'off')
  disarm()
  setMusic(on)
}

// Most browsers block sound until the visitor clicks, taps or presses a key. Some allow it at once on sites people visit often.
// So try straight away, and also listen for the first click anywhere on the page.
const GESTURES = ['pointerup', 'click', 'keydown']
export function autoMusic() {
  if (armed || musicOn.value || localStorage.getItem('music') === 'off') return
  armed = true
  for (const g of GESTURES) addEventListener(g, firstTouch, true)
  prepare()
  ctx.onstatechange = () => {
    if (!armed || ctx.state !== 'running' || document.hidden) return
    disarm()
    setMusic(true)
  }
}
function firstTouch(e) {
  if (e.target.closest?.('[data-music]')) return // that button decides for itself
  if (navigator.userActivation && !navigator.userActivation.isActive) return // Escape, for example, does not count
  disarm()
  setMusic(true)
}
export function disarm() {
  armed = false
  for (const g of GESTURES) removeEventListener(g, firstTouch, true)
}

export function setMusic(on) {
  if (on === musicOn.value) return
  musicOn.value = on
  clearTimeout(resting)
  if (on) {
    prepare()
    ctx.resume()
    fill()
    timer = setInterval(fill, 500)
    fade(VOLUME, 2)
  } else {
    fade(0, 0.8)
    clearInterval(timer)
    resting = setTimeout(() => ctx.suspend(), 1200)
  }
}
