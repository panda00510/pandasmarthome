import type { Content } from './types'
import { meta } from './zh/meta'
import { a11y } from './zh/a11y'
import { nav } from './zh/nav'
import { homePage } from './zh/homePage'
import { smartHomePage } from './zh/smartHomePage'
import { hero } from './zh/hero'
import { solutions } from './zh/solutions'
import { situations } from './zh/situations'
import { hubs } from './zh/hubs'
import { products } from './zh/products'
import { software } from './zh/software'
import { showroom } from './zh/showroom'
import { hardware } from './zh/hardware'
import { signage } from './zh/signage'
import { upcoming } from './zh/upcoming'
import { deliver } from './zh/deliver'
import { platform } from './zh/platform'
import { homes } from './zh/homes'
import { process } from './zh/process'
import { compatibility } from './zh/compatibility'
import { faq } from './zh/faq'
import { contact } from './zh/contact'
import { cta } from './zh/cta'
import { guides } from './zh/guides'
import { checklist } from './zh/checklist'
import { notFound } from './zh/notFound'
import { footer } from './zh/footer'
import { planner } from './zh/planner'
import { whatsapp } from './zh/whatsapp'
import { compare } from './zh/compare'
import { contactPage } from './zh/contactPage'
import { glossary } from './zh/glossary'

/**
 * All user-facing copy in Chinese, assembled from one file per block in
 * ./zh/ (named as the block). Each block is typed against Content, so a
 * missing or misspelt key fails the type check in that file. Edit the block
 * file, and the same block in ../en/ in the same change.
 */
export const zh: Content = {
  htmlLang: 'zh-Hans-SG',
  meta,
  a11y,
  nav,
  homePage,
  smartHomePage,
  hero,
  solutions,
  situations,
  hubs,
  products,
  software,
  showroom,
  hardware,
  signage,
  upcoming,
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
  compare,
  contactPage,
  glossary,
}
