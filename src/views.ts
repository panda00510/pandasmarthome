import { findGuide, hubOf } from './content/guides'
import type { Glossary } from './content/types'
import type { Lang } from './i18n/context'

/**
 * Each kind of page is its own chunk. The site has no client-side routing
 * (every link is a page load), so main.tsx loads the one chunk a page needs
 * and only then hydrates: the prerendered HTML stays on screen until React
 * attaches to it, with no Suspense fallback in between. The prerender
 * (entry-server.tsx) fills all of them statically.
 */
const loaders = {
  home: () => import('./components/sections/Home'),
  smartHome: () => import('./components/sections/SmartHomePage'),
  guides: () => import('./components/sections/Guides'),
  hub: () => import('./components/sections/Hub'),
  products: async (lang: Lang) => {
    const [view, data] = await Promise.all([
      import('./components/sections/Products'),
      lang === 'zh' ? import('./content/hardwareCases.zh') : import('./content/hardwareCases.en'),
    ])
    return { ...view, hardwareCases: { [lang]: data.hardwareCases } }
  },
  software: () => import('./components/sections/Software'),
  hardware: () => import('./components/sections/Hardware'),
  signage: async (lang: Lang) => {
    const [view, data] = await Promise.all([
      import('./components/sections/Signage'),
      lang === 'zh' ? import('./content/hardwareCases.zh') : import('./content/hardwareCases.en'),
    ])
    return { ...view, hardwareCases: { [lang]: data.hardwareCases } }
  },
  checklist: () => import('./components/sections/Checklist'),
  faq: () => import('./components/sections/FaqPage'),
  compare: () => import('./components/sections/ComparePage'),
  contact: () => import('./components/sections/ContactPage'),
  // The terms come in this page's language only (content/glossary.<lang>.ts).
  glossary: async (lang: Lang) => {
    const [view, data] = await Promise.all([
      import('./components/sections/Glossary'),
      lang === 'zh' ? import('./content/glossary.zh') : import('./content/glossary.en'),
    ])
    return { ...view, glossaries: { [lang]: data.glossary } as Partial<Record<Lang, Glossary>> }
  },
}

export type View = keyof typeof loaders

/** Source of each chunk, for the per-page modulepreload links (scripts/prerender.mjs checks them against the manifest). */
export const viewFiles: Record<View, string> = {
  home: 'src/components/sections/Home.tsx',
  smartHome: 'src/components/sections/SmartHomePage.tsx',
  guides: 'src/components/sections/Guides.tsx',
  hub: 'src/components/sections/Hub.tsx',
  products: 'src/components/sections/Products.tsx',
  software: 'src/components/sections/Software.tsx',
  hardware: 'src/components/sections/Hardware.tsx',
  signage: 'src/components/sections/Signage.tsx',
  checklist: 'src/components/sections/Checklist.tsx',
  faq: 'src/components/sections/FaqPage.tsx',
  compare: 'src/components/sections/ComparePage.tsx',
  contact: 'src/components/sections/ContactPage.tsx',
  glossary: 'src/components/sections/Glossary.tsx',
}

export const views: { [K in View]?: Awaited<ReturnType<(typeof loaders)[K]>> } = {}

export async function loadView(view: View | null, lang: Lang) {
  if (view) Object.assign(views, { [view]: await loaders[view](lang) })
}

const PAGES: Record<string, View> = {
  '': 'home',
  'smart-home/': 'smartHome',
  'guides/': 'guides',
  'products/': 'products',
  'software/': 'software',
  'custom-hardware/': 'hardware',
  'signage/': 'signage',
  'renovation-checklist/': 'checklist',
  'glossary/': 'glossary',
  'faq/': 'faq',
  'compare/': 'compare',
  'contact/': 'contact',
}

/** Which chunk a page needs; null for an unknown address (the 404 view is in the main bundle). */
export function viewOf(lang: Lang, path: string): View | null {
  if (findGuide(lang, path)) return 'guides'
  if (hubOf(path)) return 'hub'
  return PAGES[path] ?? null
}
