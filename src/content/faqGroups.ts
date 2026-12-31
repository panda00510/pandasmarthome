import type { Content } from './types'

/**
 * Every FAQ on the site, grouped by the page it comes from. /faq/ shows them
 * all, and <Seo> marks them up there as one FAQPage. No question is written
 * for /faq/ alone: edit the copy on the page that owns it.
 */
/**
 * The homepage FAQ, business first like the page: the site-wide questions in
 * `homePage.faq` (what we do, what it costs, …), with three smart home ones
 * from the `faq` block (by position: areas, renovation rules, how long) after
 * the first two. Its FAQPage markup reads the same list.
 */
export const homeFaqItems = (t: Content) => [
  ...t.homePage.faq.items.slice(0, 2),
  ...[1, 2, 11].map((i) => t.faq.items[i]),
  ...t.homePage.faq.items.slice(2),
]

export const faqGroups = (t: Content) => [
  { id: 'smart-home', path: '', title: t.faq.page.homeGroup, items: t.faq.items },
  { id: 'room-control', path: 'room-control/', title: t.control.navLabel, items: t.control.faq },
  { id: 'signage', path: 'signage/', title: t.signage.navLabel, items: [...t.signage.faq, ...t.signage.menus.items] },
  { id: 'ai-booking', path: 'ai-booking/', title: t.software.eyebrow, items: [...t.software.faq, ...t.software.requests.items] },
  { id: 'website-maintenance', path: 'website-maintenance/', title: t.maintenance.navLabel, items: t.maintenance.faq },
]
