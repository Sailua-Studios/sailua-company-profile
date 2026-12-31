// Canvas 2D interpretation of the lightwave preset.
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)')
const pixel = 3.2,
  falloff = 3.25,
  diffusion = 0.2
const lagoon = [
  [0, 26, 255],
  [13, 94, 249],
  [0, 156, 250],
  [0, 203, 223],
  [0, 221, 184],
  [88, 234, 175],
  [178, 246, 185],
]
const running = new WeakMap()

const cards = '.project,.service-panel,.reading article,#log .entry,.studio-collection'
const effects = new WeakMap()
const pending = new Set()
const visibleText = new Set()

function updateText(target, visible) {
  const { reveal, reset } = effects.get(target)
  reset(target)
  const waiting = visible && motion.matches && running.has(target.closest(cards))
  target.classList.toggle('waiting-for-wave', waiting)
  if (waiting) pending.add(target)
  else {
    pending.delete(target)
    if (visible && motion.matches) reveal(target)
  }
}

function wave(card, { click = false, hover = false, batch } = {}) {
  running.get(card)?.()
  if (!motion.matches || !card.clientWidth || !card.clientHeight) return
  const layer = document.createElement('canvas')
  layer.className = 'dither'
  layer.setAttribute('aria-hidden', 'true')
  const w = (layer.width = Math.ceil(card.clientWidth / pixel))
  const h = (layer.height = Math.ceil(card.clientHeight / pixel))
  const ctx = layer.getContext('2d')
  if (!ctx) return
  const image = ctx.createImageData(w, h)
  const distance = new Float32Array(w * h)
  const threshold = new Float32Array(w * h)
  // Expand from a short bar at the bottom into a broad arc.
  const scale = Math.min(1, (h * 1.6) / w)
  const far = Math.hypot(0.4 * w * scale, h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      const dx = Math.max(0, Math.abs(x - w / 2) - w * 0.1)
      distance[i] = Math.hypot(dx * scale, h - y) / far
      const a = (x + y) % 6,
        b = (x - y + 6 * h) % 6
      threshold[i] = Math.min(a, 6 - a, b, 6 - b) * 0.29 + ((x * 3 + y * 7) % 11) * 0.013
    }
  }
  const animation = click
    ? card.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(.966)', offset: 0.3 },
          { transform: 'scale(1)' },
        ],
        { duration: 480, easing: 'ease-out' },
      )
    : null
  const reveal = !click && !hover
  const ready = performance.now() + (reveal ? 180 : 0)
  let start
  if (reveal) layer.style.background = 'white'
  let frame
  function stop(completed = false) {
    cancelAnimationFrame(frame)
    animation?.cancel()
    layer.remove()
    running.delete(card)
    for (const target of pending) {
      if (card.contains(target)) updateText(target, completed)
    }
  }
  function draw(now) {
    if (!motion.matches || card.hidden) return stop()
    if (start === undefined && (now < ready || now < batch?.next)) {
      frame = requestAnimationFrame(draw)
      return
    }
    if (start === undefined) {
      start = now
      if (batch) batch.next = now + 130
    }
    const t = (now - start) / (hover ? 480 : 900)
    if (t >= 1) return stop(true)
    layer.style.background = ''
    const front = 1.52 * t - 0.21
    const data = image.data
    for (let i = 0; i < distance.length; i++) {
      const d = distance[i] - front
      const j = i * 4
      const density = Math.max(0, 1 - Math.abs(d) * falloff)
      const alpha = Math.max(0, Math.min(1, (density - threshold[i]) / diffusion))
      const covered = reveal && d > 0
      if (!alpha && !covered) {
        data[j + 3] = 0
        continue
      }
      const band = Math.max(0, Math.min(6, Math.floor(3.5 + d * 16)))
      const color = lagoon[band]
      for (let k = 0; k < 3; k++) data[j + k] = covered ? 255 + (color[k] - 255) * alpha : color[k]
      data[j + 3] = covered ? 255 : 255 * alpha
    }
    ctx.putImageData(image, 0, 0)
    // A press pulls loose pixels toward the origin before the arc sweeps up.
    if (click && t < 0.32) {
      const pull = t / 0.32
      for (let i = 0; i < 34; i++) {
        const x = w / 2 + (1 - pull) * Math.sin(i * 3.6) * w * 0.46
        const y = h - (1 - pull) * h * (0.2 + (i % 9) / 13) - Math.sin(pull * Math.PI) * 6
        ctx.fillStyle = 'rgb(' + lagoon[i % lagoon.length].join(' ') + ')'
        ctx.fillRect(Math.round(x), Math.round(y), 2, 2)
      }
    }
    frame = requestAnimationFrame(draw)
  }
  running.set(card, stop)
  card.append(layer)
  frame = requestAnimationFrame(draw)
}

for (const row of document.querySelectorAll('.project-row, .reading .entry, .project a')) {
  const link = row.closest('a')
  link.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') wave(row, { hover: true })
  })
  link.addEventListener('pointerleave', () => running.get(row)?.())
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) wave(row, { hover: true })
  })
  link.addEventListener('blur', () => running.get(row)?.())
}

// Observe cards first so their children can wait for the final canvas frame.
let observer
export function observeText(target, reveal, reset) {
  effects.set(target, { reveal, reset })
  observer?.observe(target)
}

if ('IntersectionObserver' in window) {
  observer = new IntersectionObserver(entries => {
    const batch = { next: 0 }
    // The return wipe reveals a finished page, without replaying its entrance.
    const restoring = document.documentElement.hasAttribute('data-returning')
    for (const { target, isIntersecting } of entries) {
      if (effects.has(target)) {
        if (isIntersecting) visibleText.add(target)
        else visibleText.delete(target)
        updateText(target, isIntersecting && !restoring)
      } else if (!isIntersecting) running.get(target)?.()
      else if (!restoring && !target.querySelector(':focus-visible')) {
        wave(target, { batch })
      }
    }
  })
  for (const card of document.querySelectorAll(cards)) {
    observer.observe(card)
    card.addEventListener('focusin', () => running.get(card)?.())
    card.addEventListener('click', (event) => {
      if (
        !motion.matches ||
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      )
        return
      // Linked cards use the shared page transition.
      if (event.target.closest('a[href]')) return
      wave(card, { click: true })
      if (running.has(card)) {
        for (const target of visibleText) {
          if (card.contains(target)) updateText(target, true)
        }
      }
    })
  }
}
