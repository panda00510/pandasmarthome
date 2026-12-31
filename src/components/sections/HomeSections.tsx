import { ArrowRight, ChevronDown, MessageCircle, Monitor, Play, SlidersHorizontal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { findGuide } from '../../content/guides'
import { Button, SectionHeading } from '../ui'
import { homeFaqItems } from '../../content/faqGroups'
import { pageHref, useI18n } from '../../i18n/context'
import { HOME_TYPE_PAGES } from '../../lib/homes'

/** One guide per line of work: meeting room control, WhatsApp booking, smart home. */
const HOME_GUIDE_SLUGS = [
  'meeting-room-control-system-cost-singapore',
  'whatsapp-booking-system-small-shop-singapore',
  'renovation-smart-home-prep',
] as const

type ServiceRow = {
  key: string
  href: string
  icon: LucideIcon
  badge: string
  title: string
  lead: string
  chips: string[]
  price: string
  priceNote: string
  cta: string
  /** The product page's own demo, for systems whose demo is not on the home page. */
  tryHref?: string
}

function formatFromPrice(template: string, amountSgd: number) {
  return template.replaceAll('{amount}', `S$${amountSgd.toLocaleString('en-SG')}`)
}

/**
 * Commercial services first as a transparent ledger (Panda Control, Panda
 * Signage, WhatsApp AI booking) with confirmed starting prices from each
 * page's content, followed by Panda Smart Home and its process summary.
 */
export function SystemsSection() {
  const { t, lang } = useI18n()
  const s = t.homePage.systems
  const rows: ServiceRow[] = [
    {
      key: 'control',
      href: pageHref(lang, 'room-control/'),
      icon: SlidersHorizontal,
      badge: s.controlBadge,
      title: t.control.homeTitle,
      lead: t.control.homeLead,
      chips: t.control.groups.slice(0, 3).map((g) => g.title),
      price: formatFromPrice(t.control.priceFrom, t.control.prices[0].priceSgd),
      priceNote: t.control.priceLabel,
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
      price: formatFromPrice(t.signage.priceFrom, t.signage.prices[0].priceSgd),
      priceNote: t.signage.priceLabel,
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
      price: formatFromPrice(t.software.priceFrom, t.software.packages[0].priceSgd),
      priceNote: t.software.priceLabel,
      cta: t.software.homeCta,
      tryHref: `${pageHref(lang, 'ai-booking/')}#ai-booking-demo`,
    },
  ]

  return (
    <section id="systems" className="band border-t border-ink-950/10">
      <div className="shell">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} />

        {/* Commercial service ledger: one clear row per system with real indicative pricing */}
        <div data-reveal className="mt-8 overflow-hidden rounded-card border border-ink-950/12 bg-surface lg:mt-10">
          <ul className="divide-y divide-ink-950/10">
            {rows.map((row) => {
              const Icon = row.icon
              return (
                <li
                  key={row.key}
                  className="group relative grid gap-4 p-5 transition-colors hover:bg-paper-alt/65 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_14rem] lg:items-center lg:gap-8 lg:px-7 lg:py-6"
                >
                    <div className="flex items-start gap-3.5">
                      <span className="icon-tile mt-0.5 h-9! w-9! shrink-0">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="text-[0.75rem] font-medium text-ink-500">{row.badge}</span>
                        <h3 className="title-group mt-0.5 text-ink-950 transition-colors group-hover:text-brand">
                          {/* The whole row opens the page; only the try link sits above it. */}
                          <a href={row.href} className="after:absolute after:inset-0 after:content-['']">
                            {row.title}
                          </a>
                        </h3>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[0.9375rem] leading-relaxed text-ink-600">{row.lead}</p>
                      <ul className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                        {row.chips.map((chip) => (
                          <li
                            key={chip}
                            className="rounded-[4px] border border-ink-950/10 bg-paper-alt px-2 py-0.5 text-[0.75rem] font-medium text-ink-700"
                          >
                            {chip}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-ink-950/8 pt-3.5 lg:flex-col lg:items-end lg:justify-center lg:border-t-0 lg:pt-0 lg:text-right">
                      <div className="min-w-0">
                        <p className="text-[0.6875rem] font-medium text-ink-500">{row.priceNote}</p>
                        <p className="price-figure mt-0.5 text-[1.125rem] leading-tight whitespace-nowrap text-ink-950">{row.price}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 lg:flex-col lg:items-end lg:gap-1.5">
                        {row.tryHref ? (
                          <a
                            href={row.tryHref}
                            className="relative z-10 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand/30 bg-brand/5 px-3 text-[0.8125rem] font-semibold whitespace-nowrap text-brand transition-colors hover:border-brand hover:bg-brand/10"
                          >
                            <Play size={12} aria-hidden="true" />
                            {s.tryCta}
                            <span className="sr-only">: {row.title}</span>
                          </a>
                        ) : null}
                        <span className="link-more min-h-0 shrink-0 text-[0.8125rem] whitespace-nowrap" aria-hidden="true">
                          {row.cta}
                          <ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                </li>
              )
            })}
          </ul>
          {/* The two smaller services, one line: building a small system, and looking after what exists. */}
          <div className="flex flex-col gap-x-6 border-t border-ink-950/10 bg-paper-alt/60 px-5 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:px-6 lg:px-7">
            <p className="hidden text-[0.8125rem] font-medium text-ink-500 sm:block">{s.alsoLabel}</p>
            <a href={pageHref(lang, 'website-maintenance/')} className="link-more min-h-11 text-[0.875rem]">
              {`${t.maintenance.navLabel}${lang === 'zh' ? '，' : ', '}${formatFromPrice(t.maintenance.priceFrom, t.maintenance.prices[0].priceSgd).replace(/^From/, 'from')}`}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a href={pageHref(lang, 'custom-systems/')} className="link-more min-h-11 text-[0.875rem]">
              {s.alsoCustom}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Panda Smart Home */}
        <article
          data-reveal
          className="mt-5 grid overflow-hidden rounded-card border border-ink-950/12 bg-surface lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.95fr)]"
        >
          <div className="p-6 sm:p-8">
            <p className="eyebrow">{s.smartHomeBadge}</p>
            <h3 className="title-section mt-2 text-ink-950">{s.smartHomeTitle}</h3>
            <p className="mt-2.5 max-w-[60ch] text-[0.9375rem] leading-relaxed text-ink-600">{s.smartHomeLead}</p>
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {t.homes.items.map((item) => (
                <li key={item.id} className="flex">
                  <a
                    href={pageHref(lang, HOME_TYPE_PAGES[item.id] ?? 'homes/')}
                    className="inline-flex min-h-10 w-full items-center rounded-[6px] border border-ink-950/12 bg-paper-alt px-3 py-1.5 text-[0.8125rem] leading-snug font-medium text-ink-800 transition-colors hover:border-ink-950/30 hover:text-brand sm:min-h-9 sm:w-auto sm:whitespace-nowrap"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center gap-2.5 border-t border-ink-950/10 bg-paper-alt/60 p-6 sm:p-8 lg:border-t-0 lg:border-l">
            <Button as="a" href={pageHref(lang, 'smart-home/')} variant="primary" size="md" className="w-full">
              {s.smartHomeCta}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button as="a" href={`${pageHref(lang, 'smart-home/')}#smart-home-demo`} variant="secondary" size="md" className="w-full">
              <Play size={14} aria-hidden="true" className="text-brand" />
              {s.showroomCta}
            </Button>
          </div>

          {/* The five step names only; the steps themselves are on /how-it-works/. */}
          <div className="flex flex-col gap-3 border-t border-ink-950/10 px-6 py-4 sm:px-8 lg:col-span-2 lg:flex-row lg:items-center lg:gap-6">
            <p className="shrink-0 text-[0.75rem] font-semibold text-ink-500">
              {t.process.eyebrow}
            </p>
            <ol className="grid flex-1 gap-x-4 gap-y-1.5 text-[0.875rem] text-ink-700 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-y-1">
              {t.process.steps.map((step, i) => (
                <li key={step.title} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" aria-hidden="true" />
                  <span>{step.title}</span>
                  {i < t.process.steps.length - 1 ? (
                    <span className="hidden text-ink-300 lg:inline" aria-hidden="true">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
            <a href={pageHref(lang, 'how-it-works/')} className="link-more min-h-10 shrink-0 text-[0.8125rem] hover:text-ink-950 lg:min-h-0">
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
    <section id="faq" className="band border-t border-ink-950/10 bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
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
          <div className="divide-y divide-ink-950/10 overflow-hidden rounded-card border border-ink-950/12 bg-surface">
            {homeFaqItems(t).map((item) => (
              <details key={item.q} className="group transition-colors open:bg-paper-alt/50">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[0.98rem] leading-snug font-semibold text-ink-950 transition-colors group-hover:text-brand">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-ink-400 transition-transform duration-200 group-hover:text-ink-800 group-open:rotate-180 group-open:text-brand"
                  />
                </summary>
                <p className="px-5 pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600 sm:pr-14">{item.a}</p>
              </details>
            ))}
          </div>

          <a href={pageHref(lang, 'faq/')} className="link-more mt-3 hover:text-ink-950 lg:hidden">
            {t.faq.all}
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          {guides.length ? (
            <div id="guides" className="mt-6 scroll-mt-24 rounded-card border border-ink-950/12 bg-paper-alt/65 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[0.8125rem] font-semibold text-ink-700">
                  {f.guidesTitle}
                </h3>
                <a href={pageHref(lang, 'guides/')} className="link-more min-h-0 text-[0.8125rem] hover:text-ink-950">
                  {t.guides.all}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-3.5 divide-y divide-ink-950/10 border-t border-ink-950/10">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <a
                      href={pageHref(lang, guide.path)}
                      className="group flex min-h-11 items-center justify-between gap-4 py-3 text-[0.9375rem] leading-snug font-medium text-ink-900 transition-colors hover:text-brand"
                    >
                      <span>{guide.heading}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-ink-400 transition-transform motion-safe:group-hover:translate-x-1 group-hover:text-brand motion-reduce:transition-none"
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
