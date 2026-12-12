import type { Content } from '../types'

export const software: Content['software'] = {
  eyebrow: 'Software',
  title: 'Custom software for small businesses',
  lead: 'Stop doing bookings, stock counts and reminders by hand. We build small systems for Singapore shops and one-person businesses, with the price written down before work starts and support in English or Chinese.',
  metaTitle: 'Small Business Software in Singapore | Panda Smart',
  metaDescription:
    'Booking, inventory, WhatsApp bots and simple internal tools for Singapore shops. Indicative prices from S$600, one-to-one, in English or Chinese.',
  whoTitle: 'Who this is for',
  audiences: [
    'Shops',
    'Food and beverage',
    'Salons',
    'Tuition centres',
    'Clinics',
    'Cleaning and moving',
    'Carousell and Shopee sellers',
    'Freelancers',
  ],
  points: [
    {
      title: 'One-to-one',
      body: 'You work with the person who designs and builds the system. There is no account team in between.',
    },
    {
      title: 'Transparent pricing',
      body: 'The quote says what is included, and what is not, before the build starts. The figures on this page are starting prices.',
    },
    {
      title: 'Chinese and English',
      body: 'The conversation, the system and the handover notes can be in either language.',
    },
  ],
  priceLabel: 'Indicative price',
  priceFrom: 'from {amount}',
  support: 'Includes 3 months of basic support. The final quote depends on scope.',
  packages: [
    {
      id: 'booking',
      title: 'Booking, scheduling and membership',
      body: 'A calendar for appointments and memberships, with reminders on WhatsApp. It can stay in sync with a calendar you already use, where that calendar allows it.',
      priceSgd: 1200,
      includes: ['Appointments and memberships', 'Calendar sync', 'WhatsApp reminders'],
    },
    {
      id: 'inventory',
      title: 'Inventory and simple ordering',
      body: 'Stock counts, a simple way to take orders, and reports you can read. It is a small system for one shop, not a full retail suite.',
      priceSgd: 1800,
      includes: ['Stock counts', 'Simple POS or ordering', 'Reports'],
    },
    {
      id: 'bot',
      title: 'WhatsApp or Telegram bot, with AI replies',
      body: 'A bot that answers common questions, takes bookings and sends notifications. What it is allowed to answer is written in the plan before it is built.',
      priceSgd: 800,
      includes: ['FAQ replies', 'Bookings', 'Notifications'],
    },
    {
      id: 'tool',
      title: 'Simple website, dashboard or internal tool',
      body: 'A small site, a dashboard, or a tool for a job you repeat. The quote lists exactly what it includes.',
      priceSgd: 600,
      includes: ['Website, dashboard or internal tool', 'Scope written in the quote'],
    },
    {
      id: 'roster',
      title: 'Staff rostering, attendance and workflows',
      body: 'Shifts, attendance and the routine steps between them, so the same checklist is not copied by hand.',
      priceSgd: 1000,
      includes: ['Rosters', 'Attendance', 'Routine workflows'],
    },
  ],
  hardwareTitle: 'Screens as well as software',
  hardwareBody:
    'A system can be paired with the screen devices on the products page — a menu screen, a queue display or an information screen — so the shop gets software and a screen built for it. Those devices are still on pre-order.',
  hardwareCta: 'See the screen devices',
  processTitle: 'How a job runs',
  steps: [
    { title: 'Chat on WhatsApp', body: 'Tell us what the business does and what is still done by hand.' },
    { title: 'Free requirement review', body: 'We write a short plan of what the system should do. The review has no charge.' },
    { title: 'Quote', body: 'A price for the agreed scope, including 3 months of basic support.' },
    { title: 'Build', body: 'The system is built to that plan. A change of scope is quoted before it is added.' },
    { title: 'Handover and support', body: 'You get the system, how to use it, and 3 months of basic support.' },
  ],
  enquire: 'I need a custom system',
  enquireAll:
    "Hi Panda Smart, I need a custom system for my small business. Here's what I need: ",
  enquireTemplate: "Hi Panda Smart, I need a custom system: {package}. Here's what I need: ",
  homeTitle: 'Custom software for small businesses',
  homeLead:
    'Booking, inventory, WhatsApp bots and simple internal tools for shops and freelancers. Indicative prices, quoted before any build.',
  homeCta: 'See the packages',
  brief: {
    eyebrow: 'Project brief',
    title: 'Describe the system in a few taps',
    lead: 'Your answers become a WhatsApp message, so the free requirement review can start from what you actually need.',
    questions: [
      {
        id: 'need',
        label: 'What do you need?',
        short: 'Need: ',
        help: 'Pick as many as you like.',
        multiple: true,
        options: [
          { id: 'booking', label: 'Booking and scheduling' },
          { id: 'inventory', label: 'Stock and ordering' },
          { id: 'bot', label: 'WhatsApp or Telegram bot' },
          { id: 'tool', label: 'Website, dashboard or internal tool' },
          { id: 'roster', label: 'Rosters and attendance' },
          { id: 'other', label: 'Something else' },
        ],
      },
      {
        id: 'users',
        label: 'Who will use it?',
        short: 'Used by: ',
        help: 'Pick as many as you like.',
        multiple: true,
        options: [
          { id: 'me', label: 'Just me' },
          { id: 'team', label: 'A small team' },
          { id: 'customers', label: 'My customers' },
        ],
      },
      {
        id: 'connect',
        label: 'What must it connect to?',
        short: 'Connects to: ',
        help: 'Pick as many as you like.',
        multiple: true,
        options: [
          { id: 'calendar', label: 'A calendar I already use' },
          { id: 'whatsapp', label: 'WhatsApp' },
          { id: 'telegram', label: 'Telegram' },
          { id: 'screen', label: 'A screen in the shop' },
          { id: 'none', label: 'Nothing / not sure yet' },
        ],
      },
      {
        id: 'timing',
        label: 'When is it needed?',
        short: 'Timing: ',
        options: [
          { id: 'none', label: 'No rush' },
          { id: 'months', label: 'Within a few months' },
          { id: 'date', label: 'By a fixed date' },
        ],
      },
    ],
    submit: 'Show my brief',
    incomplete: 'Answer all four questions to see the brief.',
    summaryTitle: 'Your brief',
    disclaimer: 'A starting point for the conversation, not a quote or a commitment. The message carries only the choices above; add anything else yourself.',
    whatsappCta: 'Send this on WhatsApp',
    emailCta: 'Send this by email',
    emailSubject: 'Custom software brief',
    message: "Hi Panda Smart, I filled in the custom software brief on your site. {answers}. A bit more about the business: ",
    sep: '. ',
    join: ', ',
  },
  finePrint: [
    '“From S$X” is an indicative starting price in Singapore dollars. What you pay depends on scope and is agreed before work starts.',
    'Each package includes 3 months of basic support. Later changes are quoted separately.',
    'These are starting points. If the job is smaller or larger than a package, the quote says so.',
  ],
  faqTitle: 'Before you ask for a quote',
  faq: [
    {
      q: 'Is this a smart home installation?',
      a: 'No. This page is software for a small business. Smart home installation is a separate service.',
    },
    {
      q: 'Is the price on the card what I pay?',
      a: 'It is a starting price. The quote depends on what the system has to do, and it is agreed before work starts. Each package includes 3 months of basic support.',
    },
    {
      q: 'Can a screen in the shop be part of it?',
      a: 'Yes. A menu screen, a queue display or an information screen can be part of the job. Those devices are listed on the products page and are still on pre-order.',
    },
  ],
  requests: {
    title: 'Common requests from F&B, salons, clinics and tuition centres',
    lead: 'Food shops, salons, clinics and tuition centres often ask for bookings, memberships, stock counts, simple ordering, or a bot that answers common questions. Each one is built around how that shop already works. The figures are the same starting prices as the packages above, not a fixed product you switch on. Each package includes 3 months of basic support, and the final quote depends on scope.',
    contactCta: 'Or send a short description from the contact page',
    items: [
      {
        q: 'Can you build booking, scheduling or membership?',
        a: 'Yes. Booking, scheduling and membership starts from S$1,200. It is a calendar for appointments and memberships, with reminders on WhatsApp, and it can stay in sync with a calendar you already use where that calendar allows it. The final quote depends on scope. Each package includes 3 months of basic support.',
      },
      {
        q: 'What about inventory and a simple POS or ordering?',
        a: 'Inventory and simple ordering starts from S$1,800. It covers stock counts, a simple way to take orders, and reports you can read. It is a small system for one shop, not a full retail suite. The quote depends on scope, and includes 3 months of basic support.',
      },
      {
        q: 'Can you build a WhatsApp or Telegram bot with AI replies?',
        a: 'Yes. A WhatsApp or Telegram bot with AI replies starts from S$800. It answers common questions, takes bookings and sends notifications. What it is allowed to answer is written in the plan before it is built. A wider flow is still quoted from that starting price, and the final figure depends on scope. The package includes 3 months of basic support.',
      },
      {
        q: 'How do enquiries and quotes work?',
        a: 'Send a short description of what the shop still does by hand, on WhatsApp or from the contact page. A simple website, dashboard or internal tool starts from S$600. Staff rostering and attendance starts from S$1,000. After a short discussion the scope and the price are written down before work starts. Each package includes 3 months of basic support.',
      },
    ],
  },
}
