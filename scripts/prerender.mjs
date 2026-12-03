/**
 * Write one prerendered HTML file per page and language into dist/
 * (dist/index.html, dist/zh/index.html, dist/guides/<slug>/index.html, …).
 * Runs after `vite build --ssr src/entry-server.tsx` (see the build script).
 */
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url))
const { render, routes, notFoundRoutes, pageModules, crawlerFiles } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))

const template = await readFile(at('dist/index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty #root')

// Chunks a page awaits before its first render (its language, view and
// article; see src/main.tsx). Listed as modulepreload so they download in
// parallel with the main bundle, which Vite already preloads.
const manifest = JSON.parse(await readFile(at('dist/.vite/manifest.json'), 'utf8'))
const base = process.env.BASE_PATH ?? '/'
const chunks = (key, seen = new Set()) => {
  if (!manifest[key]) throw new Error(`no chunk for ${key} in the Vite manifest`)
  if (!seen.has(key)) {
    seen.add(key)
    for (const dep of manifest[key].imports ?? []) chunks(dep, seen)
  }
  return seen
}
const inEntry = chunks('index.html')
const preloads = (lang, path) =>
  [...new Set(pageModules(lang, path).flatMap((key) => [...chunks(key)]))]
    .filter((key) => !inEntry.has(key))
    .map((key) => `<link rel="modulepreload" crossorigin href="${base}${manifest[key].file}">`)
    .join('\n    ')

// English pages set their Latin text in Inter, which the browser would only
// find after the CSS arrives; preload the basic Latin file so the headline
// swaps early. Chinese pages lead with the system CJK fonts and skip it.
const interLatin = (await readdir(at('dist/assets'))).find((file) => /^inter-latin-[\w-]{8}\.woff2$/.test(file))
if (!interLatin) throw new Error('dist/assets has no inter-latin-*.woff2')
const fontPreload = `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}assets/${interLatin}">`

const attr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Replace the content of an existing <meta name|property="key"> in the template. */
function setMeta(page, key, value) {
  const tag = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`)
  if (!tag.test(page)) throw new Error(`index.html has no <meta> for ${key}`)
  return page.replace(tag, (_, open, close) => open + attr(value) + close)
}

for (const { lang, path } of [...routes, ...notFoundRoutes]) {
  // A guide without its own card yet (needs `npm run og` on macOS) keeps the Guides card.
  const { html, head, notFound, ogImage, meta } = render(lang, path, (src) => {
    if (existsSync(at(`public${src}`))) return true
    console.warn(`prerender: ${src} missing, using the section card — run \`npm run og\` on macOS`)
    return false
  })
  // React 19 prepends hoisted <link rel="preload"> tags to the render string.
  // They belong in <head>. Left inside #root they are not part of the client
  // tree and hydrateRoot would discard the prerender.
  let hoisted = ''
  const body = html.replace(/^(?:<link\b[^>]*>)+/, (match) => {
    hoisted = match
    return ''
  })
  let page = template
    .replace('<html lang="en">', `<html lang="${meta.htmlLang}">`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${attr(meta.title)}</title>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  for (const [key, value] of [
    ['description', meta.description],
    ['og:type', meta.type],
    ['og:title', meta.title],
    ['og:description', meta.description],
    ['og:locale', meta.locale],
    ['og:locale:alternate', meta.localeAlt],
    ['twitter:title', meta.title],
    ['twitter:description', meta.description],
    ['og:image:alt', meta.ogImageAlt],
  ]) {
    page = setMeta(page, key, value)
  }
  if (lang === 'zh') page = page.replace('href="/feed.xml"', 'href="/zh/feed.xml"')
  if (hoisted) page = page.replace('</head>', () => `    ${hoisted}\n  </head>`)
  if (head) page = page.replace('</head>', () => `    ${head}\n  </head>`)
  page = page.replace('</head>', () => `    ${preloads(lang, path)}\n  </head>`)
  if (lang === 'en') page = page.replace('</head>', () => `    ${fontPreload}\n  </head>`)
  // The 404 page: never indexed, no canonical (render() returns no head for it).
  if (notFound) page = setMeta(page, 'robots', 'noindex')
  // Social scrapers need an absolute og:image; the template only has a relative one.
  if (ogImage) page = page.replaceAll('content="/og-image.png"', `content="${ogImage}"`)

  const dir = `dist/${lang === 'zh' ? 'zh/' : ''}${notFound ? '' : path}`
  await mkdir(at(dir), { recursive: true })
  await writeFile(at(`${dir}${notFound ? '404.html' : 'index.html'}`), page)
}

// Last commit touching each part of the site. Needs full history in CI
// (fetch-depth: 0); falls back to today outside a git checkout.
const today = new Date().toISOString().slice(0, 10)
const gitDate = (...paths) => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { encoding: 'utf8' }).trim() || today
  } catch {
    return today
  }
}
// sitemap lastmod for the pages without their own front-matter date: the last
// change to the copy that page shows (the named blocks of content/en.ts and
// zh.ts, plus any data files). Styling and other pages' edits do not move it.
const PAGE_SOURCES = {
  '': { blocks: ['aiHome', 'products', 'hardware'] },
  'smart-home/': {
    blocks: ['smartHomePage', 'hero', 'solutions', 'situations', 'showroom', 'homes', 'process', 'deliver', 'planner', 'faq', 'compatibility', 'platform'],
  },
  'solutions/': { blocks: ['hubs'] },
  'homes/': { blocks: ['hubs'] },
  'guides/': { blocks: ['guides'] },
  'products/': { blocks: ['products'], files: ['src/content/hardwareCases.en.ts', 'src/content/hardwareCases.zh.ts'] },
  'software/': { blocks: ['software'] },
  'signage/': { blocks: ['signage'] },
  'custom-hardware/': { blocks: ['hardware'] },
  'compare/': { blocks: ['compare'] },
  'contact/': { blocks: ['contactPage'] },
  'faq/': { blocks: ['faq', 'products', 'software', 'hardware', 'signage'] },
  'glossary/': { blocks: ['glossary'], files: ['src/content/glossary.en.ts', 'src/content/glossary.zh.ts'] },
  'renovation-checklist/': { blocks: ['checklist'] },
}

/** Last commit that touched one top-level block (`  key: {` … `  },`) of a content file. */
const blockDate = (file, key) => {
  let lines
  try {
    lines = execFileSync('git', ['show', `HEAD:${file}`], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).split('\n')
  } catch {
    return today
  }
  const start = lines.indexOf(`  ${key}: {`)
  const end = lines.indexOf('  },', start)
  if (start < 0 || end < 0) throw new Error(`sitemap: no block "${key}" in ${file} (see PAGE_SOURCES)`)
  const range = `-L${start + 1},${end + 1}:${file}`
  return execFileSync('git', ['log', '-n1', '--format=%cs', '--no-patch', range], { encoding: 'utf8' }).split('\n')[0] || today
}

const pageDates = Object.fromEntries(
  Object.entries(PAGE_SOURCES).map(([path, { blocks, files = [] }]) => {
    const dates = ['src/content/en.ts', 'src/content/zh.ts'].flatMap((file) => blocks.map((key) => blockDate(file, key)))
    if (files.length) dates.push(gitDate(...files))
    return [path, dates.sort().at(-1)]
  }),
)

const { robots, sitemap, llms, llmsFull, feeds } = crawlerFiles({
  pages: pageDates,
  showroom: gitDate('showroom'),
})
await writeFile(at('dist/robots.txt'), robots)
await writeFile(at('dist/llms.txt'), llms)
await writeFile(at('dist/llms-full.txt'), llmsFull)
if (sitemap) await writeFile(at('dist/sitemap.xml'), sitemap)
if (feeds) {
  await writeFile(at('dist/feed.xml'), feeds.en)
  await writeFile(at('dist/zh/feed.xml'), feeds.zh)
}
await rm(at('dist-ssr'), { recursive: true, force: true })
await rm(at('dist/.vite'), { recursive: true, force: true })
console.log(`prerendered ${routes.length} pages`)
