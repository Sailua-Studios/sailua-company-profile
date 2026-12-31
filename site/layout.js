import { mkdirSync, writeFileSync } from 'node:fs'
import { studio, disciplines, service } from './data.js'
import { sign } from './stickers.js'

const links = [
  ['work', 'Work'],
  ['expertise', 'Expertise'],
  ['open-studio', 'Project index'],
  ['journal', 'Journal'],
  ['about', 'About'],
]
const sections = { work: 'work', expertise: 'services', 'open-studio': 'project-index', about: 'about' }
const destination = (path) => (sections[path] ? '/#' + sections[path] : '/' + path + '/')
export const arrow = (direction = 'out') =>
  `<svg class="arrow ${direction}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>`
export const link = (href, text, cls = 'text-link', direction) =>
  `<a class="${cls}" href="${href}">${text}${arrow(direction)}</a>`
export const label = (text) => `<p class="label">${text}</p>`
export const title = (text) => `<h2>${text}<span class="period">.</span></h2>`
const logo = `<a class="brand" href="/" aria-label="Sailua Studios home"><img src="${studio.logo}" width="24" height="24" alt="">Sailua Studios</a>`
export const inquiry = (text = 'Start a project', path = '') =>
  link('/start-a-project/' + path, text, 'pill')
export const contact = studio.email
  ? `<a class="inline" href="mailto:${studio.email}">${studio.email}</a>`
  : link(studio.origin + '/', 'Visit the existing site')
const nav = (url) => `<header class="mast"><div class="wrap flex items-center justify-between">
  ${logo}
  <button type="button" hidden id="menu" aria-expanded="false" aria-controls="primary">Menu <span></span></button>
  <nav id="primary" aria-label="Main">${links.map(([path, name]) => `<a href="${destination(path)}" ${url.startsWith('/' + path + '/') ? (url === destination(path) ? 'aria-current="page"' : 'aria-current="true"') : ''}>${name}</a>`).join('')}
  <a href="/start-a-project/" class="pill">Start a Project ${sign('clover')}</a></nav>
</div></header>`
const socialMarks = {
  LinkedIn: '<path d="M3 8h4v13H3zm2-6a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 5 2zm5 6h3.8v1.8c.8-1.4 2.2-2.1 4-2.1 3.6 0 4.4 2.6 4.4 6V21h-4v-6.5c0-1.9-.3-3.2-2.1-3.2-2 0-2.2 1.6-2.2 3.2V21H10z"/>',
  Facebook: '<path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3c-.5-.1-1.7-.3-3-.3-3.3 0-5.2 2-5.2 5.2v2.3H7V13h2.8v9Z"/>',
  copy: '<g stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><path d="m10 13 4-4m-5 1 4-4a4.25 4.25 0 0 1 6 6l-3 3M15 14l-4 4a4.25 4.25 0 0 1-6-6l3-3"/></g>',
  Instagram:
    '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.4"/></g><circle cx="17.6" cy="6.6" r="1.25"/>',
  YouTube:
    '<path fill-rule="evenodd" d="M12 4.5c-4.1 0-7 .2-8.4.6C1.5 5.7 1 7.5 1 12s.5 6.3 2.6 6.9c1.4.4 4.3.6 8.4.6s7-.2 8.4-.6C22.5 18.3 23 16.5 23 12s-.5-6.3-2.6-6.9c-1.4-.4-4.3-.6-8.4-.6ZM10 8.4l6.1 3.6-6.1 3.6Z"/>',
  X: '<path fill-rule="evenodd" d="M2 2h6.1l5.2 7.1L19.5 2h2.2l-7.4 8.5L22.6 22h-6.1l-5.7-7.8L4 22H1.8l8-9.2L2 2Zm3.2 1.6 12.1 16.8h2.1L7.3 3.6Z"/>',
}

export const socialIcon = name => socialMarks[name]
  ? `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">${socialMarks[name]}</svg>` : name

const footerColumn = (heading, items) => `<nav class="footer-column" aria-label="${heading}">
  <h2>${heading}</h2>
  ${items.map(([path, name]) => link(destination(path), name, 'footer-link')).join('')}
</nav>`

const footer = (invitation) => `<footer>
  <canvas class="pixel-edge" aria-hidden="true"></canvas>
  <div class="footer-content">
    ${invitation}
    <div class="directory">
      <div class="footer-links">
        <div class="footer-studio">
          <div>
            <small>Sailua Studios © ${new Date().getFullYear()}</small>
            <p>Independent software and multimedia studio working worldwide.</p>
          </div>
          <a href="/" aria-label="Sailua Studios home"><img src="${studio.footerLogo}" width="259" height="259" alt=""></a>
        </div>
        ${footerColumn('Navigation', [...links.filter(([path]) => ['work', 'about'].includes(path)), ['start-a-project', 'Project Inquiry']])}
        ${footerColumn(
          'Explore',
          links.filter(([path]) => ['expertise', 'open-studio', 'journal'].includes(path)),
        )}
        <div class="footer-contact">
          <div>Contact us<br>${contact}</div>
          <div class="footer-social">
            ${studio.social.map(([name, url]) => `<a href="${url}" aria-label="${name}">${socialIcon(name)}</a>`).join('')}
          </div>
          <a href="/legal/privacy/">Privacy Policy</a>
          ${link('#top', 'Back to top', 'footer-top', 'up')}
        </div>
      </div>
      <a class="footer-name" href="/" aria-label="Sailua Studios home">
        <svg viewBox="0 0 1400 230" aria-hidden="true" fill="currentColor">
          <text x="6" y="194" textLength="1374" lengthAdjust="spacingAndGlyphs">Sailua Studios</text>
        </svg>
      </a>
    </div>
  </div>
</footer>`
const names = Object.fromEntries([
  ...links,
  ...disciplines.map((d) => [d.slug, d.name]),
  ['legal', 'Legal'],
])
const breadcrumbs = (url, current) => {
  const parts = url.split('/').filter(Boolean).slice(0, -1)
  if (!parts.length || parts[0] === 'legal') return ''
  return `<nav aria-label="Breadcrumb" class="crumbs mono"><a href="/">Home</a>${parts.map((slug, i) => `<a href="/${parts.slice(0, i + 1).join('/')}/">${names[slug]}</a>`).join('')}<span aria-current="page">${current}</span></nav>`
}

export const urls = []
export function page(
  url,
  name,
  description,
  content,
  { article, noindex = false, invitation = '' } = {},
) {
  mkdirSync('.' + url, { recursive: true })
  // Keep unfinished collections browsable. Crawlers must be able to read noindex.
  noindex ||= /^\/(work|journal|open-studio)\//.test(url)
  if (!noindex) urls.push(url)
  const canonical = studio.origin + url
  const heading =
    url === '/' ? 'Software Development & Multimedia Studio | Sailua Studios' : name + ' — Sailua Studios'
  const share = studio.origin + '/assets/brand/sailua.png'
  const home = studio.origin + '/'
  const site = {
    '@type': 'WebSite', '@id': home + '#website', url: home,
    name: 'Sailua Studios', publisher: { '@id': home + '#studio' }, inLanguage: 'en',
  }
  const org = {
    '@type': 'Organization',
    '@id': studio.origin + '/#studio',
    name: 'Sailua Studios',
    url: studio.origin + '/',
    description: 'Independent software development and multimedia production studio working worldwide.',
    ...(studio.email && { email: studio.email }),
    ...(studio.logo && { logo: studio.origin + studio.logo }),
    ...(studio.social.length && { sameAs: studio.social.map(([, url]) => url) }),
  }
  const graph = [org, site]
  const current = {
    '@type': url === '/about/' ? 'AboutPage' : url === '/start-a-project/' ? 'ContactPage' : 'WebPage',
    '@id': canonical + '#page', url: canonical, name: heading, description, inLanguage: 'en',
    isPartOf: { '@id': site['@id'] }, about: { '@id': org['@id'] },
  }
  graph.push(current)
  if (url === '/') {
    org.hasOfferCatalog = {
      '@type': 'OfferCatalog', name: 'Services',
      itemListElement: disciplines.flatMap(d => Object.keys(d.services)).map(key => {
        const item = service(key)
        const url = studio.origin + item.url
        return { '@type': 'Offer', itemOffered: {
          '@type': 'Service', '@id': url + '#service', name: item.name, url,
          provider: { '@id': org['@id'] },
        } }
      }),
    }
  }
  const parts = url.split('/').filter(Boolean)
  if (parts.length === 3 && parts[0] === 'expertise') {
    current.mainEntity = {
      '@type': 'Service', '@id': canonical + '#service', name, description, url: canonical,
      provider: { '@id': org['@id'] },
    }
  }
  if (parts.length > 1 && parts[0] !== 'legal') {
    current.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: ['', ...parts].map((slug, i) => ({
        '@type': 'ListItem', position: i + 1,
        name: i === parts.length ? name : i ? names[slug] : 'Home',
        item: i ? home + parts.slice(0, i).join('/') + '/' : home,
      })),
    }
  }
  const esc = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  writeFileSync(
    '.' + url + 'index.html',
    `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(heading)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${article ? 'article' : 'website'}">
  <meta property="og:site_name" content="Sailua Studios">
  <meta property="og:title" content="${esc(heading)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${share}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Sailua Studios — Software Development and Multimedia">
  <meta name="twitter:image:alt" content="Sailua Studios — Software Development and Multimedia">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(heading)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${share}">
  ${noindex ? '' : `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`}
  <link rel="icon" href="${studio.logo}">
  <link rel="preload" href="/assets/fonts/sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/src/styles/main.css">
  <script>
    try {
      const point = JSON.parse(sessionStorage.getItem('sailua:wave'))
      sessionStorage.removeItem('sailua:wave')
      if (point && point.url === location.href && Date.now() - point.time < 10000) {
        document.documentElement.dataset.wave = JSON.stringify(point)
      }
    } catch {}
  </script>
  <script type="module" src="/src/scripts/main.js"></script>
</head>
<body${url === '/' ? ' class="home"' : article ? ' class="journal-article"' : ''}>
<a href="#main" class="skip">Skip to content</a>
${nav(url)}
<main id="main" tabindex="-1">
  ${breadcrumbs(url, name)}
  ${content}
</main>
${footer(invitation)}
</body>
</html>\n`,
  )
}
