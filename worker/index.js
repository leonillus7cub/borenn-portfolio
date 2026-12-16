import { Hono } from 'hono'
import { allow, clearLimit, endSession, requireAdmin, samePassword, startSession } from './auth.js'
import { hidePage, homePage, sitemap, workPage, writePage } from './seo.js'
import { Invalid, cleanProfile, cleanService, cleanWork, text } from './validate.js'

const app = new Hono()
const MAX_IMAGE = 4 * 1024 * 1024 // Vercel refuses requests over 4.5 MB

app.onError((err, c) => {
  if (err instanceof Invalid) return c.json({ error: err.message }, 400)
  if (String(err.message).includes('UNIQUE constraint failed: works.slug')) {
    return c.json({ error: 'Another work already uses this page address. Change it and save again.' }, 409)
  }
  if (err instanceof SyntaxError) return c.json({ error: 'The request was not readable.' }, 400)
  console.error(err)
  return c.json({ error: 'The server could not finish that. Try again.' }, 500)
})

// Reject writes that come from another website.
app.use('/api/*', async (c, next) => {
  c.header('Cache-Control', 'no-store')
  const origin = c.req.header('origin')
  if (c.req.method !== 'GET' && origin && origin !== new URL(c.req.url).origin) {
    return c.json({ error: 'Request blocked.' }, 403)
  }
  await next()
})

const workOut = (w) => ({
  ...w,
  stack: JSON.parse(w.stack),
  images: JSON.parse(w.images),
  cover: w.cover ? JSON.parse(w.cover) : null,
})

function attached(row) {
  const images = JSON.parse(row?.images || '[]')
  const cover = row?.cover ? JSON.parse(row.cover) : null
  return cover ? [...images, cover] : images
}
const all = async (c, sql) => (await c.env.DB.prepare(sql).all()).results
const readProfile = async (c) => {
  const row = await c.env.DB.prepare('SELECT data FROM profile WHERE id = 1').first()
  return row ? JSON.parse(row.data) : null
}

/* ---------- public ---------- */

app.get('/api/site', async (c) => {
  const [profile, services, works] = await Promise.all([
    readProfile(c),
    all(c, 'SELECT * FROM services WHERE published = 1 ORDER BY sort, id'),
    all(c, 'SELECT * FROM works WHERE published = 1 ORDER BY sort, id'),
  ])
  return c.json({ profile, services, works: works.map(workOut) })
})

app.post('/api/messages', async (c) => {
  const b = await c.req.json()
  if (b.website) return c.json({ ok: true }) // hidden field: only bots fill it in
  const row = {
    name: text(b.name, 80, 'Name', true),
    contact: text(b.contact, 120, 'Phone or Telegram', true),
    topic: text(b.topic, 100, 'Topic'),
    body: text(b.body, 2000, 'Message', true),
  }
  if (!(await allow(c, 'message', 5, 3600))) {
    return c.json({ error: 'You have sent several messages already. Contact me on Telegram instead.' }, 429)
  }
  await c.env.DB.prepare('INSERT INTO messages (name, contact, topic, body) VALUES (?, ?, ?, ?)')
    .bind(row.name, row.contact, row.topic, row.body)
    .run()
  return c.json({ ok: true }, 201)
})

app.get('/images/:key', async (c) => {
  const file = await c.env.IMAGES.get(c.req.param('key'))
  if (!file) return c.text('Not found', 404)
  return new Response(file.body, {
    headers: {
      'Content-Type': file.httpMetadata?.contentType || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  })
})

/* ---------- login ---------- */

app.post('/api/login', async (c) => {
  const { password } = await c.req.json()
  if (!c.env.ADMIN_PASSWORD) return c.json({ error: 'ADMIN_PASSWORD is not set on the server.' }, 500)
  if (!(await allow(c, 'login', 5, 900))) {
    return c.json({ error: 'Too many wrong passwords. Wait 15 minutes, then try again.' }, 429)
  }
  if (!(await samePassword(String(password ?? ''), c.env.ADMIN_PASSWORD))) {
    return c.json({ error: 'That password is not correct.' }, 401)
  }
  await clearLimit(c, 'login')
  await startSession(c)
  return c.json({ ok: true })
})

app.post('/api/logout', async (c) => {
  await endSession(c)
  return c.json({ ok: true })
})

/* ---------- admin ---------- */

const admin = new Hono()
admin.use('*', requireAdmin)

admin.get('/data', async (c) => {
  const [profile, services, works, messages] = await Promise.all([
    readProfile(c),
    all(c, 'SELECT * FROM services ORDER BY sort, id'),
    all(c, 'SELECT * FROM works ORDER BY sort, id'),
    all(c, 'SELECT * FROM messages ORDER BY id DESC LIMIT 200'),
  ])
  return c.json({ profile, services, works: works.map(workOut), messages })
})

// Trust the file's first bytes, not the name or type the browser claims.
function imageType(b) {
  const ascii = (from, to) => String.fromCharCode(...b.slice(from, to))
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return ['jpg', 'image/jpeg']
  if (b[0] === 0x89 && ascii(1, 4) === 'PNG') return ['png', 'image/png']
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return ['webp', 'image/webp']
  return null
}

admin.post('/images', async (c) => {
  if (Number(c.req.header('content-length')) > MAX_IMAGE) {
    return c.json({ error: 'That image is over 4 MB. Choose a smaller one.' }, 413)
  }
  const bytes = await c.req.arrayBuffer()
  if (bytes.byteLength > MAX_IMAGE) return c.json({ error: 'That image is over 4 MB. Choose a smaller one.' }, 413)
  const type = imageType(new Uint8Array(bytes, 0, Math.min(16, bytes.byteLength)))
  if (!type) return c.json({ error: 'Use a JPG, PNG or WebP image.' }, 415)
  const key = `${crypto.randomUUID()}.${type[0]}`
  await c.env.IMAGES.put(key, bytes, { httpMetadata: { contentType: type[1] } })
  return c.json({ key }, 201)
})

async function dropImages(c, before, after) {
  const keep = new Set(after.map((i) => i.key))
  const gone = before.map((i) => i.key).filter((k) => !keep.has(k))
  if (gone.length) await c.env.IMAGES.delete(gone)
}

admin.put('/profile', async (c) => {
  const before = await readProfile(c)
  const data = cleanProfile(await c.req.json())
  await c.env.DB.prepare('INSERT INTO profile (id, data) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data')
    .bind(JSON.stringify(data))
    .run()
  await dropImages(c, before?.photo ? [before.photo] : [], data.photo ? [data.photo] : [])
  return c.json(data)
})

// Services and works share the same create, edit, reorder and delete steps.
// Table and column names come from this file only, never from the request.
function crud(table, clean, out = (row) => row) {
  admin.post(`/${table}`, async (c) => {
    const row = clean(await c.req.json())
    const cols = Object.keys(row)
    const saved = await c.env.DB.prepare(
      `INSERT INTO ${table} (${cols.join(', ')}, sort)
       VALUES (${cols.map(() => '?').join(', ')}, (SELECT COALESCE(MAX(sort), 0) + 1 FROM ${table}))
       RETURNING *`,
    )
      .bind(...Object.values(row))
      .first()
    return c.json(out(saved), 201)
  })

  admin.put(`/${table}/order`, async (c) => {
    const { ids } = await c.req.json()
    if (!Array.isArray(ids) || !ids.length || !ids.every(Number.isInteger)) throw new Invalid('The order is not valid.')
    await c.env.DB.batch(
      ids.map((id, i) => c.env.DB.prepare(`UPDATE ${table} SET sort = ? WHERE id = ?`).bind(i + 1, id)),
    )
    return c.json({ ok: true })
  })

  admin.put(`/${table}/:id`, async (c) => {
    const id = Number(c.req.param('id'))
    const before = await c.env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(id).first()
    if (!before) return c.json({ error: 'This item no longer exists.' }, 404)
    const row = clean(await c.req.json())
    const saved = await c.env.DB.prepare(
      `UPDATE ${table} SET ${Object.keys(row).map((k) => `${k} = ?`).join(', ')} WHERE id = ? RETURNING *`,
    )
      .bind(...Object.values(row), id)
      .first()
    if (row.images || row.cover !== undefined) await dropImages(c, attached(before), attached(row))
    return c.json(out(saved))
  })

  admin.delete(`/${table}/:id`, async (c) => {
    const gone = await c.env.DB.prepare(`DELETE FROM ${table} WHERE id = ? RETURNING *`)
      .bind(Number(c.req.param('id')))
      .first()
    if (gone?.images || gone?.cover) await dropImages(c, attached(gone), [])
    return c.json({ ok: true })
  })
}
crud('services', cleanService)
crud('works', cleanWork, workOut)

admin.put('/messages/:id', async (c) => {
  const { is_read } = await c.req.json()
  await c.env.DB.prepare('UPDATE messages SET is_read = ? WHERE id = ?')
    .bind(is_read ? 1 : 0, Number(c.req.param('id')))
    .run()
  return c.json({ ok: true })
})

admin.delete('/messages/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(Number(c.req.param('id'))).run()
  return c.json({ ok: true })
})

app.route('/api/admin', admin)
app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

/* ---------- pages ---------- */

const PUBLISHED = 'SELECT * FROM works WHERE published = 1 ORDER BY sort, id'
// A host can have several addresses. SITE_URL names the main one, so search engines do not see copies.
const originOf = (c) => c.env.SITE_URL || new URL(c.req.url).origin

app.get('/robots.txt', (c) => c.text(`User-agent: *\nAllow: /\n\nSitemap: ${originOf(c)}/sitemap.xml\n`))

app.get('/sitemap.xml', async (c) => c.body(sitemap(originOf(c), await all(c, PUBLISHED)), 200, { 'Content-Type': 'application/xml; charset=utf-8' }))

// Every page is the same Vue app. Only the tags in <head> and the status code differ.
app.get('*', async (c) => {
  const origin = originOf(c)
  const { pathname } = new URL(c.req.url)
  const lang = c.req.query('lang') === 'km' ? 'km' : 'en'
  const shell = await (await c.env.ASSETS.fetch(new Request(new URL('/', c.req.url)))).text()
  const send = (html, status = 200) => c.html(html, status, { 'Cache-Control': 'no-cache' })

  if (pathname.startsWith('/admin')) return send(hidePage(shell))
  try {
    if (pathname === '/') {
      const [profile, works] = await Promise.all([readProfile(c), all(c, PUBLISHED)])
      return send(writePage(shell, homePage({ origin, lang, profile, works }), origin, lang))
    }
    const slug = pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
    const row = slug && (await c.env.DB.prepare('SELECT * FROM works WHERE slug = ? AND published = 1').bind(slug).first())
    if (row) return send(writePage(shell, workPage({ origin, lang, work: workOut(row) }), origin, lang))
  } catch (err) {
    console.error(err) // the page still works without its preview tags
    return send(shell)
  }
  return send(hidePage(shell), 404)
})

export default app
