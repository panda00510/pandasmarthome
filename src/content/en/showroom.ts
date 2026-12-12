import type { Content } from '../types'

export const showroom: Content['showroom'] = {
  eyebrow: '3D showroom',
  title: 'Walk through a smart HDB flat before you commit',
  lead: 'Open the interactive 3D flat in your browser, switch scenes room by room, and see what each device does before anything is installed.',
  status: 'Screen recording of the 3D showroom',
  play: 'Play the showroom clip',
  pause: 'Pause the showroom clip',
  plans: [
    { id: '3room', label: 'HDB 3-Room' },
    { id: '4room', label: 'HDB 4-Room' },
    { id: '5room', label: 'HDB 5-Room' },
  ],
}
