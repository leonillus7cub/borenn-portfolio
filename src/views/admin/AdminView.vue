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
import SocialList from './SocialList.vue'

const route = useRoute()
const router = useRouter()
const data = ref(null)
const status = ref('loading') // loading, login, ready, error
const error = ref('')
const toast = ref({ text: '', bad: false })
let toastTimer

const tab = computed(() => ['works', 'services', 'messages', 'social', 'profile'].includes(route.query.tab) ? route.query.tab : 'works')
const unread = computed(() => data.value?.messages.filter((m) => !m.is_read).length ?? 0)
const tabs = computed(() => [
  ['works', 'Work'],
  ['services', 'Services'],
  ['messages', unread.value ? `Messages (${unread.value} new)` : 'Messages'],
  ['social', 'Social media'],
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
      <header class="border-b border-line">
        <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 px-5">
          <img src="/logo.svg" alt="" width="35" height="30" />
          <nav class="order-last -mx-5 flex w-[calc(100%+2.5rem)] overflow-x-auto border-t border-line px-2 lg:order-none lg:mx-0 lg:w-auto lg:flex-1 lg:border-0 lg:px-0">
            <button
              v-for="[id, label] in tabs"
              :key="id"
              class="a-tab label"
              :aria-current="tab === id ? 'page' : undefined"
              @click="router.push({ query: { tab: id } })"
            >
              {{ label }}
            </button>
          </nav>
          <a href="/" target="_blank" class="label ml-auto flex min-h-13 items-center gap-2 text-dim hover:text-paper"><ExternalLink :size="16" aria-hidden="true" />View site</a>
          <button class="label flex min-h-13 items-center gap-2 text-dim hover:text-paper" @click="logout"><LogOut :size="16" aria-hidden="true" />Log out</button>
        </div>
      </header>
      <main class="mx-auto max-w-5xl px-5 py-9">
        <ItemList v-if="tab === 'works'" key="works" v-model="data.works" kind="works" />
        <ItemList v-else-if="tab === 'services'" key="services" v-model="data.services" kind="services" />
        <MessageList v-else-if="tab === 'messages'" v-model="data.messages" />
        <SocialList v-else-if="tab === 'social'" v-model="data.profile" />
        <ProfileForm v-else v-model="data.profile" />
      </main>
    </template>
    <div role="status" aria-live="polite" class="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-5">
      <p v-if="toast.text" class="px-5 py-3 font-semibold shadow-lg shadow-black/50" :class="toast.bad ? 'bg-red text-white' : 'bg-paper text-ground'">{{ toast.text }}</p>
    </div>
  </div>
</template>

<style>
.a-title { font-family: var(--font-display); font-stretch: 118%; font-size: 1.9rem; font-weight: 640; line-height: 1.15; letter-spacing: -0.02em; }
.a-tab { flex: none; min-height: 3.25rem; padding-inline: 0.8rem; border-block: 2px solid transparent; color: var(--color-dim); }
.a-tab:hover { color: var(--color-paper); }
.a-tab[aria-current] { border-bottom-color: var(--color-accent); color: var(--color-paper); }
.admin nav { scrollbar-width: none; }
@media (max-width: 639px) { .a-tab { padding-inline: 0.42rem; letter-spacing: 0.01em; } }
.admin .a-tab:focus-visible { outline-offset: -3px; }
.a-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 2.75rem; padding: 0 1.1rem; border: 1px solid #686c75; background: transparent; color: var(--color-paper); font-weight: 600; transition: background-color 0.15s, color 0.15s, border-color 0.15s; }
.a-btn:hover { border-color: var(--color-paper); }
.a-btn:disabled { opacity: 0.35; border-color: #686c75; cursor: default; }
.a-main { background: var(--color-paper); border-color: var(--color-paper); color: var(--color-ground); }
.a-main:hover { background: var(--color-accent); border-color: var(--color-accent); }
.a-icon { width: 2.75rem; padding: 0; }
.a-danger { background: var(--color-red); border-color: var(--color-red); color: #fff; }
.a-danger:hover { background: #a01d23; }
.a-field { display: block; font-weight: 600; }
.a-field small { font-weight: 400; font-size: 0.9rem; color: var(--color-dim); }
.a-field input, .a-field textarea, .a-field select { display: block; width: 100%; min-height: 2.75rem; margin-top: 0.3rem; padding: 0.6rem 0.8rem; border: 1px solid #686c75; background: var(--color-raised); color: var(--color-paper); font-weight: 400; }
.a-field ::placeholder { color: #888b93; }
.a-pair { display: grid; gap: 1.1rem; }
@media (min-width: 700px) { .a-pair { grid-template-columns: 1fr 1fr; } }
</style>
