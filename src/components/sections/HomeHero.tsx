import { ArrowRight, Box, Check } from 'lucide-react'
import meetingRoom480 from '../../assets/photos/hero-meeting-room-480.webp'
import meetingRoom800 from '../../assets/photos/hero-meeting-room-800.webp'
import meetingRoom1200 from '../../assets/photos/hero-meeting-room-1200.webp'
import { Button } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { showroomHref } from '../../lib/showroom'

/**
 * Homepage hero: direct engineering layout — plain-spoken headline, real
 * CTAs, clean meeting-room diagram and four straightforward delivery points.
 */
export function HomeHero() {
  const { t, lang } = useI18n()
  const h = t.homePage

  return (
    <section id="top" className="relative bg-paper text-ink-950">
      <div className="shell pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="eyebrow">{h.eyebrow}</p>
            <h1
              className={`mt-3 font-display font-semibold text-ink-950 ${
                lang === 'zh'
                  ? 'text-[2rem] leading-[1.2] tracking-[-0.02em] sm:text-[2.75rem] lg:text-[3rem]'
                  : 'text-[2.15rem] leading-[1.08] tracking-[-0.03em] sm:text-[2.85rem] lg:text-[3.15rem]'
              }`}
            >
              {h.titleLead}
              {lang === 'zh' ? <br /> : ' '}
              <span className="text-brand">{h.titleAccent}</span>
            </h1>

            <p className="mt-5 max-w-xl text-[1rem] leading-[1.68] text-ink-600">{h.lead}</p>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button as="a" href={pageHref(lang, 'contact/')} data-contact-dialog variant="primary" size="md" className="w-full sm:w-auto">
                {h.primaryCta}
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Button as="a" href={pageHref(lang, 'room-control/')} variant="secondary" size="md" className="w-full sm:w-auto">
                {h.secondaryCta}
              </Button>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-500 sm:text-[0.8125rem]">
              <Check size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <span>{h.ctaNote}</span>
            </p>
          </div>

          <figure className="overflow-hidden rounded-[8px] border border-ink-950/12 bg-paper-alt">
            {/* Illustrative photo of a modern Singapore meeting room, not a client installation. */}
            <img
              src={meetingRoom800}
              srcSet={`${meetingRoom480} 480w, ${meetingRoom800} 800w, ${meetingRoom1200} 1200w`}
              sizes="(min-width: 1024px) 44vw, 100vw"
              width={1200}
              height={675}
              fetchPriority="high"
              decoding="async"
              alt={
                lang === 'zh'
                  ? '示意图：自然光下的新加坡现代中小会议室，桌面配有中控平板，墙面配有显示屏幕与视频会议条'
                  : 'Illustrative photo of a modern Singapore meeting room with a control tablet on the oak table, wall display and video camera bar'
              }
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="border-t border-ink-950/10 bg-surface px-4 py-2 text-[0.75rem] font-medium text-ink-500">
              {t.products.illustration}
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 border-t border-ink-950/10 pt-6 lg:mt-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {h.trust.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-ink-800">
                <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.8125rem] font-medium text-ink-600">
            <a href={`${pageHref(lang, 'room-control/')}#meeting-room`} className="inline-flex min-h-10 items-center gap-1 hover:text-brand">
              {t.control.packageTitle}
              <ArrowRight size={13} aria-hidden="true" />
            </a>
            <a href={showroomHref(lang)} className="inline-flex min-h-10 items-center gap-1.5 hover:text-brand">
              <Box size={14} aria-hidden="true" className="text-brand" />
              {t.hero.showroomCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
