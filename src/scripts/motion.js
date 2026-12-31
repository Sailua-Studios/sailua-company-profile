import { observeText } from './dither.js'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Keep the original words readable without JS. Auto-play runs only in view.
const statement = document.querySelector('.statement')
if (statement) {
  const control = document.querySelector('.hero .motion-control')
  const switches = []
  let visible = false
  let timer
  let next = 0
  function playback() {
    clearInterval(timer)
    if (!visible || control.classList.contains('paused') || reduced.matches || document.hidden) return
    timer = setInterval(() => {
      if (statement.querySelector('button:focus-visible')) return
      switches[next]()
      next = (next + 1) % switches.length
    }, 2400)
  }

  for (const phrase of statement.querySelectorAll('[data-words]')) {
    const word = phrase.querySelector('span')
    const icon = phrase.querySelector('svg')
    const choices = [word.textContent, ...phrase.dataset.words.split('|')]
    const button = document.createElement('button')
    button.className = 'signed-word'
    button.type = 'button'
    button.title = 'Try another word'
    const slot = document.createElement('span')
    slot.className = 'word-slot'
    slot.append(word)
    button.append(slot, ' ', icon)
    phrase.replaceWith(button)
    let index = 0
    function advance() {
      const old = word.cloneNode(true)
      index = (index + 1) % choices.length
      word.textContent = choices[index]
      if (reduced.matches) return
      old.setAttribute('aria-hidden', 'true')
      slot.querySelector('[aria-hidden]')?.remove()
      slot.append(old)
      const timing = { duration: 460, easing: 'cubic-bezier(.22,.74,.16,1)' }
      old.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(-115%)' }],
        timing,
      ).onfinish = () => old.remove()
      word.animate([{ transform: 'translateY(115%)' }, { transform: 'translateY(0)' }], timing)
      icon.animate(
        [
          { transform: 'rotate(-32deg) scale(.76)' },
          { transform: 'rotate(14deg) scale(1.12)' },
          { transform: 'none' },
        ],
        timing,
      )
    }
    switches.push(advance)
    button.addEventListener('click', () => {
      advance()
      playback()
    })
  }
  control.addEventListener('playbackchange', playback)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    playback()
  }, { threshold: 0.25 }).observe(statement)
  document.addEventListener('visibilitychange', playback)
  reduced.addEventListener('change', playback)
  playback()
}

const pendingIcons = new Set()
function popIcons() {
  const icons = [...pendingIcons]
  pendingIcons.clear()
  let delay = Math.floor(Math.random() * 80)
  while (icons.length) {
    const [icon] = icons.splice(Math.floor(Math.random() * icons.length), 1)
    icon.style.setProperty('--pop-delay', delay + 'ms')
    icon.classList.add('pop-in')
    delay += 40 + Math.floor(Math.random() * 36)
  }
}
for (const icon of document.querySelectorAll('.sticker')) {
  observeText(icon, el => {
    if (!pendingIcons.size) queueMicrotask(popIcons)
    pendingIcons.add(el)
  }, el => {
    pendingIcons.delete(el)
    el.classList.remove('pop-in')
  })
}

import './headings.js'
import './copy.js'
