export class Invalid extends Error {}

const COLORS = ['blue', 'yellow', 'red', 'white', 'green']

export function text(value, max, label, required = false) {
  const out = String(value ?? '').trim()
  if (required && !out) throw new Invalid(`${label} is required.`)
  if (out.length > max) throw new Invalid(`${label} is too long. Keep it under ${max} characters.`)
  return out
}

// Only http(s) links, so nobody can save a javascript: link.
function link(value, label) {
  const out = text(value, 300, label)
  if (out && !/^https?:\/\//i.test(out)) throw new Invalid(`${label} must start with https://`)
  return out
}

// web.facebook.com and m.facebook.com are special versions of the site. www works everywhere.
function socialLink(value) {
  const out = link(value, 'Social media link')
  if (out && !(URL.canParse(out) && new URL(out).hostname.includes('.'))) throw new Invalid('One of the social media links is not a valid address.')
  return out.replace(/^https?:\/\/(web|m)\.facebook\.com/i, 'https://www.facebook.com')
}

function image(value) {
  const key = String(value?.key ?? '')
  if (!/^[a-f0-9-]{36}\.(webp|jpg|png)$/.test(key)) throw new Invalid('One of the images is not valid.')
  return {
    key,
    width: Math.max(1, Number(value.width) || 1),
    height: Math.max(1, Number(value.height) || 1),
    alt: text(value.alt, 200, 'Image description'),
  }
}

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)

export function cleanService(b) {
  return {
    title_en: text(b.title_en, 80, 'English title', true),
    title_km: text(b.title_km, 80, 'Khmer title'),
    summary_en: text(b.summary_en, 300, 'English description'),
    summary_km: text(b.summary_km, 400, 'Khmer description'),
    price_en: text(b.price_en, 60, 'English price'),
    price_km: text(b.price_km, 60, 'Khmer price'),
    color: COLORS.includes(b.color) ? b.color : 'blue',
    published: b.published ? 1 : 0,
  }
}

export function cleanWork(b) {
  const title_en = text(b.title_en, 120, 'English title', true)
  return {
    slug: slugify(text(b.slug, 80, 'Page address') || title_en) || `work-${Date.now()}`,
    title_en,
    title_km: text(b.title_km, 120, 'Khmer title'),
    client: text(b.client, 120, 'Client'),
    year: text(b.year, 20, 'Year'),
    summary_en: text(b.summary_en, 1200, 'English description'),
    summary_km: text(b.summary_km, 1500, 'Khmer description'),
    result_en: text(b.result_en, 400, 'English result'),
    result_km: text(b.result_km, 500, 'Khmer result'),
    link: link(b.link, 'Link'),
    stack: JSON.stringify((b.stack || []).slice(0, 15).map((s) => text(s, 40, 'Technology')).filter(Boolean)),
    cover: b.cover ? JSON.stringify(image(b.cover)) : '',
    images: JSON.stringify((b.images || []).slice(0, 12).map(image)),
    wip: b.wip ? 1 : 0,
    published: b.published ? 1 : 0,
  }
}

export function cleanProfile(b) {
  const out = { name: text(b.name, 80, 'Name', true), photo: b.photo ? image(b.photo) : null }
  out.name_km = text(b.name_km, 80, 'Khmer name')
  const fields = { headline: 120, intro: 400, about: 1500, location: 120 }
  for (const [name, max] of Object.entries(fields)) {
    out[`${name}_en`] = text(b[`${name}_en`], max, `English ${name}`)
    out[`${name}_km`] = text(b[`${name}_km`], max, `Khmer ${name}`)
  }
  out.email = text(b.email, 120, 'Email')
  out.phone = text(b.phone, 40, 'Phone')
  out.telegram = text(b.telegram, 60, 'Telegram').replace(/^@|^https?:\/\/t\.me\//, '')
  if (out.telegram && !/^\w{3,40}$/.test(out.telegram)) throw new Invalid('Telegram should be a username, like benn369.')
  out.links = (b.links || []).map(socialLink).filter(Boolean).slice(0, 8)
  out.history = (b.history || []).slice(0, 12).map((h) => ({
    years: text(h.years, 40, 'Years'),
    place: text(h.place, 120, 'Place'),
    role_en: text(h.role_en, 120, 'English role'),
    role_km: text(h.role_km, 120, 'Khmer role'),
  }))
  return out
}
