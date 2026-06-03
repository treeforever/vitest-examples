import { expect, test, afterEach } from 'vitest'

afterEach(() => {
  document.body.innerHTML = ''
})

test('button renders with label', () => {
  const button = document.createElement('button')
  button.textContent = 'Click me'
  button.style.cssText =
    'padding:12px 24px;background:#6b48ff;color:#fff;border:none;border-radius:6px;font-size:16px;cursor:pointer'
  document.body.appendChild(button)

  expect(button.textContent).toBe('Click me')
})

test('card renders with title and body', () => {
  const card = document.createElement('div')
  card.style.cssText =
    'max-width:320px;padding:24px;border:1px solid #e2e8f0;border-radius:8px;font-family:sans-serif'

  const title = document.createElement('h2')
  title.textContent = 'Hello, Chromatic'
  title.style.cssText = 'margin:0 0 8px;font-size:20px;color:#1a202c'

  const body = document.createElement('p')
  body.textContent = 'Visual regression testing with Vitest and Chromatic.'
  body.style.cssText = 'margin:0;color:#4a5568;font-size:14px'

  card.appendChild(title)
  card.appendChild(body)
  document.body.appendChild(card)

  expect(card.querySelector('h2')?.textContent).toBe('Hello, Chromatic')
  expect(card.querySelector('p')?.textContent).toContain('Visual regression')
})
