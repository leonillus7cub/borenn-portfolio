import { getCookie, setCookie, deleteCookie } from 'hono/cookie'

const COOKIE = 'session'
const WEEK = 60 * 60 * 24 * 7
const now = () => Math.floor(Date.now() / 1000)

export async function sha256(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// Compare hashes without stopping early, so timing reveals nothing about the password.
export async function samePassword(given, real) {
  const [a, b] = await Promise.all([sha256(given), sha256(real)])
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

export async function startSession(c) {
  const token = crypto.randomUUID() + crypto.randomUUID()
  await c.env.DB.batch([
    c.env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now()),
    c.env.DB.prepare('INSERT INTO sessions (token_hash, expires_at) VALUES (?, ?)').bind(
      await sha256(token),
      now() + WEEK,
    ),
  ])
  setCookie(c, COOKIE, token, {
    httpOnly: true,
    secure: new URL(c.req.url).protocol === 'https:',
    sameSite: 'Strict',
    path: '/',
    maxAge: WEEK,
  })
}

export async function endSession(c) {
  const token = getCookie(c, COOKIE)
  if (token) await c.env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run()
  deleteCookie(c, COOKIE, { path: '/' })
}

export async function requireAdmin(c, next) {
  const token = getCookie(c, COOKIE)
  const row =
    token &&
    (await c.env.DB.prepare('SELECT 1 FROM sessions WHERE token_hash = ? AND expires_at > ?')
      .bind(await sha256(token), now())
      .first())
  if (!row) return c.json({ error: 'Log in to continue.' }, 401)
  await next()
}

// Counts one attempt. Returns false once `max` is passed within the window.
export async function allow(c, name, max, windowSeconds) {
  const ip = c.env.CLIENT_IP || c.req.header('cf-connecting-ip') || 'local'
  const key = `${name}:${await sha256(ip)}`
  const row = await c.env.DB.prepare(
    `INSERT INTO rate_limits (key, count, reset_at) VALUES (?1, 1, ?2)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN reset_at < ?3 THEN 1 ELSE count + 1 END,
       reset_at = CASE WHEN reset_at < ?3 THEN ?2 ELSE reset_at END
     RETURNING count`,
  )
    .bind(key, now() + windowSeconds, now())
    .first()
  return row.count <= max
}

export async function clearLimit(c, name) {
  const ip = c.env.CLIENT_IP || c.req.header('cf-connecting-ip') || 'local'
  await c.env.DB.prepare('DELETE FROM rate_limits WHERE key = ?').bind(`${name}:${await sha256(ip)}`).run()
}
