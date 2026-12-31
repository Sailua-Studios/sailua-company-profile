const root = document.documentElement
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)')
let layer, frame, fallback
let leaving = false

function clear() {
  cancelAnimationFrame(frame)
  clearTimeout(fallback)
  layer?.remove()
  root.removeAttribute('data-leaving')
  root.removeAttribute('data-returning')
  delete root.dataset.wave
  leaving = false
}

// A tiny canvas scales each sample to a square. Feather the advancing edge
// over several frames while keeping the pixel boundaries sharp.
function wipe({ x, y, fromEdge }, entering, finish) {
  if (!motion.matches) return finish()
  layer = document.createElement('canvas')
  const ctx = layer.getContext('2d')
  if (!ctx) return finish()
  layer.className = 'page-wipe'
  layer.setAttribute('aria-hidden', 'true')
  const size = Math.max(14, Math.round(Math.max(innerWidth, innerHeight) / 64))
  const w = layer.width = Math.ceil(innerWidth / size)
  const h = layer.height = Math.ceil(innerHeight / size)
  const ox = Math.floor(x * w)
  const oy = Math.floor(y * h)
  const radius = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy))
  const cells = Float32Array.from({ length: w * h }, (_, i) => {
    const distance = Math.hypot(i % w - ox, Math.floor(i / w) - oy)
    const noise = ((i * 2654435761) >>> 0) / 4294967296
    if (fromEdge) {
      const row = 1 - (Math.floor(i / w) + 1) / h
      return row * 0.72 + noise * 0.12 + 0.025 * (1 + Math.cos((i % w) * 0.32))
    }
    return distance ? 0.81 * distance / radius + noise * 0.09 : -0.1
  })
  ctx.fillStyle = getComputedStyle(root).getPropertyValue('--color-accent').trim() || '#001aff'
  ctx.fillRect(0, 0, w, h)
  const pixels = ctx.getImageData(0, 0, w, h)
  document.body.append(layer)
  let start
  function draw(now) {
    if (!motion.matches) return finish()
    start ??= now
    const t = Math.min(1, (now - start) / (entering ? 365 : 410))
    const front = t * (1.55 - 0.55 * t)
    for (let i = 0; i < cells.length; i++) {
      const alpha = Math.min(1, Math.max(0, (front - cells[i]) * 10))
      pixels.data[4 * i + 3] = 255 * (entering ? 1 - alpha : alpha)
    }
    ctx.putImageData(pixels, 0, 0)
    if (t === 1) finish()
    else frame = requestAnimationFrame(draw)
  }
  frame = requestAnimationFrame(draw)
}

function rememberWave(point) {
  try {
    sessionStorage.setItem('sailua:wave', JSON.stringify({ ...point, time: Date.now() }))
  } catch { /* Navigation also works without storage. */ }
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const link = event.target.closest('a[href]')
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
  const url = new URL(link.href)
  if (url.origin !== location.origin || !url.pathname.endsWith('/') ||
      (url.pathname === location.pathname && url.search === location.search)) return
  const article = /^\/journal\/[^/]+\/$/.test(url.pathname)
  if (!motion.matches && !article) return
  event.preventDefault()
  if (leaving) return
  clear()
  leaving = true
  root.setAttribute('data-leaving', '')
  const rect = link.getBoundingClientRect()
  const point = {
    url: url.href,
    source: article ? { url: location.href, top: scrollY } : undefined,
    x: (event.detail ? event.clientX : rect.left + rect.width / 2) / innerWidth,
    y: (event.detail ? event.clientY : rect.top + rect.height / 2) / innerHeight,
  }
  wipe(point, false, () => {
    rememberWave(point)
    fallback = setTimeout(clear, 5000)
    location.assign(url.href)
  })
})

function reveal(point) {
  if (!motion.matches) return clear()
  wipe(point, true, clear)
  // Keep the first paint solid blue, then hand off to the canvas.
  requestAnimationFrame(() => delete root.dataset.wave)
}

const arrival = root.dataset.wave && JSON.parse(root.dataset.wave)
if (arrival?.fromEdge) root.setAttribute('data-returning', '')
else if (arrival) reveal(arrival)
else if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
  reveal({ x: 0.5, y: 0.5 })
}
const isArticle = document.body.classList.contains('journal-article')
if (isArticle) {
  document.body.classList.add('scroll-return')
  if (arrival?.source) history.replaceState({ ...history.state, articleSource: arrival.source }, '')
}

// Let native history restore the page and its controls, then align the exact
// reading position after layout, including on a back/forward cache hit.
window.addEventListener('pagehide', () => {
  clear()
})
window.addEventListener('pageshow', event => {
  let point = arrival
  if (event.persisted) {
    point = null
    try {
      const saved = JSON.parse(sessionStorage.getItem('sailua:wave'))
      sessionStorage.removeItem('sailua:wave')
      if (saved?.url === location.href && Date.now() - saved.time < 10000) point = saved
    } catch { /* Native history restoration still works. */ }
    if (point?.fromEdge) {
      root.setAttribute('data-returning', '')
      root.dataset.wave = JSON.stringify(point)
    } else reveal(point || { x: 0.5, y: 0.5 })
  }
  requestAnimationFrame(() => {
    if (point?.fromEdge) {
      window.scrollTo({ top: point.top, behavior: 'instant' })
      reveal(point)
    }
    if (isArticle) {
      // Forward navigation can restore an article at the end of its exit area.
      if (scrollY + innerHeight >= root.scrollHeight - 1) {
        window.scrollBy({ top: -document.querySelector('.pixel-edge').offsetHeight, behavior: 'instant' })
      }
    }
  })
})

if (isArticle) {
  // The entire pixel edge must scroll into view. Reversing is always native.
  let previous = scrollY
  window.addEventListener('scroll', () => {
    const down = scrollY > previous
    previous = scrollY
    if (!down || leaving || scrollY + innerHeight < root.scrollHeight - 1) return
    leaving = true
    root.setAttribute('data-leaving', '')
    const source = history.state?.articleSource
    const back = source && history.length > 1
    const point = {
      x: 0.5, y: 1, fromEdge: true,
      url: back ? source.url : new URL('/journal/', location.origin).href,
      top: back ? source.top : 0,
    }
    wipe(point, false, () => {
      rememberWave(point)
      fallback = setTimeout(clear, 5000)
      if (back) history.back()
      else location.replace(point.url)
    })
  }, { passive: true })
}
