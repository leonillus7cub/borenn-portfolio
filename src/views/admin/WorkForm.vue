<script setup>
import { reactive, ref } from 'vue'
import FormActions from './FormActions.vue'
import ImagePicker from './ImagePicker.vue'

const props = defineProps({ item: { type: Object, required: true }, saving: Boolean })
const emit = defineEmits(['save', 'cancel'])
const form = reactive({
  ...props.item,
  images: props.item.images.map((i) => ({ ...i })),
  cover: props.item.cover ? [{ ...props.item.cover }] : [],
})
const stack = ref(props.item.stack.join(', '))
const uploading = ref(false)

const submit = () =>
  emit('save', {
    ...form,
    cover: form.cover[0] || null,
    stack: stack.value.split(',').map((s) => s.trim()).filter(Boolean),
  })
</script>

<template>
  <form class="space-y-6" @submit.prevent="submit">
    <h1 class="a-title">{{ item.id ? 'Edit work' : 'Add work' }}</h1>
    <section>
      <h2 class="font-semibold">Thumbnail</h2>
      <p class="mb-3 text-dim">This is the picture on the work list.</p>
      <ImagePicker v-model="form.cover" v-model:busy="uploading" :max="1" />
    </section>
    <section>
      <h2 class="font-semibold">Screenshots</h2>
      <p class="mb-3 text-dim">These stay on the project page. Hide customer names and amounts before you upload.</p>
      <ImagePicker v-model="form.images" v-model:busy="uploading" />
    </section>
    <div class="a-pair">
      <label class="a-field">English title<input v-model="form.title_en" required maxlength="120" /></label>
      <label class="a-field">Khmer title<input v-model="form.title_km" lang="km" maxlength="120" /></label>
      <label class="a-field">Client<input v-model="form.client" maxlength="120" /></label>
      <label class="a-field">Year<input v-model="form.year" maxlength="20" /></label>
      <label class="a-field">English description<textarea v-model="form.summary_en" rows="6" maxlength="1200"></textarea></label>
      <label class="a-field">Khmer description<textarea v-model="form.summary_km" lang="km" rows="6" maxlength="1500"></textarea></label>
      <label class="a-field">English result <small>what got better for the client</small><textarea v-model="form.result_en" rows="2" maxlength="400"></textarea></label>
      <label class="a-field">Khmer result<textarea v-model="form.result_km" lang="km" rows="2" maxlength="500"></textarea></label>
      <label class="a-field">Built with <small>separate with commas</small><input v-model="stack" placeholder="Vue, Node.js, MongoDB" /></label>
      <label class="a-field">Link to the live site <small>optional</small><input v-model="form.link" type="url" placeholder="https://" maxlength="300" /></label>
      <label class="a-field">Page address <small>leave empty to use the title</small><input v-model="form.slug" maxlength="80" /></label>
    </div>
    <label class="flex min-h-11 w-fit cursor-pointer items-center gap-2">
      <input type="checkbox" class="size-5 accent-accent" :checked="!!form.wip" @change="form.wip = $event.target.checked ? 1 : 0" />Under development <small class="text-dim">shows a label on the project</small>
    </label>
    <FormActions v-model="form.published" :saving="saving" :uploading="uploading" @cancel="emit('cancel')" />
  </form>
</template>
