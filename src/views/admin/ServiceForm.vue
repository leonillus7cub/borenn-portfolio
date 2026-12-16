<script setup>
import { reactive } from 'vue'
import ServiceCell from '../../components/ServiceCell.vue'
import FormActions from './FormActions.vue'

const props = defineProps({ item: { type: Object, required: true }, saving: Boolean })
defineEmits(['save', 'cancel'])
const form = reactive({ ...props.item })
const colors = ['blue', 'yellow', 'red', 'white', 'green']
</script>

<template>
  <form class="space-y-6" @submit.prevent="$emit('save', { ...form })">
    <h1 class="text-2xl font-bold">{{ item.id ? 'Edit service' : 'Add service' }}</h1>
    <div class="max-w-sm bg-ground text-paper" inert><ServiceCell :service="{ ...form, title_en: form.title_en || 'Service name' }" /></div>
    <fieldset>
      <legend class="font-semibold">Accent colour</legend>
      <div class="mt-2 flex flex-wrap gap-5">
        <label v-for="c in colors" :key="c" class="flex min-h-11 cursor-pointer items-center gap-2 capitalize"><input v-model="form.color" type="radio" :value="c" class="size-5 accent-blue" />{{ c }}</label>
      </div>
    </fieldset>
    <div class="a-pair">
      <label class="a-field">English title<input v-model="form.title_en" required maxlength="80" /></label>
      <label class="a-field">Khmer title<input v-model="form.title_km" lang="km" maxlength="80" /></label>
      <label class="a-field">English description<textarea v-model="form.summary_en" rows="3" maxlength="300"></textarea></label>
      <label class="a-field">Khmer description<textarea v-model="form.summary_km" lang="km" rows="3" maxlength="400"></textarea></label>
      <label class="a-field">English price <small>optional, for example “From $150”</small><input v-model="form.price_en" maxlength="60" /></label>
      <label class="a-field">Khmer price <small>optional</small><input v-model="form.price_km" lang="km" maxlength="60" /></label>
    </div>
    <FormActions v-model="form.published" :saving="saving" @cancel="$emit('cancel')" />
  </form>
</template>
