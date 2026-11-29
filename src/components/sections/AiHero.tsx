import { ArrowRight, Box, Check } from 'lucide-react'
import { responsive } from '../../content/photos'
import { Button, PhotoTag } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { showroomHref } from '../../lib/showroom'

const HOME_VISUAL = responsive('hero-morning')

/**
 * Homepage hero. The headline is smart home installation and digital signage.
 * Desk devices stay linked from here and have their own section further down.
 */
export function AiHero() {
  const { t, lang } = useI18n()
  const h = t.aiHome
  const s = h.systems
  const sg = t.signage
  const p = t.products

  const services = [
    {
      href: pageHref(lang, 'smart-home/'),
      kicker: s.smartHomeBadge,
      title: s.smartHomeTitle,
      body: s.smartHomeLead,
      cta: s.smartHomeCta,
    },
    {
      href: pageHref(lang, 'signage/'),
      kicker: s.signageBadge,
      title: sg.homeTitle,
      body: sg.homeLead,
      cta: sg.homeCta,
    },
  ]

  return (
    <section id="top" className="relative bg-paper text-ink-950">
      <div className="border-b border-ink-950/12">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <p className="eyebrow">{h.eyebrow}</p>
          <p className="inline-flex items-center gap-2 font-mono text-[0.71875rem] font-medium tracking-[0.08em] text-ink-600 uppercase">
            <span>{h.specBar}</span>
          </p>
        </div>
      </div>

      <div className="shell pt-8 pb-10 sm:pt-11 sm:pb-12 lg:pt-13 lg:pb-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.34fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
          <div className="lg:pr-6">
            <h1
              className={`font-display text-ink-950 ${
                lang === 'zh'
                  ? 'text-[2.375rem] leading-[1.12] font-medium tracking-[-0.015em] sm:text-[3.375rem] lg:text-[3.75rem] xl:text-[4.25rem]'
                  : 'text-[2.5rem] leading-[1.04] font-normal tracking-[-0.025em] sm:text-[3.35rem] lg:text-[3.65rem] xl:text-[4rem]'
              }`}
            >
              {h.titleLead}
              {lang === 'zh' ? <br /> : ' '}
              <span className={lang === 'zh' ? 'text-brand' : 'italic text-brand'}>{h.titleAccent}</span>
            </h1>
          </div>

          <div className="min-w-0 lg:border-l lg:border-ink-950/14 lg:pl-6">
            <p className="text-[0.98rem] leading-[1.68] text-ink-700 sm:text-[1.03125rem]">{h.lead}</p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button as="a" href="#contact" variant="primary" size="md" className="w-full sm:w-auto">
                {h.primaryCta}
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button as="a" href={pageHref(lang, 'signage/')} variant="secondary" size="md" className="w-full sm:w-auto">
                {h.secondaryCta}
                <ArrowRight size={15} aria-hidden="true" className="text-ember-500" />
              </Button>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-600 sm:text-[0.8125rem]">
              <Check size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <span>{h.ctaNote}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-[minmax(0,1.34fr)_minmax(0,1fr)] lg:items-stretch lg:gap-6">
          <figure className="plate-frame flex flex-col">
            <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-[2px] bg-ink-950">
              <img
                src={HOME_VISUAL.src}
                srcSet={HOME_VISUAL.srcSet}
                sizes="(min-width: 1200px) 720px, (min-width: 1024px) 58vw, 100vw"
                alt={t.hero.imageAlt}
                width={1376}
                height={768}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 block size-full object-cover"
              />
              <PhotoTag className="top-3! bottom-auto! left-3!">{t.footer.imageTag}</PhotoTag>
            </div>
          </figure>

          <div className="flex h-full flex-col gap-3">
            {services.map((service) => (
              <a
                key={service.href}
                href={service.href}
                className="card group flex flex-1 flex-col p-4 transition-colors hover:border-bamboo-200 sm:p-5"
              >
                <p className="eyebrow">{service.kicker}</p>
                <p className="mt-2 font-display text-lg leading-snug font-medium text-ink-950 group-hover:text-brand">
                  {service.title}
                </p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-600">{service.body}</p>
                <span className="link-more mt-auto min-h-0 pt-3 text-sm">
                  {service.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
            <p className="flex flex-wrap items-center gap-x-5 gap-y-1 px-1 text-sm text-ink-600">
              <a href={showroomHref(lang)} className="inline-flex min-h-11 items-center gap-1.5 hover:text-ink-950">
                <Box size={14} aria-hidden="true" className="text-ember-500" />
                {t.hero.showroomCta}
              </a>
              <a href={pageHref(lang, 'products/')} className="inline-flex min-h-11 items-center hover:text-ink-950">
                {p.nav.devices}
                <span className="ml-1.5 font-mono text-[0.65rem] tracking-[0.06em] text-ink-500 uppercase">{p.status}</span>
              </a>
            </p>
          </div>
        </div>

        <ul className="mt-9 grid grid-cols-2 border-y border-ink-950/14 sm:mt-11 lg:grid-cols-4">
          {h.trust.map((item, i) => (
            <li
              key={item}
              className={`py-4 pr-4 lg:py-5 lg:pr-7 ${i > 0 ? 'lg:border-l lg:border-ink-950/12 lg:pl-7' : ''} ${
                i % 2 === 1 ? 'border-l border-ink-950/12 pl-4 lg:pl-7' : ''
              } ${i >= 2 ? 'border-t border-ink-950/12 lg:border-t-0' : ''}`}
            >
              <span className="numeral block text-[0.6875rem] font-semibold text-ember-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mt-1.5 block text-[0.9375rem] leading-snug font-medium text-ink-950">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
