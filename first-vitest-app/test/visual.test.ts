import { expect, test, afterEach } from 'vitest'

afterEach(() => {
  document.body.innerHTML = ''
})

test('button renders with label', () => {
  const button = document.createElement('button')
  button.textContent = 'Get started'
  button.style.cssText =
    'padding:14px 32px;background:#0f172a;color:#f8fafc;border:none;border-radius:4px;font-size:15px;cursor:pointer;font-weight:700;letter-spacing:0.05em;text-transform:uppercase'
  document.body.appendChild(button)

  expect(button.textContent).toBe('Get started')
})

test('card renders with title and body', () => {
  const card = document.createElement('div')
  card.style.cssText =
    'max-width:320px;padding:24px;background:#0f172a;border-radius:12px;font-family:sans-serif;box-shadow:0 4px 24px rgba(0,0,0,0.4)'

  const title = document.createElement('h2')
  title.textContent = 'Visual testing made easy'
  title.style.cssText = 'margin:0 0 8px;font-size:20px;color:#f1f5f9'

  const body = document.createElement('p')
  body.textContent = 'Catch UI regressions automatically on every commit.'
  body.style.cssText = 'margin:0;color:#94a3b8;font-size:14px'

  card.appendChild(title)
  card.appendChild(body)
  document.body.appendChild(card)

  expect(card.querySelector('h2')?.textContent).toBe('Visual testing made easy')
  expect(card.querySelector('p')?.textContent).toContain('regressions')
})

test('badge renders with status colour', () => {
  const badge = document.createElement('span')
  badge.textContent = 'In review'
  badge.style.cssText =
    'display:inline-block;padding:4px 10px;background:#fef3c7;color:#92400e;border-radius:9999px;font-size:12px;font-weight:600;font-family:sans-serif'
  document.body.appendChild(badge)

  expect(badge.textContent).toBe('In review')
})

test('alert banner renders with message', () => {
  const alert = document.createElement('div')
  alert.style.cssText =
    'display:flex;align-items:center;gap:10px;padding:14px 18px;background:#fef2f2;border-left:4px solid #ef4444;border-radius:4px;font-family:sans-serif;max-width:400px'

  const icon = document.createElement('span')
  icon.textContent = '⚠'
  icon.style.cssText = 'font-size:18px;color:#ef4444'

  const msg = document.createElement('p')
  msg.textContent = 'Build failed. Check the logs for details.'
  msg.style.cssText = 'margin:0;font-size:14px;color:#991b1b'

  alert.appendChild(icon)
  alert.appendChild(msg)
  document.body.appendChild(alert)

  expect(alert.querySelector('p')?.textContent).toContain('failed')
})
