// Runs the files in migrations/ that the live database has not seen yet, in order.
import { readFileSync, readdirSync } from 'node:fs'
import { createClient } from '@libsql/client'

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN })
await db.execute('CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY)')
const done = new Set((await db.execute('SELECT name FROM migrations')).rows.map((r) => r.name))
for (const name of readdirSync('migrations').sort()) {
  if (done.has(name)) continue
  const sql = readFileSync(`migrations/${name}`, 'utf8').replace(/--.*$/gm, '')
  const steps = sql.split(';').map((s) => s.trim()).filter(Boolean)
  await db.batch([...steps, { sql: 'INSERT INTO migrations (name) VALUES (?)', args: [name] }], 'write')
  console.log(`Migrated ${name}`)
}
db.close()
