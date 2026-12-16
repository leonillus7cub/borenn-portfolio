import { ref } from 'vue'
import { api } from './api'

// Public content, loaded once and shared by every page.
export const site = ref(null)
export const siteError = ref('')
export const topic = ref('')

export async function loadSite() {
  if (site.value) return
  siteError.value = ''
  try {
    site.value = await api('GET', '/site')
  } catch (e) {
    siteError.value = e.message
  }
}
