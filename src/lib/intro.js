import { ref } from 'vue'

// The welcome screen shows once per browser, and never on the admin pages.
export const introOpen = ref(!localStorage.getItem('visited') && !location.pathname.startsWith('/admin'))

export function endIntro() {
  localStorage.setItem('visited', '1')
  introOpen.value = false
}
