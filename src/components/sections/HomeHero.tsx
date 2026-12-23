import { ArrowRight, Box, Check, Sparkles } from 'lucide-react'
import { CHRISTMAS_THEME } from '../../config/seasonal'
import { MeetingRoomArt } from '../graphics/MeetingRoomFigures'
import { Button, PhotoTag } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { showroomHref } from '../../lib/showroom'

/**
 * Homepage hero. The headline is meeting room control, signage and WhatsApp
 * booking for businesses (2026-12-22); smart homes follow in the next band.
 * The picture is a drawing of a meeting room (MeetingRoomArt), not a photo.
 * One picture with the four trust points beside it; the services themselves
 * are the next band, so they are not repeated here.
 */
export function HomeHero() {
  const { t, lang } = useI18n()
  const h = t.homePage

  return (
    <section id="top" className="relative bg-paper text-ink-950">
      <div className="border-b border-ink-950/12">
        <div className="shell flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3">
          <p className="eyebrow">{h.eyebrow}</p>
          {CHRISTMAS_THEME && (
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.1em] text-ember-500 uppercase sm:text-[0.6875rem] sm:tracking-[0.14em]">
              <Sparkles size={12} aria-hidden="true" />
              <span>{h.seasonal.greeting}</span>
            </p>
          )}
        </div>
      </div>

      <div className="shell pt-8 pb-10 sm:pt-11 sm:pb-12 lg:pt-13 lg:pb-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.34fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
          <div className="lg:pr-6">
            <h1
              className={`font-display text-ink-950 ${
                lang === 'zh'
                  ? 'text-[2rem] leading-[1.16] font-medium tracking-[-0.015em] min-[400px]:text-[2.125rem] sm:text-[3.125rem] lg:text-[3.25rem] xl:text-[3.75rem]'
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
              <Button as="a" href={pageHref(lang, 'contact/')} data-contact-dialog variant="primary" size="md" className="w-full sm:w-auto">
                {h.primaryCta}
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button as="a" href={pageHref(lang, 'room-control/')} variant="secondary" size="md" className="w-full sm:w-auto">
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
            {/* A drawing of a meeting room run by Panda Control: labelled as an illustration, not a client installation. */}
            <div className="art-stage relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-[2px]">
              <MeetingRoomArt labels={h.heroArt} />
              <PhotoTag className="top-3! bottom-auto! left-3! z-10">{t.products.illustration}</PhotoTag>
            </div>
          </figure>

          <div className="flex h-full flex-col">
            <ul className="grid flex-1 grid-cols-2 border-y border-ink-950/14 lg:grid-cols-1 lg:grid-rows-4">
              {h.trust.map((item, i) => (
                <li
                  key={item}
                  className={`py-4 pr-4 lg:flex lg:items-center lg:gap-4 lg:py-0 lg:pr-0 ${
                    i % 2 === 1 ? 'border-l border-ink-950/12 pl-4 lg:border-l-0 lg:pl-0' : ''
                  } ${i >= 2 ? 'border-t border-ink-950/12' : ''} ${i > 0 ? 'lg:border-t lg:border-ink-950/12' : ''}`}
                >
                  <span className="numeral block text-[0.6875rem] font-semibold text-ember-500 lg:w-7">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug font-medium text-ink-950 lg:mt-0">{item}</span>
                </li>
              ))}
            </ul>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 px-1 pt-2 text-[0.8125rem] text-ink-600">
              <a href={showroomHref(lang)} className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap hover:text-ink-950">
                <Box size={14} aria-hidden="true" className="text-ember-500" />
                {t.hero.showroomCta}
              </a>
              <a href={`${pageHref(lang, 'room-control/')}#meeting-room`} className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-ink-950">
                {t.control.packageTitle}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
