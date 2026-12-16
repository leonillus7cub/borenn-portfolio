<script setup>
import { reactive, ref } from 'vue'
import { api } from '../lib/api'
import { pick, t } from '../lib/lang'
import { topic } from '../lib/site'
import SunRays from './SunRays.vue'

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
  <section id="contact" class="contact relative overflow-hidden bg-night text-white">
    <SunRays />
    <div class="wrap relative grid gap-14 py-20 md:grid-cols-2 md:gap-20 md:py-28">
      <div>
        <h2 class="display text-5xl md:text-6xl">{{ t('contactTitle') }}</h2>
        <dl class="mt-10 space-y-5 text-lg">
          <div v-if="profile.telegram">
            <dt class="text-base text-white/70">{{ t('telegram') }}</dt>
            <dd><a class="textlink" :href="`https://t.me/${profile.telegram}`" target="_blank" rel="noopener">@{{ profile.telegram }}</a></dd>
          </div>
          <div v-if="profile.phone">
            <dt class="text-base text-white/70">{{ t('phone') }}</dt>
            <dd><a class="textlink" :href="`tel:${profile.phone.replace(/\s/g, '')}`">{{ profile.phone }}</a></dd>
          </div>
          <div v-if="profile.email">
            <dt class="text-base text-white/70">{{ t('email') }}</dt>
            <dd><a class="textlink break-all" :href="`mailto:${profile.email}`">{{ profile.email }}</a></dd>
          </div>
        </dl>
      </div>

      <div v-if="state === 'sent'" role="status" class="self-center">
        <p class="text-xl">{{ t('sent') }}</p>
        <button class="textlink mt-5" @click="state = 'idle'">{{ t('another') }}</button>
      </div>
      <form v-else class="space-y-5" @submit.prevent="send">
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
        <p v-if="error" role="alert" class="rounded-md bg-red px-4 py-3">{{ error }}</p>
        <button class="btn btn-yellow" :disabled="state === 'sending'">{{ state === 'sending' ? t('sending') : t('send') }}</button>
      </form>
    </div>
    <footer class="wrap relative border-t border-white/15 py-7 text-white/70">{{ profile.name }}, {{ pick(profile, 'location') }}</footer>
  </section>
</template>

<style scoped>
.contact { --ray: #191926; --ray-x: 50%; --ray-y: 100%; }
.field { display: block; }
.field input, .field select, .field textarea { display: block; width: 100%; margin-top: 0.4rem; padding: 0.7rem 0.9rem; border: 1px solid #75758c; border-radius: 6px; background: #1c1c2a; color: #fff; }
</style>
