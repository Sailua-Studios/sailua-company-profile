import { page, urls } from './layout.js'
import { writeFileSync } from 'node:fs'
import { studio } from './data.js'
import { casePages } from './cases.js'
import { expertisePages } from './services.js'
import { studioPages } from './studio.js'
import { journalPages } from './journal.js'
import { inquiryPage } from './inquiry.js'
import { hero, work, expertise, studioList, journal, log, about, start } from './sections.js'
import { createLines, ink } from '../src/scripts/particles.js'

// The still fallback uses the same particles as the first canvas frame.
for (const [width, height, name] of [
  [1440, 900, 'particles'],
  [390, 844, 'particles-mobile'],
]) {
  const paths = ink.map(() => '')
  const lines = createLines(width, height)
  lines((x, y, w, h, level) => {
    paths[level] += `M${x} ${y}h${w}v${h}h-${w}Z`
  })
  writeFileSync(
    `public/assets/brand/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" fill="#001aff">
    ${paths.map((d, i) => d && `<path opacity="${ink[i]}" d="${d}"/>`).join('\n')}
  </svg>\n`,
  )
}

page(
  '/',
  'Sailua Studios',
  'Sailua Studios builds web, mobile and desktop apps and creates visual identities, video and motion graphics for businesses and agencies worldwide.',
  [
    hero,
    about,
    expertise(),
    work(),
    studioList(true),
    `<div class="dispatches" data-nosnippet>${journal()}${log}</div>`,
  ].join('\n'),
  { invitation: start },
)

casePages()
expertisePages()
studioPages()
journalPages()
inquiryPage()

writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => '  <url><loc>' + studio.origin + path + '</loc></url>').join('\n')}
</urlset>\n`,
)
writeFileSync(
  'public/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + studio.origin + '/sitemap.xml\n',
)
