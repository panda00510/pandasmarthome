import type { Content } from '../types'

export const compatibility: Content['compatibility'] = {
  eyebrow: 'Compatibility',
  title: 'Brands and systems we commonly integrate',
  lead: 'An indicative list of what we meet in Singapore homes, not a catalogue of what we sell. Some products integrate locally, some only through a cloud API — we confirm the specific model before it goes into a plan.',
  groups: [
    {
      title: 'Lighting & switches',
      brands: [
        'Philips Hue',
        'IKEA',
        'Aqara',
        'Sonoff',
        'Shelly',
        'Yeelight',
        'Tuya-based brands',
        'Zigbee & Matter switches',
      ],
    },
    {
      title: 'Air conditioning & fans',
      brands: [
        'Daikin',
        'Mitsubishi Electric',
        'Panasonic',
        'LG',
        'Samsung',
        'Midea',
        'IR-controlled split units',
        'DC ceiling fans',
      ],
    },
    {
      title: 'Curtains, blinds & motors',
      brands: [
        'Aqara',
        'SwitchBot',
        'Zemismart',
        'Somfy',
        'Dooya',
        'Tuya motor controllers',
      ],
    },
    {
      title: 'Locks, access & sensors',
      brands: [
        'igloohome',
        'Yale',
        'Samsung digital locks',
        'Kaadas',
        'Aqara sensors',
        'SwitchBot',
        'Zigbee & Z-Wave contact sensors',
      ],
    },
    {
      title: 'Cameras & recording',
      brands: [
        'Reolink',
        'Hikvision',
        'Dahua',
        'Ubiquiti',
        'ONVIF / RTSP cameras',
        'Frigate local NVR',
      ],
    },
    {
      title: 'Voice, media & ecosystems',
      brands: [
        'Apple Home',
        'Google Home',
        'Amazon Alexa',
        'Sonos',
        'Chromecast',
        'Local voice assistants',
      ],
    },
  ],
  disclaimer:
    'Panda Smart integrates compatible third-party products through supported connection methods. Product names and trademarks belong to their respective owners. Compatibility does not imply official partnership or endorsement.',
}
