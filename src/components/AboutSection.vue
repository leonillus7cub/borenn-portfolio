<script setup>
import { pick, t } from '../lib/lang'

defineProps({ profile: { type: Object, required: true } })
</script>

<template>
  <section id="about" class="wrap on-light py-20 md:py-28">
    <h2 class="display mb-10 text-5xl md:text-6xl">{{ t('aboutTitle') }}</h2>
    <div class="grid gap-14 md:grid-cols-[7fr_5fr] md:gap-20">
      <p class="max-w-[38rem] whitespace-pre-line text-lg">{{ pick(profile, 'about') }}</p>
      <dl v-if="profile.history.length" class="space-y-6">
        <div v-for="(h, i) in profile.history" :key="i" class="grid grid-cols-[7.5rem_1fr] gap-4">
          <dt class="text-ink/75">{{ h.years }}</dt>
          <dd>
            <span class="block font-bold">{{ pick(h, 'role') }}</span>
            {{ h.place }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
