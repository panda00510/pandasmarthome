import type { Content } from '../types'

export const homePage: Content['homePage'] = {
  eyebrow: 'Smart home · Singapore',
  titleLead: 'Smart home installation and',
  titleAccent: 'digital signage in Singapore.',
  lead: 'We design and install local smart homes for HDB, BTO, condo and landed homes, and set up Panda Signage for offices, schools, clinics and shops. Desk screen devices are open for pre-order, not in stock yet.',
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
    lead: 'Four enclosed ESP32 screen devices open for pre-order, with Singapore data, Home Assistant integration and custom firmware available before anything is ordered.',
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
    lead: 'Panda Smart Home for HDB, BTO, condo and landed homes, Panda Signage for offices and shops, and custom software for small businesses.',
    smartHomeBadge: '01 · Smart home installation',
    smartHomeTitle: 'Panda Smart Home',
    smartHomeLead:
      'Whole-home local automation for Singapore HDB, BTO, condo and landed homes — lighting, aircon, curtains, locks and sensors on one local controller, with no monthly fee and an interactive 3D showroom to try before you renovate.',
    smartHomeCta: 'Explore Panda Smart Home',
    showroomCta: 'Try the 3D showroom',
    signageBadge: '02 · Digital signage',
    softwareBadge: '03 · Companion Software',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers before you order or build',
    lead: 'How pre-orders, custom firmware, indicative SGD pricing and local systems actually work.',
    guidesTitle: 'Hardware & local-AI guides',
    items: [
      {
        q: 'Are the desk AI devices in stock?',
        a: 'No. All four desk screen devices are open for pre-order and marked coming soon. Message us on WhatsApp and we confirm timing and any customisation before you commit.',
      },
      {
        q: 'Can you customise the firmware, layout or AI persona?',
        a: 'Yes. We can adjust the screen layout, add NEA weather or LTA bus arrivals, wire in Home Assistant or MQTT, set up Chinese/English voice personas and MCP tool calls, or brand the UI for a shop or office.',
      },
      {
        q: 'Do I keep the firmware and source code on a custom hardware build?',
        a: 'Yes. When a custom ESP32 hardware build is handed over, the working unit, firmware, source code and documentation belong to you — no vendor lock-in.',
      },
      {
        q: 'Are the prices shown final checkout prices?',
        a: 'No. Every “from S$X” figure is an indicative starting price in Singapore dollars. Your actual quote depends on enclosure, screen size, parts and scope, and is confirmed in writing before work starts.',
      },
      {
        q: 'Do your AI devices work with Panda Smart Home and Home Assistant?',
        a: 'Yes. Our Home Assistant touch panel, smart pixel clock and custom ESP32 nodes integrate natively with Home Assistant, ESPHome, MQTT and Matter — and can be bundled with a Panda Smart Home installation.',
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
