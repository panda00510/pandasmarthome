import {
  ArrowRight,
  Building2,
  GraduationCap,
  Hotel,
  Network,
  Stethoscope,
  Store,
  ChevronDown,
  FileStack,
  HardDriveDownload,
  Info,
  Languages,
  LayoutTemplate,
  MessageCircle,
  Monitor,
  Megaphone,
  Server,
  DoorOpen,
  WifiOff,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import signage480 from '../../assets/photos/hero-signage-480.webp'
import signage800 from '../../assets/photos/hero-signage-800.webp'
import signage1200 from '../../assets/photos/hero-signage-1200.webp'
import signageZh480 from '../../assets/photos/hero-signage-zh-480.webp'
import signageZh800 from '../../assets/photos/hero-signage-zh-800.webp'
import signageZh1200 from '../../assets/photos/hero-signage-zh-1200.webp'
import { FeatureCard } from '../FeatureCard'
import { Button, SectionHeading } from '../ui'
import { findGuide } from '../../content/guides'
import { enquiryHref } from '../../lib/whatsapp'
import { pageHref, useI18n } from '../../i18n/context'

const USE_ICONS: Record<string, LucideIcon> = {
  retail: Store,
  school: GraduationCap,
  clinic: Stethoscope,
  lobby: Hotel,
  office: Building2,
  chain: Network,
}

/**
 * Panda Signage: information screens and meeting room door panels. Same
 * shape as the Panda Control page; no client list.
 */

const ICONS: Record<string, LucideIcon> = {
  sites: Building2,
  media: FileStack,
  layout: LayoutTemplate,
  rooms: DoorOpen,
  frontdesk: Megaphone,
  offline: WifiOff,
  updates: HardDriveDownload,
  language: Languages,
  screens: Monitor,
  hosting: Server,
}

const RELATED: Record<string, string> = {
  control: 'room-control/',
  software: 'ai-booking/',
  home: 'solutions/',
}

/** The two capabilities shown as wider lead cards. */
const FEATURED = ['sites', 'rooms']

/** What it costs, player hardware, room control, LED video walls, plus the small-site signage guide. */
const SIGNAGE_GUIDES = [
  'digital-signage-cost-singapore',
  'android-signage-rk3568-boards-tablets',
  'meeting-room-booking-panels-what-to-check',
  'led-video-wall-installation-singapore',
  'digital-signage-small-office-shop-singapore',
] as const

const numeral = (i: number) => String(i + 1).padStart(2, '0')

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-[6px] border border-ink-950/10 bg-paper-alt px-2.5 py-1 text-[0.8125rem] font-medium text-ink-700"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export function SignagePage() {
  const { t, lang } = useI18n()
  const s = t.signage
  const enquireHref = enquiryHref(s.enquireAll)
  const guides = SIGNAGE_GUIDES.map((slug) => findGuide(lang, `guides/${slug}/`)).filter(
    (guide): guide is NonNullable<typeof guide> => Boolean(guide),
  )

  return (
    <>
      <section className="relative border-b border-ink-950/12 bg-paper text-ink-950">
        <div className="border-b border-ink-950/12">
          <div className="shell py-3">
            <p className="eyebrow">{s.eyebrow}</p>
          </div>
        </div>
        <div className="shell pt-9 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div>
              <h1 className="title-display max-w-4xl text-ink-950">
                {s.title}
              </h1>
              <p className="text-lead mt-5 max-w-2xl text-ink-700">
                {s.lead}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-8">
                <Button
                  as="a"
                  href={enquireHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  {s.enquire}
                </Button>
                <Button as="a" href="#capabilities" variant="secondary" size="lg" className="w-full sm:w-auto">
                  {s.groupsTitle}
                </Button>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-card border border-ink-950/12 bg-paper-alt lg:max-w-none">
              <img
                src={lang === 'zh' ? signageZh800 : signage800}
                srcSet={
                  lang === 'zh'
                    ? `${signageZh480} 480w, ${signageZh800} 800w, ${signageZh1200} 1200w`
                    : `${signage480} 480w, ${signage800} 800w, ${signage1200} 1200w`
                }
                sizes="(min-width: 1024px) 44vw, 100vw"
                width={1200}
                height={900}
                fetchPriority="high"
                decoding="async"
                alt={
                  lang === 'zh'
                    ? 'Panda Signage 网页播放器的真实画面（示例数据）：咖啡店菜单屏，右下是会议室门牌'
                    : 'Real screens from the Panda Signage web player with sample data: a coffee shop menu board, with a meeting room door sign at the lower right'
                }
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="border-t border-ink-950/10 bg-surface px-4 py-2 text-[0.75rem] font-medium text-ink-500">
                {t.products.sampleScreen}
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 border-t border-ink-950/10 pt-6 lg:mt-12">
            <h2 className="text-[0.8125rem] font-semibold text-ink-600">{s.whoTitle}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.audiences.map((name) => (
                <li
                  key={name}
                  className="rounded-[6px] border border-ink-950/12 bg-surface px-3 py-1.5 text-[0.8125rem] font-medium text-ink-800"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="uses" className="band scroll-mt-20 border-b border-ink-200/70">
        <div className="shell">
          <SectionHeading eyebrow={s.sectionEyebrows.useCases} title={s.useCasesTitle} />
          <p className="text-lead mt-5 max-w-3xl text-ink-600">{s.useCasesLead}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {s.useCases.map((use) => {
              const Icon = USE_ICONS[use.id] ?? Monitor
              return (
                <li key={use.id} className="card flex flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="title-card text-ink-950">{use.title}</h3>
                  </div>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{use.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {use.uses.map((item) => (
                      <li
                        key={item}
                        className="rounded-[6px] border border-ink-950/10 bg-paper-alt px-2.5 py-1 text-[0.8125rem] text-ink-700"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="capabilities" className="band scroll-mt-20">
        <div className="shell">
          <SectionHeading eyebrow={s.sectionEyebrows.capabilities} title={s.groupsTitle} />
          <ul className="reveal-group mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2">
            {s.groups.filter((group) => FEATURED.includes(group.id)).map((group) => (
              <FeatureCard
                key={group.id}
                icon={ICONS[group.id] ?? Monitor}
                title={group.title}
                body={group.body}
                items={group.items}
              />
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.groups.filter((group) => !FEATURED.includes(group.id)).map((group) => {
              const Icon = ICONS[group.id] ?? Monitor
              return (
                <li key={group.id} className="card flex flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3 sm:block">
                    <span className="icon-tile shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950 sm:mt-5">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{group.body}</p>
                  <Chips items={group.items} />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70 bg-paper-alt">
        <div className="shell">
          <SectionHeading eyebrow={s.sectionEyebrows.setup} title={s.setupTitle} />
          <ul className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
            {s.setup.map((card) => {
              const Icon = ICONS[card.id] ?? Server
              return (
                <li key={card.id} className="card flex flex-col p-6 lg:p-8">
                  <span className="icon-tile">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[1.25rem] leading-snug font-semibold tracking-[-0.02em] text-ink-950">{card.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{card.body}</p>
                  <Chips items={card.items} />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="menus" className="band scroll-mt-20 border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div>
            <h2 className="title-section text-ink-950">{s.menus.title}</h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-600">{s.menus.lead}</p>
            <ul className="mt-5 space-y-2">
              {s.menus.guides.map((guide) => (
                <li key={guide.path}>
                  <a href={pageHref(lang, guide.path)} className="link-more">
                    {guide.label}
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {s.menus.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1.0625rem] leading-snug font-medium text-ink-900 transition-colors group-hover:text-bamboo-700">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={19}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell">
          <SectionHeading eyebrow={s.sectionEyebrows.process} title={s.processTitle} />
          <ol className="mt-10 grid gap-x-6 gap-y-6 lg:mt-14 lg:grid-cols-5">
            {s.steps.map((step, i) => (
              <li key={step.title} className="border-t border-ink-200 pt-5">
                <span className="numeral text-sm font-semibold text-bamboo-700">{numeral(i)}</span>
                <h3 className="mt-2 title-card text-ink-950">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-ink-200/70 bg-paper-alt">
        <div className="shell py-12 lg:py-20">
          <h2 className="title-section text-ink-950">
            {s.priceTitle}
          </h2>
          <ul className="mt-8 grid gap-4 lg:grid-cols-3">
            {s.prices.map((item) => (
              <li key={item.title} className="card flex flex-col p-6 sm:p-7">
                <h3 className="text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
                <p className="mt-auto border-t border-ink-950/10 pt-5">
                  <span className="block text-[0.75rem] font-medium text-ink-500">{s.priceLabel}</span>
                  <span className="price-figure mt-1.5 block text-ink-950">
                    {s.priceFrom.replaceAll('{amount}', `S$${item.priceSgd.toLocaleString('en-SG')}`)}
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <div className="card mt-4 flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-ink-600">
                <Info size={16} className="mt-1 shrink-0 text-ink-500" aria-hidden="true" />
                {s.priceBody}
              </p>
            </div>
            <Button
              as="a"
              href={enquireHref}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="w-full shrink-0 sm:w-auto"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {s.enquire}
            </Button>
          </div>

          <h2 className="mt-14 title-group text-ink-950 lg:mt-16">
            {s.relatedTitle}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {s.related.map((card) => (
              <li key={card.id} className="flex">
                <a href={pageHref(lang, RELATED[card.id] ?? '')} className="card group flex w-full flex-col p-6">
                  <span className="text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950">{card.title}</span>
                  <span className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{card.body}</span>
                  <span className="link-more mt-auto pt-4">
                    {card.cta}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {guides.length ? (
            <nav aria-label={t.guides.related} className="mt-14 lg:mt-16">
              <h2 className="title-group text-ink-950">{t.guides.related}</h2>
              <ul className="mt-4 divide-y divide-ink-200 border-y border-ink-200">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <a
                      href={pageHref(lang, guide.path)}
                      className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[1.02rem] font-medium text-ink-900 hover:text-bamboo-700"
                    >
                      {guide.heading}
                      <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-bamboo-700" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </section>

      <section className="border-t border-ink-200/70">
        <div className="shell py-8 lg:py-10">
          <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-ink-600">
            {s.finePrint.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="title-section text-ink-950">
            {s.faqTitle}
          </h2>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {s.faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1.0625rem] leading-snug font-medium text-ink-900 transition-colors group-hover:text-bamboo-700">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={19}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
