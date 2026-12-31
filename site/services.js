import { disciplines, service } from './data.js'
import { page, link, title } from './layout.js'
import { heading, prose, related, reel } from './details.js'
import { expertise } from './sections.js'

// Each capability has its own brief, production decisions, handoff and related reading.
const notes = {
  'ui-ux-design': [
    'Give people a clear path through a difficult task, from comparing routes to approving an order.',
    'A user opens three tabs to complete one job. A support team keeps explaining the same step. Both are good reasons to map the workflow before changing its appearance.',
    'We observe a complete task and sketch the decisions along the way. A clickable prototype lets people try the sequence with a realistic amount of information. We check error recovery, keyboard order and what changes on a small screen.',
    'Expect a task map, tested screen layouts and reusable interface components with notes for development. Bring a screen recording of the current workflow and an example of a difficult case.',
    'trek',
    'evidence',
  ],
  'web-applications': [
    'Bring a shared workflow into the browser, from a booking desk to a broadcast control panel.',
    'When a spreadsheet becomes the only record of who changed what, a web application can give different people a shared view with a clear history.',
    'We map roles, permissions and the states a record moves through. Then we build one complete path with your existing data sources, including what happens when two people edit the same item.',
    'We deliver the interface, integration code, tests and instructions for running the application. Send a sample record with personal details removed and tell us who can approve it.',
    'split',
    'broadcast',
  ],
  'mobile-applications': [
    'Design for the moments when people have a phone in one hand and a job to do with the other.',
    'Field reporting, route planning and photo capture all involve short sessions, interruptions and changes in connectivity. The device and the conditions matter as much as the list of screens.',
    'We prototype the critical gesture on a device and test permissions, lost connections and returning to a half-finished task. We agree on operating systems and release channels before committing to a build.',
    'Deliverables can include installable test builds, signed releases and a release checklist for your team. Include target devices and an example of what users need to capture.',
    'trek',
    'offline',
  ],
  'desktop-applications': [
    'Build tools for workstations where people handle large files, specialist equipment or hours of repetitive work.',
    'Consider a desktop application for batch media processing, local archives or a control room with physical inputs. The first question is which tasks need direct access to the machine.',
    'We test a small utility on the target operating system with representative files. Long jobs need a progress indicator, a safe way to stop and a clear record of which items succeeded.',
    'We plan the installer, update process, keyboard shortcuts and recovery instructions alongside the tool. Share supported systems, hardware and file formats. Split illustrates the control layout in a browser prototype only.',
    'split',
    'broadcast',
  ],
  pwa: [
    'Let people return to a web tool from their home screen and keep essential information available between connections.',
    'A field guide might need the last downloaded route. An inspection form might need to keep a new draft until it can sync. Those two needs involve different engineering work.',
    'We define what can be saved, how old it can be and how a user can remove it. We test first visits, updates and interruptions across the actual browsers your audience uses.',
    'We hand over the web application, install assets, offline behaviour and a browser test plan. Tell us which screens must remain usable when a connection disappears.',
    'trek',
    'offline',
  ],
  'graphic-design': [
    'Give a campaign, publication or product a visual structure that holds together across formats.',
    'Start with the most demanding piece, perhaps a detailed programme, a small label or an event title seen from across a room. It sets useful constraints for the rest of the work.',
    'We explore type, hierarchy, colour and image treatment on real copy. We compare proofs at delivery size and document how the system handles unusually long headings.',
    'Print-ready files, digital exports and editable layouts can be supplied with notes on fonts and image rights. Bring the copy, required dimensions and existing brand assets.',
    'pace',
    'motion',
  ],
  'social-media-design': [
    'Build a family of posts, stories and covers that an editorial team can keep using.',
    'A campaign often needs an announcement, a reminder, a change of schedule and a recap. Each has a different priority even when the subject stays the same.',
    'We design around the actual publishing calendar. We test where a face, title or date falls in each crop, then try the templates with copy of different lengths.',
    'We provide platform-specific exports, editable templates and examples for whoever publishes next. Share your channels, upcoming posts and the tools your editors use.',
    'pace',
    'cutdowns',
  ],
  'video-editing': [
    'Find the story in interviews, event footage or product recordings and shape it for the intended audience.',
    'A short launch film and a detailed product walkthrough often share footage. Knowing what the viewer needs to understand helps decide where their edits should diverge.',
    'We log the footage and build a rough cut for feedback on structure. After picture approval we finish sound, colour, captions and alternate lengths, checking the result on the target screen.',
    'Deliverables can include a master, caption files and individual channel versions. Send a footage inventory, intended running times and any required lines or credits.',
    'pace',
    'cutdowns',
  ],
  'motion-graphics': [
    'Use timing and movement to introduce a title, explain a sequence or make a change of state visible.',
    'A score update needs to be legible in seconds. An explainer may need several beats to show a process. We agree on what must still make sense in a paused frame.',
    'We start with a storyboard and style frames, then time a rough sequence against the intended sound or silence. We review reading time before refining transitions and easing.',
    'Depending on the player, we supply rendered sequences, transparent overlays or editable templates and a still fallback. Include a sample background and the available duration.',
    'pace',
    'motion',
  ],
  '3d-animation': [
    'Show a product from inside, demonstrate an assembly or plan a camera move that would be difficult to film.',
    'An exploded view can explain how parts fit together. A material study can compare finishes before a physical sample is ready. Each calls for a different level of modelling detail.',
    'We review references and dimensions, prepare the model and agree on camera angles in a low-detail preview. Lighting and material tests come before the final animation and compositing.',
    'We agree on rendered shots, transparent passes and source files at the start. Send CAD files or dimensioned drawings if available. The Pace title study below is a related timing reference in 2D.',
    'pace',
    'motion',
  ],
}

export function expertisePages() {
  page(
    '/expertise/',
    'Expertise',
    'Explore Sailua’s software development and multimedia services, including projects that bring both disciplines together.',
    heading(
      'Expertise',
      'Software and multimedia.',
      'Bring us a product to build, a story to tell, or a project where the two depend on each other.',
    ) + expertise(true),
  )
  for (const d of disciplines) {
    const software = d.category === 'Software'
    const base = '/expertise/' + d.slug + '/'
    const path = '?path=' + d.category.toLowerCase()
    page(
      base,
      d.name,
      d.intro,
      heading('Expertise', d.name, d.intro) +
        prose([
          software
            ? [
                'What we build',
                'A booking system for a small operations team, a mobile field guide or a workstation utility for an editor each starts with a real task. We choose the platform after we know who is doing the work, where their information lives and who will maintain it.',
              ]
            : [
                'What we produce',
                'From a still campaign image to an animated sequence for a live event, we plan the master and each delivery format together. The six-second Pace concept below shows a title treatment in motion.',
              ],
        ]) +
        (software ? '' : reel) +
        `<section class="wrap block-section two"><div>${title('Capabilities')}</div><div>${Object.keys(
          d.services,
        )
          .map((key) => link(base + key + '/', d.services[key], 'choice'))
          .join('')}</div></section>` +
        related({
          work: [software ? 'trek' : 'pace', 'split'],
          reading: software ? ['offline', 'evidence'] : ['cutdowns', 'motion'],
          path,
        }),
    )
    for (const key of Object.keys(d.services)) {
      const { url, name } = service(key)
      const [intro, needs, process, delivery, project, article] = notes[key]
      page(
        url,
        name,
        intro,
        heading(d.name, name, intro) +
          prose([
            ['When it fits', needs],
            ['How we approach it', process],
            ['Planning the handoff', delivery],
          ]) +
          related({ work: [project], reading: [article], path: path + '&amp;service=' + key }),
      )
    }
  }
}
