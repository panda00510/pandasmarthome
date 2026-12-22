import { ArrowRight, ArrowUpRight, Box, ChevronDown, MessageCircle, Monitor, SlidersHorizontal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { findGuide } from '../../content/guides'
import { Button, SectionHeading } from '../ui'
import { homeFaqItems } from '../../content/faqGroups'
import { pageHref, useI18n } from '../../i18n/context'
import { showroomHref } from '../../lib/showroom'
import { HOME_TYPE_PAGES } from '../../lib/homes'

/** One guide per line of work: meeting room control, WhatsApp booking, smart home. */
const HOME_GUIDE_SLUGS = [
  'av-control-meeting-rooms-hotels-singapore',
  'whatsapp-booking-system-small-shop-singapore',
  'renovation-smart-home-prep',
] as const

type BusinessCard = {
  key: string
  href: string
  icon: LucideIcon
  badge: string
  title: string
  lead: string
  chips: string[]
  cta: string
}

/**
 * What we set up: the three business lines first (Panda Control, Panda
 * Signage, WhatsApp AI booking), then Panda Smart Home (home types and the
 * five process steps).
 */
export function SystemsSection() {
  const { t, lang } = useI18n()
  const s = t.homePage.systems
  const cards: BusinessCard[] = [
    {
      key: 'control',
      href: pageHref(lang, 'room-control/'),
      icon: SlidersHorizontal,
      badge: s.controlBadge,
      title: t.control.homeTitle,
      lead: t.control.homeLead,
      chips: t.control.groups.slice(0, 3).map((g) => g.title),
      cta: t.control.homeCta,
    },
    {
      key: 'signage',
      href: pageHref(lang, 'signage/'),
      icon: Monitor,
      badge: s.signageBadge,
      title: t.signage.homeTitle,
      lead: t.signage.homeLead,
      chips: t.signage.groups.slice(0, 3).map((g) => g.title),
      cta: t.signage.homeCta,
    },
    {
      key: 'ai-booking',
      href: pageHref(lang, 'ai-booking/'),
      icon: MessageCircle,
      badge: s.softwareBadge,
      title: t.software.homeTitle,
      lead: t.software.homeLead,
      chips: t.software.packages.map((pkg) => pkg.title),
      cta: t.software.homeCta,
    },
  ]

  return (
    <section id="systems" className="band border-t border-ink-950/12 bg-paper-alt">
      <div className="shell">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} />

        {/* 01–03 · Meeting rooms, screens and customer messaging */}
        <ul className="reveal-group mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <li key={card.key} data-reveal className="flex">
                <a href={card.href} className="card group flex w-full flex-col p-6 sm:p-7">
                  <span className="flex items-center justify-between border-b border-ink-950/10 pb-4">
                    <span className="inline-flex items-center gap-2.5">
                      <span className="icon-tile h-9! w-9!">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="eyebrow">{card.badge}</span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-950"
                    />
                  </span>
                  <span className="title-group mt-5 block text-ink-950 transition-colors group-hover:text-brand">
                    {card.title}
                  </span>
                  <span className="mt-2.5 block text-sm leading-relaxed text-ink-600">{card.lead}</span>
                  <ul className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
                    {card.chips.map((chip) => (
                      <li key={chip} className="rounded-[2px] border border-ink-950/12 bg-paper px-2.5 py-1 text-xs font-medium text-ink-700">
                        {chip}
                      </li>
                    ))}
                  </ul>
                  <span className="link-more mt-auto min-h-0 pt-6 text-sm">
                    {card.cta}
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* 04 · Panda Smart Home */}
        <article
          data-reveal
          className="card mt-5 grid overflow-hidden lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
        >
          <div className="p-6 sm:p-8 lg:p-9">
            <p className="eyebrow">{s.smartHomeBadge}</p>
            <h3 className="title-section mt-3 text-ink-950">{s.smartHomeTitle}</h3>
            <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-700">{s.smartHomeLead}</p>
            {/* One link per home type page: the homepage's only body links to them. */}
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {t.homes.items.map((item) => (
                <li key={item.id} className="flex">
                  <a
                    href={pageHref(lang, HOME_TYPE_PAGES[item.id] ?? 'homes/')}
                    className="inline-flex min-h-11 w-full items-center rounded-[2px] border border-ink-950/15 bg-paper px-2.5 py-1.5 text-[0.8125rem] leading-snug font-medium text-ink-800 transition-colors hover:border-ink-950/40 hover:text-brand sm:min-h-9 sm:w-auto sm:whitespace-nowrap"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center gap-2.5 border-t border-ink-950/12 bg-paper p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-9">
            <Button as="a" href={pageHref(lang, 'smart-home/')} variant="primary" size="md" className="w-full">
              {s.smartHomeCta}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button as="a" href={showroomHref(lang)} variant="secondary" size="md" className="w-full">
              <Box size={15} aria-hidden="true" className="text-ember-500" />
              {s.showroomCta}
            </Button>
          </div>

          {/* The five step names only; the steps themselves are on /how-it-works/. */}
          <div className="flex flex-col gap-3 border-t border-ink-950/12 px-6 py-4 sm:px-8 lg:col-span-2 lg:flex-row lg:items-center lg:gap-6 lg:px-9">
            <p className="shrink-0 font-mono text-[0.6875rem] font-semibold tracking-[0.14em] text-ember-500 uppercase">
              {t.process.eyebrow}
            </p>
            <ol className="grid flex-1 gap-x-5 gap-y-1.5 text-sm text-ink-800 sm:grid-cols-2 lg:flex lg:flex-wrap lg:gap-y-1">
              {t.process.steps.map((step, i) => (
                <li key={step.title} className="flex items-baseline gap-2">
                  <span className="numeral text-[0.6875rem] font-semibold text-ember-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {step.title}
                </li>
              ))}
            </ol>
            <a href={pageHref(lang, 'how-it-works/')} className="link-more min-h-11 shrink-0 text-sm hover:text-ink-950 lg:min-h-0">
              {t.guides.learnMore}
              <span className="sr-only">: {t.process.title}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

/** FAQ accordion (same list as the homepage FAQPage JSON-LD) and three guides to read first. */
export function HomeFaqSection() {
  const { t, lang } = useI18n()
  const f = t.homePage.faq
  const guides = HOME_GUIDE_SLUGS.map((slug) => findGuide(lang, `guides/${slug}/`)).filter(
    (g): g is NonNullable<typeof g> => Boolean(g),
  )

  return (
    <section id="faq" className="band border-t border-ink-950/12 bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} lead={f.lead} shortOnPhone />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button as="a" href={pageHref(lang, 'contact/')} data-contact-dialog variant="primary" size="md" className="w-full sm:w-auto">
              {t.nav.cta}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <a href={pageHref(lang, 'faq/')} className="link-more hidden hover:text-ink-950 lg:inline-flex">
              {t.faq.all}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <div className="card divide-y divide-ink-950/12 overflow-hidden">
            {homeFaqItems(t).map((item) => (
              <details key={item.q} className="group transition-colors open:bg-paper/65">
                <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-[1.0625rem] leading-snug font-medium text-ink-950 transition-colors group-hover:text-brand">
                    {item.q}
                  </h3>
                  <span className="grid size-8 shrink-0 place-items-center rounded-[2px] border border-ink-950/15 bg-paper text-ink-700 transition-colors group-hover:border-ink-950/35 group-open:border-ink-950 group-open:bg-ink-950 group-open:text-paper">
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-open:rotate-180"
                    />
                  </span>
                </summary>
                <p className="px-5 pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600 sm:pr-14">{item.a}</p>
              </details>
            ))}
          </div>

          <a href={pageHref(lang, 'faq/')} className="link-more mt-2 hover:text-ink-950 lg:hidden">
            {t.faq.all}
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          {guides.length ? (
            <div id="guides" className="mt-6 scroll-mt-24 rounded-card border border-ink-950/15 bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-mono text-[0.71875rem] font-semibold tracking-[0.16em] text-ember-500 uppercase">
                  {f.guidesTitle}
                </h3>
                <a href={pageHref(lang, 'guides/')} className="link-more text-xs hover:text-ink-950">
                  {t.guides.all}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-3.5 divide-y divide-ink-950/10 border-t border-ink-950/12">
                {guides.map((guide, i) => (
                  <li key={guide.slug}>
                    <a
                      href={pageHref(lang, guide.path)}
                      className="group flex min-h-11 items-start justify-between gap-4 py-3 text-[0.9375rem] leading-snug font-medium text-ink-900 transition-colors hover:text-brand"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="numeral text-xs font-semibold text-ember-500">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{guide.heading}</span>
                      </span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-ink-400 transition-transform motion-safe:group-hover:translate-x-1 group-hover:text-brand motion-reduce:transition-none"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
