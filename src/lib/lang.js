import { ref, watchEffect } from 'vue'

const words = {
  services: ['Services', 'សេវាកម្ម'],
  work: ['Work', 'ស្នាដៃ'],
  about: ['About', 'អំពីខ្ញុំ'],
  contact: ['Contact', 'ទំនាក់ទំនង'],
  telegramCta: ['Message me on Telegram', 'ផ្ញើសារតាមតេឡេក្រាម'],
  seeWork: ['See my work', 'មើលស្នាដៃ'],
  servicesTitle: ['What I can build for you', 'អ្វីដែលខ្ញុំអាចធ្វើជូនអ្នក'],
  ask: ['Ask about this', 'សួរអំពីសេវានេះ'],
  workTitle: ['Work people use', 'ស្នាដៃដែលមានអ្នកប្រើ'],
  openWork: ['See the project', 'មើលគម្រោង'],
  client: ['Client', 'អតិថិជន'],
  based: ['Based in', 'ទីតាំង'],
  now: ['Now', 'បច្ចុប្បន្ន'],
  result: ['Result', 'លទ្ធផល'],
  visit: ['Visit the site', 'ចូលមើលគេហទំព័រ'],
  back: ['All work', 'ស្នាដៃទាំងអស់'],
  builtWith: ['Built with', 'បង្កើតដោយ'],
  next: ['Next project', 'គម្រោងបន្ទាប់'],
  aboutTitle: ['Who you will work with', 'អ្នកដែលអ្នកនឹងធ្វើការជាមួយ'],
  contactTitle: ['Tell me what your business needs', 'ប្រាប់ខ្ញុំពីតម្រូវការអាជីវកម្មរបស់អ្នក'],
  name: ['Your name', 'ឈ្មោះរបស់អ្នក'],
  reach: ['Phone or Telegram', 'លេខទូរស័ព្ទ ឬតេឡេក្រាម'],
  topic: ['What is it about?', 'អំពីអ្វី?'],
  other: ['Something else', 'ផ្សេងៗ'],
  message: ['Message', 'សារ'],
  send: ['Send message', 'ផ្ញើសារ'],
  sending: ['Sending', 'កំពុងផ្ញើ'],
  sent: ['Message sent. I will reply using the contact you gave.', 'បានផ្ញើសារ។ ខ្ញុំនឹងឆ្លើយតបតាមទំនាក់ទំនងដែលអ្នកបានផ្តល់។'],
  another: ['Send another message', 'ផ្ញើសារផ្សេងទៀត'],
  phone: ['Phone', 'ទូរស័ព្ទ'],
  email: ['Email', 'អ៊ីមែល'],
  telegram: ['Telegram', 'តេឡេក្រាម'],
  retry: ['Try again', 'ព្យាយាមម្ដងទៀត'],
  notFound: ['This page does not exist', 'រកមិនឃើញទំព័រនេះទេ'],
  home: ['Go to the home page', 'ទៅទំព័រដើម'],
  pauseMotion: ['Pause animation', 'ផ្អាកចលនា'],
  playMotion: ['Play animation', 'បើកចលនា'],
  skip: ['Skip to content', 'រំលងទៅមាតិកា'],
}

const saved = localStorage.getItem('lang')
export const lang = ref(saved || (navigator.language.startsWith('km') ? 'km' : 'en'))

watchEffect(() => {
  document.documentElement.lang = lang.value
  localStorage.setItem('lang', lang.value)
})

export const t = (key) => words[key][lang.value === 'km' ? 1 : 0]

// Reads title_en or title_km, and falls back to the other when one is empty.
export const pick = (row, field) =>
  row[`${field}_${lang.value}`] || row[`${field}_en`] || row[`${field}_km`] || ''
