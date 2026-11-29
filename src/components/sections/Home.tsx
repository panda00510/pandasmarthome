import { AiHero } from './AiHero'
import {
  AiFaqSection,
  CustomHardwareSection,
  DeskDevicesSection,
  HardwareProcessSection,
  SystemsSection,
} from './AiHardwareSections'
import { Contact } from './Contact'

/**
 * Homepage: installation and signage first, then the pre-order desk devices
 * and custom hardware.
 * AiHero -> Systems (smart home, signage, software) -> Desk devices ->
 * Custom hardware -> Process -> FAQ -> Contact.
 */
export function HomePage() {
  return (
    <>
      <AiHero />
      <SystemsSection />
      <DeskDevicesSection />
      <CustomHardwareSection />
      <HardwareProcessSection />
      <AiFaqSection />
      <Contact mode="hardware" />
    </>
  )
}
