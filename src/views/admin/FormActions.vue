<script setup>
defineProps({ saving: Boolean, uploading: Boolean })
defineEmits(['cancel'])
const published = defineModel({ required: true })
</script>

<template>
  <div class="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-[#cfdad6] bg-[#f4f7f6] py-4">
    <label class="mr-auto flex min-h-11 cursor-pointer items-center gap-2">
      <input type="checkbox" class="size-5 accent-blue" :checked="!!published" @change="published = $event.target.checked ? 1 : 0" />Show on site
    </label>
    <button type="button" class="a-btn" @click="$emit('cancel')">Cancel</button>
    <button class="a-btn a-main" :disabled="saving || uploading">{{ uploading ? 'Uploading images' : saving ? 'Saving' : 'Save' }}</button>
  </div>
</template>
