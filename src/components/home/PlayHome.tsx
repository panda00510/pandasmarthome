import { useState } from 'react'
import { ArrowRight, Box } from 'lucide-react'
import { SectionHeading } from '../ui'
import { useI18n } from '../../i18n/context'
import { showroomHref } from '../../lib/showroom'

/**
 * Smart home on the home page: the 3D showroom's 4-room HDB flat in a frame,
 * opened with ?embed=1 (no plan switcher, brand or booking button). It loads
 * only when the visitor presses the button, on a computer and on a phone, so
 * the home page skips its ~2.3 MB of 3D. Device states are simulated.
 */
export function PlayHome() {
  const { t, lang } = useI18n()
  const p = t.play.home
  const [loaded, setLoaded] = useState(false)

  return (
    <section id="smart-home-demo" className="band scroll-mt-16 border-t border-ink-950/10 bg-paper-alt">
      <div className="shell">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
        <div className="pl-frame mt-8 lg:mt-10">
          {!loaded && <img src={`${import.meta.env.BASE_URL}showroom/poster.webp`} alt="" loading="lazy" decoding="async" />}
          {loaded ? (
            <iframe src={`${showroomHref(lang, '4room')}&embed=1`} title={p.frameTitle} allow="fullscreen" />
          ) : (
            <button type="button" className="pl-load" onClick={() => setLoaded(true)}>
              {p.load}
            </button>
          )}
        </div>
        <span className="pl-mini">{p.caption}</span>
        <a href={showroomHref(lang)} className="link-more mt-4">
          <Box size={14} aria-hidden="true" />
          {p.cta}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
