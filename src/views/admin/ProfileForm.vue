<script setup>
import { computed, inject, reactive, ref } from 'vue'
import { Plus, Trash2 } from '@lucide/vue'
import ImagePicker from './ImagePicker.vue'

const profile = defineModel({ type: Object })
const run = inject('run')
const saving = ref(false)
const uploading = ref(false)

const form = reactive({
  name: '', photo: null, headline_en: '', headline_km: '', intro_en: '', intro_km: '', about_en: '', about_km: '',
  location_en: '', location_km: '', email: '', phone: '', telegram: '', links: [], history: [],
  ...JSON.parse(JSON.stringify(profile.value ?? {})),
})
const photos = computed({ get: () => (form.photo ? [form.photo] : []), set: (list) => (form.photo = list[0] ?? null) })

async function save() {
  saving.value = true
  const saved = await run('PUT', '/profile', form, 'Saved')
  if (saved) profile.value = saved
  saving.value = false
}
</script>

<template>
  <form class="space-y-7" @submit.prevent="save">
    <h1 class="text-2xl font-bold">Profile</h1>
    <section>
      <h2 class="font-semibold">Your photo</h2>
      <p class="mb-3 text-[#52605c]">Use a PNG with the background removed, cropped at the waist. It stands between the two words of your name.</p>
      <ImagePicker v-model="photos" v-model:busy="uploading" :max="1" />
    </section>
    <label class="a-field">Name<input v-model="form.name" required maxlength="80" /></label>
    <div class="a-pair">
      <label class="a-field">English headline<input v-model="form.headline_en" maxlength="120" /></label>
      <label class="a-field">Khmer headline<input v-model="form.headline_km" lang="km" maxlength="120" /></label>
      <label class="a-field">English introduction<textarea v-model="form.intro_en" rows="4" maxlength="400"></textarea></label>
      <label class="a-field">Khmer introduction<textarea v-model="form.intro_km" lang="km" rows="4" maxlength="400"></textarea></label>
      <label class="a-field">English about<textarea v-model="form.about_en" rows="10" maxlength="1500"></textarea></label>
      <label class="a-field">Khmer about<textarea v-model="form.about_km" lang="km" rows="10" maxlength="1500"></textarea></label>
      <label class="a-field">English location<input v-model="form.location_en" maxlength="120" /></label>
      <label class="a-field">Khmer location<input v-model="form.location_km" lang="km" maxlength="120" /></label>
      <label class="a-field">Telegram username<input v-model="form.telegram" maxlength="60" /></label>
      <label class="a-field">Phone<input v-model="form.phone" type="tel" maxlength="40" /></label>
      <label class="a-field">Email<input v-model="form.email" type="email" maxlength="120" /></label>
    </div>
    <section class="space-y-3">
      <h2 class="font-semibold">Social media</h2>
      <p class="text-[#52605c]">Paste the full link to your page, like https://www.facebook.com/yourname. The site shows the right name for it.</p>
      <div v-for="(_, i) in form.links" :key="i" class="flex gap-2">
        <input v-model="form.links[i]" class="min-w-0 flex-1 rounded-md border border-[#8b9b96] bg-white px-3 py-2.5" type="url" maxlength="300" :aria-label="`Social media link ${i + 1}`" />
        <button type="button" class="a-btn" :aria-label="`Remove social media link ${i + 1}`" @click="form.links.splice(i, 1)"><Trash2 :size="18" aria-hidden="true" /></button>
      </div>
      <button v-if="form.links.length < 8" type="button" class="a-btn" @click="form.links.push('')"><Plus :size="18" aria-hidden="true" />Add a link</button>
    </section>
    <section class="space-y-4">
      <h2 class="font-semibold">Jobs and education</h2>
      <div v-for="(h, i) in form.history" :key="i" class="rounded-md bg-white p-4">
        <div class="a-pair">
          <label class="a-field">Years<input v-model="h.years" maxlength="40" /></label>
          <label class="a-field">Place<input v-model="h.place" maxlength="120" /></label>
          <label class="a-field">English role<input v-model="h.role_en" maxlength="120" /></label>
          <label class="a-field">Khmer role<input v-model="h.role_km" lang="km" maxlength="120" /></label>
        </div>
        <button type="button" class="a-btn mt-3" @click="form.history.splice(i, 1)"><Trash2 :size="18" aria-hidden="true" />Remove</button>
      </div>
      <button type="button" class="a-btn" @click="form.history.unshift({ years: '', place: '', role_en: '', role_km: '' })"><Plus :size="18" aria-hidden="true" />Add a job or course</button>
    </section>
    <div class="sticky bottom-0 flex justify-end border-t border-[#cfdad6] bg-[#f4f7f6] py-4">
      <button class="a-btn a-main" :disabled="saving || uploading">{{ uploading ? 'Uploading photo' : saving ? 'Saving' : 'Save' }}</button>
    </div>
  </form>
</template>
