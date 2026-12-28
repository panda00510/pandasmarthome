import type { Content } from '../types'

export const nav: Content['nav'] = {
  items: [
    { id: 'solutions', label: 'By function and scenario' },
    { id: 'software', label: 'WhatsApp AI booking' },
    { id: 'custom', label: 'Custom systems and maintenance' },
    { id: 'homes', label: 'By home type' },
    { id: 'process', label: 'How it works' },
  ],
  showroom: '3D showroom',
  cta: 'Start a project',
  groups: {
    smartHome: 'Smart Home',
    business: 'For business',
    resources: 'Resources',
  },
}
