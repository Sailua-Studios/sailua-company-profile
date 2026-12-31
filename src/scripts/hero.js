import { createLines, ink } from './particles.js'

for (const canvas of document.querySelectorAll('canvas.signal')) setupSignal(canvas)

function setupSignal(canvas) {
  const scene = canvas.parentElement
  const isHero = scene.classList.contains('hero')
  const description = isHero ? 'hero animation and automatic wording changes' :
    'services background'
  const control = scene.querySelector('.motion-control')
  const context = canvas.getContext('2d')
  // WebKit can run this module before the stylesheet is available.
  const blue = isHero ? '#001aff' : '#d4d8ff'
  const reduce = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
  let lines
  let radius = 0
  let target = null
  let visible = false
  let paused = false
  let frame = 0
  let last = 0
  let time = 0
  let entrance = reduce.matches ? 1 : 0
  let centerY = 0

  function paint(x, y, width, height, level) {
    if (entrance < 1) {
      // Grow strokes outward, starting with the rows closest to the headline.
      const distance = Math.abs(y - centerY) / centerY
      const delay = distance * 0.48 + 0.09 * (1 + Math.sin(y * 13))
      const progress = Math.min(1, (entrance - delay) / 0.34)
      if (progress <= 0) return
      const growth = 1 - (1 - progress) ** 3
      x += width * (1 - growth) / 2
      context.globalAlpha = ink[level] * progress
      context.fillRect(x, y, width * growth, height)
      return
    }
    context.globalAlpha = ink[level]
    context.fillRect(x, y, width, height)
  }

  function draw(delta = 0) {
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = blue
    lines?.(paint, time, delta, target, radius)
  }

  function animate(now) {
    frame = requestAnimationFrame(animate)
    if (document.documentElement.hasAttribute('data-leaving')) return
    if (now - last < 1000 / 30) return
    const delta = Math.min((now - last) / 1000, 0.08)
    last = now
    time += delta
    entrance = Math.min(1, entrance + delta / 1.2)
    draw(delta)
  }

  function updatePlayback() {
    cancelAnimationFrame(frame)
    control.hidden = reduce.matches
    if (reduce.matches) {
      entrance = 1
      draw()
    }
    if (!paused && visible && !document.hidden && !reduce.matches) {
      last = performance.now()
      frame = requestAnimationFrame(animate)
    }
  }

  scene.addEventListener('pointermove', (event) => {
    if (paused || reduce.matches) return
    const box = canvas.getBoundingClientRect()
    target = { x: event.clientX - box.left, y: event.clientY - box.top }
  })
  for (const event of ['pointerleave', 'pointercancel', 'pointerup']) {
    scene.addEventListener(event, () => {
      target = null
    })
  }
  control.addEventListener('click', () => {
    paused = !paused
    target = null
    control.classList.toggle('paused', paused)
    control.setAttribute(
      'aria-label',
      (paused ? 'Resume' : 'Pause') + ' ' + description,
    )
    control.dispatchEvent(new Event('playbackchange'))
    updatePlayback()
  })
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, isHero ? 2 : 1.5)
    const width = canvas.clientWidth,
      height = canvas.clientHeight
    if (!width || !height) return
    canvas.width = width * ratio
    canvas.height = height * ratio
    centerY = height / 2
    context.scale(ratio, ratio)
    radius = Math.min(110, Math.max(53, width * 0.08))
    lines = createLines(width, height)
    draw()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && !paused && !reduce.matches) {
      entrance = 0
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
    visible = entry.isIntersecting
    updatePlayback()
  }).observe(scene)
  document.addEventListener('visibilitychange', updatePlayback)
  reduce.addEventListener('change', updatePlayback)
}
