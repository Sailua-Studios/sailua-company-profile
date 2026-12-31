import { observeText } from './dither.js'

// Reveal prose in reading order. Keep controls and dynamic text intact.
const enabled = matchMedia('screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
const active = new Map()
const prose = 'p,li,dd,dt,figcaption,blockquote,small,legend'
const headings = 'h1,h2,h3,h4,h5,h6'

function reveal(element) {
  if (!enabled.matches || element.matches(':focus-within')) return
  const words = []
  const wrappers = []
  if (element.matches(prose)) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (/\S/.test(node.data) && !node.parentElement.closest('svg,script,button,[aria-hidden],input,select,textarea')) nodes.push(node)
    }
    for (const node of nodes) {
      // Keep a phrase together when its parent uses flex or grid.
      const fragment = document.createElement('span')
      for (const part of node.data.split(/(\s+)/)) {
        if (!part) continue
        if (/^\s/.test(part)) fragment.append(part)
        else {
          const span = document.createElement('span')
          span.textContent = part
          fragment.append(span)
          words.push(span)
        }
      }
      wrappers.push({ node, fragment })
      node.replaceWith(fragment)
    }
  } else words.push(element)

  if (!words.length) return
  const step = Math.min(48, 920 / words.length)
  const delay = element.matches('.intro') ? 340 : 0
  const animations = words.map((word, i) => word.animate(
    [
      { opacity: 0, filter: 'blur(9px)' },
      { opacity: 0.55, filter: 'blur(4px)', offset: 0.45 },
      { opacity: 1, filter: 'blur(0)' },
    ],
    { duration: 600, delay: delay + step * i, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'backwards' }
  ))
  function finish() {
    for (const animation of animations) animation.cancel()
    for (const { node, fragment } of wrappers) fragment.replaceWith(node)
    active.delete(element)
  }
  active.set(element, finish)
  animations.at(-1).onfinish = finish
}

if ('IntersectionObserver' in window && Element.prototype.animate) {
  const targets = prose + ',a,button,label,time,summary,address,.footer-contact > div:first-child,.crumbs span'
  for (const target of document.querySelectorAll(targets)) {
    if (!target.textContent.trim() || target.closest(headings + ',.skip,[aria-live],[role=status],.signed-word,.motion-control')) continue
    if (target.parentElement.closest(prose + ',label,button') || target.querySelector(headings + ',p,li')) continue
    observeText(target, reveal, element => active.get(element)?.())
  }
  enabled.addEventListener('change', () => active.forEach(finish => finish()))
  document.addEventListener('focusin', event => {
    for (const [element, finish] of active) if (element.contains(event.target)) finish()
  })
}
