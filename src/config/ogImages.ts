/**
 * Per-page social cards (og:image / twitter:image).
 *
 * One table drives both sides: `npm run og` (scripts/make-og.mjs) renders each
 * card to public/og/<key>-<lang>.png, and the prerender and <Seo> point each
 * page at its card through `ogImageFor`. A page is matched by the first
 * segment of its path, so /solutions/smart-lighting/ shares the Solutions card.
 * Guides are the exception: each has its own card, public/og/guides/<slug>-<lang>.jpg,
 * whose headline make-og.mjs reads from the guide's Markdown front matter
 * (`heading`, else `title`) — callers pass the same heading for the alt text.
 * Anything unmatched — and the English homepage — falls back to the default
 * /og-image.png.
 *
 * Self-contained on purpose: make-og.mjs imports this file directly with
 * Node's type stripping, so it must not import anything else.
 *
 * The PNGs are generated on a Mac and committed (PingFang SC for Chinese);
 * CI never renders them. Edit a card here, run `npm run og`, check the image,
 * commit it.
 */

export type OgCard = {
  /** Small grey line above the headline. */
  eyebrow: string
  /** One or two headline lines; the second is drawn in bamboo green. */
  lines: string[]
  /** One or two subtitle lines. */
  sub: string[]
  /** og:image:alt. Omitted = the site-wide alt from the copy. */
  alt?: string
}

type Key =
  | 'home'
  | 'smart-home'
  | 'solutions'
  | 'homes'
  | 'signage'
  | 'room-control'
  | 'ai-booking'
  | 'website-maintenance'
  | 'showroom'
  | 'guides'
  | 'how-it-works'

export const OG_CARDS: Record<Key, { en?: OgCard; zh?: OgCard }> = {
  // English home keeps the hand-authored public/og-image.svg.
  home: {
    zh: {
      eyebrow: '会议室中控 · 信息屏 · AI 客服',
      lines: ['新加坡会议室中控、', '信息屏与 AI 客服。'],
      sub: ['为中小企业而做，不用请编程师。', '也为组屋、BTO 和公寓做本地智能家居。'],
      alt: 'Panda 智能 — 新加坡会议室中控、信息屏与 WhatsApp AI 客服',
    },
  },
  'smart-home': {
    en: {
      eyebrow: 'PANDA SMART HOME',
      lines: ['A home that answers', 'to you, not the cloud.'],
      sub: ['Local-first smart home design and installation', 'for HDB, condo and landed homes in Singapore.'],
      alt: 'Panda Smart Home — open local smart home solutions in Singapore',
    },
    zh: {
      eyebrow: 'PANDA 智能家居',
      lines: ['真正听你的家，', '而不是听云端的。'],
      sub: ['不同品牌的灯光、空调、窗帘、门锁与摄像头，', '在一套属于你的本地系统上协同运作。'],
      alt: 'Panda 智能家居 — 新加坡开放式本地智能家居方案',
    },
  },
  solutions: {
    en: {
      eyebrow: 'SOLUTIONS',
      lines: ['What we design', 'and install'],
      sub: ['Lighting, aircon, curtains, locks, controls', 'and energy monitoring for Singapore homes.'],
      alt: 'Panda Smart Home — smart home solutions in Singapore',
    },
    zh: {
      eyebrow: '解决方案',
      lines: ['我们设计与', '安装的内容'],
      sub: ['智能灯光、空调控制、电动窗帘、门锁与安防、', '家居控制和用电监测。'],
      alt: 'Panda智能家居 — 新加坡智能家居解决方案',
    },
  },
  homes: {
    en: {
      eyebrow: 'YOUR HOME',
      lines: ['Smart home by', 'home type'],
      sub: ['Planning for BTO flats, HDB resale, condos', 'and landed houses in Singapore.'],
      alt: 'Panda Smart Home — smart home planning for HDB, BTO, condo and landed homes',
    },
    zh: {
      eyebrow: '住宅类型',
      lines: ['按住宅类型', '规划智能家居'],
      sub: ['BTO 组屋、转售和老房子、公寓与有地住宅。'],
      alt: 'Panda智能家居 — 按住宅类型规划智能家居',
    },
  },
  signage: {
    en: {
      eyebrow: 'PANDA SIGNAGE',
      lines: ['Screens for shops,', 'schools and lobbies'],
      sub: ['Menu boards, notices, welcome screens', 'and meeting room panels. Self-hosted.'],
      alt: 'Panda Signage — digital signage for shops, schools, lobbies and meeting rooms in Singapore',
    },
    zh: {
      eyebrow: 'PANDA SIGNAGE 信息屏系统',
      lines: ['门店、学校、大堂的', '信息屏系统'],
      sub: ['菜单屏、通知屏、欢迎屏和会议室门牌，', '部署在你自己的服务器，断网可播。'],
      alt: 'Panda Signage — 新加坡门店、学校、大堂和会议室的信息屏系统',
    },
  },
  'room-control': {
    en: {
      eyebrow: 'PANDA CONTROL',
      lines: ['Meeting room control', 'without a programmer'],
      sub: ['One tablet per room, set up in a browser.', 'From S$1,200 per room in Singapore.'],
      alt: 'Panda Control — meeting room AV control in Singapore',
    },
    zh: {
      eyebrow: 'PANDA CONTROL 会议室中控',
      lines: ['会议室中控，', '不用请编程师'],
      sub: ['一块平板管好整间会议室，在浏览器里配置。', '每间 S$1,200 起，系统跑在现场。'],
      alt: 'Panda Control — 新加坡会议室中控',
    },
  },
  'ai-booking': {
    en: {
      eyebrow: 'WHATSAPP AI BOOKING',
      lines: ['Bookings on WhatsApp,', 'answered for you'],
      sub: ['Answers from your own FAQ and sends reminders.', 'Set up for you, from S$99 a month.'],
      alt: 'Panda Smart — WhatsApp AI booking and replies for Singapore shops',
    },
    zh: {
      eyebrow: 'WHATSAPP AI 客服',
      lines: ['在 WhatsApp 上', '接预约、回顾客'],
      sub: ['只按你自己的常见问题回答，还会发提醒。', '我们帮你设置好，每月 S$99 起。'],
      alt: 'Panda 智能 — 新加坡店铺的 WhatsApp AI 客服与预约',
    },
  },
  'website-maintenance': {
    en: {
      eyebrow: 'WEBSITE AND SYSTEM MAINTENANCE',
      lines: ['Someone to look after', 'your website'],
      sub: ['Updates, backups, checks and repairs.', 'From S$80 a month. The first check is free.'],
      alt: 'Panda Smart — website and small system maintenance in Singapore',
    },
    zh: {
      eyebrow: '网站与系统维护',
      lines: ['你的网站，', '有人帮你看着'],
      sub: ['更新、备份、检查和维修，别人做的也能接。', '每月 S$80 起，首次检查免费。'],
      alt: 'Panda 智能 — 新加坡网站与小型系统维护',
    },
  },
  showroom: {
    // The showroom is a separate build with one index.html that carries the
    // English card. Crawlers do not run JS, so the Chinese card is used by a
    // second page, /showroom/zh/, written by showroom/tools/zhPage.js.
    en: {
      eyebrow: '3D SHOWROOM',
      lines: ['Walk through a', 'smart HDB flat'],
      sub: ['Interactive 3-, 4- and 5-room layouts.', 'Try lights, curtains, aircon and locks.'],
      alt: 'Panda Smart Home — interactive 3D smart home showroom',
    },
    zh: {
      eyebrow: '3D 样板间',
      lines: ['走进一套', '智能组屋'],
      sub: ['三房、四房、五房户型互动切换，', '体验灯光、窗帘、空调与门锁。'],
      alt: 'Panda智能家居 — 互动 3D 智能家居样板间',
    },
  },
  guides: {
    en: {
      eyebrow: 'GUIDES',
      lines: ['Straight answers', 'before you buy'],
      sub: ['Practical smart home guides for HDB, condo', 'and landed homes in Singapore.'],
      alt: 'Panda Smart — smart home and hardware guides in Singapore',
    },
    zh: {
      eyebrow: '指南',
      lines: ['新加坡', '智能家居指南'],
      sub: ['布线、本地控制、设备选择与规划，', '面向 HDB、公寓和有地住宅。'],
      alt: 'Panda 智能 — 新加坡智能家居与硬件指南',
    },
  },
  'how-it-works': {
    en: {
      eyebrow: 'HOW IT WORKS',
      lines: ['First conversation', 'to handover'],
      sub: ['A written plan before any device is bought.', 'Five steps, from survey to support.'],
      alt: 'Panda Smart — how we work, from first conversation to handover',
    },
    zh: {
      eyebrow: '服务流程',
      lines: ['从第一次沟通', '到正式交付'],
      sub: ['任何设备下单之前都有书面方案。', '从沟通、勘查到安装、交付和支持。'],
      alt: 'Panda 智能 — 从第一次沟通到正式交付的服务流程',
    },
  },
}

/** Eyebrow on every per-guide card. */
export const GUIDE_EYEBROW = { en: 'GUIDE', zh: '指南' }

/** Root-relative path of the card PNG for a key and language. */
export const ogImagePath = (key: string, lang: 'en' | 'zh') => `/og/${key}-${lang}.png`

/** Root-relative path of a guide's own card (JPEG; see make-og.mjs). */
export const guideImagePath = (slug: string, lang: 'en' | 'zh') => `/og/guides/${slug}-${lang}.jpg`

/**
 * The card for a page, or null to use the default /og-image.png. For a guide
 * (guides/<slug>/) pass its visible heading to get the guide's own card.
 */
export function ogImageFor(lang: 'en' | 'zh', path: string, guideHeading?: string): { src: string; alt?: string } | null {
  const slug = /^guides\/([a-z0-9-]+)\/$/.exec(path)?.[1]
  if (slug && guideHeading) {
    return {
      src: guideImagePath(slug, lang),
      alt: `${lang === 'zh' ? 'Panda 智能' : 'Panda Smart'} — ${guideHeading}`,
    }
  }
  const key = (path.split('/')[0] || 'home') as Key
  const card = OG_CARDS[key]?.[lang]
  return card ? { src: ogImagePath(key, lang), alt: card.alt } : null
}
