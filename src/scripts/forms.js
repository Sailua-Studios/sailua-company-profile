export function setupForm(form, params) {
  const fields = form.elements
  const categories = { software: 1, multimedia: 2, partner: 3, brief: 4 }
  const category = categories[params.get('path')]
  if (Number.isInteger(category)) fields.category.selectedIndex = category
  const boxes = [...form.querySelectorAll('[name=service]')]
  const preferred = boxes.find((input) => input.value === params.get('service'))
  if (preferred) preferred.checked = true
  const review = form.querySelector('#review')
  const draft = review.querySelector('textarea')
  const status = review.querySelector('[role=status]')
  function checkFields() {
    boxes[0].setCustomValidity(boxes.some((box) => box.checked) ? '' : 'Choose at least one service.')
    const desc = fields.description.value
    fields.description.setCustomValidity(desc && !desc.trim() ? 'Please describe your project.' : '')
    const url = fields.website.value
    fields.website.setCustomValidity(
      url && !/^https?:\/\//i.test(url) ? 'Use a web address beginning with https:// or http://.' : '',
    )
    review.hidden = true
    status.textContent = ''
  }
  checkFields()
  form.addEventListener('input', checkFields)
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    draft.value = [
      'Project inquiry — ' + fields.category.value,
      fields.namedItem('name').value.trim() + ' · ' + fields.email.value,
      fields.organization.value.trim(),
      fields.website.value,
      'Services: ' +
        boxes
          .filter((box) => box.checked)
          .map((box) => box.labels[0].textContent.trim())
          .join(', '),
      fields.description.value.trim(),
      'Budget (USD): ' + fields.budget.value,
      'Timeline: ' + fields.timeline.value.trim(),
      fields.attachment.files.length ? 'Attach separately: ' + fields.attachment.files[0].name : '',
    ]
      .filter(Boolean)
      .join('\n\n')
    review.hidden = false
    draft.focus()
  })
  review.querySelector('button').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value)
      status.textContent = 'Brief copied to your clipboard. Nothing sent.'
    } catch {
      draft.select()
      status.textContent = 'Use your device’s Copy command to copy the selected text.'
    }
  })
  form.querySelector('[type=submit]').hidden = false
}
