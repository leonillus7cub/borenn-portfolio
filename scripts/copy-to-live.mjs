// Copies the profile, services, works and images from this computer to an empty live site.
// Run it once, with the dev server on:  vercel env run -e production -- node scripts/copy-to-live.mjs
// Messages and logins stay here.
import { readdirSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { createClient } from '@libsql/client'
import * as blob from '@vercel/blob'
import { imageStore } from '../vercel/bindings.js'

const LOCAL = 'http://localhost:5180'
const folder = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject'
const file = readdirSync(folder).find((name) => /^[0-9a-f]{64}\.sqlite$/.test(name))
const local = new DatabaseSync(`${folder}/${file}`, { readOnly: true })
const live = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN })

const tables = ['profile', 'services', 'works']
for (const table of tables) {
  const { rows } = await live.execute(`SELECT COUNT(*) AS n FROM ${table}`)
  if (rows[0].n) {
    console.log('The live site already has content, so nothing was changed.')
    process.exit(0)
  }
}

const rows = Object.fromEntries(tables.map((table) => [table, local.prepare(`SELECT * FROM ${table}`).all()]))
const keys = [...new Set(JSON.stringify(rows).match(/[0-9a-f-]{36}\.(?:webp|png|jpg|jpeg)/g))]
const images = imageStore(blob)
// Listing, not reading: reading a missing file makes the store remember "not found" for a while.
const sent = new Set((await blob.list({ prefix: 'images/' })).blobs.map((b) => b.pathname))
for (const key of keys) {
  if (sent.has(`images/${key}`)) continue // already sent by a run that stopped halfway
  const res = await fetch(`${LOCAL}/images/${key}`)
  if (!res.ok) throw new Error(`Could not read ${key} from ${LOCAL}`)
  await images.put(key, Buffer.from(await res.arrayBuffer()), { httpMetadata: { contentType: res.headers.get('content-type') } })
}

const inserts = tables.flatMap((table) =>
  rows[table].map((row) => ({
    sql: `INSERT INTO ${table} (${Object.keys(row).join(', ')}) VALUES (${Object.keys(row).map(() => '?').join(', ')})`,
    args: Object.values(row),
  })),
)
await live.batch(inserts, 'write')
console.log(`Copied ${keys.length} images, ${rows.services.length} services and ${rows.works.length} works.`)
