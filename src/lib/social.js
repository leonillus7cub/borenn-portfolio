const NAMES = {
  'facebook.com': 'Facebook', 'github.com': 'GitHub', 'linkedin.com': 'LinkedIn', 'tiktok.com': 'TikTok',
  'youtube.com': 'YouTube', 'instagram.com': 'Instagram', 'x.com': 'X', 'threads.net': 'Threads', 'threads.com': 'Threads',
}

// 'https://www.facebook.com/mormborenn' becomes { name: 'Facebook', handle: 'mormborenn' }
export function social(url) {
  const { hostname, pathname } = new URL(url)
  const host = hostname.replace(/^(www|web|m)\./, '')
  return { url, name: NAMES[host] || host, handle: decodeURIComponent(pathname).split('/').filter(Boolean).pop() || host }
}

export const telegram = (user) => ({ url: `https://t.me/${user}`, name: 'Telegram', handle: `@${user}` })

// Opens a new email with the address filled in. Phones open the mail app. Many computers have no mail app set up, so they open Gmail on the web.
export function gmail(email) {
  const phone = matchMedia('(pointer: coarse)').matches
  const url = phone ? `mailto:${email}` : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`
  return { url, name: 'Gmail', handle: email }
}
