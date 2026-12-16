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
