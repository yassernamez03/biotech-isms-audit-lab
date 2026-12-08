import { chromium } from 'playwright-chromium'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const base = process.env.SLIDEV_URL || 'http://localhost:3030'
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const source = readFileSync(new URL('../slides.md', import.meta.url), 'utf8')
const notes = (source.match(/<!--[\s\S]*?-->/g) || []).length
if (notes !== 12) throw new Error('Expected 12 French note blocks, found ' + notes)

const browser = await chromium.launch({ executablePath: chrome, headless: true })
const errors = []
const digest = image => createHash('sha256').update(image).digest('hex')
const currentFooter = page => page.evaluate(() => {
  const visible = [...document.querySelectorAll('.slide-footer')]
    .find(element => element.getBoundingClientRect().width > 0)
  return visible?.querySelector('span:last-child')?.textContent?.trim() || ''
})
const currentHeading = page => page.evaluate(() => {
  const visible = [...document.querySelectorAll('h1')]
    .find(element => element.getBoundingClientRect().width > 0)
  return visible?.textContent?.trim() || ''
})

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith(base))
      errors.push(response.status() + ' ' + response.url())
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  for (let number = 1; number <= 12; number++) {
    await page.waitForFunction(n => {
      const visible = [...document.querySelectorAll('.slide-footer')]
        .find(element => element.getBoundingClientRect().width > 0)
      return visible?.querySelector('span:last-child')?.textContent?.trim() === String(n).padStart(2, '0') + ' / 12'
    }, number, { timeout: 10000 })
    const heading = await currentHeading(page)
    if (!heading) throw new Error('Slide ' + number + ' has no heading')
    const states = new Set()
    let clicks = 0
    for (; clicks < 10; clicks++) {
      states.add(digest(await page.screenshot({ animations: 'disabled' })))
      await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(320)
      const footer = await currentFooter(page)
      if (number < 12 && footer !== String(number).padStart(2, '0') + ' / 12') break
      if (number === 12 && clicks >= 3) break
    }
    if (clicks === 10) throw new Error('Slide ' + number + ' did not advance')
    if (number > 1 && states.size < 2)
      throw new Error('Slide ' + number + ' has no visible animation state change')
    console.log(String(number).padStart(2, '0') + ' ' + heading + ': ' + states.size + ' visual states, ' + clicks + ' click steps')
  }
  if (errors.length) throw new Error('Browser errors: ' + errors.join(' | '))
  console.log('12 slides, notes and animations verified')
} finally {
  await browser.close()
}
