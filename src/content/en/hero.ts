import type { Content } from '../types'

export const hero: Content['hero'] = {
  showroomCta: 'Try the 3D showroom',
  eyebrow: 'Smart home installation · Singapore',
  titleLead: 'Smart home installation',
  titleAccent: 'for Singapore homes.',
  lead: 'One app for the lights, aircon, curtains, locks and cameras, whatever the brand. It runs on a box in your home, keeps working when the internet drops, and the system itself has no monthly fee.',
  primaryCta: 'Book a consultation',
  secondaryCta: 'See what we install',
  ctaNote: 'In English or Chinese · HDB, condo and landed homes across Singapore',
  renderAlt: '3D render of the showroom living room in the evening, with the lights on',
  trust: [
    'Runs locally, keeps working offline',
    'Mix brands without lock-in',
    'No subscription to switch on a light',
    'Admin login and device list handed to you',
  ],
  also: {
    label: 'Also from Panda',
    signage: 'Panda Signage',
    hardware: 'Panda Control room control',
    software: 'WhatsApp AI booking',
  },
  protocols: 'Works with Zigbee · Thread · Matter',
  imageAlt:
    'Illustrative photo: modern living room with a corner sofa, curtains and track lighting',
  panel: {
    title: 'Home',
    subtitle: 'All systems normal',
    rooms: ['Living', 'Master', 'Kitchen', 'Bedroom'],
    scenes: [
      { name: 'Good morning', detail: 'Curtains open · Aircon off' },
      { name: 'Movie night', detail: 'Lights 15% · Blinds down' },
      { name: 'Away', detail: 'Locks armed · Cameras on' },
    ],
    status: 'Local control · interactive demo',
  },
}
