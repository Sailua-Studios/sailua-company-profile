import { page, title, link, inquiry, contact } from './layout.js'
import { heading, prose, related } from './details.js'
import { studioList, log, photo } from './sections.js'

export function studioPages() {
  page(
    '/open-studio/',
    'Studio projects',
    'Explore independent software prototypes, creative coding, visual studies and public briefs from the Sailua workspace.',
    heading(
      'Studio projects',
      'On the workbench.',
      'A place for the things we make between commissions. Some stay as sketches. Others become tools you can try.',
    ) +
      studioList() +
      `<section class="wrap block-section two" id="tide">
      <div>${title('Tide Study')}
      <p>How little colour does a wave need? In this image study the dots break up along the crest, leaving the orange disc visible through the spray. On the homepage the white space gives the headline room to sit beside the image.</p>
      <p class="mono">Exploring · Generated concept artwork</p></div>
      ${photo('wave', 'A breaking wave in a black halftone pattern crossing an orange sun.')}
    </section>` +
      prose([
        [
          'Independent products',
          'The brief builder is a small software experiment you can use today. It assembles a text draft in your browser for handoff by email. ' +
            link('/open-studio/brief-room/', 'Read the brief'),
        ],
        [
          'Open source',
          'There are no published repositories or contributions listed here yet. The demos on this page run directly in the browser.',
        ],
      ]) +
      log,
  )

  page(
    '/open-studio/brief-room/',
    'The Brief Room',
    'How a static inquiry form can turn project requirements into a usable draft without sending files or storing personal data.',
    heading(
      'Independent prototype',
      'The Brief Room',
      'We explore real project requirements independently. Each study names its source and separates the prototype from any client work.',
    ) +
      prose([
        [
          '01 / A brief without a server',
          'Source · Sailua Studios website redesign brief, section 7, Project Inquiry. This is an internal exploration based on the requirements for this site. There is no external commissioning organization.',
        ],
        [
          'Original requirement',
          'Collect a project category, services, budget and timeline. Check entries in the browser, allow for an existing RFP and provide a way to contact the studio before a submission service exists.',
        ],
        [
          'The problem',
          'A submit button suggests delivery. A file chooser makes the same promise about an attachment. Without a server, a visitor could walk away believing the studio has received a valuable document.',
        ],
        [
          'Proposed solution',
          'Separate drafting from sending. Show a direct email link at the start. Turn the completed form into editable source fields and a plain-text review. Name the file as a reminder and leave the attachment to the sender.',
        ],
        [
          'Try the prototype',
          'Select a service and enter a sample timeline. Review the brief, change the timeline and review it again. The draft should reflect the new date without making a network request. ' +
            link('/start-a-project/?path=brief', 'Open the brief builder'),
        ],
        [
          'What remains',
          'The prototype checks completeness and prepares text locally. A future submission service would need its own validation, file handling, retention rules and delivery confirmation.',
        ],
      ]) +
      related({ services: ['ui-ux-design', 'web-applications'], reading: ['evidence'] }),
  )

  page(
    '/about/',
    'About',
    'Meet Sailua Studios, an independent project-based collective of developers, designers and multimedia makers who work directly with your team.',
    heading(
      'About Sailua',
      'Independent by design.',
      'Sailua Studios is a small creative and technology collective. We work with businesses, organizations and agencies worldwide.',
    ) +
      prose([
        [
          'Who does the work',
          'We’re independent developers, interface designers, graphic designers, editors and motion artists. We put together a team for each project. An application might need a designer and a developer. A title sequence could call for an editor and a motion artist.',
        ],
        [
          'How we collaborate',
          'We agree on who is responsible for each part, which decisions need your input and who will look after the finished work. If your organization already has an in-house team, we can work alongside it on a defined part of the brief.',
        ],
        [
          'How we make decisions',
          'We start with something specific, such as an order that needs correcting or a shot that has to work in two formats. A small prototype, a style frame or a rough cut gives everyone something concrete to question before production.',
        ],
        [
          'After delivery',
          'We decide early what your team will need to change later. That might mean documenting a release process, organizing editable project files or recording which typefaces and assets need licences.',
        ],
        [
          'Working across time zones',
          'We agree on review windows and keep decisions in writing so work can continue between calls. ' +
            inquiry(),
        ],
      ]),
  )

  page(
    '/legal/privacy/',
    'Privacy Policy',
    'How this static site handles inquiry drafts, attachments, email, local media and links to external services.',
    heading(
      'Website information',
      'Privacy Policy',
      'This page describes the current static version of the Sailua Studios website.',
    ) +
      prose([
        [
          'Inquiry drafts',
          'The brief builder checks fields and formats the draft in your browser. It does not send entries to Sailua or save them in site storage. Selecting a file only adds its name to the draft. The file stays on your device.',
        ],
        [
          'Clipboard and email',
          'If you copy a draft, your device manages the clipboard. If you send an email, your mail provider delivers the information and files you choose to include. The studio can then use those details to discuss your inquiry.',
        ],
        [
          'Site requests',
          'This site loads its fonts, images and videos locally and sets no analytics or advertising cookies. Your browser still requests pages and assets from the hosting provider, which may record request information such as IP address and time.',
        ],
        [
          'External sites',
          'Social links lead to other services. Their privacy policies apply when you visit them.',
        ],
        ['Contact', 'For questions about information shared with Sailua, write to ' + contact + '.'],
      ]),
  )
}
