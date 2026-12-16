import { createApp } from 'vue'
import '@fontsource-variable/kantumruy-pro'
import '@fontsource-variable/sofia-sans-extra-condensed'
import '@fontsource/koulen'
import './style.css'
import App from './App.vue'
import { router } from './router'

createApp(App).use(router).mount('#app')
