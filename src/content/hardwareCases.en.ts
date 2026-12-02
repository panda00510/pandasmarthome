import type { HardwareCasesCopy } from './hardwareCases'

/**
 * Public products and installations by other brands. Loaded only on
 * /products/ and /signage/. Every number is on the linked official page.
 * Keep ids identical in hardwareCases.zh.ts.
 */
export const hardwareCases: HardwareCasesCopy = {
  eyebrow: 'Third-party examples',
  lead: 'These are public products and installations from other brands. SmartPanda does not sell them and has not installed them. Each figure is taken from the linked official page, which can change. For how a Singapore home is planned, follow the guide link rather than this list.',
  thirdParty: 'Third-party example',
  examplesLink: 'Third-party examples',
  sourcesLabel: 'Official source:',
  guidesLabel: 'On this site:',
  ourProjectsTitle: 'Our projects',
  ourProjectsBody:
    'Photographs of SmartPanda’s own work will go here. None are published on this page yet.',
  groups: [
    {
      id: 'lighting',
      place: 'switches-lighting',
      title: 'Lighting and smart switches',
      cases: [
        {
          id: 'hue-white-color-e27',
          name: 'Hue White and color ambiance starter kit, 3× E27',
          brand: 'Philips Hue (Signify)',
          problem:
            'A screw-in bulb that can change colour and brightness from an app. Signify’s India page for this kit (EAN 8719514457751) currently says the item is no longer available; the figures below are the specification that page still publishes.',
          specs: [
            'Three E27 A60 bulbs and one Hue Bridge, plus an Ethernet cable and a power adapter.',
            '1,055 lumens at 4000 K and 806 lumens at 2700 K. Each bulb is 9.5 W on 220–240 V, 60 mm in diameter, 110 mm tall and 67 g.',
            'The Bridge is listed for up to 50 bulbs, 88 mm in diameter and 26 mm tall, on 2400–2483.5 MHz, with a 100–240 V adapter.',
            'The page states Bluetooth and Zigbee, and “over 16 million colours”.',
          ],
          sources: [
            {
              label: 'Philips Hue India — starter kit 8719514457751',
              href: 'https://www.philips-hue.com/en-in/p/hue-white-and-color-ambiance-starter-kit-3-e27-smart-bulbs-1100/8719514457751',
            },
          ],
          guides: ['guides/smart-switch-or-smart-bulb/', 'solutions/smart-lighting/'],
          image: {
            alt: 'Photograph of a first-generation Philips Hue Bridge and two colour-changing bulbs',
            note: 'Photograph of a first-generation Philips Hue Bridge and two colour-changing bulbs, taken in 2014. It is not a photograph of the starter kit quoted above.',
            credit: 'Sho Hashimoto, via Wikimedia Commons',
            creditHref: 'https://commons.wikimedia.org/wiki/File:Philips_Hue_hub_and_2_bulbs.jpg',
            license: 'CC BY 2.0',
            licenseHref: 'https://creativecommons.org/licenses/by/2.0',
          },
        },
        {
          id: 'aqara-switch-h1-eu',
          name: 'Smart Wall Switch H1 EU (no neutral)',
          brand: 'Aqara (Lumi United Technology)',
          problem:
            'A wall switch for a lighting circuit that has no neutral wire in the box. The manual says it needs a compatible Zigbee 3.0 hub. The published size is an EU/86 mm plate; this page does not claim it fits every Singapore back box.',
          specs: [
            'Models WS-EUK01 (single rocker) and WS-EUK02 (double rocker), 85.8 × 86 × 37.55 mm.',
            '100–250 V AC, 50/60 Hz, maximum 8 A on a resistive load. Zigbee 3.0.',
            'The English manual states a typical minimum load of 3 W.',
          ],
          sources: [
            {
              label: 'Aqara specifications',
              href: 'https://www.aqara.com/en/product/smart-wall-switch-h1-eu-no-neutral/specs/',
            },
            {
              label: 'English user manual (PDF)',
              href: 'https://www.aqara.com/wp-content/uploads/2023/05/Smart-Wall-Switch-H1-No-Neutral_Manual_EN.pdf',
            },
          ],
          guides: ['guides/no-neutral-smart-switches/', 'guides/smart-switch-or-smart-bulb/', 'solutions/smart-lighting/'],
        },
      ],
    },
    {
      id: 'sensors',
      place: 'sensors',
      title: 'Sensors',
      cases: [
        {
          id: 'aqara-motion-p1',
          name: 'Motion Sensor P1',
          brand: 'Aqara',
          problem: 'A small battery sensor that reports motion and can be tied to other devices through an Aqara Zigbee hub.',
          specs: [
            'Model MS-S02. About 170° detection angle and about 7 m detection distance, as published on the specifications page.',
            '33.1 × 33.1 × 41.6 mm, 33 g, two CR2450 batteries.',
            'Zigbee 3.0 at 2.4 GHz. Operating range −10°C to 55°C.',
          ],
          sources: [
            {
              label: 'Aqara specifications',
              href: 'https://www.aqara.com/en/product/motion-sensor-p1/specs/',
            },
          ],
          guides: ['guides/presence-sensor-mmwave-radar-vs-motion/', 'guides/water-smoke-humidity-sensors-singapore/'],
        },
        {
          id: 'aqara-door-window-t1',
          name: 'Door and Window Sensor T1',
          brand: 'Aqara',
          problem: 'A contact sensor that reports whether a door or window has moved away from its magnet.',
          specs: [
            'Model DW-S03D. Maximum detection distance 22 mm. Battery listed as CR1632.',
            'Sensor unit 41 × 22 × 11 mm. Zigbee 3.0.',
            'Operating range −10°C to 45°C, humidity 0–95% RH, non-condensing.',
          ],
          sources: [
            {
              label: 'Aqara specifications',
              href: 'https://www.aqara.com/en/product/door-and-window-sensor-t1/door-and-window-sensor-t1-specs/',
            },
          ],
          guides: ['guides/water-smoke-humidity-sensors-singapore/', 'solutions/energy-monitoring/'],
        },
        {
          id: 'aqara-water-leak-t1',
          name: 'Water Leak Sensor T1',
          brand: 'Aqara',
          problem:
            'A sensor that reports a change between dry and wet, so a leak can trigger an app notice. The manual says it is for convenience and reminders, and should not be used as security equipment.',
          specs: [
            'Model WL-S02D. Zigbee 3.0. The manual lists a CR2032 battery.',
            'Published size ⌀ 50 × 50 × 15 mm.',
            'Operating range −10°C to 55°C. Indoor use only, according to the manual.',
          ],
          sources: [
            {
              label: 'User manual (PDF)',
              href: 'https://www.aqara.com/wp-content/uploads/2023/10/Water-Leak-Sensor-T1_UM.pdf',
            },
          ],
          guides: ['guides/water-smoke-humidity-sensors-singapore/', 'solutions/energy-monitoring/'],
        },
      ],
    },
    {
      id: 'locks',
      place: 'curtains-locks-security',
      title: 'Smart door locks',
      cases: [
        {
          id: 'igloohome-deadbolt-2s',
          name: 'Deadbolt 2S Metal Grey',
          brand: 'igloohome',
          problem:
            'A deadbolt for a wooden swing door, opened with a PIN or a Bluetooth key, with physical keys still in the box. The product page says a PIN works without an internet connection to the lock.',
          specs: [
            'Wooden swing doors, 35–60 mm thick, backset 60 or 70 mm. Entry by PIN, Bluetooth key or physical key (4 keys listed); exit by thumbturn.',
            'Four AA alkaline batteries, stated life up to 1 year, and a 9 V battery jump-start.',
            'IP65 and ANSI Grade 2. The same page says to install it under shelter and keep it out of the rain.',
            'The igloohome EU store page states “Designed in Singapore, made in China”.',
          ],
          sources: [
            {
              label: 'igloohome product page',
              href: 'https://www.igloohome.co/products/deadbolt-2s-metal-grey',
            },
            {
              label: 'igloohome EU store (country of origin)',
              href: 'https://store-eu.igloohome.co/products/deadbolt-2s-metal-grey',
            },
          ],
          guides: ['guides/smart-door-lock-guide/', 'solutions/smart-door-locks/'],
        },
        {
          id: 'yale-ydm7116a',
          name: 'YDM7116A',
          brand: 'Yale (ASSA ABLOY), Singapore catalogue',
          problem:
            'A mortise lock for a timber door, with fingerprint, PIN and card, plus mechanical keys. Yale’s Singapore page says the Yale Home app and remote access need a module and a hub sold separately.',
          specs: [
            'Door thickness 40–80 mm, backset 70 mm. Up to 100 fingerprints, 100 PIN codes and 100 RFID cards. Two mechanical keys.',
            'AA batteries. Published battery life: 3,000 cycles.',
            'Front body 40 mm deep × 68 mm wide × 340 mm high, without the lever.',
          ],
          sources: [
            {
              label: 'Yale Singapore — YDM7116A',
              href: 'https://www.yalesmart.com/sg/sgaa-ydm7116a',
            },
          ],
          guides: ['guides/smart-door-lock-guide/', 'solutions/smart-door-locks/'],
        },
      ],
    },
    {
      id: 'doorbells',
      place: 'curtains-locks-security',
      title: 'Video doorbells and cameras',
      cases: [
        {
          id: 'aqara-doorbell-g4',
          name: 'Smart Video Doorbell G4',
          brand: 'Aqara',
          problem:
            'A doorbell camera with an indoor chime repeater. Video can be stored on a microSD card in the repeater, up to the capacity the specifications page lists.',
          specs: [
            '1080p video, 162° field of view, IP66. Doorbell 141.5 × 65 × 30.4 mm.',
            'Six AA batteries, or 12–24 V AC / 8–24 V DC wired power.',
            'Wi-Fi 2.4 GHz, IEEE 802.11 b/g/n. Local storage up to 512 GB on a microSD card in the repeater.',
          ],
          sources: [
            {
              label: 'Aqara EU specifications',
              href: 'https://eu.aqara.com/en-eu/pages/product-specs/smart-video-doorbell-g-4',
            },
          ],
          guides: ['guides/smart-home-privacy-local-vs-cloud/', 'guides/ai-upgrade-existing-cctv/', 'solutions/smart-door-locks/'],
        },
        {
          id: 'nest-doorbell-battery',
          name: 'Nest Doorbell (battery)',
          brand: 'Google Nest',
          problem:
            'A battery video doorbell with a tall view of the person at the door. Google’s specifications page says it cannot record continuous 24/7 video history.',
          specs: [
            'HD video at 960 × 1280 pixels, up to 30 fps. 145° diagonal field of view. 1.3-megapixel sensor.',
            '46 mm wide × 24.1 mm deep × 160 mm high, 206 g.',
            'Built-in 6 Ah, 3.65 V battery, or existing doorbell wires of 8–24 V AC, 10 VA, 50/60 Hz.',
            'Wi-Fi 802.11 a/b/g/n/ac on 2.4 GHz and 5 GHz. IP54. Operating range −20°C to 40°C.',
            'Event video history included for up to 3 hours. Longer history is a separate subscription, as that page describes.',
          ],
          sources: [
            {
              label: 'Google Store specifications',
              href: 'https://store.google.com/us/product/nest_doorbell_specs?hl=en-US',
            },
          ],
          guides: ['guides/smart-home-privacy-local-vs-cloud/', 'guides/ai-upgrade-existing-cctv/'],
        },
      ],
    },
    {
      id: 'curtains',
      place: 'curtains-locks-security',
      title: 'Curtain motors',
      cases: [
        {
          id: 'aqara-curtain-e1-track',
          name: 'Curtain Driver E1 (track version)',
          brand: 'Aqara',
          problem:
            'A battery motor that mounts on an existing U-rail or I-rail. The product page says the track version does not cover curtain rods.',
          specs: [
            '145.7 × 96 × 46 mm. Zigbee 3.0. Moving speed 12 cm/s, rated torque 0.2 N·m, 5 V input, 7.5 W.',
            'The product page states a maximum load of 12 kg, and a 6,000 mAh battery with a stated life of up to a year. It also says life varies with curtain weight, track length and friction.',
          ],
          sources: [
            {
              label: 'Aqara specifications',
              href: 'https://www.aqara.com/en/product/curtain-driver-e1-track-version/specs/',
            },
            {
              label: 'Aqara product page',
              href: 'https://www.aqara.com/en/product/curtain-driver-e1-track-version/',
            },
          ],
          guides: ['guides/motorised-curtains-guide/', 'solutions/motorised-curtains/'],
        },
        {
          id: 'switchbot-curtain-3',
          name: 'Curtain 3',
          brand: 'SwitchBot',
          problem: 'A clip-on motor for an existing curtain rod or U-rail, powered by a built-in battery or a separate solar panel.',
          specs: [
            'Main unit 42 × 51 × 173 mm, 280 g. Bluetooth 5.0. USB-C, 5 V 1 A, 3,350 mAh battery. Maximum runway listed as 3 m.',
            'The page states up to 15 kg for the rod version and up to 16 kg for the U-rail version. The specification block says up to 15 kg from the company’s lab tests.',
            'Stated battery life of 8 months when an 8 kg curtain on a 3 m track opens and closes once a day at 25°C. The solar panel is sold separately.',
          ],
          sources: [
            {
              label: 'SwitchBot Curtain 3',
              href: 'https://www.switch-bot.com/pages/switchbot-curtain-3',
            },
          ],
          guides: ['guides/motorised-curtains-guide/', 'solutions/motorised-curtains/'],
        },
      ],
    },
    {
      id: 'climate',
      place: 'hubs-gateways',
      title: 'Air-con and water-heater control',
      cases: [
        {
          id: 'sensibo-air',
          name: 'Sensibo Air',
          brand: 'Sensibo',
          problem:
            'An infrared controller for an air conditioner that already has a remote, so the unit can be scheduled from an app. The support page says it needs a line of sight to the indoor unit.',
          specs: [
            '65 × 65 × 17 mm. Wi-Fi 802.11 b/g/n at 2.4 GHz, and Bluetooth Low Energy.',
            'Any air conditioner or heat pump with a remote control. Infrared range up to 6 m, line of sight.',
            'Temperature sensor −10°C to 85°C, sensitivity ±0.5°C. Humidity 0–100% RH, sensitivity ±3% RH.',
          ],
          sources: [
            {
              label: 'Sensibo support — Sensibo Air',
              href: 'https://support.sensibo.com/products/air/',
            },
          ],
          guides: ['guides/smart-aircon-control/', 'solutions/smart-aircon-control/'],
        },
        {
          id: 'daikin-mobile-controller',
          name: 'Daikin Mobile Controller',
          brand: 'Daikin, Singapore consumer site',
          problem:
            'Phone control of a compatible Daikin split system, on the home Wi-Fi or away from home. Daikin’s Singapore page says this needs a wireless LAN adaptor on selected models, and that features vary by model.',
          specs: [
            'In-home and out-of-home control of mode, temperature, fan speed and airflow direction, plus an error notification.',
            'Weekly timer of 6 programmes across 7 days, each with an operation mode and a temperature.',
            'Adaptor named on the page: BRP072A42, for the split models that page lists. The page says the adaptor is installed inside the fan coil on selected models only.',
          ],
          sources: [
            {
              label: 'Daikin Singapore — Wi-Fi setup',
              href: 'https://www.daikin.com.sg/wifi-setup/',
            },
          ],
          guides: ['guides/smart-aircon-control/', 'solutions/smart-aircon-control/'],
        },
        {
          id: 'ariston-velis-tech-wifi',
          name: 'Velis Tech Wi-Fi',
          brand: 'Ariston',
          problem:
            'An electric storage water heater with scheduling in the Ariston NET app. The figures are from Ariston’s UK product page. This site does not claim the model is stocked in Singapore.',
          specs: [
            '45 litre and 80 litre models. 3 kW, 230–240 V, 50 Hz. IPX4. Maximum working temperature 65°C.',
            'The page describes the body as 27 cm deep.',
            'Heating time at a 50°C rise: 60 minutes for 45 litres, 112 minutes for 80 litres. Empty weight 25 kg and 35 kg.',
            'Ariston NET compatibility is marked yes for both capacities.',
          ],
          sources: [
            {
              label: 'Ariston UK — Velis Tech Wi-Fi',
              href: 'https://www.ariston.com/en-uk/products/water-heaters/electric-storage-water-heaters/velis-tech-wifi-1',
            },
          ],
          guides: ['solutions/energy-monitoring/'],
        },
      ],
    },
    {
      id: 'voice',
      place: 'desk',
      title: 'Voice assistants and control panels',
      cases: [
        {
          id: 'homepod-mini-2',
          name: 'HomePod mini 2',
          brand: 'Apple',
          problem:
            'A small speaker that answers by voice and can act as a home control device on Apple’s platform. Apple’s specifications page is the source for the figures below.',
          specs: [
            '84.3 mm high, 97.9 mm wide, 335 g.',
            'Wi-Fi 6E (802.11ax), Bluetooth 6, Thread, and a temperature and humidity sensor.',
            'Power adapter listed as 100–240 V, 50–60 Hz. Operating temperature 0°C to 35°C.',
          ],
          sources: [
            {
              label: 'Apple — HomePod mini specifications',
              href: 'https://www.apple.com/homepod-mini/specs/',
            },
          ],
          guides: ['guides/local-smart-home-vs-google-apple-smartthings/'],
        },
        {
          id: 'nest-hub-2nd-gen',
          name: 'Nest Hub (2nd gen)',
          brand: 'Google',
          problem: 'A desk or counter display with a touchscreen and microphones, for voice requests and smart-home controls.',
          specs: [
            '7-inch touchscreen, 1024 × 600. Height 120.4 mm, width 177.4 mm, depth 69.5 mm. Weight 558 g.',
            'Wi-Fi 802.11 b/g/n/ac on 2.4 GHz and 5 GHz, Bluetooth 5.0, and 802.15.4 at 2.4 GHz.',
            'Full-range speaker with a 43.5 mm driver and three far-field microphones. Temperature sensor. 15 W adapter, 100–240 V.',
          ],
          sources: [
            {
              label: 'Google Nest help — device specifications',
              href: 'https://support.google.com/googlehome/answer/7072284?hl=en',
            },
          ],
          guides: ['guides/local-smart-home-vs-google-apple-smartthings/', 'guides/home-assistant-touch-panel-buy-or-build/'],
        },
        {
          id: 'echo-4th-gen',
          name: 'Echo (4th generation)',
          brand: 'Amazon',
          problem:
            'A voice speaker with a built-in hub for Zigbee and Matter devices. The figures are from Amazon’s own product listing for this generation.',
          specs: [
            '144 × 144 × 133 mm, 970 g. The listing says actual size and weight may vary by manufacturing process.',
            'Dual-band Wi-Fi 802.11 a/b/g/n/ac (2.4 and 5 GHz). Hub listed as Bluetooth Low Energy mesh, Zigbee, Matter and a Thread border router.',
            '3.0 inch (76.2 mm) woofer and two 0.8 inch (20 mm) tweeters. A 30 W power adaptor is listed in the box.',
          ],
          sources: [
            {
              label: 'Amazon listing — Echo (4th Gen)',
              href: 'https://www.amazon.com.au/dp/B085HKT3TB',
            },
          ],
          guides: ['guides/local-smart-home-vs-google-apple-smartthings/'],
        },
      ],
    },
    {
      id: 'commercial',
      place: 'signage',
      title: 'Commercial displays',
      cases: [
        {
          id: 'changi-wonderfall',
          name: 'The Wonderfall, Terminal 2',
          brand: 'Changi Airport Group',
          problem:
            'A large digital display in a public departure hall. This is Changi Airport’s own installation, described in the airport’s press release of 1 November 2023, not a SmartPanda project.',
          specs: [
            'Changi Airport Group’s release says Terminal 2 fully reopened on 1 November 2023.',
            'It describes The Wonderfall as a 14-metre-tall digital display in the departure hall, set in a vertical garden.',
          ],
          sources: [
            {
              label: 'Changi Airport Group press release, 1 November 2023',
              href: 'https://www.mynewsdesk.com/sg/changiairport/pressreleases/refreshed-changi-airport-terminal-2-fully-reopens-3283210',
            },
          ],
          guides: ['guides/led-video-wall-installation-singapore/', 'guides/digital-signage-small-office-shop-singapore/'],
        },
        {
          id: 'jcdecaux-digital-mural',
          name: 'Digital Mural, Terminal 2 arrival immigration',
          brand: 'JCDecaux, with Changi Airport Group',
          problem:
            'A large LED screen combined with static lightboxes in an airport immigration hall. JCDecaux’s release is dated 16 December 2016. It describes the launch, not a current inventory.',
          specs: [
            'The release describes a pair of displays at Terminal 2 Arrival Immigration Halls.',
            'Each combines two 33 m² backlit panels with a 40 m² high-definition LED screen at 4.8 mm pitch.',
          ],
          sources: [
            {
              label: 'JCDecaux Singapore press release, 16 December 2016',
              href: 'https://www.jcdecaux.com.sg/news-and-press-releases/jcdecaux-unveils-digital-mural-new-spectacular-media-landmark-singapore',
            },
          ],
          guides: ['guides/led-video-wall-installation-singapore/'],
        },
        {
          id: 'changi-digital-network',
          name: 'Digital Network',
          brand: 'Changi Airport Group',
          problem:
            'A network of digital advertising screens beside shops and lounges. The description is from Changi Airport Group’s current advertising page.',
          specs: [
            'The page says the network is 130 screens across the airport.',
            'It describes them as 86-inch screens with dynamic content, near points of sale and airline VIP lounges.',
          ],
          sources: [
            {
              label: 'Changi Airport Group — advertising',
              href: 'https://www.changiairport.com/en/corporate/partnering-us/advertising-and-sponsorship.html',
            },
          ],
          guides: ['guides/digital-signage-small-office-shop-singapore/'],
        },
      ],
    },
  ],
}
