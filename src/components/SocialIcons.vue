<script setup>
import { computed } from 'vue'
import { Link } from '@lucide/vue'
import { gmail, social, telegram } from '../lib/social'
import { icons } from '../lib/socialIcons'

const props = defineProps({ profile: { type: Object, required: true } })
const list = computed(() => {
  const { telegram: user, links = [], email } = props.profile
  return [user && telegram(user), ...links.map(social), email && gmail(email)].filter(Boolean)
})
</script>

<template>
  <ul v-if="list.length" class="flex flex-wrap gap-3">
    <li v-for="s in list" :key="s.url">
      <a class="icon" :href="s.url" target="_blank" rel="noopener" :aria-label="`${s.name}, ${s.handle}`" :title="s.name">
        <svg v-if="icons[s.name]" class="logo" viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[s.name]" /></svg>
        <Link v-else :size="20" aria-hidden="true" />
      </a>
    </li>
  </ul>
</template>

<style scoped>
.icon { display: grid; place-items: center; width: 3rem; height: 3rem; border: 1px solid #5c6068; background: rgb(18 19 22 / 0.4); transition: background-color 0.15s, color 0.15s, border-color 0.15s; }
.icon:hover { border-color: var(--color-paper); background: var(--color-paper); color: var(--color-ground); }
.logo { width: 1.25rem; height: 1.25rem; fill: currentColor; }
</style>
