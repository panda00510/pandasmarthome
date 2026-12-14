import type { Content } from '../types'

export const homePage: Content['homePage'] = {
  eyebrow: 'Smart home · Singapore',
  seasonal: {
    greeting: 'Season’s greetings',
    sceneLabel: 'Hero room lighting scene',
    sceneDaylight: 'Daylight',
    sceneHoliday: 'Holiday',
    holidayAlt: 'Illustrative Singapore living room dressed for a warm Christmas evening lighting scene',
    holidayReadout: 'Holiday scene · 2700K · 35%',
  },
  titleLead: 'Smart home installation and',
  titleAccent: 'digital signage in Singapore.',
  lead: 'We design and install local smart homes for HDB, BTO, condo and landed homes, and set up Panda Signage for offices, schools, clinics and shops. Desk AI screen devices are open for pre-order alongside custom ESP32 builds.',
  primaryCta: 'Book a consultation',
  secondaryCta: 'Explore Panda Signage',
  ctaNote: 'In English or Chinese · Written quote before work starts',
  showcaseEyebrow: 'Desk AI hardware line-up',
  showcaseCaption: 'Pre-order / built to order · Illustrative drawings, not finished unit photos',
  viewDeviceCta: 'View specs & pre-order',
  trust: [
    'Local controller, works offline',
    'Mix brands without lock-in',
    'Admin login and device list handed to you',
    'Panda Signage on your own server',
  ],
  devices: {
    eyebrow: 'Ready-to-customize devices',
    title: 'Desk AI & screen hardware',
    lead: 'Four ESP32 desk devices with enclosure, screen and firmware, open for pre-order. They can show NEA weather and LTA bus times, work with Home Assistant and take a custom interface.',
    viewAll: 'See all desk & smart-home devices',
    compareCta: 'Compare all four devices',
  },
  customBand: {
    eyebrow: 'Custom ESP32 AI hardware',
    title: 'From an idea to a working AI device',
    lead: 'Voice assistants with tool calls, camera vision, offline wake words, AI companions, LVGL touch panels and sensor nodes — prototyped and handed over with full source.',
    cta: 'Explore custom hardware & brief',
    tiersLabel: 'Three transparent custom levels',
  },
  systems: {
    eyebrow: 'Installation and signage',
    title: 'What we install for homes and businesses',
    smartHomeBadge: '01 · Smart home installation',
    smartHomeTitle: 'Panda Smart Home',
    smartHomeLead:
      'Whole-home local automation for Singapore HDB, BTO, condo and landed homes — lighting, aircon, curtains, locks and sensors on one local controller, with no monthly fee and an interactive 3D showroom to try before you renovate.',
    smartHomeCta: 'Explore Panda Smart Home',
    showroomCta: 'Try the 3D showroom',
    signageBadge: '02 · Digital signage',
    softwareBadge: '03 · Custom software',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers before you start',
    lead: 'Where we work, renovation rules, how long it takes, what the prices mean and what the pictures show.',
    guidesTitle: 'Guides to read first',
    items: [
      {
        q: 'Are the prices shown final checkout prices?',
        a: 'No. Every “from S$X” figure is an indicative starting price in Singapore dollars. Your actual quote depends on enclosure, screen size, parts and scope, and is confirmed in writing before work starts.',
      },
      {
        q: 'Are the images on this site photographs of finished units or client projects?',
        a: 'No. Device drawings are labelled as illustrations and interior visuals are labelled as illustrative. We do not publish placeholder customer quotes or pass illustrations off as completed projects.',
      },
    ],
  },
  contact: {
    title: 'Tell us about the installation or the screens',
    lead: 'Smart home installation, Panda Signage, or a pre-order desk device. Send a short note and we reply in English or Chinese.',
    projectTypeLabel: 'What are you interested in?',
    projectTypes: {
      home: 'Panda Smart Home installation',
      signage: 'Panda Signage displays',
      preorder: 'Desk AI devices (pre-order)',
      hardware: 'Custom ESP32 AI hardware',
      software: 'Custom business software',
      other: 'Not sure yet, advise me',
    },
    deviceLabel: 'Desk device (optional)',
    messagePlaceholder:
      'e.g. Pre-order the voice assistant or touch panel, build a custom ESP32 sensor/voice device, or plan smart home lighting and aircon.',
    mailSubject: 'Panda Smart project enquiry',
  },
}
