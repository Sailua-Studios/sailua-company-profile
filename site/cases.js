import { projects, service } from './data.js'
import { page } from './layout.js'
import { work, splitDemo } from './sections.js'
import { heading, story, related, reel } from './details.js'

const profileDemo = `<section id="demo" class="wrap two block-section">
  <div><h2>Compare the climbs</h2>
    <p>Both sample walks cover 10 km and climb 500 m. Switch profiles to see how much of the ascent remains after kilometre eight.</p>
    <p class="mono">Interaction study · Fictional routes</p>
  </div>
  <fieldset class="profiles">
    <legend>Choose a route profile</legend>
    <label><input type="radio" name="route" checked> Steady climb</label>
    <label><input type="radio" name="route"> Late climb</label>
    ${[
      [
        'M0 156 L60 145 120 122 180 105 240 92 300 80 360 65 420 44 480 36 540 18 600 6',
        '100 m remaining after 8 km',
      ],
      [
        'M0 156 L60 152 120 148 180 148 240 144 300 141 360 134 420 132 480 126 540 66 600 6',
        '400 m remaining after 8 km',
      ],
    ]
      .map(
        ([path, summary]) => `<figure>
      <svg viewBox="0 0 600 160" role="img" aria-label="${summary}">
        <path fill="#344636" d="${path} V160 H0 Z"/>
        <path fill="none" stroke="#c9ff43" stroke-width="5" d="${path}"/>
        <path stroke="white" stroke-width="2" stroke-dasharray="6 6" d="M480 0V160"/>
      </svg>
      <div class="flex justify-between mono"><span>0 km</span><span>10 km</span></div>
      <figcaption>${summary}</figcaption>
    </figure>`,
      )
      .join('')}
  </fieldset>
</section>`

const studies = {
  trek: {
    overview:
      'Trek is a fictional hiking app. The design question is how to compare routes when two walks cover the same distance but climb very differently.',
    sections: [
      [
        'A decision at the trailhead',
        'A photograph gives a sense of place. A distance tells you how far you’ll walk. Neither tells you whether the last kilometre is the hardest. The route preview needs to show where a climb begins and how much distance remains after it.',
      ],
      [
        'Exploring the layout',
        'Consider a ten-kilometre route that climbs steadily and a second route that packs the same ascent into the final two kilometres. A list of totals makes the two look alike. Plotting height against distance exposes the difference immediately.',
      ],
      [
        'Designing the profile',
        'The route name sits over a mountain image. A bright line picks out the slope on the darker foreground, with distance along the horizontal axis. The totals underneath remain available as text so a reader can make a quick comparison.',
      ],
      [
        'From screen to application',
        'A production version would calculate a profile from ordered route points. The horizontal scale should use cumulative distance, since two recordings can sample at different intervals. A textual summary should identify the longest climb for anyone who cannot use the graph.',
      ],
      [
        'Preview and limits',
        'The phone composition and the profile comparison use illustrative terrain data. This concept has no live navigation, verified trail information or offline storage. A useful next test would ask walkers to identify the steepest section on two routes without help.',
      ],
    ],
  },
  pace: {
    overview:
      'Pace is an independent title treatment for an imagined track series. The brief is to make a six-second opening that also reads when the sound is off.',
    sections: [
      [
        'The storyboard',
        'The first beat uses vertical strips to open a view of a runner. The second brings the title into the frame in the direction of the sprint. The last replaces the portrait with a quiet field for the series name.',
      ],
      [
        'Visual development',
        'A full-colour image competes with the letters at this size. A two-colour treatment lets the edge of the face and the runner’s silhouette carry the image. The italic title leans in the same direction as the runner.',
      ],
      [
        'Animation and edit',
        'The portrait stays fixed. A sequence of narrow masks reveals it in steps, then the type crosses the frame and comes to rest. A second pass of the masks hides the cut to black. The closing hold gives the smaller line time to register.',
      ],
      [
        'Delivery and limitations',
        'The concept includes a still and a silent 1280 × 720 master at 24 frames per second. It uses a generated portrait. A commissioned version would need approved footage and separate framing tests for a vertical edit.',
      ],
    ],
  },
  split: {
    overview:
      'Split is a browser experiment for a fictional track meeting. It pairs a small operator interface with the graphic a viewer would see.',
    sections: [
      [
        'The live change',
        'A producer moving from a sprint to a relay has to change the distance and the race label together. Two editable text boxes allow a mismatched pair to appear on screen.',
      ],
      [
        'Testing the extremes',
        'We used three fixtures to compare length and spacing. The relay tests the widest distance label. The 400 m option tests a longer second line. Both have to fit the same graphic on narrow screens.',
      ],
      [
        'Graphic and controls',
        'Each button selects one prepared pair of labels. The preview updates both within one click handler. A pressed state identifies the current race and a live region announces changes to a screen reader. The type scales with the preview width.',
      ],
      [
        'The trade-off',
        'Immediate changes make the demonstration easy to understand. A control room would need a separate preview and a deliberate take-to-air action. Keeping these apart protects a live programme from an accidental selection.',
      ],
      [
        'What works today',
        'The deliverable is a single-page graphic with three local presets. It runs without a feed. There is no timing integration, programme output or tested broadcast connection.',
      ],
    ],
  },
}

export function casePages() {
  page(
    '/work/',
    'Work',
    'Browse projects by service, from interface design and web development to video editing and motion graphics.',
    heading(
      'Work',
      'Made by Sailua.',
      'A selection of independent experiments and concept projects. Each study shows what we explored, what we made and what remains untested.',
    ) + work(false),
  )
  for (const p of projects) {
    const study = studies[p.slug]
    const path = '/work/' + p.slug + '/'
    page(
      path,
      p.name,
      study.overview,
      story({
        path, title: p.name, intro: p.intro, stamp: p.type, project: p,
        facts: [
          ['Year', p.year], ['Project type', p.type],
          ['Services', p.services.map(key => service(key).name).join('<br>')],
        ],
        sections: [['Overview', study.overview], ...study.sections],
      }) +
        (p.slug === 'pace' ? reel : '') +
        (p.slug === 'split' ? splitDemo() : p.slug === 'trek' ? profileDemo : '') +
        related({
          services: p.services,
          reading: [p.article],
          path: p.slug === 'split' ? '?path=partner' : '?path=' + p.category.toLowerCase(),
        }),
    )
  }
}
