import { expect, test, beforeEach } from 'vitest'

beforeEach(() => {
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

test('progress bar renders at 70%', () => {
  const wrapper = document.createElement('div')
  wrapper.style.cssText =
    'width:300px;font-family:sans-serif'

  const label = document.createElement('div')
  label.style.cssText = 'display:flex;justify-content:space-between;margin-bottom:6px;font-size:13px;color:#374151'
  const labelText = document.createElement('span')
  labelText.textContent = 'Uploading snapshots'
  const labelPct = document.createElement('span')
  labelPct.textContent = '70%'
  label.appendChild(labelText)
  label.appendChild(labelPct)

  const track = document.createElement('div')
  track.style.cssText = 'width:100%;height:8px;background:#e5e7eb;border-radius:9999px;overflow:hidden'
  const fill = document.createElement('div')
  fill.style.cssText = 'width:70%;height:100%;background:#6366f1;border-radius:9999px'
  track.appendChild(fill)

  wrapper.appendChild(label)
  wrapper.appendChild(track)
  document.body.appendChild(wrapper)

  expect(labelPct.textContent).toBe('70%')
})

test('tooltip renders above target', () => {
  const container = document.createElement('div')
  container.style.cssText = 'position:relative;display:inline-block;font-family:sans-serif;padding-top:40px'

  const tip = document.createElement('div')
  tip.textContent = 'Approved by Mengqi'
  tip.style.cssText =
    'position:absolute;top:0;left:50%;transform:translateX(-50%);background:#1e293b;color:#f8fafc;font-size:12px;padding:5px 10px;border-radius:5px;white-space:nowrap'

  const arrow = document.createElement('div')
  arrow.style.cssText =
    'position:absolute;top:26px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:5px solid #1e293b'

  const trigger = document.createElement('button')
  trigger.textContent = 'Hover me'
  trigger.style.cssText =
    'padding:8px 16px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:6px;font-size:14px;cursor:pointer'

  container.appendChild(tip)
  container.appendChild(arrow)
  container.appendChild(trigger)
  document.body.appendChild(container)

  expect(tip.textContent).toBe('Approved by Mengqi')
})

test('toggle switch renders in on state', () => {
  const label = document.createElement('label')
  label.style.cssText = 'display:inline-flex;align-items:center;gap:10px;font-family:sans-serif;cursor:pointer'

  const track = document.createElement('div')
  track.style.cssText =
    'position:relative;width:44px;height:24px;background:#6366f1;border-radius:9999px'

  const thumb = document.createElement('div')
  thumb.style.cssText =
    'position:absolute;top:3px;left:23px;width:18px;height:18px;background:#fff;border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,0.2)'

  const text = document.createElement('span')
  text.textContent = 'Notifications on'
  text.style.cssText = 'font-size:14px;color:#374151'

  track.appendChild(thumb)
  label.appendChild(track)
  label.appendChild(text)
  document.body.appendChild(label)

  expect(text.textContent).toBe('Notifications on')
})

test('input field renders with placeholder', () => {
  const wrapper = document.createElement('div')
  wrapper.style.cssText = 'font-family:sans-serif;max-width:300px'

  const lbl = document.createElement('label')
  lbl.textContent = 'Email address'
  lbl.style.cssText = 'display:block;font-size:13px;font-weight:600;color:#374151;margin-bottom:6px'

  const input = document.createElement('input')
  input.type = 'email'
  input.placeholder = 'you@example.com'
  input.style.cssText =
    'width:100%;padding:10px 12px;border:1.5px solid #6366f1;border-radius:6px;font-size:14px;color:#111827;outline:none;box-sizing:border-box'

  wrapper.appendChild(lbl)
  wrapper.appendChild(input)
  document.body.appendChild(wrapper)

  expect(input.placeholder).toBe('you@example.com')
})

test('svg image renders via img tag', async () => {
  const wrapper = document.createElement('div')
  wrapper.style.cssText = 'font-family:sans-serif;display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px;background:#f8fafc;border-radius:12px;max-width:300px'

  const caption = document.createElement('p')
  caption.textContent = 'SVG rendered via <img> tag'
  caption.style.cssText = 'margin:0;font-size:13px;color:#64748b'

  const svgBlob = await fetch('/vitest-badge.svg').then(r => r.blob())

  const img = document.createElement('img')
  img.src = URL.createObjectURL(svgBlob)
  img.alt = 'Vitest snapshot badge'
  img.width = 120
  img.height = 120
  img.style.cssText = 'border-radius:50%;box-shadow:0 4px 12px rgba(99,102,241,0.35)'

  wrapper.appendChild(img)
  wrapper.appendChild(caption)
  document.body.appendChild(wrapper)

  expect(img.alt).toBe('Vitest snapshot badge')
})

test('images render from html fixture', async () => {
  const [gifBlob, svgBlob] = await Promise.all([
    fetch('/animated.gif').then(r => r.blob()),
    fetch('/vitest-badge.svg').then(r => r.blob()),
  ])

  const gif = document.createElement('img')
  gif.src = URL.createObjectURL(gifBlob)
  gif.style.cssText = 'display:block;margin-bottom:20px'

  const svg = document.createElement('img')
  svg.src = URL.createObjectURL(svgBlob)
  svg.style.cssText = 'display:block;margin-bottom:20px'

  document.body.appendChild(gif)
  document.body.appendChild(svg)
})
