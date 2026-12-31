import type { Content } from '../types'

export const maintenance: Content['maintenance'] = {
  navLabel: 'Website and system maintenance',
  eyebrow: 'Website and system maintenance',
  title: 'Someone to look after the website or system you already have',
  lead: 'The person who built it has moved on, or nobody has time for it. We keep the software updated, take backups, check that the forms and bookings still work, and fix things when they break.',
  metaTitle: 'Website Maintenance Singapore, from S$80 a Month | Panda Smart',
  metaDescription:
    'Website maintenance in Singapore from S$80 a month, small systems from S$160. Urgent faults started within 4 working hours. Free check before you pay.',
  enquire: 'Get a free check',
  enquireAll: "Hi Panda Smart, I'd like a free check of a website or system. The address is: ",
  priceCta: 'See what the monthly fee covers',
  facts: [
    { value: 'From S$80', label: 'a month for a website, S$160 for a small system' },
    { value: '4 working hours', label: 'at most before we start on an urgent fault' },
    { value: 'Free', label: 'first check, even if someone else built it' },
  ],
  check: {
    title: 'Is anyone looking after yours?',
    lead: 'Five questions, about a minute.',
    yes: 'Yes',
    no: 'No / not sure',
    items: [
      {
        id: 'access',
        q: 'Can you log in to the domain, the hosting and the admin page?',
        fix: 'Find the logins first. Every repair starts there. Old invoices and renewal emails show which companies to contact.',
      },
      {
        id: 'form',
        q: 'Have you tested your own contact form or booking page this month?',
        fix: 'Send yourself a test today, from your phone. A broken form gives no warning: enquiries just stop.',
      },
      {
        id: 'backup',
        q: 'Is there a recent backup, and has anyone tried restoring it?',
        fix: 'Take a full backup of the files and the database, then restore it once to a spare copy to see that it works.',
      },
      {
        id: 'updates',
        q: 'Does someone update the software behind it?',
        fix: 'Take a backup, then update a little at a time. Old software stops getting security fixes.',
      },
      {
        id: 'person',
        q: 'If it broke this morning, do you know who would fix it?',
        fix: 'Decide who to call before you need them, during which hours, and what it costs.',
      },
    ],
    progress: '{done} of {total} answered',
    allGoodTitle: 'All five are covered',
    allGoodBody: 'Someone is already doing this well, so you may not need us. Run the same check again next month.',
    gapsTitle: '{n} of 5 to sort out first',
    gapsNote: 'You can do these yourself, or send us the list and we will check the site for free.',
    send: 'Send my answers on WhatsApp',
    message: 'Hi Panda Smart, I did the five-question check. I need help with: {gaps}. My website or system is: ',
    join: '; ',
    shortNames: { access: 'logins', form: 'testing the form', backup: 'backups', updates: 'updates', person: 'who fixes it' },
    privacy: 'Your answers stay on this page until you press send.',
  },
  casesTitle: 'When to ask us',
  cases: [
    {
      id: 'left',
      title: 'The developer has stopped replying',
      body: 'We go through what you still hold: the domain, the hosting, the code and the data. Then we tell you whether we can take it on.',
      link: { label: 'What to collect first', path: 'guides/take-over-website-system-previous-developer/' },
    },
    {
      id: 'silent',
      title: 'Enquiries have gone quiet',
      body: 'It may be a slow month, or a form that stopped sending. We test the form, the booking page and the emails they send.',
      link: { label: 'A monthly check you can do yourself', path: 'guides/website-small-system-maintenance-singapore/' },
    },
    {
      id: 'login',
      title: 'Only a former colleague can log in',
      body: "We help you move the accounts into the company's name, in an order that keeps the site running.",
    },
    {
      id: 'old',
      title: 'It works, but nobody dares update it',
      body: 'We back it up first, update a little at a time, and try the pages your customers use after each step.',
    },
  ],
  priceTitle: 'What the monthly fee covers',
  priceLabel: 'Indicative starting price',
  priceFrom: 'From {amount} a month',
  prices: [
    {
      id: 'website',
      title: 'Website',
      body: 'A company site, or a small shop site with a form.',
      hours: 'Includes 1 hour of work a month',
      priceSgd: 80,
    },
    {
      id: 'system',
      title: 'Small system',
      body: 'Bookings, stock, rosters or an internal tool, with a login and a database.',
      hours: 'Includes 2 hours of work a month',
      priceSgd: 160,
    },
  ],
  inTitle: 'Uses the included hours',
  inItems: [
    'Software updates and backups',
    'Checking that the pages, forms and security certificate still work',
    'Finding and fixing faults',
    'Small changes to text, pictures and prices',
  ],
  extraTitle: 'Quoted before we do it',
  extraItems: [
    'Work beyond the included hours',
    'New features and new pages',
    'Moving to a new host, or a major version upgrade',
  ],
  outTitle: 'Not included',
  outItems: [
    'Hosting, domain and licence fees, which you pay to the provider directly',
    'Small repairs to a system whose source code is gone. There we can only talk about a rebuild',
    'Penetration testing and round-the-clock security monitoring, which are licensed services in Singapore',
  ],
  priceBody:
    'These are starting prices. We check the site or system first, free of charge, and you get the monthly price and what it covers in writing before you decide.',
  hoursTitle: 'When we work, and how fast we start',
  hours: [
    { term: 'Working hours', body: 'Monday to Friday, 10:00 to 18:00, except public holidays.' },
    { term: 'Urgent faults', body: 'We start within 4 working hours. Report one at 17:00 on a Friday and we start by 13:00 on Monday.' },
    { term: 'What counts as urgent', body: 'It is written in your quote. Usually: the site will not open, or customers cannot book, order or contact you.' },
    { term: 'Starting is not the same as fixed', body: 'Some faults take minutes and some depend on your hosting company. We tell you what we found and what happens next.' },
  ],
  processTitle: 'How it starts',
  steps: [
    { title: 'Send the address', body: 'Tell us what it does and what worries you. No passwords at this stage.' },
    { title: 'Free check', body: 'We look at what you have and say whether we can take it on. If a rebuild is the better choice, we say so.' },
    { title: 'Written quote', body: 'The monthly price, the hours, what counts as urgent, and what is left out.' },
    { title: 'First month', body: 'We list every account and who holds it, take a full backup, then deal with the most pressing problems.' },
  ],
  datesTitle: 'Two dates to check now',
  datesLead: 'Ask whoever runs your site about these. If nobody does, send us the address.',
  dates: [
    {
      date: '31 December 2026',
      title: 'Security fixes for PHP 8.2 end',
      body: 'Many websites run on PHP, including every WordPress site. On version 8.2 or older, plan the move to a newer one.',
      source: { label: "PHP's support schedule", href: 'https://www.php.net/supported-versions.php' },
    },
    {
      date: '10 February 2027',
      title: "Let's Encrypt certificates get shorter",
      body: 'New certificates from this widely used free provider will last 64 days by default instead of 90. If someone renews yours by hand, it is time to automate it.',
      source: { label: "Let's Encrypt announcement", href: 'https://letsencrypt.org/2025/12/02/from-90-to-45' },
    },
  ],
  faqTitle: 'Common questions',
  faq: [
    {
      q: 'How much does website maintenance cost?',
      a: 'From S$80 a month for a website, with 1 hour of work included, and from S$160 a month for a small system, with 2 hours. The final price follows a free check and is agreed in writing. Hosting, domain and licence fees are separate.',
    },
    {
      q: 'What if a job needs more than the included hours?',
      a: 'We tell you first and quote the extra. Nothing is added to the bill without your agreement.',
    },
    {
      q: 'Can you look after a website another company built?',
      a: 'Often, yes. It depends on whether the code, the database and the logins are available, and on how old the software is. The check that answers this is free.',
    },
    {
      q: 'My website only has five pages. Do I need a monthly plan?',
      a: 'Perhaps not. A site with plain pages and no login has little to update. You can do the monthly check in our guide yourself and only call us when something breaks.',
    },
    {
      q: 'What do I keep if I stop?',
      a: 'Everything. The accounts should be in your company’s name from the start, so the site, the code and the data stay with you.',
    },
    {
      q: 'You built our system. Do we need this too?',
      a: 'Not at first. A new system from us includes 3 months of basic support. After that you can move to monthly maintenance, or leave it.',
    },
  ],
}
