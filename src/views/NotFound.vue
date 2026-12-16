<script setup>
import { t } from '../lib/lang'
</script>

<template>
  <main class="grid min-h-screen place-items-center p-6 text-center">
    <div>
      <h1 class="title title-xl">{{ t('notFound') }}</h1>
      <RouterLink to="/" class="btn label mt-7">{{ t('home') }}</RouterLink>
    </div>
  </main>
</template>
