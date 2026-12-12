import type { Content } from '../types'

export const solutions: Content['solutions'] = {
  eyebrow: 'Solutions',
  title: 'Six areas, one system',
  lead: 'Start with one or two and add the rest later. Every area runs on the same controller, so nothing you install first has to be replaced.',
  items: [
    {
      id: 'lighting',
      title: 'Lighting & scenes',
      body: 'Warm and dim in the evening, bright for cleaning, and no hunting for the right app at midnight.',
      bullets: [
        'Smart switches, dimmers or bulbs, chosen per circuit',
        'No-neutral options for older HDB wiring',
        'Physical switches always keep working',
      ],
    },
    {
      id: 'climate',
      title: 'Aircon & comfort',
      body: 'Comfort here is an aircon and humidity problem. Split units and fans respond to real room conditions.',
      bullets: [
        'IR or manufacturer-module control for common split units',
        'Temperature and humidity sensors, not guesswork',
        'Auto-off when a window opens or the room empties',
      ],
    },
    {
      id: 'shades',
      title: 'Curtains & blinds',
      body: 'Morning light, afternoon heat and privacy handled without anyone touching a remote.',
      bullets: [
        'Motorised curtain tracks, roller and zip blinds',
        'Sunrise, sunset and west-sun scheduling',
        'Partial-open positions for glare control',
      ],
    },
    {
      id: 'security',
      title: 'Doors & security',
      body: 'Digital locks, door sensors and cameras on one dashboard, with local recording where supported.',
      bullets: [
        'Digital lock and gate status in one view',
        'Door, window and motion sensors with useful alerts',
        'Away, home and night modes',
      ],
    },
    {
      id: 'control',
      title: 'Control surfaces',
      body: 'Wall keypads, a wall tablet or a phone, so guests, helpers and grandparents can use it without installing an app.',
      bullets: [
        'Custom phone and tablet dashboards',
        'Wall-mounted tablet or scene keypads',
        'Simple mode for anyone who just wants a button',
      ],
    },
    {
      id: 'energy',
      title: 'Energy & monitoring',
      body: 'See where the electricity actually goes. Useful for aircon-heavy homes, solar or an EV charger.',
      bullets: [
        'Whole-home or per-circuit monitoring',
        'Aircon runtime and consumption breakdowns',
        'Water leak, smoke and gas sensors',
      ],
    },
  ],
}
