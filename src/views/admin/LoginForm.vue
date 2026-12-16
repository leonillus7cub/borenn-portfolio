<script setup>
import { ref } from 'vue'
import { api } from '../../lib/api'

const emit = defineEmits(['done'])
const password = ref('')
const error = ref('')
const busy = ref(false)

async function login() {
  busy.value = true
  error.value = ''
  try {
    await api('POST', '/login', { password: password.value })
    emit('done')
  } catch (e) {
    error.value = e.message
  }
  busy.value = false
}
</script>

<template>
  <main class="grid min-h-screen place-items-center p-5">
    <form class="w-full max-w-sm space-y-5" @submit.prevent="login">
      <img src="/logo.svg" alt="" width="58" height="48" />
      <h1 class="a-title">Log in to edit your site</h1>
      <label class="a-field">Password<input v-model="password" type="password" required autofocus autocomplete="current-password" /></label>
      <p v-if="error" role="alert" class="font-semibold text-[#ff9d92]">{{ error }}</p>
      <button class="a-btn a-main w-full" :disabled="busy">Log in</button>
    </form>
  </main>
</template>
