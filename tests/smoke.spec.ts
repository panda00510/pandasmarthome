import { expect, test, type Page } from '@playwright/test'
import { en } from '../src/content/en'
import { zh } from '../src/content/zh'

/**
 * Smoke tests for the prerendered site (see playwright.config.ts). They check
 * what a visitor would notice breaking: pages that fail to load or throw, the
 * enquiry dialog, the enquiry form, and the main menu. Option labels come from
 * the content files, so reordering or renaming a choice does not break a test.
 */

const ORIGIN = 'https://smartpanda.sg'
const LANGS = [
  { prefix: '', t: en },
  { prefix: '/zh', t: zh },
] as const

/** Collects uncaught errors and console errors while a test runs. */
function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

/** Answers the stand-in form endpoint and hands back what was posted. */
async function catchEnquiry(page: Page) {
  const posted: Record<string, unknown>[] = []
  await page.route('**/test-enquiry', async (route) => {
    posted.push(route.request().postDataJSON())
    await route.fulfill({ json: { success: true } })
  })
  return posted
}

const dialog = (page: Page) => page.locator('dialog.contact-dialog[open]')

test('every page in the sitemap answers 200', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1].replace(ORIGIN, ''))
    // The 3D showroom is a separate build (npm run build:all).
    .filter((path) => !path.startsWith('/showroom/'))
  expect(paths.length).toBeGreaterThan(100)
  const failed: string[] = []
  for (const path of paths) {
    const status = (await request.get(path)).status()
    if (status !== 200) failed.push(`${status} ${path}`)
  }
  expect(failed).toEqual([])
})

// What search engines and AI assistants read, on every page. The raw HTML is
// checked, not the DOM: most of those crawlers do not run JavaScript.
test('every page has a unique title, a short description, valid structured data and real images', async ({ request }) => {
  test.setTimeout(120_000)
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1].replace(ORIGIN, ''))
    .filter((path) => !path.startsWith('/showroom/'))
  // CJK characters take two columns in a search result.
  const width = (text: string) => [...text].reduce((n, ch) => n + (ch > '\u2e80' ? 2 : 1), 0)
  const plain = (text = '') => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'")
  const problems: string[] = []
  const titles = new Map<string, string>()
  const images = new Set<string>()
  for (const path of paths) {
    const html = await (await request.get(path)).text()
    const title = plain(/<title>([^<]*)<\/title>/.exec(html)?.[1])
    const description = plain(/<meta\s+name="description"\s+content="([^"]*)"/.exec(html)?.[1])
    if (titles.has(title)) problems.push(`${path}: same title as ${titles.get(title)}`)
    titles.set(title, path)
    if (!description || width(description) > 160) problems.push(`${path}: description is ${width(description)} wide (max 160)`)
    if (!html.includes(`<link rel="canonical" href="${ORIGIN}${path}"`)) problems.push(`${path}: canonical is not the page itself`)
    const data = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(html)?.[1]
    if (!data) {
      problems.push(`${path}: no structured data`)
      continue
    }
    const graph = JSON.parse(data)['@graph'] as { '@type': string | string[]; image?: string }[]
    for (const node of graph) if (typeof node.image === 'string') images.add(node.image.replace(ORIGIN, ''))
    images.add(plain(/<meta\s+property="og:image"\s+content="([^"]*)"/.exec(html)?.[1]).replace(ORIGIN, ''))
  }
  for (const image of images) {
    const res = await request.get(image)
    if (res.status() !== 200 || !(res.headers()['content-type'] ?? '').startsWith('image/')) problems.push(`missing image ${image}`)
  }
  expect(problems).toEqual([])
})

// One page of each kind, in both languages: it loads, has one h1 and throws nothing.
const SAMPLES = [
  '/',
  '/smart-home/',
  '/solutions/',
  '/solutions/smart-lighting/',
  '/homes/',
  '/how-it-works/',
  '/guides/',
  '/guides/what-is-matter/',
  '/room-control/',
  '/signage/',
  '/ai-booking/',
  '/website-maintenance/',
  '/faq/',
  '/glossary/',
  '/contact/',
  '/renovation-checklist/',
  '/about/',
]
for (const { prefix } of LANGS) {
  for (const path of SAMPLES) {
    test(`renders without errors: ${prefix}${path}`, async ({ page }) => {
      const errors = watchErrors(page)
      await page.goto(prefix + path)
      await page.waitForLoadState('networkidle')
      await expect(page.locator('h1')).toHaveCount(1)
      expect(errors).toEqual([])
    })
  }
}

test.describe('main menu', () => {
  test('desktop menu puts business first, then WhatsApp booking and smart home', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const items = page.getByRole('navigation', { name: en.a11y.navPrimary }).locator(':scope > *')
    await expect(items.nth(0)).toContainText(en.nav.groups.business)
    await expect(items.nth(1)).toContainText(en.nav.items.find((item) => item.id === 'software')!.label)
    await expect(items.nth(2)).toContainText(en.nav.groups.smartHome)
  })

  test('phone menu opens with the enquiry button in view', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.getByRole('button', { name: en.a11y.openMenu }).click()
    const cta = page.locator('#mobile-nav').getByRole('link', { name: en.nav.cta })
    await expect(cta).toBeInViewport()
  })
})

test.describe('enquiry dialog', () => {
  test('opens from the hero, closes with Esc and gives focus back', async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto('/')
    await expect(page.locator('#contact')).toHaveCount(0)
    const hero = page.locator('#top a[data-contact-dialog]').first()
    await expect(hero).toHaveAttribute('href', /\/contact\/$/)
    await hero.click()
    await expect(dialog(page).locator('[name=name]')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog(page)).toHaveCount(0)
    await expect(hero).toBeFocused()
    expect(errors).toEqual([])
  })

  test('opens over another page without leaving it, and closes from the backdrop', async ({ page }) => {
    await page.goto('/signage/')
    await page.locator('header a[data-contact-dialog]').first().click()
    await expect(dialog(page)).toBeVisible()
    expect(new URL(page.url()).pathname).toBe('/signage/')
    await page.mouse.click(5, 5)
    await expect(dialog(page)).toHaveCount(0)
  })

  test('old /#contact links open it and drop the hash', async ({ page }) => {
    await page.goto('/#contact')
    await expect(dialog(page)).toBeVisible()
    expect(new URL(page.url()).hash).toBe('')
  })

  test('the contact page keeps its form on the page', async ({ page }) => {
    await page.goto('/contact/')
    await expect(page.locator('main form')).toHaveCount(1)
    await expect(page.locator('header a[data-contact-dialog]')).toHaveCount(0)
  })

  test('fits a phone screen and keeps focus inside', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.locator('#top a[data-contact-dialog]').first().click()
    const box = await dialog(page).boundingBox()
    expect(box!.width).toBeLessThanOrEqual(390)
    expect(box!.height).toBeLessThanOrEqual(844)
    for (let i = 0; i < 30; i++) await page.keyboard.press('Tab')
    expect(await page.evaluate(() => !!document.activeElement?.closest('dialog[open]'))).toBe(true)
  })

  for (const { prefix, t } of LANGS) {
    test(`sends a meeting room enquiry from the dialog (${prefix || '/en'})`, async ({ page }) => {
      const posted = await catchEnquiry(page)
      await page.goto(`${prefix}/`)
      await page.locator('#top a[data-contact-dialog]').first().click()
      const form = dialog(page)
      await form.locator('[name=name]').fill('Smoke test')
      await form.locator('[name=contact]').fill('smoke@example.com')
      await form.locator('[name=projectType]').selectOption({ label: t.homePage.contact.projectTypes.control })
      await form.locator('button[type=submit]').click()
      await expect(form.getByText(t.contact.states.successTitle)).toBeVisible()
      expect(posted).toHaveLength(1)
      expect(posted[0]).toMatchObject({ name: 'Smoke test', projectType: t.homePage.contact.projectTypes.control })
      expect(posted[0]).not.toHaveProperty('homeType')
    })
  }
})

test.describe('enquiry form on /contact/', () => {
  for (const { prefix, t } of LANGS) {
    test(`switching project sends only that project's fields (${prefix || '/en'})`, async ({ page }) => {
      const posted = await catchEnquiry(page)
      await page.goto(`${prefix}/contact/`)
      const form = page.locator('main form')
      const types = t.homePage.contact.projectTypes
      await form.locator('[name=name]').fill('Smoke test')
      await form.locator('[name=contact]').fill('smoke@example.com')
      // A residential enquiry first: home type and priorities appear.
      await form.locator('[name=projectType]').selectOption({ label: types.home })
      await form.locator('[name=homeType]').selectOption({ index: 1 })
      await form.locator('summary').click()
      await form.locator('[name=startWith]').selectOption({ index: 1 })
      await form.locator('[name=message]').fill('Keep this message')
      // Then a business enquiry: the residential fields go, the message stays.
      await form.locator('[name=projectType]').selectOption({ label: types.software })
      await expect(form.locator('[name=homeType]')).toHaveCount(0)
      await form.locator('button[type=submit]').click()
      await expect(page.getByText(t.contact.states.successTitle)).toBeVisible()
      expect(posted[0]).toMatchObject({ projectType: types.software, message: 'Keep this message' })
      expect(posted[0]).not.toHaveProperty('homeType')
      expect(posted[0]).not.toHaveProperty('startWith')
      // The form resets after a successful send.
      await expect(form.locator('[name=projectType]')).toHaveValue('')
    })
  }
})

test.describe('self-check on /website-maintenance/', () => {
  for (const { prefix, t } of LANGS) {
    test(`lists the gaps and puts only their names in the WhatsApp message (${prefix || '/en'})`, async ({ page }) => {
      const c = t.maintenance.check
      await page.goto(`${prefix}/website-maintenance/`)
      const check = page.locator('#check')
      await expect(check.locator('a')).toHaveCount(0)
      for (const [i, item] of c.items.entries()) {
        await check.getByRole('radiogroup', { name: item.q }).getByText(i < 2 ? c.no : c.yes, { exact: true }).click()
      }
      await expect(check.getByText(c.items[0].fix)).toBeVisible()
      await expect(check.getByText(c.items[2].fix)).toHaveCount(0)
      const href = decodeURIComponent((await check.getByRole('link', { name: c.send }).getAttribute('href'))!)
      expect(href).toContain(c.message.replace('{gaps}', [c.shortNames.access, c.shortNames.form].join(c.join)))
      // Everything covered: say so, with nothing to send.
      for (const item of c.items.slice(0, 2)) {
        await check.getByRole('radiogroup', { name: item.q }).getByText(c.yes, { exact: true }).click()
      }
      await expect(check.getByText(c.allGoodTitle)).toBeVisible()
      await expect(check.locator('a')).toHaveCount(0)
    })
  }
})

test('the smart home page lists the devices we supply, under the ids old /products/ links use', async ({ page }) => {
  await page.goto('/smart-home/')
  for (const group of en.products.install.groups) await expect(page.locator(`#${group.id}`)).toHaveCount(1)
})
