import { HomeHero } from './HomeHero'
import {
  HomeFaqSection,
  CustomHardwareSection,
  DeskDevicesSection,
  SystemsSection,
} from './HomeSections'

/**
 * Homepage: installation and signage first, then the pre-order desk devices
 * and custom hardware.
 * HomeHero -> Systems (smart home, signage, software) -> Desk devices ->
 * Custom hardware -> FAQ. The enquiry form is not a band: every "enquire"
 * button opens it as a dialog (ContactDialog), and the footer lists the
 * contact details.
 */
export function HomePage() {
  return (
    <>
      <HomeHero />
      <SystemsSection />
      <DeskDevicesSection />
      <CustomHardwareSection />
      <HomeFaqSection />
    </>
  )
}
