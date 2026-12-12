import type { Content } from '../types'

export const contact: Content['contact'] = {
  eyebrow: 'Get in touch',
  title: 'Tell us about your home',
  lead: 'Share your home type and what you would like to solve first. We reply with what is worth doing first, what can wait, and what to skip.',
  detailsTitle: 'Contact',
  pendingDetails: 'Contact details to be confirmed',
  pendingDetailsNote:
    'Phone, email and WhatsApp are not published yet. Once configured, they appear here and in the buttons above.',
  labels: {
    email: 'Email',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    address: 'Office',
    serviceArea: 'Service area',
  },
  form: {
    title: 'Enquiry',
    name: 'Name',
    namePlaceholder: 'Your name',
    contact: 'Email or phone',
    contactPlaceholder: 'Email or +65 number',
    contactHelp: 'Used only to reply to this enquiry.',
    homeType: 'Home type',
    homeTypeOptions: [
      'Select…',
      'BTO / new keys',
      'HDB resale or existing flat',
      'Condominium',
      'Landed property',
      'Other / not sure yet',
    ],
    startWith: 'What would you like to start with? (optional)',
    startWithOptions: [
      'Select…',
      'Lighting & scenes',
      'Aircon & comfort',
      'Curtains & blinds',
      'Doors & security',
      'Controls & dashboards',
      'Energy & monitoring',
      'Custom AI hardware (ESP32)',
      'Digital signage',
      'Not sure yet, advise me',
    ],
    message: 'What would you like to solve? (optional)',
    messagePlaceholder:
      'e.g. Aircon in two bedrooms, curtains in the living room, and one app for everything.',
    submit: 'Send enquiry',
    submitViaEmail: 'Send by email',
    submitting: 'Sending…',
    consent: 'By sending this enquiry you agree that we handle your contact details as described in our {privacy}.',
    privacyLink: 'privacy policy',
    viaEmailNote:
      'This opens your email app with the enquiry filled in — press send there and it comes straight to us.',
  },
  states: {
    unconfiguredTitle: 'Form endpoint not configured',
    unconfiguredBody:
      'This deployment has no form endpoint and no contact email set, so the form cannot submit and will not pretend to. Set VITE_FORM_ENDPOINT or VITE_CONTACT_EMAIL in the environment to enable it.',
    successTitle: 'Enquiry sent',
    successBody: 'Thank you — we have received your message and will be in touch.',
    mailtoTitle: 'Your email app should now be open',
    mailtoBody:
      'The enquiry has been filled in for you. It only reaches us once you press send in your email app.',
    mailtoFallback: 'Nothing opened? Email us directly at',
    errorTitle: 'Could not send',
    errorBody:
      'Something went wrong sending the form. Please try again, or reach us through one of the contact channels listed.',
    required: 'This field is required.',
    invalidContact: 'Enter a valid email address or phone number.',
  },
  whatsappCta: 'Message on WhatsApp',
  whatsappGreeting: "Hi Panda Smart, I'd like to plan a smart home.",
  emailCta: 'Email us',
  mailSubject: 'Smart home enquiry',
}
