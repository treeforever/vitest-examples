import { expect, test, afterEach } from 'vitest'

afterEach(() => {
  document.body.innerHTML = ''
})

test('button renders with label', () => {
  const button = document.createElement('button')
  button.textContent = 'Get started'
  button.style.cssText =
    'padding:12px 28px;background:#fff;color:#0f172a;border:2px solid #0f172a;border-radius:6px;font-size:15px;cursor:pointer;font-weight:700;letter-spacing:0.02em'
  document.body.appendChild(button)

  expect(button.textContent).toBe('Get started')
})

test('card renders with title and body', () => {
  const card = document.createElement('div')
  card.style.cssText =
    'max-width:320px;padding:24px;background:linear-gradient(135deg,#fdf4ff,#fae8ff);border-radius:12px;font-family:sans-serif;border:1px solid #e9d5ff'

  const tag = document.createElement('span')
  tag.textContent = 'New'
  tag.style.cssText =
    'display:inline-block;padding:2px 8px;background:#a855f7;color:#fff;border-radius:4px;font-size:11px;font-weight:700;margin-bottom:10px'

  const title = document.createElement('h2')
  title.textContent = 'Visual testing made easy'
  title.style.cssText = 'margin:0 0 8px;font-size:20px;color:#581c87'

  const body = document.createElement('p')
  body.textContent = 'Catch UI regressions automatically on every commit.'
  body.style.cssText = 'margin:0;color:#7e22ce;font-size:14px'

  card.appendChild(tag)
  card.appendChild(title)
  card.appendChild(body)
  document.body.appendChild(card)

  expect(card.querySelector('h2')?.textContent).toBe('Visual testing made easy')
  expect(card.querySelector('p')?.textContent).toContain('regressions')
})

test('badge renders with status colour', () => {
  const badge = document.createElement('span')
  badge.textContent = 'Failed'
  badge.style.cssText =
    'display:inline-block;padding:4px 10px;background:#fee2e2;color:#b91c1c;border-radius:4px;font-size:12px;font-weight:700;font-family:monospace;border:1px solid #fca5a5'
  document.body.appendChild(badge)

  expect(badge.textContent).toBe('Failed')
})

test('alert banner renders with message', () => {
  const alert = document.createElement('div')
  alert.style.cssText =
    'display:flex;align-items:center;gap:10px;padding:14px 18px;background:#f0fdf4;border-left:4px solid #22c55e;border-radius:4px;font-family:sans-serif;max-width:400px'

  const icon = document.createElement('span')
  icon.textContent = '✓'
  icon.style.cssText = 'font-size:18px;color:#22c55e'

  const msg = document.createElement('p')
  msg.textContent = 'All tests passed. Ready to merge.'
  msg.style.cssText = 'margin:0;font-size:14px;color:#166534'

  alert.appendChild(icon)
  alert.appendChild(msg)
  document.body.appendChild(alert)

  expect(alert.querySelector('p')?.textContent).toContain('passed')
})

test('avatar renders with initials', () => {
  const avatar = document.createElement('div')
  avatar.textContent = 'MZ'
  avatar.style.cssText =
    'display:flex;align-items:center;justify-content:center;width:64px;height:64px;background:#f59e0b;color:#fff;border-radius:50%;font-size:20px;font-weight:700;font-family:sans-serif;border:3px solid #fde68a'
  document.body.appendChild(avatar)

  expect(avatar.textContent).toBe('MZ')
})
