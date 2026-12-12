import type { Content } from '../types'

export const homes: Content['homes'] = {
  eyebrow: 'Your home',
  title: 'Your home type decides what is easy',
  lead: 'A resale flat, a BTO you have not collected yet and a condo with an MCST each need a different plan.',
  items: [
    {
      id: 'bto',
      title: 'BTO & new keys',
      subtitle: 'Best possible timing',
      body: 'Before renovation is the cheapest moment to get this right. Switch positions, neutral wires and network points cost little at the layout stage, and mean hacking walls later.',
      bullets: [
        'Smart-ready electrical and network layout review',
        'Neutral wires and deeper back boxes where needed',
        'Coordinated with your ID and electrician',
      ],
      imageAlt: 'Illustrative photo: high-rise apartment blocks among trees',
    },
    {
      id: 'hdb',
      title: 'HDB resale & existing flats',
      subtitle: '3-room to executive',
      body: 'Existing flats upgrade without tearing up walls. We survey what your wiring actually supports, then pick devices that fit it.',
      bullets: [
        'Wiring survey before anything is ordered',
        'No-neutral and retrofit-friendly options',
        'Staged rollout — start with one area, extend later',
      ],
      imageAlt: 'Illustrative photo: a colourful residential block beside an open lawn',
    },
    {
      id: 'condo',
      title: 'Condominiums',
      subtitle: 'Working within MCST rules',
      body: 'Renovation windows, facade restrictions, and building systems that need to coexist rather than be replaced.',
      bullets: [
        'Solutions that respect MCST renovation rules',
        'Coexist with building intercom and access systems',
        'Wireless-first where drilling is restricted',
      ],
      imageAlt:
        'Illustrative photo: condominium towers beside a river and bridge',
    },
    {
      id: 'landed',
      title: 'Landed & larger homes',
      subtitle: 'Multi-storey, multi-household',
      body: 'Bigger homes need real network design before clever automations: coverage across floors, a perimeter to cover, and several generations with different expectations.',
      bullets: [
        'Structured network and mesh coverage planning',
        'Gate, perimeter and multi-camera integration',
        'Simple physical controls alongside the app',
      ],
      imageAlt: 'Illustrative photo: a modern house with terraces behind a tree',
    },
  ],
  areas: {
    title: 'Serving homes across Singapore',
    lead: 'HDB estates, condos and landed homes in every region.',
    regions: [
      { name: 'Central', towns: 'Bishan · Toa Payoh · Queenstown · Bukit Merah · Bukit Timah · Novena' },
      { name: 'East', towns: 'Tampines · Bedok · Pasir Ris' },
      { name: 'North', towns: 'Woodlands · Yishun · Sembawang' },
      { name: 'North-East', towns: 'Punggol · Sengkang · Hougang · Ang Mo Kio · Serangoon' },
      { name: 'West', towns: 'Jurong · Bukit Batok · Choa Chu Kang · Clementi · Bukit Panjang · Tengah' },
    ],
  },
  note: 'Scope and pricing are quoted after a site assessment. We do not publish package prices that would need a dozen assumptions to be meaningful.',
}
