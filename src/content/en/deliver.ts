import type { Content } from '../types'

export const deliver: Content['deliver'] = {
  eyebrow: 'What you receive',
  items: [
    {
      id: 'scope',
      tag: 'Before ordering',
      title: 'Written scope and device list',
      body: 'The rooms, devices and work we agree, in writing, before anything is ordered.',
    },
    {
      id: 'plan',
      tag: 'Before installing',
      title: 'Network and wiring plan',
      body: 'Where the controller, access points and cabling go, and what your wiring can support.',
    },
    {
      id: 'handover',
      tag: 'At handover',
      title: 'Handover pack',
      body: 'Admin credentials, a device inventory and a walkthrough, so you can run the system yourself.',
    },
  ],
}
