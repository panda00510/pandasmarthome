import type { Content } from '../types'

/**
 * /ai-booking/: WhatsApp AI booking and ordering, a monthly service for shops.
 * The S$99 starting fee was set by the site owner on 2026-12-22 as about half
 * of a comparable Singapore platform (SleekFlow Pro, S$209 a month billed
 * yearly on sleekflow.io/en-sg/pricing that day). Change it here and in zh.
 */
export const software: Content['software'] = {
  eyebrow: 'WhatsApp AI booking',
  title: 'Bookings and orders on WhatsApp, answered for you',
  lead: 'Customers book a slot or place an order in the WhatsApp chat they already use. The bot answers from your own FAQ, sends reminders, and hands the chat to you when a person is needed. A monthly fee, set up for you, in English or Chinese.',
  metaTitle: 'WhatsApp AI Booking for Singapore Shops | Panda Smart',
  metaDescription:
    'WhatsApp bookings, orders, reminders and FAQ answers for Singapore salons, clinics, bakeries and F&B. From S$99 a month, set up for you.',
  whoTitle: 'Who this is for',
  audiences: ['Salons and beauty', 'Clinics', 'Tuition centres', 'Bakeries', 'Food and beverage', 'Home-based businesses'],
  points: [
    {
      title: 'Answers from your own FAQ',
      body: 'It only answers from what you give it: services, prices, opening hours, location. WhatsApp does not allow general-purpose AI chat assistants on business numbers, and this is not one.',
    },
    {
      title: 'Taps, not typing',
      body: 'Customers pick a service, a day and a time from buttons and lists. Typed questions are matched to your FAQ, or passed to you.',
    },
    {
      title: 'You can always step in',
      body: 'A phone-friendly dashboard shows today’s bookings and orders. Take over any chat and reply yourself.',
    },
  ],
  priceLabel: 'Indicative price',
  priceFrom: 'from {amount} a month',
  support: 'One shop, one WhatsApp number. Meta’s own message fees are separate and paid by the shop.',
  packages: [
    {
      id: 'booking',
      title: 'Bookings',
      body: 'For salons, clinics and tuition centres. The customer picks a service, a day and a free slot; the same slot cannot be booked twice. A reminder goes out the day before, with buttons to confirm or cancel.',
      priceSgd: 99,
      includes: ['Service, day and slot', 'No double booking', 'Reminder the day before', 'Cancel and reschedule'],
      cta: 'Ask about bookings',
    },
    {
      id: 'orders',
      title: 'Orders',
      body: 'For bakeries and food shops. The customer picks from your menu, chooses a pickup day, and gets your PayNow details. Daily limits stop you taking more than you can make.',
      priceSgd: 99,
      includes: ['Menu and cart', 'Pickup day', 'Daily limits', 'PayNow details'],
      cta: 'Ask about orders',
    },
  ],
  hardwareTitle: 'A menu screen as well',
  hardwareBody:
    'Panda Signage can show your menu, prices and opening hours on a screen in the shop, updated from a browser.',
  hardwareCta: 'Panda Signage',
  processTitle: 'How it starts',
  steps: [
    { title: 'Chat on WhatsApp', body: 'Tell us what you sell, how people book or order today, and what they ask most.' },
    { title: 'See a demo', body: 'Try the booking or ordering flow yourself on WhatsApp.' },
    { title: 'Set up your shop', body: 'We enter your services or menu, opening hours and FAQ, and you check them.' },
    { title: 'Connect your number', body: 'Your WhatsApp Business number is connected through Meta’s official platform.' },
    { title: 'Go live', body: 'Customers start booking. You see everything in the dashboard and can step in any time.' },
  ],
  enquire: 'Ask about WhatsApp booking',
  enquireAll: "Hi Panda Smart, I'd like WhatsApp booking for my shop. What we do: ",
  enquireTemplate: "Hi Panda Smart, I'm interested in WhatsApp {package}. What we do: ",
  homeTitle: 'WhatsApp AI booking',
  homeLead:
    'Bookings, orders, reminders and FAQ answers on WhatsApp for salons, clinics and food shops. From S$99 a month, set up for you.',
  homeCta: 'See WhatsApp booking',
  brief: {
    eyebrow: 'Quick brief',
    title: 'Tell us about your shop in a few taps',
    lead: 'Your answers become a WhatsApp message, so the demo can start from how your shop works.',
    questions: [
      {
        id: 'need',
        label: 'What should it handle?',
        short: 'Handles: ',
        help: 'Pick as many as you like.',
        multiple: true,
        options: [
          { id: 'booking', label: 'Bookings' },
          { id: 'orders', label: 'Orders' },
          { id: 'faq', label: 'Common questions' },
          { id: 'reminders', label: 'Reminders' },
        ],
      },
      {
        id: 'business',
        label: 'What kind of business?',
        short: 'Business: ',
        options: [
          { id: 'salon', label: 'Salon or beauty' },
          { id: 'clinic', label: 'Clinic' },
          { id: 'tuition', label: 'Tuition centre' },
          { id: 'food', label: 'Bakery or F&B' },
          { id: 'other', label: 'Something else' },
        ],
      },
      {
        id: 'today',
        label: 'How do customers book or order today?',
        short: 'Today: ',
        options: [
          { id: 'chat', label: 'WhatsApp messages, by hand' },
          { id: 'phone', label: 'Phone calls' },
          { id: 'tool', label: 'Another booking tool' },
          { id: 'walkin', label: 'Walk-in only' },
        ],
      },
      {
        id: 'timing',
        label: 'When would you like to start?',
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
    emailSubject: 'WhatsApp booking brief',
    message: "Hi Panda Smart, I filled in the WhatsApp booking brief on your site. {answers}. A bit more about the shop: ",
    sep: '. ',
    join: ', ',
  },
  finePrint: [
    '“From S$X a month” is an indicative starting price in Singapore dollars. What you pay is agreed in writing before you start.',
    'Meta charges its own fees for reminders sent as templates and, since 1 October 2026, for ordinary replies beyond 1,000 a month per number. The shop pays these on top of the monthly fee.',
    'The bot answers only from the information you provide. It does not give medical, legal or financial advice.',
    'The main picture is a real screenshot of the shop inbox. The shop, customer and booking are sample data.',
  ],
  faqTitle: 'Before you start',
  faq: [
    {
      q: 'Is this a general AI chatbot?',
      a: 'No. It answers only from your own FAQ and runs your booking or ordering flow. WhatsApp’s business terms do not allow general-purpose AI chat assistants, and anything it cannot answer goes to you.',
    },
    {
      q: 'What does it cost?',
      a: 'From S$99 a month for one shop and one WhatsApp number. Meta’s own message fees are separate and paid by the shop: template messages such as reminders, and ordinary replies beyond the 1,000 a month that Meta gives each number free. The price for your shop is agreed in writing before you start.',
    },
    {
      q: 'Do my customers need an app?',
      a: 'No. They use WhatsApp as they do now. You use a dashboard on your phone or computer.',
    },
    {
      q: 'Can a person take over the chat?',
      a: 'Yes. A customer can ask for staff, and you can take over any chat from the dashboard and reply yourself.',
    },
  ],
  requests: {
    title: 'What shops ask about most',
    lead: 'Salons, clinics, tuition centres, bakeries and food shops usually start with one of two flows: bookings or orders. Both run in the same WhatsApp chat, with your FAQ answered along the way.',
    contactCta: 'Or send a short description from the contact page',
    items: [
      {
        q: 'Can two customers book the same slot?',
        a: 'No. A slot is held while one customer is choosing, and the booking is checked again before it is saved, so the same slot cannot be taken twice.',
      },
      {
        q: 'Can it stop me taking too many orders?',
        a: 'Yes. Set a daily limit for each item, and orders stop once the limit for that pickup day is reached.',
      },
      {
        q: 'How do customers pay?',
        a: 'For orders, the customer gets your PayNow details after ordering, and you mark the order paid in the dashboard. Taking card payments in the chat is not part of the service.',
      },
      {
        q: 'Will I know when something comes in?',
        a: 'Yes. You get a WhatsApp message for a new booking, a cancellation, a change, a new order, or a customer asking for staff.',
      },
    ],
  },
}
