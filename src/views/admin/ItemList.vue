<script setup>
import { computed, inject, ref } from 'vue'
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from '@lucide/vue'
import ConfirmDialog from './ConfirmDialog.vue'
import ServiceForm from './ServiceForm.vue'
import WorkForm from './WorkForm.vue'

const props = defineProps({ kind: { type: String, required: true } })
const items = defineModel({ type: Array, required: true })
const run = inject('run')

const isWork = computed(() => props.kind === 'works')
const noun = computed(() => (isWork.value ? 'work' : 'service'))
const editing = ref(null)
const deleting = ref(null)
const saving = ref(false)

const blank = () =>
  isWork.value
    ? { title_en: '', title_km: '', slug: '', client: '', year: String(new Date().getFullYear()), summary_en: '', summary_km: '', result_en: '', result_km: '', link: '', stack: [], cover: null, images: [], wip: 0, published: 1 }
    : { title_en: '', title_km: '', summary_en: '', summary_km: '', price_en: '', price_km: '', color: 'blue', published: 1 }

async function save(row) {
  saving.value = true
  const saved = row.id
    ? await run('PUT', `/${props.kind}/${row.id}`, row, 'Saved')
    : await run('POST', `/${props.kind}`, row, 'Saved')
  saving.value = false
  if (!saved) return
  items.value = row.id ? items.value.map((i) => (i.id === saved.id ? saved : i)) : [...items.value, saved]
  editing.value = null
}

async function togglePublish(row) {
  const next = { ...row, published: row.published ? 0 : 1 }
  const saved = await run('PUT', `/${props.kind}/${row.id}`, next, next.published ? 'Now on your site' : 'Hidden from your site')
  if (saved) items.value = items.value.map((i) => (i.id === saved.id ? saved : i))
}

async function move(index, by) {
  const before = items.value
  const list = [...before]
  list.splice(index + by, 0, list.splice(index, 1)[0])
  items.value = list
  if (!(await run('PUT', `/${props.kind}/order`, { ids: list.map((i) => i.id) }))) items.value = before
}

async function remove() {
  const row = deleting.value
  deleting.value = null
  if (await run('DELETE', `/${props.kind}/${row.id}`, undefined, 'Deleted')) {
    items.value = items.value.filter((i) => i.id !== row.id)
  }
}
</script>

<template>
  <component :is="isWork ? WorkForm : ServiceForm" v-if="editing" :item="editing" :saving="saving" @save="save" @cancel="editing = null" />
  <template v-else>
    <div class="mb-6 flex items-center justify-between gap-4">
      <h1 class="a-title">{{ isWork ? 'Work' : 'Services' }}</h1>
      <button class="a-btn a-main" @click="editing = blank()"><Plus :size="18" aria-hidden="true" />Add {{ noun }}</button>
    </div>
    <p v-if="!items.length">Nothing here yet. Add your first {{ noun }} and it will show on your site.</p>
    <ul class="divide-y divide-line border-y border-line">
      <li v-for="(row, i) in items" :key="row.id" class="flex flex-wrap items-center gap-x-4 gap-y-3 py-3.5">
        <img v-if="isWork && (row.cover || row.images[0])" :src="`/images/${(row.cover || row.images[0]).key}`" alt="" class="h-14 w-20 bg-line object-cover" />
        <span v-else-if="isWork" class="h-14 w-20 bg-line"></span>
        <div class="min-w-48 flex-1">
          <p class="font-bold">{{ row.title_en }}</p>
          <p lang="km" class="text-dim">{{ row.title_km }}</p>
        </div>
        <label class="flex min-h-11 w-28 cursor-pointer items-center gap-2">
          <input type="checkbox" class="size-5 accent-accent" :checked="!!row.published" @change="togglePublish(row)" />
          {{ row.published ? 'On site' : 'Hidden' }}<span class="sr-only">, {{ row.title_en }}</span>
        </label>
        <div class="flex gap-1.5">
          <button class="a-btn a-icon" :disabled="i === 0" :aria-label="`Move ${row.title_en} up`" title="Move up" @click="move(i, -1)"><ArrowUp :size="18" /></button>
          <button class="a-btn a-icon" :disabled="i === items.length - 1" :aria-label="`Move ${row.title_en} down`" title="Move down" @click="move(i, 1)"><ArrowDown :size="18" /></button>
          <button class="a-btn a-icon" :aria-label="`Edit ${row.title_en}`" title="Edit" @click="editing = row"><Pencil :size="18" /></button>
          <button class="a-btn a-icon" :aria-label="`Delete ${row.title_en}`" title="Delete" @click="deleting = row"><Trash2 :size="18" /></button>
        </div>
      </li>
    </ul>
  </template>
  <ConfirmDialog v-if="deleting" :title="`Delete “${deleting.title_en}”?`" :text="isWork ? 'This also deletes its images. You cannot undo it. To keep it but take it off your site, hide it instead.' : 'You cannot undo it. To keep it but take it off your site, hide it instead.'" @confirm="remove" @cancel="deleting = null" />
</template>
