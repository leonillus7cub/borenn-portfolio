<script setup>
import { onMounted, ref } from 'vue'

defineProps({ title: String, text: String })
const emit = defineEmits(['confirm', 'cancel'])
const box = ref(null)
onMounted(() => box.value.showModal())
</script>

<template>
  <dialog ref="box" class="m-auto w-[min(26rem,90vw)] border border-[#686c75] bg-raised p-6 text-paper backdrop:bg-black/70" aria-labelledby="confirm-title" @cancel.prevent="emit('cancel')">
    <h2 id="confirm-title" class="text-xl font-bold">{{ title }}</h2>
    <p class="mt-2">{{ text }}</p>
    <div class="mt-6 flex justify-end gap-3">
      <button class="a-btn" autofocus @click="emit('cancel')">Keep it</button>
      <button class="a-btn a-danger" @click="emit('confirm')">Delete</button>
    </div>
  </dialog>
</template>
