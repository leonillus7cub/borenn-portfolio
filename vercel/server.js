import { createClient } from '@libsql/client/web'
import * as blob from '@vercel/blob'
import worker from '../worker/index.js'
import shell from 'app-shell' // the built index.html, put in by scripts/build-vercel.mjs
import { database, imageStore } from './bindings.js'

let env
function bindings() {
  env ??= {
    DB: database(createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN })),
    IMAGES: imageStore(blob),
    ASSETS: { fetch: async () => new Response(shell) },
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
    SITE_URL: process.env.SITE_URL,
  }
  return env
}

export default {
  async fetch(request) {
    // Vercel sets x-real-ip itself, so a visitor cannot fake it to get around the login limit.
    const res = await worker.fetch(request, { ...bindings(), CLIENT_IP: request.headers.get('x-real-ip') })
    // Image names never repeat, so Vercel can keep a copy near the visitor and skip this function next time.
    if (res.status === 200 && new URL(request.url).pathname.startsWith('/images/')) res.headers.set('Vercel-CDN-Cache-Control', 'max-age=31536000')
    return res
  },
}
