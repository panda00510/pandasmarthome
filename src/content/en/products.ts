import type { Content } from '../types'

export const products: Content['products'] = {
  eyebrow: 'Products',
  title: 'Desk screen devices and smart home devices',
  lead: 'Four finished desk devices with the enclosure, screen and firmware already in place: plug in and use. Open for pre-order at indicative prices, confirmed on WhatsApp before you order. Further down: the smart home devices we supply and install as part of a plan.',
  metaTitle: 'Desk Screen Devices & Smart Home Devices | Panda',
  metaDescription:
    'Pre-order desk screen devices in Singapore, plus the switches, sensors, curtain motors, locks and hubs we supply and install as part of a plan.',
  status: 'Pre-order / Coming soon',
  priceLabel: 'Indicative price',
  priceFrom: 'from {amount}',
  illustration: 'Illustration',
  sampleScreen: 'Real product screen · sample data',
  enquire: 'Pre-order on WhatsApp',
  enquireTemplate: "Hi Panda Smart, I'd like to pre-order the {product} (indicative price {price}).",
  enquireAll:
    "Hi Panda Smart, I'd like to pre-order a desk screen device (voice assistant, touch panel, pixel clock or weather display). Please tell me the timing and the price.",
  homeTitle: 'Screen devices, ready to plug in',
  homeLead:
    'Four finished desk devices — a voice assistant, a touch panel, a pixel clock and a weather display. Not in stock yet: open for pre-order, with indicative prices.',
  homeCustom: 'We can customize the features to what you need.',
  homeCta: 'See the products',
  custom: {
    eyebrow: 'Custom',
    title: 'Custom features on request',
    body: 'Tell us what you need — screen layout, data sources like NEA weather or bus arrivals, Home Assistant integration, languages, branding for shops or offices — and we will build it into the firmware.',
    examples: ['Screen layout', 'NEA weather', 'Bus arrivals', 'Home Assistant', 'Languages', 'Shop or office branding'],
    cta: 'Request customization',
    message:
      "Hi Panda Smart, I'd like custom features on a desk screen device (screen layout, data, Home Assistant, languages or branding). Here's what I need: ",
    cardTemplate: "Hi Panda Smart, I'd like to customize the {product}. Here's what I need: ",
    tag: 'Customizable',
  },
  noteLabel: 'Worth knowing.',
  points: [
    {
      title: 'Singapore stock and support',
      body: 'Sold and supported from Singapore, so there is someone here to ask. This batch is not in stock yet.',
    },
    {
      title: 'Pre-configured, plug in and use',
      body: 'Enclosure, screen and firmware are already in place. These are not bare boards to assemble.',
    },
    {
      title: 'Chinese and English setup guide',
      body: 'Each device comes with a setup guide in Chinese and English.',
    },
    {
      title: 'USB 5V power',
      body: 'Powered from USB 5V. A mains power adapter is not included.',
    },
    {
      title: 'Add it to an installation',
      body: 'Any of these can be bundled with a smart home installation. Installation is quoted separately.',
    },
  ],
  items: [
    {
      id: 'voice',
      title: 'AI Voice Assistant Desk Device',
      short: 'Voice assistant',
      summary: 'A desk device that listens and replies in Chinese and English, with a screen that shows expressions.',
      body: 'Built on an ESP32-S3 board and based on the Xiaozhi voice assistant. The enclosure, screen and firmware are already installed, and it is powered by USB-C.',
      priceSgd: 69,
      specs: ['ESP32-S3', 'Chinese and English voice', 'Screen with expressions', 'USB-C power'],
      note: 'AI conversations use a server. Cloud-based replies need internet access. A mains adapter is not included. The setup guide is in English and Chinese.',
    },
    {
      id: 'panel',
      title: 'Home Assistant Touch Panel',
      short: 'Touch panel',
      summary: 'A 4–7 inch touchscreen on a desk stand, opened onto a Home Assistant dashboard prepared for Singapore.',
      body: 'An ESP32-S3 panel running ESPHome and LVGL, pre-configured for Home Assistant, with an NEA weather card and an LTA bus-arrival card. It needs a Home Assistant system to connect to. The desk stand is included.',
      priceSgd: 89,
      specs: [
        'ESP32-S3, 4–7 inch touchscreen',
        'ESPHome and LVGL',
        'Works with Home Assistant',
        'NEA weather and LTA bus arrival',
        'Desk stand included',
      ],
      note: 'The size within 4–7 inches is confirmed when you enquire. Wall-mounting is an installation service, quoted separately — the price here is for the desk unit. A mains power adapter is not included.',
    },
    {
      id: 'pixel',
      title: 'Smart Pixel Clock',
      short: 'Pixel clock',
      summary: 'A 32×8 pixel display for the time, plus local weather, bus arrivals and notifications.',
      body: 'An AWTRIX-style 32×8 pixel display in an enclosure, pre-flashed with Home Assistant integration. With a Home Assistant system it can show the time, local weather, bus arrivals and notifications. Powered by USB 5V.',
      priceSgd: 65,
      specs: [
        '32×8 pixel display',
        'Pre-flashed for Home Assistant',
        'Time, local weather, bus arrivals, notifications',
        'USB 5V power',
      ],
      note: 'Weather, bus and notification views need a Home Assistant system. A mains power adapter is not included.',
    },
    {
      id: 'weather',
      title: 'Desk Weather & Clock Display',
      short: 'Weather display',
      summary: 'A small colour screen for NEA weather, the time and a calendar.',
      body: 'An ESP32 and a colour screen in an enclosure. It shows NEA weather, the time and a calendar, and uses Wi-Fi to load the weather. Powered by USB 5V.',
      priceSgd: 35,
      specs: ['ESP32 and a colour screen', 'NEA weather, time and calendar', 'USB 5V power'],
      note: 'A mains power adapter is not included. This is a desk display, not a Home Assistant panel.',
    },
  ],
  finePrint: [
    'Not in stock. The status on every device is pre-order / coming soon. We confirm timing on WhatsApp before you commit.',
    '“From S$X” is an indicative starting price in Singapore dollars, not a checkout price. The amount you pay is agreed before anything is ordered.',
    'The drawings are illustrations, not photographs of finished units.',
    'No mains power adapter is included. Each device runs on USB 5V.',
  ],
  nav: { group: 'Products', devices: 'Desk screen devices', install: 'Smart home devices' },
  install: {
    eyebrow: 'Supplied and installed',
    title: 'Smart home devices we supply and install',
    lead: 'The devices that go into a home we set up. We pick models that run on your local network over Zigbee, Thread or Matter, so they keep working without the internet and are not tied to one brand.',
    note: 'No prices are listed here. The right model depends on your wiring, your walls and what you already own, so these are quoted as part of a plan after we have seen the home.',
    cta: 'Ask about devices for your home',
    message: "Hi Panda Smart, I'd like to ask about smart home devices for my home. My home type and what I want to control: ",
    learn: 'How we plan this',
    groups: [
      {
        id: 'switches-lighting',
        title: 'Switches and lighting',
        body: 'Wall switches that still work by hand, and glare-free lights that dim and shift colour tone across the day.',
        items: [
          'Smart wall switches (standard 86 box, neutral or no-neutral, custom key scenes and matching sockets)',
          'Dimmers and anti-glare recessed downlights / spotlights (thin-profile for low ceilings, Ra90+ colour, tunable 2700K–6000K)',
          'Full-spectrum ceiling lights with reading, relax and sleep scenes',
          'Smart bulbs, LED strips and wireless scene buttons',
        ],
        path: 'solutions/smart-lighting/',
      },
      {
        id: 'sensors',
        title: 'Sensors',
        body: 'Small battery or mains sensors that let the home react on its own and warn you early.',
        items: [
          '24GHz mmWave presence radar (detects still occupants) and motion sensors',
          'Door and window contacts',
          'Temperature and humidity sensors',
          'Water-leak sensors',
          'Photoelectric smoke alarms with local siren',
        ],
        path: 'guides/water-smoke-humidity-sensors-singapore/',
      },
      {
        id: 'curtains-locks-security',
        title: 'Curtains, locks and security',
        body: 'Hidden motorised curtains and blinds, the main door, and cameras that record locally where supported.',
        items: [
          'Slim hidden curtain motors with custom straight, L-shape, U-shape and curved tracks (with manual pull when power is off)',
          'Roller and zip blind motors',
          'Digital door locks (fingerprint, PIN, NFC / IC card, 3D face or video intercom options, mechanical backup key)',
          'Video doorbells',
          'Indoor pan-tilt and outdoor weatherproof (IP66) cameras with human detection, privacy shutter, PoE options and local recording',
        ],
        path: 'solutions/smart-door-locks/',
        also: {
          label: 'Security and renovation questions',
          path: 'guides/smart-home-security-renovation-faq-singapore/',
        },
      },
      {
        id: 'hubs-gateways',
        title: 'Panels, hubs and gateways',
        body: 'Wall control screens sized to the room, the box that runs the home locally, and bridges for each device type.',
        items: [
          'Wall-mounted central control panels (4″ for bedrooms, 7″ for living rooms, larger panoramic screens for main spaces)',
          'Local hub with Home Assistant pre-installed',
          'Zigbee, Thread and Matter gateways',
          'Aircon, fan and ventilation wall thermostats, plus infrared aircon controllers',
          'Smart plugs and energy meters',
        ],
        path: 'solutions/home-control/',
      },
    ],
  },
  preparing:
    'The AI edge box for existing CCTV and the camera-free fall sensor are still being prepared. They are not part of this list.',
  preparingLink: 'See what is still in preparation',
  faqTitle: 'Before you pre-order',
  faq: [
    {
      q: 'Are these in stock?',
      a: 'No. They are open for pre-order and marked coming soon. Message us on WhatsApp and we will confirm timing before you commit to anything.',
    },
    {
      q: 'Can you customize the features?',
      a: 'Yes. Tell us the screen layout, the data you want (such as NEA weather or bus arrivals), Home Assistant integration, languages, or branding for a shop or office. We confirm what can go into the firmware, and the price, on WhatsApp before you order.',
    },
    {
      q: 'Is “from S$X” the price I pay?',
      a: 'It is an indicative starting price in Singapore dollars. The amount you pay is confirmed on WhatsApp before anything is ordered. Screen size and options can change it.',
    },
    {
      q: 'Does a power adapter come in the box?',
      a: 'No. Each device runs on USB 5V. A mains power adapter is not included.',
    },
    {
      q: 'Can you install one with a smart home?',
      a: 'Yes. Any of these can be bundled with a smart home installation, and that work is quoted separately. The touch panel can also be wall-mounted; the price on this page is for the desk unit with its stand.',
    },
    {
      q: 'Are the pictures of the real product?',
      a: 'No. They are illustrations of the kind of device, and each one is labelled as an illustration. There are no product photographs yet.',
    },
  ],
}
