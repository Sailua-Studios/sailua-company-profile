// Seed the composition so the static and moving versions have the same opening frame.
export function particles(width, height) {
  let seed = 71991
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const upright = width < 820 && height > width
  const span = upright ? height : width
  const size = Math.min(1.35, Math.max(0.65, span / 1440))
  const count = Math.round(Math.min(560, span * (upright ? 0.23 : 0.31)))
  return Array.from({ length: count }, (_, i) => {
    const side = i % 2 ? 1 : -1
    const t = random()
    const scatter = random() ** 2
    const strand = Math.floor(random() * 4)
    const u = 0.098 + t * 0.373 + (random() - 0.5) * 0.09 * scatter
    const phase = 1.6 * side + strand * 0.39 + t * 5.8
    const spread = (random() - 0.5) * (0.05 + 0.44 * scatter)
    const v = 0.145 * Math.sin(phase) + 0.06 * Math.sin(t * 9 + side) + spread
    return {
      x: width * (0.5 + (upright ? v * 1.65 : u * side)),
      y:
        height * 0.5 + (upright ? height * side * (0.12 + u * 0.6) : Math.min(height, width * 0.64) * v),
      spreadX: size * (39 + 38 * random()),
      spreadY: size * (20 + 15 * random()),
      alpha: (0.32 + random() * 0.65) * (1 - scatter * 0.7),
      phase,
      spin: random() * 6.28,
      speed: 0.23 + random() * 0.39,
      dx: 0,
      dy: 0,
    }
  })
}

// Each particle drifts around its own moving origin. Displacements ease out more
// slowly than they build, leaving a short wake as the pointer passes.
export function drift(p, time, dt, pointer, radius) {
  const wave = p.phase + time * 0.34
  const turn = p.spin + time * p.speed
  const x = p.x + 17 * Math.cos(turn) + 24 * Math.sin(wave)
  const y = p.y + 14 * Math.sin(turn) + 22 * Math.sin(wave * 1.5)
  let dx = 0,
    dy = 0
  if (pointer) {
    const a = x - pointer.x,
      b = y - pointer.y
    const distance = Math.hypot(a, b)
    if (distance < radius) {
      const push = (radius - distance) * (1.06 + 0.32 * Math.sin(p.spin) ** 2)
      dx = push * (distance ? a / distance : Math.cos(p.spin))
      dy = push * (distance ? b / distance : Math.sin(p.spin))
    }
  }
  const ease = 1 - Math.exp(-dt * (dx || dy ? 15 : 2.1))
  p.dx += (dx - p.dx) * ease
  p.dy += (dy - p.dy) * ease
  return [x + p.dx, y + p.dy]
}

// Density controls both the weight and contrast of each horizontal line.
export const ink = [0, 0.18, 0.34, 0.55, 0.78, 1]
const weights = [0, 0.09, 0.14, 0.22, 0.34, 0.68]

export function createLines(width, height) {
  const points = particles(width, height)
  const pitch = Math.round(Math.max(8, Math.min(15, width / 110)))
  const step = Math.ceil(pitch / 2)
  const cols = Math.ceil(width / step)
  const rows = Math.ceil(height / pitch)
  const density = new Float32Array(cols * rows)

  return (paint, time = 0, dt = 0, pointer = null, radius = 0) => {
    density.fill(0)
    // Blend nearby moving points into one field before sampling the lines.
    for (const point of points) {
      const [x, y] = drift(point, time, dt, pointer, radius)
      const rx = point.spreadX
      const ry = point.spreadY
      const left = Math.max(0, Math.floor((x - rx) / step))
      const right = Math.min(cols, Math.ceil((x + rx) / step))
      const top = Math.max(0, Math.floor((y - ry) / pitch))
      const bottom = Math.min(rows, Math.ceil((y + ry) / pitch))
      for (let row = top; row < bottom; row++) {
        const dy = ((row + 0.5) * pitch - y) / ry
        for (let col = left; col < right; col++) {
          const dx = ((col + 0.5) * step - x) / rx
          const strength = 1 - dx * dx - dy * dy
          if (strength > 0) density[row * cols + col] += point.alpha * strength * strength
        }
      }
    }

    // Join cells with equal contrast into uninterrupted strokes.
    for (let row = 0; row < rows; row++) {
      let start = 0
      let level = 0
      for (let col = 0; col <= cols; col++) {
        const d = col === cols ? 0 : density[row * cols + col]
        const next = d < 0.06 ? 0 : d < 0.22 ? 1 : d < 0.5 ? 2 : d < 1 ? 3 : d < 1.9 ? 4 : 5
        if (next === level) continue
        if (level) {
          const h = Math.max(1, Math.round(weights[level] * pitch))
          paint(start * step, row * pitch + Math.floor((pitch - h) / 2), (col - start) * step, h, level)
        }
        start = col
        level = next
      }
    }
  }
}
