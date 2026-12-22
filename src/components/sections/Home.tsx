import { HomeHero } from './HomeHero'
import { HomeFaqSection, SystemsSection } from './HomeSections'

/**
 * Homepage, business first (2026-12-22): HomeHero -> Systems (Panda Control,
 * Panda Signage, WhatsApp AI booking, then Panda Smart Home) -> FAQ. The
 * enquiry form is not a band: every "enquire" button opens it as a dialog
 * (ContactDialog), and the footer lists the contact details.
 */
export function HomePage() {
  return (
    <>
      <HomeHero />
      <SystemsSection />
      <HomeFaqSection />
    </>
  )
}
