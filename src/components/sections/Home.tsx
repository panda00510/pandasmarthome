import { PlayChat } from '../home/PlayChat'
import { PlayHero } from '../home/PlayHero'
import { PlayHome } from '../home/PlayHome'
import { PlaySignage } from '../home/PlaySignage'
import { HomeFaqSection, SystemsSection } from './HomeSections'

/**
 * Homepage, playable (2026-12-24): the first screen is a 3D function hall
 * with a working Panda Control tablet, then a signage screen that switches by
 * venue, a WhatsApp booking chat and a 4-room HDB flat, all usable on the page
 * itself. Then the price summary of every system (SystemsSection) and the FAQ.
 * The enquiry form is not a band: every "enquire" button opens it as a dialog
 * (ContactDialog), and the footer lists the contact details.
 */
export function HomePage() {
  return (
    <>
      <PlayHero />
      <PlaySignage />
      <PlayChat />
      <PlayHome />
      <SystemsSection />
      <HomeFaqSection />
    </>
  )
}
