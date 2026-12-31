import { articles, projects, service, studio } from './data.js'
import { arrow, inquiry, label, link, title, socialIcon } from './layout.js'
import { photo } from './sections.js'

export const heading = (tag, name, desc, more = '') => `<header class="wrap page-head">
  ${label(tag)}<h1>${name}</h1><p class="lead">${desc}</p>${more}
</header>`
export const prose = (sections) => `<div class="wrap prose">${sections
  .map(
    ([name, ...text]) => `
  <section><h2>${name}</h2><div>${text.map((p) => `<p>${p}</p>`).join('')}</div></section>`,
  )
  .join('')}
</div>`

export const related = ({ work = [], services = [], reading = [], path = '' }) => {
  const items = [
    ...work.map((slug) => {
      const p = projects.find((item) => item.slug === slug)
      return [p.type, p.name, '/work/' + slug + '/']
    }),
    ...services.map((key) => ['Expertise', service(key).name, service(key).url]),
    ...reading.map((slug) => [
      'Journal',
      articles.find((a) => a.slug === slug).title,
      '/journal/' + slug + '/',
    ]),
  ]
  return `<section class="wrap block-section two" data-nosnippet>
    <div>${title('Related work and reading')}</div>
    <div class="choices">${items.map(([tag, name, url]) => `<a href="${url}" class="choice"><span><small class="mono">${tag}</small>${name}</span>${arrow()}</a>`).join('')}
    ${inquiry('Start a project', path)}</div>
  </section>`
}

export const reel = `<figure class="wrap film" id="reel">
  <video controls preload="none" poster="/assets/projects/pace-1536.webp" width="1280" height="720" aria-label="Pace concept title sequence, silent" aria-describedby="film-desc">
    <source src="/assets/videos/pace.mp4" type="video/mp4">
    <a href="/assets/videos/pace.mp4">Download the Pace sequence</a>
  </video>
  <figcaption id="film-desc"><span data-nosnippet>Pace · Concept project · 6 seconds · Silent. Orange bars reveal a sprinter. The title slides over the portrait before settling on black above the words “Track series / 01”.</span></figcaption>
</figure>`
function shareLinks(path, title) {
  const url = encodeURIComponent(studio.origin + path)
  const networks = [
    ['X', 'https://twitter.com/intent/tweet?url=' + url + '&amp;text=' + encodeURIComponent(title)],
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + url],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + url],
  ]
  return `<div class="story-share">
    <span>Share</span>
    <div class="footer-social">
      ${networks.map(([name, href]) => `<a href="${href}" aria-label="Share on ${name}" title="Share on ${name}" target="_blank" rel="noopener noreferrer">${socialIcon(name)}</a>`).join('')}
      <button hidden type="button" aria-label="Copy link" title="Copy link">${socialIcon('copy')}</button>
    </div>
    <output role="status"></output>
    <input type="text" hidden readonly aria-label="Page link">
  </div>`
}

export const story = ({ path, title, intro, stamp, project, facts, sections }) => `
  <article class="story">
    <header class="story-head">
      <div class="story-stamp">${stamp}</div>
      <h1>${title}</h1>
      <p>${intro}</p>
    </header>
    <figure class="story-cover" data-cover="${project.slug}">${photo(project.slug, project.alt, true)}</figure>
    <div class="story-layout wrap">
      <aside class="story-panel" aria-label="Details and sharing">
        <dl class="story-facts">${facts.map(([label, value]) =>
          `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        ${shareLinks(path, title)}
      </aside>
      <div class="story-copy">${sections.map(([name, ...paragraphs]) =>
        `<section><h2>${name}</h2>${paragraphs.map(p => `<p>${p}</p>`).join('')}</section>`
      ).join('')}</div>
    </div>
  </article>`
