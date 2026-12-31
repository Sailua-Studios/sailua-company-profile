import { label, link, title } from './layout.js'
import { service, projects, articles, disciplines } from './data.js'
import { sign, sticker } from './stickers.js'

const displayTitle = (text) => `<h2 class="display">${text}</h2>`

export const photo = (id, alt, large = false) =>
  `<img src="/assets/projects/${id}-1536.webp" srcset="/assets/projects/${id}-720.webp 720w, /assets/projects/${id}-1536.webp 1536w" sizes="${large ? '100vw' : '(max-width: 760px) 100vw, 54vw'}" width="1536" height="1024" alt="${alt}" ${large ? '' : 'loading="lazy"'}>`
export const hero = `<section class="hero">
  <canvas class="signal" aria-hidden="true"></canvas>
  <noscript><picture>
    <source media="(max-width:819px) and (orientation:portrait)" srcset="/assets/brand/particles-mobile.svg">
    <img class="signal" alt="" src="/assets/brand/particles.svg" width="1440" height="900">
  </picture></noscript>
  <div class="wrap">
    ${label('Independent Creative &amp; Technology Studio')}
    <h1><span>We build software.</span><br>We create experiences.</h1>
    <p class="intro">Sailua is an independent studio working across software development and multimedia production.</p>
    <div class="actions flex flex-wrap items-center">
      ${link('#work', 'Explore our work', 'pill', 'down')}
      ${link('/start-a-project/', 'Start a project')}
    </div>
  </div>
  <button class="motion-control" type="button" hidden aria-label="Pause hero animation and automatic wording changes"></button>
  <script type="module" src="/src/scripts/hero.js"></script>
</section>`

const filterBar = (list, kind) => {
  const used = new Set(list.flatMap(item => item.services || []))
  const options = kind === 'articles'
    ? [...new Set(list.map(item => item.category))].map(name => [name, name])
    : disciplines.flatMap(d => Object.entries(d.services)).filter(([key]) => used.has(key))
  return `<div hidden class="filters" role="group" aria-label="Filter ${kind}">${[['', 'All'], ...options].map(([key, name]) => `<button type="button" value="${key}" aria-pressed="${!key}">${name}</button>`).join('')}<span role="status" class="sr-only"></span></div>`
}
const skillLabels = services => `<ul class="skills" aria-label="Services">${services.map(key => `<li class="category">${service(key).name}</li>`).join('')}</ul>`
export const projectGrid = (list) =>
  `<div class="portfolio">${list
    .map(
      (p) => `
  <article class="project ${p.slug}" data-services="${p.services.join(' ')}">
    <a href="/work/${p.slug}/" aria-label="View ${p.name} case study">
      <div class="cover">${photo(p.slug, p.alt)}</div>
      <div class="card-notes">
        <h3>${p.name}</h3>
        <p>${p.type}${p.year ? ' &nbsp;/&nbsp; ' + p.year : ''}</p>
        <p>${p.intro}</p>
      </div>
      ${skillLabels(p.services)}
    </a>
  </article>`,
    )
    .join('')}</div>`
export const work = (
  home = true,
) => `<section class="wrap block-section work" id="work" ${home ? 'data-nosnippet' : 'data-filter="projects"'}>
  ${home ? label('Selected work') + title('Made by Sailua') : '<h2>Selected projects</h2>' + filterBar(projects, 'work')}
  ${home ? '<p class="section-intro">A selection of our work in software, design and motion.</p>' : ''}
  ${projectGrid(projects)}
</section>`

const liveGraphic = `<div class="broadcast">
    <div class="board" aria-live="polite" aria-atomic="true">
      <span class="mono">Split &nbsp; / &nbsp; Track feed</span>
      <strong>100 m</strong><span class="heat">Men’s final</span>
    </div>
    <div class="race" hidden><span>Preview event</span><button type="button" aria-pressed="true">100 m</button><button type="button" aria-pressed="false">400 m</button><button type="button" aria-pressed="false">4 × 100 m</button></div>
  </div>`
const serviceIndex = () => `<section id="services" class="service-scene" aria-labelledby="service-title">
  <canvas class="signal" aria-hidden="true"></canvas>
  <div class="offer-layout wrap">
    <h2 id="service-title">Services <br>we offer<span>.</span></h2>
    <ul class="offer-list">
      ${disciplines.flatMap(({ services }) => Object.entries(services))
        .map(([key, title]) => `<li><span class="offer-name">${title}</span>${sign(key)}</li>`).join('')}
    </ul>
  </div>
  <button type="button" hidden class="motion-control" aria-label="Pause services background"></button>
</section>`

export const expertise = (directory = false) => !directory ? serviceIndex() : `<section class="services wrap block-section" id="services" aria-label="Services">
  ${disciplines
    .map(
      ({ slug, name, intro, services }) =>
        `<div class="service-panel">
      <h2>${link('/expertise/' + slug + '/', name, 'discipline-link')}</h2>
      <div class="service-art">${sign(slug === 'software-development' ? 'code' : 'film')}</div>
      <p>${intro}</p>
      <ul class="service-list">${Object.values(services)
        .map((text) => `<li>${text}</li>`)
        .join('')}</ul>
    </div>`,
    )
    .join('')}
</section>`

export const splitDemo = () => `<section class="wrap block-section split-demo two" id="demo">
  <div>${label('Interactive prototype')}${title('Change the event')}
    <p>Switch between a sprint and a relay. Watch how the longer distance fits the available space and how the second line updates with it.</p>
    <noscript><p>The interactive race selector requires JavaScript. The preview shows the men’s 100 m final.</p></noscript>
    ${link('/work/?service=graphic-design', 'Explore graphic design projects')}
  </div>
  ${liveGraphic}
</section>`

const studioProjects = [
  {
    name: 'Tide Study',
    services: ['graphic-design'],
    detail: 'A two-colour study of spray, ink and negative space.',
    path: '/open-studio/#tide',
    art: photo('wave', ''),
  },
  {
    ...projects.find(project => project.slug === 'split'),
    detail: 'A live title graphic controlled from a browser.',
    path: '/work/split/#demo',
    art: photo('split', ''),
  },
  {
    name: 'The Brief Room',
    services: ['ui-ux-design', 'web-applications'],
    detail:
      'Independent responses to real requirements. First up, a project brief that stays on your device.',
    path: '/open-studio/brief-room/',
    art: '<span class="sheets"><i></i><i></i><i></i></span>',
  },
]

const projectIndex = [
  ...studioProjects,
  ...projects
    .filter(({ slug }) => !studioProjects.some(project => project.slug === slug))
    .map(({ slug, name, services }) => ({
      name, services, path: `/work/${slug}/`, art: photo(slug, ''),
    })),
]

export const studioList = (home = false) => {
  const list = home ? projectIndex : studioProjects
  return `<section class="wrap block-section studio" id="project-index" data-nosnippet data-filter="projects">
  ${label(home ? 'Project index' : 'Studio projects')}
  ${home ? displayTitle('What we do.') : title('Always making something')}
  <p class="section-intro">${home ? 'Client work, studio projects and open-source experiments.' : 'Our space for open-source projects, prototypes and experiments.'}</p>
  <div class="tools">${filterBar(list, 'projects')}</div>
  <div class="studio-collection"><ul class="studio-index">
    ${list
      .map(
        ({ name, services, detail, path, art }) =>
          `<li data-services="${services.join(' ')}">
        <a href="${path}">
          <span class="studio-preview" aria-hidden="true">${art}</span>
          ${home ? `<div class="project-row"><h3>${name}</h3>${skillLabels(services)}</div>`
            : `<div><h3>${name}</h3><p>${detail}</p></div>${skillLabels(services)}`}
        </a>
      </li>`,
      )
      .join('')}
  </ul></div>
</section>`
}

export const date = (iso) =>
  `<time datetime="${iso}">${new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time>`
const tableDate = (iso) => {
  const [year, month, day] = iso.split('-')
  return `<time datetime="${iso}" aria-label="${new Date(iso).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })}">${day}.${month}<span>${year.slice(2)}</span></time>`
}
// Keep one copy of each body term on the listing. No extra page requests on search.
const searchTerms = sections => [...new Set(
  sections.flat().join(' ').toLowerCase().match(/[\p{L}\p{N}]+/gu),
)].join(' ')
const preview = (a, tag, sections) => `<article data-category="${a.category}"${sections ? ` data-terms="${searchTerms(sections)}"` : ''}>
  <a class="entry" href="/journal/${a.slug}/">
    <div class="article-cover">${photo(a.project, '')}</div>
    <div><${tag}>${a.title}</${tag}><span class="category">${a.category}</span></div>
    <div><p>${a.intro}</p><small>${a.minutes} min read &middot; ${date(a.date)}</small></div>
  </a>
</article>`
export const journal = (
  home = true,
  copy = {},
) => `<section class="wrap block-section journal" ${home ? '' : 'data-filter="articles"'}>
  ${home ? label('Journal') + displayTitle('From our desks.') : `<header class="journal-head">
    <h1>Journal<span>.</span></h1>
    <search hidden>
      <label class="sr-only" for="journal-query">Search articles</label>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>
      <input type="search" id="journal-query" placeholder="Search articles" autocomplete="off">
    </search>
  </header>`}
  ${home ? '<p class="section-intro">Notes on how we design, build and make creative decisions.</p>' : ''}
  ${home ? '' : filterBar(articles, 'articles')}
  <div class="reading">${articles
    .slice(0, home ? 3 : undefined)
    .map(a => preview(a, home ? 'h3' : 'h2', copy[a.slug]))
    .join('')}</div>
  ${home ? '' : '<div class="journal-empty" hidden>No matching articles. <button type="button">Clear search and filters</button></div>'}
  ${home ? link('/journal/', 'Read the journal') : ''}
</section>`
export const log = `<section class="wrap" id="log">
  <div class="entry">
    <div class="stamp">${photo('split', '')}${tableDate('2026-12-16')}</div>
    <div>${title('What’s happening')}<span class="category">Prototype</span></div>
    <div>${link('/work/split/#demo', 'Try changing events on the Split broadcast graphic.')}${label('Studio log')}</div>
  </div>
</section>`
export const about = `<section class="manifesto" id="about">
  ${label('About the studio')}
  <div class="statement">
    <h2>Independent by ${sticker('design.', 'design', ['choice.', 'nature.'])}</h2>
    <p>We’re a small collective of ${sticker('developers,', 'code', ['engineers,', 'coders,'])} designers and multimedia ${sticker('makers.', 'film', ['artists.', 'creators.'])}</p>
    <p>We form a ${sticker('team', 'team', ['crew', 'group'])} around each ${sticker('project', 'pin', ['brief', 'assignment'])} and work directly with clients ${sticker('worldwide.', 'globe', ['globally.', 'internationally.'])}</p>
  </div>
</section>`

export const paths = [
  ['software', 'I have a software project.'],
  ['multimedia', 'I have a multimedia project.'],
  ['partner', 'I’m looking for a creative or development partner.'],
  ['brief', 'I have a brief or RFP.'],
]
export const start = `<section class="wrap block-section two invitation">
  <div>${label('Project inquiry')}<h2>What are you making next<span class="period">?</span></h2>
  <p>Tell us what you’re building, what you need, or what you’re looking to improve.</p></div>
  <div class="choices">${paths.map(([value, text]) => link('/start-a-project/?path=' + value, text, 'choice')).join('')}</div>
</section>`
