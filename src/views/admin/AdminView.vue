<script setup>
import { computed, onMounted, provide, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ExternalLink, LogOut } from '@lucide/vue'
import { api } from '../../lib/api'
import { site } from '../../lib/site'
import ItemList from './ItemList.vue'
import LoginForm from './LoginForm.vue'
import MessageList from './MessageList.vue'
import ProfileForm from './ProfileForm.vue'

const route = useRoute()
const router = useRouter()
const data = ref(null)
const status = ref('loading') // loading, login, ready, error
const error = ref('')
const toast = ref({ text: '', bad: false })
let toastTimer

const tab = computed(() => ['works', 'services', 'messages', 'profile'].includes(route.query.tab) ? route.query.tab : 'works')
const unread = computed(() => data.value?.messages.filter((m) => !m.is_read).length ?? 0)
const tabs = computed(() => [
  ['works', 'Work'],
  ['services', 'Services'],
  ['messages', unread.value ? `Messages (${unread.value} new)` : 'Messages'],
  ['profile', 'Profile'],
])

function say(text, bad = false) {
  clearTimeout(toastTimer)
  toast.value = { text, bad }
  toastTimer = setTimeout(() => (toast.value.text = ''), bad ? 7000 : 3000)
}

// Every admin change goes through here: one place for errors and expired logins.
async function run(method, path, body, done) {
  try {
    const result = await api(method, `/admin${path}`, body)
    site.value = null // the public pages reload fresh content next time
    if (done) say(done)
    return result
  } catch (e) {
    if (e.status === 401) status.value = 'login'
    say(e.message, true)
    return null
  }
}
provide('run', run)
provide('say', say)

async function load() {
  status.value = 'loading'
  try {
    data.value = await api('GET', '/admin/data')
    status.value = 'ready'
  } catch (e) {
    status.value = e.status === 401 ? 'login' : 'error'
    error.value = e.message
  }
}

async function logout() {
  await api('POST', '/logout').catch(() => {})
  data.value = null
  status.value = 'login'
}

onMounted(() => {
  document.title = 'Admin, Morm Borenn'
  load()
})
</script>

<template>
  <div class="admin min-h-screen">
    <LoginForm v-if="status === 'login'" @done="load" />
    <p v-else-if="status === 'loading'" class="p-10">Loading</p>
    <div v-else-if="status === 'error'" role="alert" class="p-10">
      <p>{{ error }}</p>
      <button class="a-btn a-main mt-4" @click="load">Try again</button>
    </div>
    <template v-else>
      <header class="bg-night text-white">
        <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
          <nav class="-mx-3 flex w-full flex-wrap sm:w-auto sm:flex-1">
            <button
              v-for="[id, label] in tabs"
              :key="id"
              class="min-h-11 rounded-md px-3 hover:bg-white/10"
              :class="tab === id && 'bg-white font-bold !text-night hover:!bg-white'"
              :aria-current="tab === id ? 'page' : undefined"
              @click="router.push({ query: { tab: id } })"
            >
              {{ label }}
            </button>
          </nav>
          <a href="/" target="_blank" class="flex min-h-11 items-center gap-2 hover:underline"><ExternalLink :size="17" aria-hidden="true" />View site</a>
          <button class="flex min-h-11 items-center gap-2 hover:underline" @click="logout"><LogOut :size="17" aria-hidden="true" />Log out</button>
        </div>
      </header>
      <main class="mx-auto max-w-5xl px-5 py-9">
        <ItemList v-if="tab === 'works'" key="works" v-model="data.works" kind="works" />
        <ItemList v-else-if="tab === 'services'" key="services" v-model="data.services" kind="services" />
        <MessageList v-else-if="tab === 'messages'" v-model="data.messages" />
        <ProfileForm v-else v-model="data.profile" />
      </main>
    </template>
    <div role="status" aria-live="polite" class="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      <p v-if="toast.text" class="rounded-md px-5 py-3 text-white shadow-lg" :class="toast.bad ? 'bg-red' : 'bg-night'">{{ toast.text }}</p>
    </div>
  </div>
</template>

<style>
.admin { background: #f4f6f7; color: var(--color-ink); }
.a-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 2.75rem; padding: 0 1.1rem; border-radius: 6px; border: 1px solid #8b9b96; background: #fff; font-weight: 600; }
.a-btn:hover { border-color: var(--color-ink); }
.a-btn:disabled { opacity: 0.4; cursor: default; }
.a-main { background: var(--color-blue); border-color: var(--color-blue); color: #fff; }
.a-main:hover { background: #15337f; }
.a-icon { width: 2.75rem; padding: 0; }
.a-danger { background: var(--color-red); border-color: var(--color-red); color: #fff; }
.a-field { display: block; font-weight: 600; }
.a-field small { font-weight: 400; font-size: 0.9rem; color: #52605c; }
.a-field input, .a-field textarea, .a-field select { display: block; width: 100%; margin-top: 0.3rem; padding: 0.6rem 0.8rem; border: 1px solid #8b9b96; border-radius: 6px; background: #fff; font-weight: 400; }
.a-pair { display: grid; gap: 1.1rem; }
@media (min-width: 700px) { .a-pair { grid-template-columns: 1fr 1fr; } }
</style>
