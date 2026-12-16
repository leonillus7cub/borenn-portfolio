<script setup>
import { introOpen } from './lib/intro'
import WelcomeScreen from './components/WelcomeScreen.vue'
</script>

<template>
  <!-- inert keeps the keyboard and screen readers out of the page while the welcome screen covers it. -->
  <div :inert="introOpen"><RouterView /></div>
  <WelcomeScreen v-if="introOpen" />
</template>
