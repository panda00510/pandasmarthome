/**
 * Public third-party hardware examples shown on /products/ and /signage/.
 * The words live in hardwareCases.en.ts and hardwareCases.zh.ts and load
 * only with those pages. Every figure is copied from the linked official
 * page. These are not SmartPanda projects.
 */

export const CASE_PLACES = [
  'switches-lighting',
  'sensors',
  'curtains-locks-security',
  'hubs-gateways',
  'desk',
  'signage',
] as const

export type CasePlace = (typeof CASE_PLACES)[number]

export type CaseImage = {
  alt: string
  /** What the file actually shows, when it is not the current model. */
  note: string
  credit: string
  creditHref: string
  license: string
  licenseHref: string
}

export type HardwareCase = {
  id: string
  name: string
  brand: string
  problem: string
  specs: string[]
  sources: { label: string; href: string }[]
  /** Existing site paths. The build checks that each one is a real page. */
  guides: string[]
  image?: CaseImage
}

export type HardwareCaseGroup = {
  id: string
  place: CasePlace
  title: string
  cases: HardwareCase[]
}

export type HardwareCasesCopy = {
  eyebrow: string
  lead: string
  thirdParty: string
  examplesLink: string
  sourcesLabel: string
  guidesLabel: string
  ourProjectsTitle: string
  ourProjectsBody: string
  groups: HardwareCaseGroup[]
}
