/**
 * Every page that is not a guide or a topic page (those come from the markdown
 * in content/guides and content/pages), in one place. Adding a page here is
 * what makes it exist: it gets prerendered in both languages, listed in the
 * sitemap, loaded with the right chunk, and the language toggle keeps it.
 *
 * - `view`: which chunk renders it (the loaders in src/views.ts).
 * - `copy`: the copy blocks the page shows (content/en/<block>.ts and zh/<block>.ts),
 *   plus any data `files`. The sitemap lastmod is the last commit that touched
 *   them (scripts/prerender.mjs), so a styling change or an edit to another
 *   page does not mark this one as updated. A wrong block name fails the build.
 *
 * Still separate on purpose: the header and footer menus (which pages to show,
 * in what order) and page-specific structured data in components/Seo.tsx.
 */
export const STATIC_PAGES = [
  { path: '', view: 'home', copy: ['homePage', 'homes', 'process', 'signage', 'software', 'products', 'hardware', 'faq'] },
  {
    path: 'smart-home/',
    view: 'smartHome',
    copy: ['smartHomePage', 'hero', 'solutions', 'situations', 'showroom', 'homes', 'process', 'deliver', 'planner', 'faq', 'compatibility', 'platform'],
  },
  { path: 'guides/', view: 'guides', copy: ['guides'] },
  { path: 'products/', view: 'products', copy: ['products'], files: ['src/content/hardwareCases.en.ts', 'src/content/hardwareCases.zh.ts'] },
  { path: 'software/', view: 'software', copy: ['software'] },
  { path: 'custom-hardware/', view: 'hardware', copy: ['hardware'] },
  { path: 'signage/', view: 'signage', copy: ['signage'] },
  { path: 'renovation-checklist/', view: 'checklist', copy: ['checklist'] },
  { path: 'glossary/', view: 'glossary', copy: ['glossary'], files: ['src/content/glossary.en.ts', 'src/content/glossary.zh.ts'] },
  // /faq/ collects the questions of the pages named in content/faqGroups.ts.
  { path: 'faq/', view: 'faq', copy: ['faq', 'products', 'software', 'hardware', 'signage'] },
  { path: 'compare/', view: 'compare', copy: ['compare'] },
  { path: 'contact/', view: 'contact', copy: ['contactPage'] },
  // The two hubs list the topic pages beneath them (content/guides.ts HUBS).
  { path: 'solutions/', view: 'hub', copy: ['hubs'] },
  { path: 'homes/', view: 'hub', copy: ['hubs'] },
] as const satisfies readonly { path: string; view: string; copy: readonly string[]; files?: readonly string[] }[]

export type StaticPage = (typeof STATIC_PAGES)[number]
export type ViewName = StaticPage['view']
