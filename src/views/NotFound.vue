<script setup>
import { t } from '../lib/lang'
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-night p-6 text-center text-white">
    <div>
      <h1 class="display text-5xl">{{ t('notFound') }}</h1>
      <RouterLink to="/" class="btn btn-yellow mt-7">{{ t('home') }}</RouterLink>
    </div>
  </main>
</template>
