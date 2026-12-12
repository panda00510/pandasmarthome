import type { Content } from '../types'

export const process: Content['process'] = {
  eyebrow: 'How it works',
  title: 'From first conversation to handover',
  lead: 'Five steps. You see a written device list, network plan and scope before anything is bought, and you get the admin login at the end.',
  steps: [
    {
      title: 'Consultation',
      body: 'How the household actually lives, what annoys you today, and what you already own.',
    },
    {
      title: 'Survey & system design',
      body: 'A site visit or floor plan review, then a written device list, network plan and scope.',
    },
    {
      title: 'Coordination',
      body: 'We work alongside your interior designer, contractor and electrician before the walls close.',
    },
    {
      title: 'Installation & configuration',
      body: 'Devices installed, controller commissioned, dashboards built and automations tuned.',
    },
    {
      title: 'Handover & support',
      body: 'A walkthrough, written documentation, admin credentials, and a support arrangement.',
    },
  ],
  note: 'Electrical work is carried out by appropriately licensed personnel in accordance with Singapore requirements.',
}
