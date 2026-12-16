<script setup>
import { inject, ref } from 'vue'
import { ArrowLeft, ArrowRight, ImagePlus, Trash2 } from '@lucide/vue'
import { uploadImage } from '../../lib/api'

const images = defineModel({ type: Array, required: true })
const busy = defineModel('busy', { type: Boolean })
const props = defineProps({ max: { type: Number, default: 12 } })
const say = inject('say')
const over = ref(false)

async function add(files) {
  const list = [...files].slice(0, props.max === 1 ? 1 : props.max - images.value.length)
  if (!list.length) return
  busy.value = true
  for (const file of list) {
    try {
      const image = await uploadImage(file)
      images.value = props.max === 1 ? [image] : [...images.value, image]
    } catch (e) {
      say(e.message, true)
    }
  }
  busy.value = false
}
function drop(e) {
  over.value = false
  add(e.dataTransfer.files)
}
function move(i, by) {
  const list = [...images.value]
  list.splice(i + by, 0, list.splice(i, 1)[0])
  images.value = list
}
</script>

<template>
  <div>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="(img, i) in images" :key="img.key" class="rounded-md bg-white p-3">
        <img :src="`/images/${img.key}`" :alt="img.alt" class="h-40 w-full rounded bg-wall object-contain" />
        <label class="a-field mt-2">Describe this image<input v-model="img.alt" maxlength="200" /></label>
        <div class="mt-2 flex gap-1.5">
          <template v-if="max > 1">
            <button type="button" class="a-btn a-icon" :disabled="i === 0" :aria-label="`Move image ${i + 1} earlier`" title="Move earlier" @click="move(i, -1)"><ArrowLeft :size="18" /></button>
            <button type="button" class="a-btn a-icon" :disabled="i === images.length - 1" :aria-label="`Move image ${i + 1} later`" title="Move later" @click="move(i, 1)"><ArrowRight :size="18" /></button>
          </template>
          <button type="button" class="a-btn a-icon ml-auto" :aria-label="`Remove image ${i + 1}`" title="Remove" @click="images = images.filter((x) => x !== img)"><Trash2 :size="18" /></button>
        </div>
      </li>
    </ul>
    <label
      v-if="max === 1 || images.length < max"
      class="mt-4 flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-[#8b9b96] p-4 text-center focus-within:outline-3 focus-within:outline-blue hover:border-blue"
      :class="over && 'border-blue bg-white'"
      @dragover.prevent="over = true"
      @dragleave="over = false"
      @drop.prevent="drop"
    >
      <ImagePlus :size="24" aria-hidden="true" />
      {{ busy ? 'Uploading' : max === 1 ? 'Choose a photo, or drop it here' : 'Choose images, or drop them here' }}
      <input type="file" class="sr-only" accept="image/*" :multiple="max > 1" :disabled="busy" @change="add($event.target.files); $event.target.value = ''" />
    </label>
  </div>
</template>
