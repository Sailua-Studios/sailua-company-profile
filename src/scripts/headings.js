
import { observeText } from './dither.js'

// Measure visual lines without splitting the accessible text or replacing links.
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)')
const headings = document.querySelectorAll('h1,h2,h3,h4,h5,h6')

function revealHeading(heading) {
  if (!motion.matches || heading.matches(':focus-within')) return
  const origin = heading.getClientRects()[0]
  if (!origin) return
  const lineHeight = parseFloat(getComputedStyle(heading).lineHeight)
  const range = document.createRange()
  range.selectNodeContents(heading)
  const lines = []
  for (const rect of range.getClientRects()) {
    if (!rect.width || !rect.height) continue
    const middle = rect.top + rect.height / 2
    const line = lines.find(item => Math.abs(item.middle - middle) < lineHeight / 2)
    if (line) {
      line.left = Math.min(line.left, rect.left)
      line.right = Math.max(line.right, rect.right)
    } else {
      lines.push({ middle, left: rect.left, right: rect.right })
    }
  }

  const blocks = document.createDocumentFragment()
  lines.forEach(({ middle, left, right }, index) => {
    const block = document.createElement('i')
    block.className = 'heading-block'
    block.setAttribute('aria-hidden','true')
    block.style.left = left - origin.left - 1 + 'px'
    block.style.top = middle - origin.top - lineHeight / 2 + 'px'
    block.style.width = right - left + 2 + 'px'
    block.style.height = lineHeight + 'px'
    block.style.animationDelay = index * 85 + 'ms'
    block.addEventListener('animationend', event => {
      if (!event.pseudoElement) block.remove()
    })
    blocks.append(block)
  })
  heading.append(blocks)
}

if ('IntersectionObserver' in window) {
  document.fonts.ready.then(() => {
    for (const heading of headings) {
      if (!heading.closest('#about, .story-copy, #demo')) {
        observeText(heading, revealHeading, el => el.querySelectorAll('.heading-block').forEach(b => b.remove()))
      }
    }
  })
  const reset = () => document.querySelectorAll('.heading-block').forEach(block => block.remove())
  let width = window.innerWidth
  window.addEventListener('resize', () => {
    if (width !== window.innerWidth) reset()
    width = window.innerWidth
  })
  motion.addEventListener('change', reset)
}
