import type { Content } from '../types'

export const nav: Content['nav'] = {
  items: [
    { id: 'solutions', label: 'By function and scenario' },
    { id: 'products', label: 'Desk AI devices' },
    { id: 'software', label: 'Custom software' },
    { id: 'homes', label: 'By home type' },
    { id: 'process', label: 'How it works' },
  ],
  showroom: '3D showroom',
  cta: 'Start a project',
  groups: {
    hardware: 'AI Hardware',
    smartHome: 'Smart Home',
    business: 'Business',
    resources: 'Resources',
  },
}
