import type { Content } from './types'
import { meta } from './en/meta'
import { a11y } from './en/a11y'
import { nav } from './en/nav'
import { homePage } from './en/homePage'
import { play } from './en/play'
import { smartHomePage } from './en/smartHomePage'
import { hero } from './en/hero'
import { solutions } from './en/solutions'
import { situations } from './en/situations'
import { hubs } from './en/hubs'
import { products } from './en/products'
import { software } from './en/software'
import { showroom } from './en/showroom'
import { control } from './en/control'
import { signage } from './en/signage'
import { maintenance } from './en/maintenance'
import { deliver } from './en/deliver'
import { platform } from './en/platform'
import { homes } from './en/homes'
import { process } from './en/process'
import { compatibility } from './en/compatibility'
import { faq } from './en/faq'
import { contact } from './en/contact'
import { cta } from './en/cta'
import { guides } from './en/guides'
import { checklist } from './en/checklist'
import { notFound } from './en/notFound'
import { footer } from './en/footer'
import { planner } from './en/planner'
import { whatsapp } from './en/whatsapp'
import { contactPage } from './en/contactPage'
import { glossary } from './en/glossary'

/**
 * All user-facing copy in English, assembled from one file per block in
 * ./en/ (named as the block). Each block is typed against Content, so a
 * missing or misspelt key fails the type check in that file. Edit the block
 * file, and the same block in ../zh/ in the same change.
 */
export const en: Content = {
  htmlLang: 'en',
  meta,
  a11y,
  nav,
  homePage,
  play,
  smartHomePage,
  hero,
  solutions,
  situations,
  hubs,
  products,
  software,
  showroom,
  control,
  signage,
  maintenance,
  deliver,
  platform,
  homes,
  process,
  compatibility,
  faq,
  contact,
  cta,
  guides,
  checklist,
  notFound,
  footer,
  planner,
  whatsapp,
  contactPage,
  glossary,
}
