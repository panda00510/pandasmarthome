import type { Content } from '../types'

export const situations: Content['situations'] = {
  eyebrow: 'By situation',
  items: [
    {
      id: 'away',
      path: 'solutions/away-from-home/',
      title: 'Away from home',
      body: 'Everything off as you leave, alerts worth reading while you are out, and a cool room when you are back.',
      imageAlt: '3D render of the showroom flat in away mode, lights off',
    },
    {
      id: 'nights',
      path: 'solutions/nights-and-sleep/',
      title: 'Bedtime and nights',
      body: 'A bedtime button by the bed, aircon that eases off once you are asleep, and a low light for the walk in the dark.',
      imageAlt: '3D render of the showroom bedroom at night, one bedside lamp on',
    },
    {
      id: 'family',
      path: 'solutions/family-home/',
      title: 'A home for the whole family',
      body: 'Wall switches anyone can use, a door code for each person, and gentle checks on older parents without cameras.',
      imageAlt: '3D render of the whole showroom flat in the evening, rooms lit',
    },
  ],
}
