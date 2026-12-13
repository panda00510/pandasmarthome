import type { Content } from './types'

/**
 * Every FAQ on the site, grouped by the page it comes from. /faq/ shows them
 * all, and <Seo> marks them up there as one FAQPage. No question is written
 * for /faq/ alone: edit the copy on the page that owns it.
 */
/**
 * The homepage FAQ: five smart home questions (by position in the `faq` block:
 * what Panda Smart does, areas, renovation rules, rewiring, how long) plus the
 * two site-wide ones in `homePage.faq`. Its FAQPage markup reads the same list.
 */
export const homeFaqItems = (t: Content) => [
  ...[0, 1, 2, 5, 11].map((i) => t.faq.items[i]),
  ...t.homePage.faq.items,
]

export const faqGroups = (t: Content) => [
  { id: 'smart-home', path: '', title: t.faq.page.homeGroup, items: t.faq.items },
  { id: 'products', path: 'products/', title: t.products.eyebrow, items: t.products.faq },
  { id: 'software', path: 'software/', title: t.software.eyebrow, items: [...t.software.faq, ...t.software.requests.items] },
  { id: 'custom-hardware', path: 'custom-hardware/', title: t.hardware.navLabel, items: t.hardware.faq },
  { id: 'signage', path: 'signage/', title: t.signage.navLabel, items: [...t.signage.faq, ...t.signage.menus.items] },
]
