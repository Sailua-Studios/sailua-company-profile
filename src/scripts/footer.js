// Grow a staggered pixel edge as the footer enters the viewport.
// The static CSS image is also the reduced-motion and no-script fallback.
const edge = document.querySelector('.pixel-edge')
const article = document.body.classList.contains('journal-article')
const brush = edge.getContext('2d')
const blue = getComputedStyle(edge).getPropertyValue('--color-accent').trim() || '#001aff'
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let visible = false
let frame = 0

function render() {
  frame = 0
  const { top, width, height } = edge.getBoundingClientRect()
  if (edge.width !== Math.round(width) || edge.height !== Math.round(height)) {
    edge.width = Math.round(width)
    edge.height = Math.round(height)
  }
  const progress = Math.min(1, Math.max(0, (innerHeight - top) / innerHeight))
  const unit = Math.max(12, Math.round(height / (article ? 40 : 13)))
  const columns = Math.ceil(width / unit)
  const rows = Math.ceil(height / unit)
  brush.fillStyle = '#fff'
  brush.fillRect(0, 0, width, height)
  brush.fillStyle = blue
  let seed = 793
  function noise() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let col = 0; col < columns; col++) {
    const crest = 0.58 + 0.135 * Math.cos(col * 0.32 - progress * 2.3) + 0.15 * (noise() - 0.5)
    const level = article ? progress + (crest - 0.58) * 0.5 : crest * Math.sqrt(progress)
    for (let row = 0; row < rows; row++) {
      const threshold = row / rows + (noise() - 0.48) * 0.48
      if (!row || threshold < level) {
        brush.fillRect(col * unit, edge.height - (row + 1) * unit, unit, unit)
      }
    }
  }
}

function schedule() {
  if (visible && !frame && !reduce.matches) frame = requestAnimationFrame(render)
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  schedule()
}).observe(edge)
window.addEventListener('scroll', schedule, { passive: true })
window.addEventListener('resize', schedule)
reduce.addEventListener('change', () => {
  if (reduce.matches) {
    cancelAnimationFrame(frame)
    frame = 0
    brush.clearRect(0, 0, edge.width, edge.height)
  } else schedule()
})
