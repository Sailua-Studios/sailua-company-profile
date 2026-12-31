// Static production smoke checks. No DOM or development server required.
import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { articles, projects, studio, disciplines, service } from './data.js'

const pages = new Map(
  globSync('dist/**/index.html').map((file) => [
    file.replaceAll('\\', '/').slice('dist'.length, -'index.html'.length),
    readFileSync(file, 'utf8'),
  ]),
)
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const titles = new Set()
const descriptions = new Set()
const indexed = new Set()
const reachable = new Set(['/'])
const edges = new Map()
assert(pages.has('/'))
const stories = new Set([
  ...articles.map(a => '/journal/' + a.slug + '/'),
  ...projects.map(p => '/work/' + p.slug + '/'),
])
const home = pages.get('/')
assert.match(home, /id="work" data-nosnippet/)
assert.match(home, /id="project-index" data-nosnippet/)
assert.match(home, /class="dispatches" data-nosnippet/)
assert.match(home, /href="\/journal\//)
for (const p of projects) assert(home.includes('href="/work/' + p.slug + '/"'))
assert(readFileSync('dist/robots.txt', 'utf8').includes('Sitemap: ' + studio.origin + '/sitemap.xml'))
assert(existsSync('dist/assets/brand/sailua.png'))
const journal = pages.get('/journal/')
assert.match(journal, /id="journal-query"/)
assert.equal(journal.match(/data-terms="[^"]+"/g)?.length, articles.length, 'Journal search index')
assert(!pages.get('/').includes('data-terms='), 'Keep the search index off the homepage')
for (const [path, html] of pages) {
  const check = (pattern) => {
    const match = html.match(pattern)
    assert(match, path + ' missing ' + pattern)
    return match[1]
  }
  titles.add(check(/<title>([^<]+)<\/title>/))
  descriptions.add(check(/<meta name="description" content="([^"]+)"/))
  assert.equal(check(/<link rel="canonical" href="([^"]+)"/), studio.origin + path)
  if (stories.has(path)) {
    const share = check(/<div class="story-share">([\s\S]*?)<output/)
    const links = [...share.matchAll(/href="([^"]+)"/g)]
    assert.equal(links.length, 3, path + ' share links')
    for (const [, href] of links) {
      const params = new URL(href.replaceAll('&amp;', '&')).searchParams
      assert.equal(params.get('url') ?? params.get('u'), studio.origin + path, path + ' share target')
    }
  }
  assert.equal(html.match(/<h1\b/g)?.length, 1, path)
  assert(!html.includes('[object Object]') && !html.includes('undefined'), path)
  assert.doesNotMatch(html, /bandung|indonesia|west java|UTC\+7|addressLocality|addressCountry/i, path)
  const excluded = /^\/(work|journal|open-studio)\//.test(path)
  assert.equal(html.includes('noindex'), excluded, path)
  if (excluded) {
    assert(!html.includes('application/ld+json'), path)
  } else {
    const schema = JSON.parse(check(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/))
    const graph = schema['@graph']
    assert(graph.some(n => n['@type'] === 'Organization'), path)
    assert(graph.some(n => n.url === studio.origin + path && n['@id'].endsWith('#page')), path)
    assert.doesNotMatch(JSON.stringify(graph), /\/(journal|work|open-studio)\//, path)
    if (path === '/') {
      const catalog = graph.find(n => n.hasOfferCatalog).hasOfferCatalog
      const services = disciplines.flatMap(d => Object.keys(d.services)).map(service)
      assert.deepEqual(catalog.itemListElement.map(i => i.itemOffered.url), services.map(s => studio.origin + s.url))
      for (const s of services) assert(home.includes('class="offer-name">' + s.name + '</span>') && pages.has(s.url))
    }
    indexed.add(studio.origin + path)
  }
  for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const src of set.split(',')) assert(existsSync('dist' + src.trim().split(' ')[0]), src)
  }
  const links = new Set()
  for (const [, target] of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    const { origin, pathname, hash } = new URL(target, studio.origin + path)
    if (origin !== studio.origin) continue
    if (pathname.endsWith('/')) {
      assert(pages.has(pathname), path + ' links to missing page ' + target)
      if (hash)
        assert(
          pages.get(pathname).includes('id="' + hash.slice(1) + '"'),
          path + ' links to missing anchor ' + target,
        )
      links.add(pathname)
    } else assert(existsSync('dist' + pathname), path + ' missing asset ' + pathname)
  }
  edges.set(path, links)
}
for (const path of reachable) for (const other of edges.get(path)) reachable.add(other)
assert.equal(reachable.size, pages.size, 'Orphaned page')
assert.equal(titles.size, pages.size, 'Duplicate title')
assert.equal(descriptions.size, pages.size, 'Duplicate description')
assert.deepEqual(indexed, new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])))
console.log('Verified ' + pages.size + ' pages, including ' + indexed.size + ' sitemap entries.')
