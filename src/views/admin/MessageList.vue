<script setup>
import { inject, ref } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'

const messages = defineModel({ type: Array, required: true })
const run = inject('run')
const deleting = ref(null)

// SQLite stores UTC without a zone, so add the Z before showing local time.
const when = (s) => new Date(s.replace(' ', 'T') + 'Z').toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

async function toggle(m) {
  const is_read = m.is_read ? 0 : 1
  if (await run('PUT', `/messages/${m.id}`, { is_read })) m.is_read = is_read
}
async function remove() {
  const { id } = deleting.value
  deleting.value = null
  if (await run('DELETE', `/messages/${id}`, undefined, 'Deleted')) messages.value = messages.value.filter((m) => m.id !== id)
}
</script>

<template>
  <h1 class="a-title mb-6">Messages</h1>
  <p v-if="!messages.length">No messages yet. When someone uses the contact form on your site, it shows up here.</p>
  <ul class="space-y-4">
    <li v-for="m in messages" :key="m.id" class="border border-line bg-raised p-5" :class="!m.is_read && 'outline-2 outline-accent'">
      <div class="flex flex-wrap justify-between gap-x-5">
        <p><strong>{{ m.name }}</strong>, {{ m.contact }}</p>
        <p class="text-dim">{{ when(m.created_at) }}</p>
      </div>
      <p v-if="m.topic" class="text-dim">About: {{ m.topic }}</p>
      <p class="mt-3 break-words whitespace-pre-line">{{ m.body }}</p>
      <div class="mt-4 flex gap-3">
        <button class="a-btn" @click="toggle(m)">{{ m.is_read ? 'Mark as new' : 'Mark as read' }}</button>
        <button class="a-btn" @click="deleting = m">Delete</button>
      </div>
    </li>
  </ul>
  <ConfirmDialog v-if="deleting" :title="`Delete the message from ${deleting.name}?`" text="You cannot undo it." @confirm="remove" @cancel="deleting = null" />
</template>
