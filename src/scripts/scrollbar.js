// The page remains the scroll container. Only the thumb overlays the content.
const root = document.documentElement
const edge = document.querySelector('.pixel-edge')
const rail = document.createElement('div')
rail.className = 'scroll-rail'
rail.setAttribute('aria-hidden', 'true')
const thumb = rail.appendChild(document.createElement('span'))
document.body.append(rail)
root.classList.add('overlay-scroll')
let travel = 0
let range = 0
let grip = 0

function update() {
  const top = range ? travel * Math.min(1, Math.max(0, scrollY / range)) : 0
  const boundary = edge.getBoundingClientRect().bottom - top - rail.offsetTop
  thumb.style.transform = `translateY(${top}px)`
  thumb.style.setProperty('--edge', Math.round(boundary) + 'px')
}
function measure() {
  const height = rail.clientHeight
  range = Math.max(0, root.scrollHeight - root.clientHeight)
  const length = Math.max(42, (height * root.clientHeight) / root.scrollHeight)
  travel = Math.max(0, height - length)
  rail.style.visibility = range ? 'visible' : 'hidden'
  thumb.style.height = length + 'px'
  update()
}
function drag(event) {
  if (!rail.hasPointerCapture(event.pointerId) || !travel) return
  const y = event.clientY - rail.offsetTop - grip
  window.scrollTo({ top: Math.max(0, Math.min(1, y / travel)) * range, behavior: 'instant' })
}
rail.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return
  const box = thumb.getBoundingClientRect()
  grip = event.target === thumb ? event.clientY - box.top : box.height / 2
  rail.setPointerCapture(event.pointerId)
  drag(event)
})
rail.addEventListener('pointermove', drag)
window.addEventListener('scroll', update, { passive: true })
window.addEventListener('resize', measure)
const observer = new ResizeObserver(measure)
observer.observe(document.body)
observer.observe(rail)
measure()

// Ease discrete mouse-wheel steps. Leave continuous trackpad and touch input
// to the browser, which already supplies momentum for those devices.
const smoothWheel = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
let destination, previous, lastFrame, glide

function stopGlide() {
  cancelAnimationFrame(glide)
  glide = 0
}

function advance(now) {
  if (Math.abs(scrollY - previous) > 1 || root.hasAttribute('data-leaving')) return stopGlide()
  destination = Math.min(range, destination)
  const remaining = destination - scrollY
  const step = remaining * (1 - Math.exp(-Math.max(1, now - lastFrame) / 80))
  lastFrame = now
  const done = Math.abs(remaining) < 2
  const top = done ? destination : scrollY + Math.sign(step) * Math.max(1, Math.abs(step))
  window.scrollTo({ top, behavior: 'instant' })
  previous = scrollY
  if (done) stopGlide()
  else glide = requestAnimationFrame(advance)
}

function wheel(event) {
  const { deltaMode, deltaY } = event
  const discrete = deltaMode === 1 ||
    (deltaMode === 0 && deltaY && (deltaY % 100 === 0 || deltaY % 120 === 0))
  if (!discrete || !event.cancelable || event.defaultPrevented || event.deltaX ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      event.target.closest('textarea, select, input, [contenteditable], #primary.opened')) {
    return stopGlide()
  }
  event.preventDefault()
  const delta = deltaY * (deltaMode === 1 ? 18 : 1)
  if (!glide || (destination - scrollY) * delta < 0) destination = scrollY
  destination = Math.max(0, Math.min(range, destination + delta))
  if (!glide) {
    previous = scrollY
    lastFrame = performance.now()
    glide = requestAnimationFrame(advance)
  }
}

function updateWheel() {
  stopGlide()
  if (smoothWheel.matches) window.addEventListener('wheel', wheel, { passive: false })
  else window.removeEventListener('wheel', wheel)
}
smoothWheel.addEventListener('change', updateWheel)
for (const event of ['pointerdown', 'keydown', 'pagehide', 'resize']) window.addEventListener(event, stopGlide)
updateWheel()
