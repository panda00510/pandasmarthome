import {
  ArrowRight,
  AudioLines,
  BatteryCharging,
  Bot,
  Camera,
  ChevronDown,
  CloudSun,
  Info,
  Languages,
  ListOrdered,
  MessageCircle,
  Mic,
  MonitorSmartphone,
  Network,
  Radar,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ProductArt } from '../graphics/ProductFigures'
import { FeatureCard } from '../FeatureCard'
import { ProjectBrief } from '../ProjectBrief'
import { Button, PhotoTag, SectionHeading } from '../ui'
import { findGuide } from '../../content/guides'
import { enquiryHref } from '../../lib/whatsapp'
import { pageHref, useI18n } from '../../i18n/context'

/**
 * Custom ESP32 AI / IoT hardware. Prototypes and one-off builds; no client
 * list, no lead times, no prices. The only action is a WhatsApp message.
 */

const ICONS: Record<string, LucideIcon> = {
  voice: Mic,
  agent: Zap,
  offline: AudioLines,
  vision: Camera,
  companion: Bot,
  translate: Languages,
  portable: BatteryCharging,
  screen: MonitorSmartphone,
  sensor: Radar,
  integration: Network,
  local: CloudSun,
  shop: ListOrdered,
}

/** Capabilities shown as large picture cards, with the device drawing that matches each (the other nine fill a 3×3 grid). */
const FEATURED: Record<string, string> = { voice: 'voice', screen: 'panel', local: 'weather' }

const numeral = (i: number) => String(i + 1).padStart(2, '0')

const HARDWARE_GUIDES = [
  'esp32-s3-vs-esp32-p4-custom-hardware',
  'esp32-prototype-to-small-batch-hardware-handover',
  'home-assistant-mcp-ai-assistant',
  'esp32-ai-voice-assistant-what-it-can-do',
  'custom-esp32-device-or-off-the-shelf',
] as const

/** Three device drawings from the products page, layered on an architectural studio plate. */
function HeroDevices({ tag }: { tag: string }) {
  const { lang } = useI18n()
  return (
    <div aria-hidden="true" className="art-stage relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-panel border border-ink-950/14 p-5 shadow-soft">
      <div className="relative h-full w-full">
        <div className="absolute top-0 right-0 w-[68%] rotate-[1.2deg] rounded-card border border-ink-950/12 bg-surface p-2.5 shadow-soft">
          <div className="aspect-[7/5]">
            <ProductArt id="panel" lang={lang} />
          </div>
        </div>
        <div className="absolute bottom-[10%] left-0 w-[44%] -rotate-2 rounded-card border border-ink-950/12 bg-surface p-2.5 shadow-soft">
          <div className="aspect-[4/3]">
            <ProductArt id="voice" lang={lang} />
          </div>
        </div>
        <div className="absolute right-[2%] bottom-0 w-[50%] rounded-card border border-ink-950/12 bg-surface p-2 shadow-soft">
          <div className="aspect-[2/1]">
            <ProductArt id="pixel" lang={lang} />
          </div>
        </div>
      </div>
      <PhotoTag className="top-3! bottom-auto! left-3!">{tag}</PhotoTag>
    </div>
  )
}

export function HardwarePage() {
  const { t, lang } = useI18n()
  const h = t.hardware
  const enquireHref = enquiryHref(h.enquireAll)
  const guides = HARDWARE_GUIDES.map((slug) => findGuide(lang, `guides/${slug}/`)).filter(
    (guide): guide is NonNullable<typeof guide> => Boolean(guide),
  )

  return (
    <>
      {/* Daylight Architectural Monograph Hero, unified with Home and Products. */}
      <section className="relative border-b border-ink-950/12 bg-paper text-ink-950">
        <div className="border-b border-ink-950/12">
          <div className="shell py-3">
            <p className="eyebrow">{h.eyebrow}</p>
          </div>
        </div>
        <div className="shell pt-9 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
            <div>
              <h1 className="title-display max-w-4xl text-ink-950">
                {h.title}
              </h1>
              <p className="text-lead mt-5 max-w-2xl text-ink-700">
                {h.lead}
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
                  {h.enquire}
                </Button>
                <Button as="a" href="#capabilities" variant="secondary" size="lg" className="w-full sm:w-auto">
                  {h.groupsTitle}
                </Button>
              </div>
            </div>
            <div className="hidden sm:block">
              <HeroDevices tag={t.products.illustration} />
            </div>
          </div>

          <div className="mt-10 border-t border-ink-950/12 pt-6 lg:mt-12">
            <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-ember-500 uppercase">{h.whoTitle}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {h.audiences.map((name) => (
                <li key={name} className="rounded-[2px] border border-ink-950/14 bg-surface px-3 py-1.5 text-[0.8125rem] font-medium text-ink-800">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What we can build */}
      <section id="capabilities" className="band scroll-mt-20">
        <div className="shell">
          <SectionHeading eyebrow={h.sectionEyebrows.capabilities} title={h.groupsTitle} lead={h.groupsLead} />
          <ul className="reveal-group mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
            {h.groups.filter((group) => FEATURED[group.id]).map((group) => (
              <FeatureCard
                key={group.id}
                tag={t.products.illustration}
                title={group.title}
                body={group.body}
                items={group.items}
                art={
                  <div className="aspect-[4/3] w-full max-w-xs">
                    <ProductArt id={FEATURED[group.id]} lang={lang} />
                  </div>
                }
              />
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {h.groups.filter((group) => !FEATURED[group.id]).map((group) => {
              const Icon = ICONS[group.id] ?? Network
              return (
                <li key={group.id} className="card flex flex-col p-6 lg:p-7">
                  <span className="icon-tile">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{group.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-ink-50 px-3 py-1.5 text-[0.8125rem] font-medium text-ink-700 ring-1 ring-ink-200"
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

      {/* Levels of custom */}
      <section className="band border-t border-ink-200/70 bg-paper-alt">
        <div className="shell">
          <SectionHeading eyebrow={h.sectionEyebrows.levels} title={h.tiersTitle} />
          <ol className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
            {h.tiers.map((tier, i) => (
              <li key={tier.title} className="card p-6 lg:p-8">
                <span className="numeral text-sm font-semibold text-bamboo-700">{numeral(i)}</span>
                <h3 className="mt-3 text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950">
                  {tier.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{tier.body}</p>
                <p className="mt-5 border-t border-ink-200/70 pt-4">
                  <span className="block text-xs font-semibold tracking-wide text-ink-500 uppercase">{h.tierPriceLabel}</span>
                  <span className="numeral mt-1 block text-[1.375rem] font-semibold tracking-[-0.02em] text-ink-950">
                    {h.tierPriceFrom.replaceAll('{amount}', `S$${tier.priceSgd.toLocaleString('en-SG')}`)}
                  </span>
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex max-w-3xl items-start gap-2.5 text-sm leading-relaxed text-ink-600">
            <Info size={16} className="mt-0.5 shrink-0 text-ink-500" aria-hidden="true" />
            {h.tiersNote}
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="band border-t border-ink-200/70">
        <div className="shell">
          <SectionHeading eyebrow={h.sectionEyebrows.process} title={h.processTitle} />
          <ol className="mt-10 grid gap-x-6 gap-y-6 lg:mt-14 lg:grid-cols-5">
            {h.steps.map((step, i) => (
              <li key={step.title} className="border-t border-ink-200 pt-5">
                <span className="numeral text-sm font-semibold text-bamboo-700">{numeral(i)}</span>
                <h3 className="mt-2 title-card text-ink-950">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProjectBrief brief={h.brief} id="hardware" />

      {/* Pricing, and the cross-link to custom software */}
      <section className="border-t border-ink-200/70">
        <div className="shell grid gap-4 py-12 lg:grid-cols-2 lg:gap-6 lg:py-20">
          <div className="card flex flex-col p-6 sm:p-8">
            <h2 className="title-group text-ink-950">{h.priceTitle}</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{h.priceBody}</p>
            <div className="mt-auto pt-6">
              <Button
                as="a"
                href={enquireHref}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {h.enquire}
              </Button>
            </div>
          </div>
          <a
            href={pageHref(lang, 'software/')}
            className="card group flex flex-col border-white/10 bg-ink-950 p-6 text-paper sm:p-8"
          >
            <span className="title-group">{h.pairTitle}</span>
            <span className="mt-3 text-[0.9375rem] leading-relaxed text-ink-300">{h.pairBody}</span>
            <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-6 text-sm font-semibold text-bamboo-300 group-hover:text-bamboo-200">
              {t.software.homeTitle}
              <ArrowRight size={15} aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {guides.length ? (
        <section className="border-t border-ink-200/70">
          <div className="shell py-12 lg:py-16">
            <nav aria-label={t.guides.related}>
              <h2 className="title-group text-ink-950">{t.guides.related}</h2>
              <ul className="mt-4 max-w-3xl divide-y divide-ink-200 border-y border-ink-200">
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
          </div>
        </section>
      ) : null}

      <section className="border-t border-ink-200/70">
        <div className="shell py-8 lg:py-10">
          <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-ink-600">
            {h.finePrint.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="title-section text-ink-950">
            {h.faqTitle}
          </h2>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {h.faq.map((item) => (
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
