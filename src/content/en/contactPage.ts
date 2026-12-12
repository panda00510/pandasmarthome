import type { Content } from '../types'

export const contactPage: Content['contactPage'] = {
  navLabel: 'Contact & quotes',
  metaTitle: 'Contact Smart Home Installation Singapore | Panda',
  metaDescription:
    'Ask about smart home installation, Panda Signage, a pre-order desk device, or custom hardware and software.',
  eyebrow: 'Contact',
  title: 'Contact us about smart home installation',
  lead: 'Choose a project or tell us what you have in mind. We can reply in English or Chinese.',
  nextTitle: 'What happens after you send it',
  next: [
    {
      title: 'We read it and reply',
      body: 'We reply on the email or phone number you give, in English or Chinese, with an honest view of what is worth doing.',
    },
    {
      title: 'We confirm the details',
      body: 'For a pre-order, we confirm the model and availability. For custom work, we discuss the intended use and requirements.',
    },
    {
      title: 'You review the next step',
      body: 'We confirm the price before a pre-order. For installation or custom work, we agree the scope and quote in writing before work starts.',
    },
  ],
  note: 'Sending this form does not book a date or commit you to anything. Timing is agreed with the written scope.',
  otherTitle: 'Asking about something specific?',
  other: [
    {
      path: 'custom-hardware/',
      label: 'Custom AI hardware',
      body: 'A short project brief for the device you have in mind.',
    },
    {
      path: 'software/',
      label: 'Custom software',
      body: 'A short brief for booking, inventory, bots or internal tools.',
    },
    {
      path: 'signage/',
      label: 'Panda Signage',
      body: 'Information screens and meeting room door panels.',
    },
    {
      path: 'products/',
      label: 'Desk screen devices',
      body: 'Pre-order a device, or ask for custom features.',
    },
  ],
}
