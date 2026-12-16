<script setup>
import { computed, inject, nextTick, ref } from 'vue'
import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from '@lucide/vue'
import { social } from '../../lib/social'
import ConfirmDialog from './ConfirmDialog.vue'

const MAX = 8
const profile = defineModel({ type: Object })
const run = inject('run')
const say = inject('say')

const links = computed(() => (profile.value?.links ?? []).map(social))
const input = ref(null)
const url = ref('')
const editing = ref(-1) // position of the link being edited, or -1 when adding
const deleting = ref(-1)
const saving = ref(false)

async function store(list, done) {
  saving.value = true
  const saved = await run('PUT', '/profile', { ...profile.value, links: list }, done)
  saving.value = false
  if (saved) profile.value = saved
  return saved
}

async function submit() {
  const typed = url.value.trim()
  const link = /^https?:\/\//i.test(typed) ? typed : `https://${typed}`
  const list = links.value.map((l) => l.url)
  if (list.some((l, i) => l === link && i !== editing.value)) return say('That link is already in your list.', true)
  if (editing.value < 0) list.push(link)
  else list[editing.value] = link
  if (await store(list, editing.value < 0 ? 'Added to your site' : 'Saved')) reset()
}
function reset() {
  editing.value = -1
  url.value = ''
}
async function edit(i) {
  editing.value = i
  url.value = links.value[i].url
  await nextTick()
  input.value.focus()
}
function move(i, by) {
  const list = links.value.map((l) => l.url)
  list.splice(i + by, 0, list.splice(i, 1)[0])
  reset()
  store(list)
}
function remove() {
  const list = links.value.map((l) => l.url).filter((_, i) => i !== deleting.value)
  deleting.value = -1
  reset()
  store(list, 'Deleted')
}
</script>

<template>
  <h1 class="a-title">Social media</h1>
  <p class="mt-2 text-dim">These show at the top of your site and in the contact section. Telegram and Gmail show there too. Change those in Profile.</p>

  <form v-if="links.length < MAX || editing >= 0" class="mt-7 flex flex-wrap items-end gap-3" @submit.prevent="submit">
    <label class="a-field min-w-0 flex-[1_1_18rem]">
      {{ editing < 0 ? 'Link to your page' : `Edit ${links[editing].name} link` }}
      <input ref="input" v-model="url" required maxlength="290" inputmode="url" autocapitalize="off" spellcheck="false" placeholder="https://www.tiktok.com/@yourname" />
    </label>
    <button v-if="editing >= 0" type="button" class="a-btn" @click="reset">Cancel</button>
    <button class="a-btn a-main" :disabled="saving"><Plus v-if="editing < 0" :size="18" aria-hidden="true" />{{ editing < 0 ? 'Add link' : 'Save' }}</button>
  </form>
  <p v-else class="mt-7 text-dim">You have {{ MAX }} links, which is the most you can add. Delete one to add another.</p>

  <p v-if="!links.length" class="mt-8">No links yet. Paste your first one above.</p>
  <ul v-else class="mt-8 divide-y divide-line border-y border-line">
    <li v-for="(l, i) in links" :key="l.url" class="flex flex-wrap items-center gap-x-4 gap-y-3 py-3.5">
      <div class="min-w-48 flex-1">
        <p class="font-bold">{{ l.name }}</p>
        <a class="textlink inline-flex items-center gap-1.5 break-all text-dim hover:text-paper" :href="l.url" target="_blank" rel="noopener">{{ l.handle }}<ExternalLink :size="14" aria-hidden="true" class="shrink-0" /></a>
      </div>
      <div class="flex gap-1.5">
        <button class="a-btn a-icon" :disabled="saving || i === 0" :aria-label="`Move ${l.name} up`" title="Move up" @click="move(i, -1)"><ArrowUp :size="18" /></button>
        <button class="a-btn a-icon" :disabled="saving || i === links.length - 1" :aria-label="`Move ${l.name} down`" title="Move down" @click="move(i, 1)"><ArrowDown :size="18" /></button>
        <button class="a-btn a-icon" :disabled="saving" :aria-label="`Edit ${l.name}`" title="Edit" @click="edit(i)"><Pencil :size="18" /></button>
        <button class="a-btn a-icon" :disabled="saving" :aria-label="`Delete ${l.name}`" title="Delete" @click="deleting = i"><Trash2 :size="18" /></button>
      </div>
    </li>
  </ul>
  <ConfirmDialog v-if="deleting >= 0" :title="`Delete your ${links[deleting].name} link?`" text="It comes off your site. You can add it again later." @confirm="remove" @cancel="deleting = -1" />
</template>
