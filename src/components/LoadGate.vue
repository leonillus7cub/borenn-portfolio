<script setup>
import { loadSite, siteError } from '../lib/site'
import { t } from '../lib/lang'
</script>

<template>
  <div class="grid min-h-screen place-items-center ">
    <div v-if="siteError" role="alert" class="px-6 text-center">
      <p class="text-lg">{{ siteError }}</p>
      <button class="btn label mt-5" @click="loadSite">{{ t('retry') }}</button>
    </div>
  </div>
</template>
