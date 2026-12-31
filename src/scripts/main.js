import { setupForm } from './forms.js'
import './footer.js'
import './motion.js'
import './scrollbar.js'
import './page-wipe.js'

const mast = document.querySelector('.mast')
const destinations = [...mast.querySelectorAll('a[href^="/#"]')]
  .map((link) => [link, document.getElementById(link.hash.slice(1))])
  .filter(([, section]) => section && document.body.classList.contains('home'))
function updateMast() {
  mast.classList.toggle('scrolled', window.scrollY > 32)
  for (const [link, section] of destinations) {
    const { top, bottom } = section.getBoundingClientRect()
    if (top <= innerHeight * 0.42 && bottom > innerHeight * 0.42) {
      if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location')
    } else link.removeAttribute('aria-current')
  }
}
updateMast()
window.addEventListener('scroll', updateMast, { passive: true })
window.addEventListener('resize', updateMast)

const menu = document.querySelector('#menu')
const nav = document.querySelector('#primary')
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('opened', open)
}
menu.hidden = false
menu.addEventListener('click', () => setMenu(!nav.classList.contains('opened')))
document.addEventListener('click', event => {
  if (nav.contains(event.target) && !event.defaultPrevented) setMenu(false)
})
window.addEventListener('pagehide', () => setMenu(false))
document.addEventListener('pointerdown', (event) => {
  if (nav.classList.contains('opened') && !mast.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('opened')) {
    setMenu(false)
    menu.focus()
  }
})

const params = new URLSearchParams(location.search)
const form = document.querySelector('#inquiry')
if (form) setupForm(form, params)
const share = document.querySelector('.story-share')
if (share) {
  const copy = share.querySelector('button')
  const message = share.querySelector('output')
  const fallback = share.querySelector('input')
  copy.hidden = false
  copy.addEventListener('click', async () => {
    const url = document.querySelector('link[rel="canonical"]').href
    try {
      await navigator.clipboard.writeText(url)
      message.textContent = 'Link copied.'
      fallback.hidden = true
    } catch {
      fallback.value = url
      fallback.hidden = false
      fallback.select()
      message.textContent = 'Copy the selected link.'
    }
  })
}
for (const section of document.querySelectorAll('[data-filter]')) {
  const controls = section.querySelector('.filters')
  const items = section.querySelectorAll('[data-category], [data-services]')
  const buttons = [...controls.querySelectorAll('button')]
  const search = section.querySelector('input[type="search"]')
  const empty = section.querySelector('.journal-empty')
  const normalize = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const index = search && Array.from(items, item =>
    normalize([item.querySelector('h2').textContent, item.dataset.category,
      item.querySelector('p').textContent, item.dataset.terms].join(' ')))
  let selected = buttons[0]
  function select(active) {
    selected = active
    const terms = search ? normalize(search.value).split(' ') : []
    let visible = 0
    for (const button of buttons) button.setAttribute('aria-pressed', String(active === button))
    for (const [i, item] of items.entries()) {
      const matches = !active.value || item.dataset.category === active.value ||
        item.dataset.services?.split(' ').includes(active.value)
      item.hidden = !matches ||
        !terms.every(term => index[i].includes(term))
      if (!item.hidden) visible++
    }
    if (empty) empty.hidden = visible !== 0
    const noun = visible === 1 ? section.dataset.filter.replace(/s$/, '') : section.dataset.filter
    controls.querySelector('[role=status]').textContent = visible + ' ' + noun + ' shown'
    if (search) {
      const journal = { query: search.value, category: active.textContent.toLowerCase() }
      history.replaceState({ ...history.state, journal }, '')
    } else history.replaceState({ ...history.state, service: active.value }, '')
  }
  controls.hidden = false
  if (search) {
    search.value = history.state?.journal?.query ?? ''
    search.closest('search').hidden = false
    search.addEventListener('input', () => select(selected))
    empty.querySelector('button').addEventListener('click', () => {
      search.value = ''
      select(buttons[0])
      search.focus()
    })
  }
  const filter = search ? history.state?.journal?.category ?? params.get('category')
    : history.state?.service ?? params.get('service')
  const initial = buttons.find(button => button.value.toLowerCase() === filter)
  if (initial || search) select(initial || buttons[0])
  for (const button of buttons) button.addEventListener('click', () => select(button))
}

for (const controls of document.querySelectorAll('.race')) {
  const board = controls.previousElementSibling
  const buttons = controls.querySelectorAll('button')
  controls.hidden = false
  buttons.forEach((button, i) =>
    button.addEventListener('click', () => {
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button))
      board.querySelector('strong').textContent = button.textContent
      board.querySelector('.heat').textContent = ['Men’s final', 'Women’s semi-final', 'Mixed relay'][i]
    }),
  )
}
