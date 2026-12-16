<script setup>
import { nextTick, onMounted, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { loadSite, site } from '../lib/site'
import { lang, t } from '../lib/lang'
import { homeText } from '../lib/seoText'
import AboutSection from '../components/AboutSection.vue'
import ContactSection from '../components/ContactSection.vue'
import HeroSection from '../components/HeroSection.vue'
import LoadGate from '../components/LoadGate.vue'
import SiteNav from '../components/SiteNav.vue'
import ServicesSection from '../components/ServicesSection.vue'
import WorkSection from '../components/WorkSection.vue'

const route = useRoute()
watchEffect(() => {
  document.title = homeText[lang.value].title
})
onMounted(async () => {
  if (site.value) return
  await loadSite()
  await nextTick()
  // The section did not exist yet when the page opened at /#work.
  if (route.hash) document.getElementById(route.hash.slice(1))?.scrollIntoView()
})
</script>

<template>
  <main v-if="site?.profile">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-3 focus:text-ground">{{ t('skip') }}</a>
    <SiteNav />
    <HeroSection :profile="site.profile" />
    <ServicesSection :services="site.services" />
    <WorkSection :works="site.works" />
    <AboutSection :profile="site.profile" />
    <ContactSection :profile="site.profile" :services="site.services" />
  </main>
  <div v-else-if="site" class="grid min-h-screen place-items-center p-6 text-center">
    <p>This site is empty. <RouterLink class="textlink" to="/admin">Log in to add your profile</RouterLink></p>
  </div>
  <LoadGate v-else />
</template>
