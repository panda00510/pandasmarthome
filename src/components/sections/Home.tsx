import { AiHero } from './AiHero'
import {
  AiFaqSection,
  CustomHardwareSection,
  DeskDevicesSection,
  SystemsSection,
} from './AiHardwareSections'

/**
 * Homepage: installation and signage first, then the pre-order desk devices
 * and custom hardware.
 * AiHero -> Systems (smart home, signage, software) -> Desk devices ->
 * Custom hardware -> FAQ. The enquiry form is not a band: every "enquire"
 * button opens it as a dialog (ContactDialog), and the footer lists the
 * contact details.
 */
export function HomePage() {
  return (
    <>
      <AiHero />
      <SystemsSection />
      <DeskDevicesSection />
      <CustomHardwareSection />
      <AiFaqSection />
    </>
  )
}
