import { homeText } from '../src/lib/seoText.js'

// Telegram, Facebook and most other apps do not run JavaScript. They read the first HTML the server sends and nothing else.
// So the server writes the title, description and picture of each page into that HTML.

const NAME = { en: 'Morm Borenn', km: 'ម៉ម បូរិន្ទ' }
const GITHUB = 'https://github.com/leonillus7cub'

const pick = (row, field, lang) => row[`${field}_${lang}`] || row[`${field}_en`] || ''

// The first paragraph, cut at a space so no word is broken.
function short(text, max = 160) {
  const first = text.split('\n')[0].trim()
  if (first.length <= max) return first
  const cut = first.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > max / 2 ? cut.lastIndexOf(' ') : undefined)}…`
}

const address = (origin, path, lang) => origin + path + (lang === 'km' ? '?lang=km' : '')

export function homePage({ origin, lang, profile, works }) {
  const links = [profile?.telegram && `https://t.me/${profile.telegram}`, GITHUB, ...(profile?.links || [])].filter(Boolean)
  return {
    ...homeText[lang],
    path: '/',
    type: 'website',
    image: { url: `${origin}/${lang === 'km' ? 'og-km' : 'og'}.jpg`, type: 'image/jpeg', width: 1200, height: 630, alt: homeText[lang].title },
    heading: homeText[lang].title,
    list: works.map((w) => ({ href: address('', `/work/${w.slug}`, lang), text: pick(w, 'title', lang) })),
    data: {
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: NAME.en,
        alternateName: NAME.km,
        url: `${origin}/`,
        image: `${origin}/og.jpg`,
        jobTitle: 'Full-stack developer',
        description: homeText.en.description,
        address: { '@type': 'PostalAddress', addressLocality: 'Battambang', addressCountry: 'KH' },
        knowsLanguage: ['km', 'en'],
        sameAs: links,
      },
    },
  }
}

export function workPage({ origin, lang, work }) {
  const title = pick(work, 'title', lang)
  const picture = work.cover || work.images[0]
  const image = picture
    ? { url: `${origin}/images/${picture.key}`, type: `image/${picture.key.split('.').pop().replace('jpg', 'jpeg')}`, width: picture.width, height: picture.height, alt: picture.alt || title }
    : { url: `${origin}/og.jpg`, type: 'image/jpeg', width: 1200, height: 630, alt: NAME.en }
  const description = short(pick(work, 'summary', lang))
  return {
    title: `${title}, ${NAME[lang]}`,
    description,
    path: `/work/${work.slug}`,
    type: 'article',
    image,
    heading: title,
    list: [{ href: address('', '/', lang), text: NAME[lang] }],
    data: {
      '@type': 'CreativeWork',
      name: title,
      description,
      url: `${origin}/work/${work.slug}`,
      image: image.url,
      inLanguage: lang,
      ...(work.year && { dateCreated: work.year }),
      creator: { '@type': 'Person', name: NAME.en, url: `${origin}/` },
    },
  }
}

const escape = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])
const meta = (kind, name, value) => `<meta ${kind}="${name}" content="${escape(value)}" />`

function tags(page, origin, lang) {
  const other = lang === 'km' ? 'en' : 'km'
  const here = address(origin, page.path, lang)
  return [
    `<link rel="canonical" href="${escape(here)}" />`,
    ...['en', 'km'].map((l) => `<link rel="alternate" hreflang="${l}" href="${escape(address(origin, page.path, l))}" />`),
    `<link rel="alternate" hreflang="x-default" href="${escape(address(origin, page.path, 'en'))}" />`,
    meta('property', 'og:type', page.type),
    meta('property', 'og:site_name', NAME[lang]),
    meta('property', 'og:url', here),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:locale', lang === 'km' ? 'km_KH' : 'en_US'),
    meta('property', 'og:locale:alternate', other === 'km' ? 'km_KH' : 'en_US'),
    meta('property', 'og:image', page.image.url),
    meta('property', 'og:image:type', page.image.type),
    meta('property', 'og:image:width', page.image.width),
    meta('property', 'og:image:height', page.image.height),
    meta('property', 'og:image:alt', page.image.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', page.image.url),
    meta('name', 'robots', 'index, follow, max-image-preview:large'),
    // < is written as a code so text from the database can never close the script tag.
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...page.data }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

// What people and search engines without JavaScript get.
const plain = (page) =>
  `<noscript><h1>${escape(page.heading)}</h1><p>${escape(page.description)}</p><ul>${page.list.map((l) => `<li><a href="${escape(l.href)}">${escape(l.text)}</a></li>`).join('')}</ul></noscript>`

export function writePage(html, page, origin, lang) {
  return new HTMLRewriter()
    .on('html', { element: (e) => void e.setAttribute('lang', lang) })
    .on('title', { element: (e) => void e.setInnerContent(page.title) })
    .on('meta[name="description"]', { element: (e) => void e.setAttribute('content', page.description) })
    .on('head', { element: (e) => void e.append(`  ${tags(page, origin, lang)}\n  `, { html: true }) })
    .on('body', { element: (e) => void e.append(plain(page), { html: true }) })
    .transform(html)
}

export const hidePage = (html) =>
  new HTMLRewriter().on('head', { element: (e) => void e.append('<meta name="robots" content="noindex" />', { html: true }) }).transform(html)

export function sitemap(origin, works) {
  const paths = ['/', ...works.map((w) => `/work/${w.slug}`)]
  const both = (path) => ['en', 'km'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${escape(address(origin, path, l))}"/>`).join('')
  const urls = paths.flatMap((path) => ['en', 'km'].map((l) => `  <url><loc>${escape(address(origin, path, l))}</loc>${both(path)}</url>`))
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}
