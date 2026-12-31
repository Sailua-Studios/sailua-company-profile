// Inline signs for the studio introduction and services.
const signs = {
  'mobile-applications': `<path fill="#ffacd6" d="M0 0h48v48H0z"/>
    <g transform="rotate(14 24 24)"><rect x="14" y="7" width="20" height="34" rx="4"/>
    <path fill="#ffacd6" d="M17 12h14v20H17zM22 35h4v3h-4z"/></g>`,
  'desktop-applications': `<circle cx="24" cy="24" r="24" fill="#62dfc6"/>
    <path fill-rule="evenodd" d="M9 12h30v20H26v3h7v3H15v-3h7v-3H9zm4 4v12h22V16z"/>`,
  pwa: `<path fill="#ff6238" d="M24 0 48 24 24 48 0 24Z"/>
    <path d="M25 8 12 27h10l-2 13 16-20H25l6-12Z"/>`,
  'graphic-design': `<path fill="#bcaaff" d="M12 0h24l12 12v24L36 48H12L0 36V12Z"/>
    <path d="M12 10 35 17l3 12-9 9-12-3Z"/><path stroke="#bcaaff" stroke-width="2.6" d="m10 8 14 14"/><circle cx="24" cy="22" r="4" fill="#bcaaff"/>`,
  'social-media-design': `<circle cx="24" cy="24" r="24" fill="#ffd348"/>
    <path d="M9 13h30v20H23l-8 6v-6H9z"/><path fill="#ffd348" d="M24 30c-17-11-5-16 0-10 5-6 17-1 0 10Z"/>`,
  'motion-graphics': `<circle cx="24" cy="24" r="24" fill="#ffacd6"/>
    <circle cx="30" cy="24" r="10"/><path d="M10 16h9M5 24h12m-7 8h9" stroke="currentColor" stroke-width="4"/>`,
  '3d-animation': `<path fill="#b6e861" d="M24 0 46 12v24L24 48 2 36V12Z"/>
    <path d="m24 9 13 7-13 7-13-7Zm-14 10 12 7v14l-12-7Zm28 0-12 7v14l12-7Z"/>`,
  clover: `<circle cx="24" cy="24" r="24" fill="#b6e861"/>
    <g transform="rotate(-12 24 24)">
      <path d="M24 24Q25 35 34 40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 24C3 23 6 12 13 13C12 6 23 3 24 24Z
        M24 24C25 3 36 6 35 13C42 12 45 23 24 24Z
        M24 24C45 25 42 36 35 35C36 42 25 45 24 24Z
        M24 24C23 45 12 42 13 35C6 36 3 25 24 24Z"/>
    </g>`,
  design: `<circle cx="24" cy="24" r="24" fill="#ffd348"/>
    <g transform="rotate(-16 24 24)" stroke="currentColor" stroke-width="5.4">
      <path d="M24 5v38M5 24h38M10.6 10.6l26.8 26.8M10.6 37.4l26.8-26.8"/>
    </g>`,
  code: `<path fill="#b6e861" d="M24 0 46 12v24L24 48 2 36V12Z"/>
    <path fill="none" stroke="currentColor" stroke-width="4.3" d="m16 17-8 7 8 7m16-14 8 7-8 7M27 12l-6 24"/>`,
  film: `<path fill="var(--color-accent)" d="M1 4h46v40H1z"/>
    <path fill="white" d="M6 9h6v4H6zm10 0h6v4h-6zm10 0h6v4h-6zm10 0h6v4h-6z
      M6 35h6v4H6zm10 0h6v4h-6zm10 0h6v4h-6zm10 0h6v4h-6zM19 15.5l14 8.5-14 8.5z"/>`,
  pin: `<path fill="#ff6238" d="M24 0 48 24 24 48 0 24Z"/>
    <path fill-rule="evenodd" d="M24 10a10 10 0 0 0-10 10c0 6.4 10 17 10 17s10-10.6 10-17a10 10 0 0 0-10-10Zm0 6a4 4 0 1 1 0 8 4 4 0 1 1 0-8Z"/>`,
  team: `<path fill="#ffacd6" d="M24 0 46 12v24L24 48 2 36V12Z"/>
    <circle cx="16" cy="17.5" r="5.3"/><circle cx="32" cy="17.5" r="5.3"/>
    <path d="M9 35v-4a7 7 0 0 1 14 0v4zm16 0v-4a7 7 0 0 1 14 0v4z"/>`,
  globe: `<circle cx="24" cy="24" r="24" fill="#62dfc6"/>
    <g transform="rotate(22 24 24)" fill="none" stroke="currentColor" stroke-width="3.4">
      <circle cx="24" cy="24" r="16.5"/>
      <ellipse cx="24" cy="24" rx="7" ry="16.5"/>
      <path d="M7.5 24h33"/>
    </g>`,
}

const serviceSigns = { 'ui-ux-design': 'design', 'web-applications': 'code', 'video-editing': 'film' }
export const sign = (name) =>
  `<svg aria-hidden="true" class="sticker" viewBox="0 0 48 48" fill="currentColor">${signs[serviceSigns[name] || name]}</svg>`

export const sticker = (word, name, alternatives) =>
  `<span class="signed-word" data-words="${alternatives.join('|')}"><span>${word}</span> ${sign(name)}</span>`
