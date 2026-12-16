<script setup>
import { reactive, ref } from 'vue'
import { api } from '../lib/api'
import { fullName, pick, t } from '../lib/lang'
import { topic } from '../lib/site'
import { social } from '../lib/social'
import SectionBar from './SectionBar.vue'

defineProps({ profile: { type: Object, required: true }, services: { type: Array, required: true } })

const blank = { name: '', contact: '', body: '', website: '' }
const form = reactive({ ...blank })
const state = ref('idle')
const error = ref('')

async function send() {
  state.value = 'sending'
  error.value = ''
  try {
    await api('POST', '/messages', { ...form, topic: topic.value })
    Object.assign(form, blank)
    topic.value = ''
    state.value = 'sent'
  } catch (e) {
    error.value = e.message
    state.value = 'idle'
  }
}
</script>

<template>
  <section id="contact">
    <SectionBar :title="t('contact')" />
    <div class="grid lg:grid-cols-2">
      <div class="flex flex-col">
        <h2 class="title title-xl edge py-16 md:py-24">{{ t('contactTitle') }}</h2>
        <dl class="mt-auto">
          <div v-if="profile.telegram" class="way edge">
            <dt class="label text-dim">{{ t('telegram') }}</dt>
            <dd><a class="textlink" :href="`https://t.me/${profile.telegram}`" target="_blank" rel="noopener">@{{ profile.telegram }}</a></dd>
          </div>
          <div v-for="s in (profile.links ?? []).map(social)" :key="s.url" class="way edge">
            <dt class="label text-dim">{{ s.name }}</dt>
            <dd><a class="textlink break-all" :href="s.url" target="_blank" rel="noopener">{{ s.handle }}</a></dd>
          </div>
          <div v-if="profile.phone" class="way edge">
            <dt class="label text-dim">{{ t('phone') }}</dt>
            <dd><a class="textlink" :href="`tel:${profile.phone.replace(/\s/g, '')}`">{{ profile.phone }}</a></dd>
          </div>
          <div v-if="profile.email" class="way edge">
            <dt class="label text-dim">{{ t('email') }}</dt>
            <dd><a class="textlink break-all" :href="`mailto:${profile.email}`">{{ profile.email }}</a></dd>
          </div>
        </dl>
      </div>

      <div class="edge border-t border-line py-12 md:py-16 lg:border-t-0 lg:border-l">
        <div v-if="state === 'sent'" role="status">
          <p class="text-xl">{{ t('sent') }}</p>
          <button class="btn btn-line label mt-6" @click="state = 'idle'">{{ t('another') }}</button>
        </div>
        <form v-else class="space-y-6" @submit.prevent="send">
          <label class="field">{{ t('name') }}<input v-model="form.name" required maxlength="80" autocomplete="name" /></label>
          <label class="field">{{ t('reach') }}<input v-model="form.contact" required maxlength="120" /></label>
          <label class="field">
            {{ t('topic') }}
            <select v-model="topic">
              <option v-for="s in services" :key="s.id" :value="s.title_en">{{ pick(s, 'title') }}</option>
              <option value="">{{ t('other') }}</option>
            </select>
          </label>
          <label class="field">{{ t('message') }}<textarea v-model="form.body" required maxlength="2000" rows="5"></textarea></label>
          <div class="absolute -left-[9999px]" aria-hidden="true">
            <label>Website<input v-model="form.website" tabindex="-1" autocomplete="off" /></label>
          </div>
          <p v-if="error" role="alert" class="border border-[#ff7a6b] px-4 py-3 text-[#ff9d92]">{{ error }}</p>
          <button class="btn label" :disabled="state === 'sending'">{{ state === 'sending' ? t('sending') : t('send') }}</button>
        </form>
      </div>
    </div>
    <footer class="label edge border-t border-line py-6 text-dim">{{ fullName(profile) }}, {{ pick(profile, 'location') }}</footer>
  </section>
</template>

<style scoped>
.way { display: grid; grid-template-columns: 7rem 1fr; align-items: center; gap: 1rem; padding-block: 1.15rem; border-top: 1px solid var(--color-line); }
.field { display: block; }
.field input, .field select, .field textarea { display: block; width: 100%; margin-top: 0.45rem; padding: 0.75rem 0.9rem; border: 1px solid #686c75; border-radius: 0; background: var(--color-raised); color: var(--color-paper); }
.field :focus { border-color: var(--color-accent); }
</style>
