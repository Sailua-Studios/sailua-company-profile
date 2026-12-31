import { articles, projects } from './data.js'
import { page } from './layout.js'
import { date, journal } from './sections.js'
import { story, related } from './details.js'

const copy = {
  offline: [
    [
      'Name the interruption',
      '“Works offline” sounds like one requirement. Picture someone looking at a route on a train before a hike. They reach a tunnel, close the browser and reopen it a few minutes later. Should they see the last route, every route in the region, or just the name of the walk they saved?',
      'Each answer changes what the app has to download and how much control the user needs. Write down the beginning and the end of that short story. It makes a better starting point for an estimate than a list of technologies.',
    ],
    [
      'Separate reading from writing',
      'A saved copy of a route can display its download date. A note added to that route needs a second decision. If someone edits the same note on a laptop before their phone reconnects, which version should survive?',
      'For a shared field report, losing a paragraph is expensive. A safer first design might keep two drafts for review. For a personal preference like sorting by distance, keeping the last choice may be enough. Agree on a rule for each kind of change.',
    ],
    [
      'Describe a promise you can test',
      'For the Trek concept, a useful first promise would be that a walker can open a deliberately saved profile after closing the browser without a connection. The screen should say when the profile was saved. A request for another route should explain why it is unavailable.',
      'That promise can be tested before investing in offline search, map tiles or account syncing. It also exposes an important case. What does a first-time visitor see if the connection disappears before the first download finishes?',
    ],
    [
      'Bring one example to the brief',
      'Choose one record from the real product. Mark the fields someone needs to read, the fields they can change and how long each can stay out of date. Add what should happen if the device is shared or a user signs out.',
      'Then run through the tunnel scenario with the people who handle support. Ask what they would need to see to tell the difference between a saved draft and a completed submission. Their answer often gives you the wording for the status indicator.',
    ],
  ],
  cutdowns: [
    [
      'Start with the hardest frame',
      'Imagine a wide interview. The subject sits at the right, a workshop fills the left and a product rests between them. It looks composed on a presentation screen. A vertical crop can keep the speaker or the product in view, but keeping both may require a different shot.',
      'Before filming, draw the portrait and square boundaries over a camera test. Watch the entire action. An object can begin in the shared area and disappear as soon as someone lifts it.',
    ],
    [
      'Give each version a job',
      'Write a one-line purpose for the wide film, the square post and the vertical cut. A longer piece might introduce the maker and their process. The shortest version might need only the moment the product changes shape.',
      'If each version opens with the same establishing shot, the shortest one can end before the interesting part. Build a rough sequence for each duration using shot names on paper. Count how many distinct ideas someone must take in.',
    ],
    [
      'Plan around captions',
      'Place a representative two-line caption, a long name and the final title on a test image. Add the controls that appear in the intended player. Check whether the demonstration is still visible at the smallest expected viewing size.',
      'A short insert of the product often solves two problems. It gives the editor a clean place to shorten a sentence and leaves room for the caption when the speaker’s hands would otherwise sit under the text.',
    ],
    [
      'Approve the set together',
      'Review the three rough cuts side by side while a pickup shot is still possible. Listen once and then watch each version muted. Ask a colleague to say what the product does and what they remember seeing.',
      'For handoff, agree on a file list that names the destination, aspect ratio, duration, language and caption treatment. Make a separate entry for a clean master if another editor will translate it. That small list lets everyone see what still needs approval.',
    ],
  ],
  broadcast: [
    [
      'One change, two labels',
      'Split began with a narrow question. Could someone switch a graphic from a sprint to a relay without having to edit any text during a live programme? We built a small independent browser experiment using invented events to find out.',
      'In an early sketch, the distance and race stage were separate fields. That arrangement made it easy to imagine a mistake. The new distance could appear under the previous event’s stage, even if only for the time it took to make the next selection.',
    ],
    [
      'Design the choice before the graphic',
      'We put the two pieces of text in a single preset. An operator picks the race and the preview reads both values from that choice. The order of the buttons stays fixed when the graphic changes.',
      'Try the 100 m option and then the mixed relay. The second distance occupies much more horizontal space. Testing that pair early gave us an upper bound for the title size. The 400 m event exercises the line below it with a longer stage name.',
    ],
    [
      'Keep the preview honest',
      'The prototype changes immediately. That is useful while comparing treatments in a browser because there is no second screen to check. It also hides an important distinction between previewing a change and putting it on air.',
      'For a production tool, we would put the queued event and the current output side by side. A deliberate action would promote the queued event. An acknowledgement from the output system would confirm which event is actually visible.',
    ],
    [
      'A rehearsal worth running',
      'Give a producer a short running order. Halfway through, skip one item and announce a late change to the next. Watch where they look for confirmation and whether they can return to the previous state.',
      'That rehearsal would tell us more about the controls than another pass on the type. Split currently demonstrates local selection and responsive typography. It still needs testing with a real operator, an output device and a source of event data.',
    ],
  ],
  evidence: [
    [
      'Bring the awkward example',
      'A typical record tells a designer what the screen usually contains. The unusual one shows where decisions happen. Think of an order that was partially refunded, a booking moved twice or a route that changes halfway through a trip.',
      'Remove personal information and bring a copy. Walk through the moment when the normal process stopped working. Name the person who made the exception and the information they needed to see first.',
    ],
    [
      'Show the work around the system',
      'If someone copies a reference number into a chat thread at the end of every task, the chat is part of the workflow. A replacement product has to account for the person waiting on the other end.',
      'Bring a short recording or draw the handoff on a sheet of paper. Include the waiting time. A ten-second interaction followed by a day of waiting raises a different design question from a form that takes an hour to complete.',
    ],
    [
      'Find the last decision someone reversed',
      'A reversal exposes the difference between editing a value and undoing an action. Changing a date might also require notifying a customer, releasing a slot and invalidating a receipt.',
      'Ask which of those steps can happen automatically and which require a person to review them. A team may decide to make a change reversible for a few minutes or to delay the notification until approval. The right answer depends on who bears the cost of a mistake.',
    ],
    [
      'Turn the evidence into a small test',
      'Choose one example and write down what should be true once the task is finished. Give a prototype to someone who handles the real work. Let them explain what they expect to happen before clicking the final control.',
      'Record where their expectation and the proposed behaviour differ. You now have a concrete question to resolve with the people involved, a starting point for the next design and a scenario that engineering can reuse in testing.',
    ],
  ],
  motion: [
    [
      'Freeze the last frame',
      'Take a title sequence and pause it at the point where the title becomes fully readable. Imagine the frame as a small thumbnail in a list. Can you identify the event, the edition and the detail that makes this item different from its neighbours?',
      'If the answer depends on watching the opening again, try rearranging the type before adjusting the animation. A still frame is a quick way to separate a hierarchy problem from a timing problem.',
    ],
    [
      'Decide what the movement explains',
      'Motion can show that two views belong to the same object. A diagram can separate a set of parts, hold them apart for inspection and return them to their assembled positions. A page of stills would need another device to show the correspondence.',
      'Movement can also set a mood. In the Pace concept, a short run of orange bars leads into a sprinter’s portrait. The bars establish rhythm. The final hold carries the name. Keeping these jobs separate makes it possible to shorten the opening without losing the message.',
    ],
    [
      'Try an inconvenient viewing condition',
      'Watch with the sound muted. Join halfway through. Try the smallest screen in the delivery list. If the viewer needs to read a date, ask someone unfamiliar with the sequence to write it down after one viewing.',
      'For an interface, try performing the same action several times in a row. A transition that helps explain a first visit can slow down a repeated task. Give people a way to reach the final state directly when they prefer less motion.',
    ],
    [
      'Commission the still alongside the sequence',
      'Specify a poster image and the information it must contain in the brief. Decide whether the poster needs its own crop, especially if it will sit beside other titles.',
      'When the still can do the whole job on one channel, use it there. Save the moving version for a placement where the viewer has time to see the relationship or feel the rhythm you designed.',
    ],
  ],
}

export function journalPages() {
  page(
    '/journal/',
    'Journal',
    'Practical articles about software decisions, design research and multimedia production from Sailua Studios.',
    journal(false, copy),
  )
  for (const [i, a] of articles.entries()) {
    const sections = copy[a.slug]
    const next = articles[(i + 1) % articles.length]
    const path = '/journal/' + a.slug + '/'
    page(
      path,
      a.title,
      a.intro,
      story({
        path, title: a.title, intro: a.intro, stamp: date(a.date), sections,
        project: projects.find(p => p.slug === a.project),
        facts: [
          ['Date', date(a.date)], ['Category', a.category], ['Reading time', a.minutes + ' min'],
          ['By', '<a class="inline" href="/about/">Sailua Studios</a>'],
        ],
      }) + related({ work: [a.project], services: [a.service], reading: [next.slug] }),
      { article: a },
    )
  }
}
