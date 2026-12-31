import { disciplines, studio } from './data.js'
import { page, contact } from './layout.js'
import { heading } from './details.js'

const field = (
  text,
  name,
  type = 'text',
  auto = '',
  optional = false,
) => `<label>${text}${optional ? ' (optional)' : ''}
  <input name="${name}" type="${type}" ${auto ? 'autocomplete="' + auto + '"' : ''} ${optional ? '' : 'required'} ${type === 'text' ? 'pattern=".*\\S.*"' : ''}>
</label>`

const select = (text, name, options) => `<label>${text}<select name="${name}" required>
  <option value="">Choose an option</option>${options.map((o) => `<option>${o}</option>`).join('')}
</select></label>`
export function inquiryPage() {
  const intro = 'Tell us what you want to build, what needs to change and when you need it.'
  page(
    '/start-a-project/',
    'Start a Project',
    intro,
    heading('Project inquiry', 'What are you making next?', intro) +
      `
    <section class="wrap two block-section inquiry">
      <div><h2>Prepare your brief</h2>
      <p>This form checks your entries and prepares a copy on this device. Online submission and file uploads need a future form service. Nothing is sent.</p>
      <p>${studio.email ? 'Email your brief and attach any files directly.' : 'A business email hasn’t been verified for this preview. Check the existing Sailua website for contact options.'}</p>
      ${contact}
      <noscript><p>Use the prompts to draft your brief manually. The copy tool needs JavaScript.</p></noscript></div>
      <form id="inquiry" method="dialog">
        <p>All fields are required unless marked optional.</p>
        ${field('Full name', 'name', 'text', 'name')}
        ${field('Work email', 'email', 'email', 'email')}
        ${field('Organization', 'organization', 'text', 'organization')}
        ${field('Company website', 'website', 'url', 'url', true)}
        ${select('Project category', 'category', ['Software', 'Multimedia', 'Creative or development partnership', 'Existing brief or RFP'])}
        <fieldset><legend>Required services</legend>
          <p id="hint">Choose at least one.</p>
          ${disciplines
            .map((d) =>
              Object.entries(d.services)
                .map(
                  ([key, name]) =>
                    `<label><input type="checkbox" name="service" value="${key}" aria-describedby="hint"> ${name}</label>`,
                )
                .join(''),
            )
            .join('')}
          <label><input type="checkbox" name="service" value="unsure" aria-describedby="hint"> Help me decide</label>
        </fieldset>
        <label>Project description<textarea name="description" rows="6" required></textarea></label>
        ${select('Estimated budget range (USD)', 'budget', ['Under $5,000', '$5,000 to $15,000', '$15,000 to $50,000', 'Over $50,000', 'To be discussed'])}
        ${field('Expected timeline', 'timeline')}
        <label>Brief or RFP attachment (optional)<input type="file" name="attachment" aria-describedby="file-note"></label>
        <p id="file-note">Only the file name goes in your draft. Attach the file separately when emailing.</p>
        <button class="pill" type="submit" hidden>Review brief</button>
        <div id="review" hidden><label>Draft brief · Nothing sent<textarea rows="12" readonly></textarea></label>
          <button type="button" class="text-link">Copy brief</button><p role="status"></p>
          <p>Paste the draft into an email to ${contact} and attach any files there.</p></div>
      </form>
    </section>`,
    { noindex: !studio.email },
  )
}
