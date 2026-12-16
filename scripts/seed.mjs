// Fills an empty site with the first content, through the same API the admin uses.
// Local: npm run seed        Live: npm run seed -- https://your-site (with ADMIN_PASSWORD set)
import { existsSync, readFileSync } from 'node:fs'
import { profile, services, works } from '../seed/content.js'

const base = (process.argv[2] || 'http://localhost:5180').replace(/\/$/, '')
const fromFile = existsSync('.dev.vars') ? readFileSync('.dev.vars', 'utf8').match(/^ADMIN_PASSWORD="?([^"\r\n]*)/m)?.[1] : ''
const password = process.env.ADMIN_PASSWORD || fromFile

let cookie = ''
async function call(method, path, body, raw = false) {
  const res = await fetch(base + path, {
    method,
    headers: { cookie, ...(raw ? {} : { 'Content-Type': 'application/json' }) },
    body: raw ? body : body && JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(`${method} ${path}: ${data.error}`)
  const set = res.headers.get('set-cookie')
  if (set) cookie = set.split(';')[0]
  return data
}
async function upload({ file, ...rest }) {
  const { key } = await call('POST', '/api/admin/images', readFileSync(`seed/images/${file}.webp`), true)
  return { key, ...rest }
}

await call('POST', '/api/login', { password })
const now = await call('GET', '/api/admin/data')
if (now.profile || now.works.length || now.services.length) {
  console.log('The site already has content, so nothing was changed.')
  process.exit(0)
}
await call('PUT', '/api/admin/profile', { ...profile, photo: await upload(profile.photo) })
for (const s of services) await call('POST', '/api/admin/services', s)
for (const w of works) {
  const images = []
  for (const i of w.images) images.push(await upload(i))
  const cover = w.cover ? await upload(w.cover) : null
  await call('POST', '/api/admin/works', { ...w, images, cover })
}
console.log(`Added your profile, ${services.length} services and ${works.length} works.`)
