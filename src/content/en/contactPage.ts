import type { Content } from '../types'

export const contactPage: Content['contactPage'] = {
  navLabel: 'Contact & quotes',
  metaTitle: 'Contact Panda Smart | Meeting Rooms, Signage, Smart Home',
  metaDescription:
    'Ask about Panda Control meeting room control, Panda Signage, WhatsApp AI booking or smart home installation.',
  eyebrow: 'Contact',
  title: 'Contact us about your rooms, screens or shop',
  lead: 'Choose a project or tell us what you have in mind. We can reply in English or Chinese.',
  nextTitle: 'What happens after you send it',
  next: [
    {
      title: 'We read it and reply',
      body: 'We reply on the email or phone number you give, in English or Chinese, with an honest view of what is worth doing.',
    },
    {
      title: 'We confirm the details',
      body: 'For meeting rooms, we ask for the equipment list. For WhatsApp booking, we show you a demo. For a home, we discuss what you want to control.',
    },
    {
      title: 'You review the next step',
      body: 'We agree the scope and the price in writing before any work starts.',
    },
  ],
  note: 'Sending this form does not book a date or commit you to anything. Timing is agreed with the written scope.',
  otherTitle: 'Asking about something specific?',
  other: [
    {
      path: 'room-control/',
      label: 'Panda Control',
      body: 'Meeting room control, and the meeting room package with door panels.',
    },
    {
      path: 'ai-booking/',
      label: 'WhatsApp AI booking',
      body: 'A quick brief about your shop, for a demo of bookings or orders on WhatsApp.',
    },
    {
      path: 'signage/',
      label: 'Panda Signage',
      body: 'Information screens and meeting room door panels.',
    },
    {
      path: 'smart-home/',
      label: 'Panda Smart Home',
      body: 'Smart home installation for HDB, BTO, condo and landed homes.',
    },
  ],
}
