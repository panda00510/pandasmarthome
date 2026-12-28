import { lazy, Suspense, useEffect, useState } from 'react'
import { PlayHero } from '../home/PlayHero'
import { PlaySignage } from '../home/PlaySignage'
import { HomeFaqSection, SystemsSection } from './HomeSections'

const SnowOverlay = lazy(() =>
  import('../home/SnowOverlay').then((m) => ({ default: m.SnowOverlay })),
)

/**
 * Homepage (2026-12-24): the first screen is a 3D function hall with a
 * working Panda Control tablet, then the summary of every system with prices
 * (SystemsSection), a signage screen that switches by venue, and the FAQ.
 * The WhatsApp booking chat lives on /ai-booking/ and the 3D HDB flat on
 * /smart-home/; their rows here link straight to those demos.
 * The enquiry form is not a band: every "enquire" button opens it as a dialog
 * (ContactDialog), and the footer lists the contact details.
 */
export function HomePage() {
  const [snowReady, setSnowReady] = useState(false)
  useEffect(() => {
    const idle = 'requestIdleCallback' in window
    const handle = idle
      ? window.requestIdleCallback(() => setSnowReady(true), { timeout: 1200 })
      : window.setTimeout(() => setSnowReady(true), 300)
    return () => {
      if (idle) window.cancelIdleCallback(handle)
      else clearTimeout(handle)
    }
  }, [])

  return (
    <>
      <PlayHero />
      <SystemsSection />
      <PlaySignage />
      <HomeFaqSection />
      {snowReady ? (
        <Suspense fallback={null}>
          <SnowOverlay />
        </Suspense>
      ) : null}
    </>
  )
}
