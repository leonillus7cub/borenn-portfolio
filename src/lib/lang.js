import { ref, watch, watchEffect } from 'vue'

const words = {
  services: ['Services', 'សេវាកម្ម'],
  work: ['Work', 'ស្នាដៃ'],
  about: ['About', 'អំពីខ្ញុំ'],
  contact: ['Contact', 'ទំនាក់ទំនង'],
  seeWork: ['See my work', 'មើលស្នាដៃ'],
  servicesTitle: ['What I do', 'អ្វីដែលខ្ញុំធ្វើ'],
  ask: ['Ask about this', 'សួរអំពីសេវានេះ'],
  workTitle: ['Some things I’ve built', 'អ្វីខ្លះដែលខ្ញុំធ្លាប់ធ្វើ'],
  openWork: ['See the project', 'មើលគម្រោង'],
  client: ['Client', 'អតិថិជន'],
  based: ['Based in', 'ទីតាំង'],
  now: ['Now', 'បច្ចុប្បន្ន'],
  result: ['Result', 'លទ្ធផល'],
  visit: ['Visit the site', 'ចូលមើលគេហទំព័រ'],
  back: ['All work', 'ស្នាដៃទាំងអស់'],
  builtWith: ['Built with', 'បង្កើតដោយ'],
  wip: ['Under development', 'កំពុងអភិវឌ្ឍ'],
  next: ['Next project', 'គម្រោងបន្ទាប់'],
  aboutTitle: ['A bit about me', 'ស្គាល់ខ្ញុំបន្តិច'],
  contactTitle: ['Need something built? Message me', 'ចង់ធ្វើប្រព័ន្ធមែនទេ? ផ្ញើសារមកខ្ញុំ'],
  name: ['Your name', 'ឈ្មោះរបស់អ្នក'],
  reach: ['Phone or Telegram', 'លេខទូរស័ព្ទ ឬតេឡេក្រាម'],
  topic: ['What is it about?', 'អំពីអ្វី?'],
  other: ['Something else', 'ផ្សេងៗ'],
  message: ['Message', 'សារ'],
  send: ['Send message', 'ផ្ញើសារ'],
  sending: ['Sending...', 'កំពុងផ្ញើ...'],
  sent: ['I got your message. I’ll reply on the phone or Telegram you gave me.', 'ខ្ញុំទទួលបានសាររបស់អ្នកហើយ។ ខ្ញុំនឹងតបតាមលេខទូរស័ព្ទ ឬតេឡេក្រាមដែលអ្នកបានឱ្យ។'],
  another: ['Send another one', 'ផ្ញើសារមួយទៀត'],
  phone: ['Phone', 'ទូរស័ព្ទ'],
  email: ['Email', 'អ៊ីមែល'],
  telegram: ['Telegram', 'តេឡេក្រាម'],
  retry: ['Try again', 'ព្យាយាមម្ដងទៀត'],
  notFound: ['There’s no page here', 'គ្មានទំព័រនៅទីនេះទេ'],
  home: ['Go to the home page', 'ទៅទំព័រដើម'],
  pauseMotion: ['Pause animation', 'ផ្អាកចលនា'],
  playMotion: ['Play animation', 'បើកចលនា'],
  music: ['Music', 'តន្ត្រី'],
  playMusic: ['Play music', 'ចាក់តន្ត្រី'],
  stopMusic: ['Stop music', 'បិទតន្ត្រី'],
  loading: ['Loading', 'កំពុងផ្ទុក'],
  skip: ['Skip to content', 'រំលងទៅមាតិកា'],
}

// A shared link can ask for a language, like /?lang=km. It wins over the saved one.
const asked = new URLSearchParams(location.search).get('lang')
const saved = ['en', 'km'].includes(asked) ? asked : localStorage.getItem('lang')
export const lang = ref(saved || (navigator.language.startsWith('km') ? 'km' : 'en'))

watchEffect(() => {
  document.documentElement.lang = lang.value
  localStorage.setItem('lang', lang.value)
})

// Once the visitor picks a language, the address must not bring the old one back on refresh.
watch(lang, () => {
  const url = new URL(location.href)
  if (!url.searchParams.has('lang')) return
  url.searchParams.delete('lang')
  history.replaceState(history.state, '', url)
})

export const t = (key) => words[key][lang.value === 'km' ? 1 : 0]

// Reads title_en or title_km, and falls back to the other when one is empty.
export const pick = (row, field) =>
  row[`${field}_${lang.value}`] || row[`${field}_en`] || row[`${field}_km`] || ''

export const fullName = (profile) => (lang.value === 'km' && profile.name_km) || profile.name
