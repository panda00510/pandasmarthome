import type { Content } from '../types'

export const homePage: Content['homePage'] = {
  eyebrow: 'Meeting rooms · Signage · Singapore',
  seasonal: {
    greeting: 'Season’s greetings',
    sceneLabel: 'Hero room lighting scene',
    sceneDaylight: 'Daylight',
    sceneHoliday: 'Holiday',
    holidayAlt: 'Illustrative Singapore living room dressed for a warm Christmas evening lighting scene',
    holidayReadout: 'Holiday scene · 2700K · 35%',
  },
  titleLead: 'Meeting room control,',
  titleAccent: 'signage and AI booking in Singapore.',
  lead: 'Panda Control runs a meeting room from one tablet, set up in a browser instead of programmed. Panda Signage runs screens in shops, schools, clinics and lobbies, plus meeting room door panels, and WhatsApp AI booking answers your customers. We also design and install smart homes for HDB, BTO, condo and landed homes.',
  primaryCta: 'Book a consultation',
  secondaryCta: 'Explore Panda Control',
  ctaNote: 'In English or Chinese · Written quote before work starts',
  trust: [
    'Set up in a browser, no programmer needed',
    'Works with the AV equipment you have',
    'Runs on your own network and server',
    'Scope and price in writing first',
  ],
  heroArt: {
    source: 'HDMI 1 · Laptop',
    room: 'Room 3',
    status: 'In use',
    until: 'Until 10:30',
    buttons: ['Start meeting', 'Present', 'Video call', 'End meeting'],
    volume: 'Volume',
  },
  systems: {
    eyebrow: 'What we set up',
    title: 'Meeting rooms, screens and customer chats, then smart homes',
    smartHomeBadge: '04 · Smart home installation',
    smartHomeTitle: 'Panda Smart Home',
    smartHomeLead:
      'Whole-home local automation for Singapore HDB, BTO, condo and landed homes — lighting, aircon, curtains, locks and sensors on one local controller, with no monthly fee and an interactive 3D showroom to try before you renovate.',
    smartHomeCta: 'Explore Panda Smart Home',
    showroomCta: 'Try the 3D flat',
    tryCta: 'Try it',
    controlBadge: '01 · Meeting room control',
    signageBadge: '02 · Digital signage',
    softwareBadge: '03 · WhatsApp AI booking',
    alsoLabel: 'Also',
    alsoCustom: 'Small custom systems from S$600',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Straight answers before you start',
    lead: 'What we do, what it costs, where we work, how long it takes and what the pictures show.',
    guidesTitle: 'Guides to read first',
    items: [
      {
        q: 'What does Panda Smart do?',
        a: 'Panda Smart is based in Singapore and sets up four things: Panda Control, which runs a meeting room from one tablet; Panda Signage, which runs menu boards, notice screens and meeting room door panels; WhatsApp AI booking for shops, salons and clinics; and smart homes for HDB, BTO, condo and landed homes. We also build small custom systems and maintain existing websites.',
      },
      {
        q: 'How much does it cost?',
        a: 'Indicative starting prices in Singapore dollars: Panda Control from S$1,200 for the first room and S$800 for each additional room; Panda Signage from S$800 for one site with up to 5 screens; WhatsApp AI booking from S$99 a month; small custom systems from S$600; website maintenance from S$80 a month and small system maintenance from S$160. Smart homes are quoted as part of a written plan. Tablets, screens and player boxes are extra.',
      },
      {
        q: 'Are the prices shown final checkout prices?',
        a: 'No. Every “from S$X” figure is an indicative starting price in Singapore dollars. Your actual quote depends on the rooms, screens, equipment and scope, and is confirmed in writing before work starts.',
      },
      {
        q: 'Are the images on this site photographs of finished units or client projects?',
        a: 'No. Device drawings are labelled as illustrations and interior visuals are labelled as illustrative. We do not publish placeholder customer quotes or pass illustrations off as completed projects.',
      },
    ],
  },
  contact: {
    title: 'Tell us about your rooms, screens or shop',
    lead: 'Meeting room control, Panda Signage, WhatsApp AI booking or a smart home. Send a short note and we reply in English or Chinese.',
    projectTypeLabel: 'What are you interested in?',
    projectTypes: {
      control: 'Panda Control meeting room control',
      package: 'Meeting room package (control + door panel + screens)',
      signage: 'Panda Signage displays',
      software: 'WhatsApp AI booking',
      custom: 'Small custom system',
      maintenance: 'Website or system maintenance',
      home: 'Panda Smart Home installation',
      other: 'Not sure yet, advise me',
    },
    messagePlaceholder:
      'e.g. 3 meeting rooms with displays and a Q-SYS core, door panels for 6 rooms, WhatsApp bookings for a salon, or smart home lighting and aircon.',
    mailSubject: 'Panda Smart project enquiry',
  },
}
