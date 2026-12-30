import {
  ArrowRight,
  CalendarClock,
  ChevronDown,
  FlaskConical,
  Info,
  LayoutTemplate,
  MessageCircle,
  Network,
  Tablet,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import controlShot480 from '../../assets/photos/hero-panda-control-480.webp'
import controlShot800 from '../../assets/photos/hero-panda-control-800.webp'
import controlShot1200 from '../../assets/photos/hero-panda-control-1200.webp'
import controlShotZh480 from '../../assets/photos/hero-panda-control-zh-480.webp'
import controlShotZh800 from '../../assets/photos/hero-panda-control-zh-800.webp'
import controlShotZh1200 from '../../assets/photos/hero-panda-control-zh-1200.webp'
import { FeatureCard } from '../FeatureCard'
import { Button, SectionHeading } from '../ui'
import { findGuide } from '../../content/guides'
import { enquiryHref } from '../../lib/whatsapp'
import { pageHref, useI18n } from '../../i18n/context'

/**
 * Panda Control (/room-control/): meeting room AV control, plus the meeting
 * room package (control + Panda Signage door panels and screens). Same shape
 * as the signage page. Indicative starting prices per room.
 */

const ICONS: Record<string, LucideIcon> = {
  tablet: Tablet,
  designer: LayoutTemplate,
  scenes: Workflow,
  schedule: CalendarClock,
  test: FlaskConical,
  local: Network,
}

/** The two capabilities shown as wider lead cards. */
const FEATURED = new Set(['tablet', 'designer'])

const PACKAGE_LINKS: Record<string, string> = { control: '', panels: 'signage/', signage: 'signage/' }

const CONTROL_GUIDES = [
  'meeting-room-control-system-cost-singapore',
  'check-meeting-room-equipment-before-control-system',
  'av-control-meeting-rooms-hotels-singapore',
  'meeting-room-booking-panels-what-to-check',
  'led-video-wall-installation-singapore',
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

export function ControlPage() {
  const { t, lang } = useI18n()
  const c = t.control
  const enquireHref = enquiryHref(c.enquireAll)
  const guides = CONTROL_GUIDES.map((slug) => findGuide(lang, `guides/${slug}/`)).filter(
    (guide): guide is NonNullable<typeof guide> => Boolean(guide),
  )

  return (
    <>
      <section className="relative border-b border-ink-950/12 bg-paper text-ink-950">
        <div className="border-b border-ink-950/12">
          <div className="shell py-3">
            <p className="eyebrow">{c.eyebrow}</p>
          </div>
        </div>
        <div className="shell pt-9 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div>
              <h1 className="title-display max-w-4xl text-ink-950">{c.title}</h1>
              <p className="text-lead mt-5 max-w-2xl text-ink-700">{c.lead}</p>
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
                  {c.enquire}
                </Button>
                <Button as="a" href="#capabilities" variant="secondary" size="lg" className="w-full sm:w-auto">
                  {c.groupsTitle}
                </Button>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-xl overflow-hidden rounded-card border border-ink-950/12 bg-paper-alt lg:max-w-none">
              <img
                src={lang === 'zh' ? controlShotZh800 : controlShot800}
                srcSet={
                  lang === 'zh'
                    ? `${controlShotZh480} 480w, ${controlShotZh800} 800w, ${controlShotZh1200} 1200w`
                    : `${controlShot480} 480w, ${controlShot800} 800w, ${controlShot1200} 1200w`
                }
                sizes="(min-width: 1024px) 44vw, 100vw"
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="async"
                alt={
                  lang === 'zh'
                    ? 'Panda Control 平板界面截图（示例数据）：活动厅首页有开场、结束、茶歇三个一键场景，左侧可切到画面、LED、灯光、声音和摄像机'
                    : 'Screenshot of the Panda Control tablet with sample data: a function hall home page with one-tap Start event, End event and Break, and tabs for video, LED, lighting, audio and camera'
                }
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="border-t border-ink-950/10 bg-surface px-4 py-2 text-[0.75rem] font-medium text-ink-500">
                {t.products.sampleScreen}
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 border-t border-ink-950/10 pt-6 lg:mt-12">
            <h2 className="text-[0.8125rem] font-semibold text-ink-600">{c.whoTitle}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.audiences.map((name) => (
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

      <section id="capabilities" className="band scroll-mt-20">
        <div className="shell">
          <SectionHeading eyebrow={c.sectionEyebrows.capabilities} title={c.groupsTitle} />
          <ul className="reveal-group mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2">
            {c.groups.filter((group) => FEATURED.has(group.id)).map((group) => (
              <FeatureCard
                key={group.id}
                icon={ICONS[group.id] ?? Tablet}
                title={group.title}
                body={group.body}
                items={group.items}
              />
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.groups.filter((group) => !FEATURED.has(group.id)).map((group) => {
              const Icon = ICONS[group.id] ?? Tablet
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

      <section id="devices" className="band scroll-mt-20 border-t border-ink-200/70 bg-paper-alt">
        <div className="shell">
          <SectionHeading eyebrow={c.sectionEyebrows.devices} title={c.devicesTitle} />
          <p className="text-lead mt-5 max-w-3xl text-ink-600">{c.devicesLead}</p>
          <ul className="mt-10 gap-4 sm:columns-2 lg:columns-3">
            {c.devices.map((group) => (
              <li key={group.id} className="card mb-4 break-inside-avoid p-6">
                <h3 className="title-card text-ink-950">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2 border-t border-ink-950/10 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[6px] border border-ink-950/10 bg-paper-alt px-2.5 py-1.5 text-[0.8125rem] leading-snug text-ink-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-2 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ink-600">
            <Info size={16} className="mt-0.5 shrink-0 text-ink-500" aria-hidden="true" />
            {c.devicesNote}
          </p>
        </div>
      </section>

      <section id="meeting-room" className="band scroll-mt-20 border-t border-ink-200/70">
        <div className="shell">
          <SectionHeading eyebrow={c.sectionEyebrows.package} title={c.packageTitle} />
          <p className="text-lead mt-5 max-w-3xl text-ink-600">{c.packageLead}</p>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {c.packageItems.map((item, i) => {
              const to = PACKAGE_LINKS[item.id]
              return (
                <li key={item.id} className="card flex flex-col p-6">
                  <span className="numeral text-sm font-semibold text-ember-500">{numeral(i)}</span>
                  <h3 className="mt-2 title-card text-ink-950">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
                  {to ? (
                    <a href={pageHref(lang, to)} className="link-more mt-auto pt-4">
                      {t.signage.navLabel}
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                </li>
              )
            })}
          </ol>

          <h2 className="mt-14 title-group text-ink-950 lg:mt-16">{c.compareTitle}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {c.compare.map((item) => (
              <li key={item.title} className="border-t border-ink-200 pt-5">
                <h3 className="title-card text-ink-950">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell">
          <SectionHeading eyebrow={c.sectionEyebrows.process} title={c.processTitle} />
          <ol className="mt-10 grid gap-x-6 gap-y-6 lg:mt-14 lg:grid-cols-5">
            {c.steps.map((step, i) => (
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
          <h2 className="title-section text-ink-950">{c.priceTitle}</h2>
          <ul className="mt-8 grid gap-4 lg:grid-cols-3">
            {c.prices.map((item, i) => {
              const featured = i === c.prices.length - 1
              return (
                <li
                  key={item.title}
                  className={`flex flex-col rounded-panel p-6 sm:p-7 ${
                    featured ? 'art-card text-paper shadow-soft' : 'card'
                  }`}
                >
                  <h3 className={`text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] ${featured ? 'text-paper' : 'text-ink-950'}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2 text-[0.9375rem] leading-relaxed ${featured ? 'text-ink-200' : 'text-ink-600'}`}>{item.body}</p>
                  <p className={`mt-auto border-t pt-5 ${featured ? 'border-paper/15' : 'border-ink-950/10'}`}>
                    <span className={`block text-[0.75rem] font-medium ${featured ? 'text-paper/75' : 'text-ink-500'}`}>
                      {c.priceLabel}
                    </span>
                    <span className={`price-figure mt-1.5 block ${featured ? 'text-paper' : 'text-ink-950'}`}>
                      {c.priceFrom.replaceAll('{amount}', `S$${item.priceSgd.toLocaleString('en-SG')}`)}
                    </span>
                  </p>
                </li>
              )
            })}
          </ul>
          <p className="mt-5 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ink-600">
            <Info size={16} className="mt-0.5 shrink-0 text-ink-500" aria-hidden="true" />
            {c.priceBody}
          </p>
          <div className="mt-10 flex flex-col gap-6 rounded-panel border border-ink-950/12 bg-surface p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="title-section text-ink-950">{c.pilotTitle}</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{c.pilotBody}</p>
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
              {c.enquire}
            </Button>
          </div>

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
            {c.finePrint.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="title-section text-ink-950">{c.faqTitle}</h2>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {c.faq.map((item) => (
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
