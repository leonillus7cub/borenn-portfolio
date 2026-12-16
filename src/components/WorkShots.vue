<script setup>
import { computed } from 'vue'

const props = defineProps({ images: { type: Array, required: true }, preview: Boolean })
// Phone screens stand side by side. Wide screens take the full width, one at a time.
const tall = computed(() => props.images[0]?.height > props.images[0]?.width)
const shown = computed(() => (props.preview ? props.images.slice(0, tall.value ? 3 : 1) : props.images))
</script>

<template>
  <div v-if="images.length" :class="tall ? 'grid grid-cols-3 gap-3 sm:gap-5' : 'grid gap-5'">
    <img
      v-for="i in shown"
      :key="i.key"
      class="shot w-full"
      :class="i.height > i.width ? 'shot-phone' : 'shot-web'"
      :src="`/images/${i.key}`"
      :alt="i.alt"
      :width="i.width"
      :height="i.height"
      loading="lazy"
    />
  </div>
</template>
