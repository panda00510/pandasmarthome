import type { Content } from '../types'

/**
 * Panda Control (/room-control/). Capabilities come from the site owner's
 * av-control system; the device list from its driver catalogue. Starting
 * prices set 2026-12-22 at the site owner's request, aimed well below a
 * brand-name small-room control system (processor + touch panel about
 * US$4,500 plus about US$3,500 programming, kingsystemsllc.com; Crestron
 * TSW-770 panel alone US$2,390, fullcompass.com). Change here and in zh.
 */
export const control: Content['control'] = {
  navLabel: 'Panda Control room control',
  sectionEyebrows: { capabilities: 'Capabilities', devices: 'Equipment', package: 'Meeting room package', process: 'Process' },
  eyebrow: 'Panda Control',
  title: 'Meeting room control, without a programmer',
  lead: 'One tablet runs the room: start the meeting, pick the source, set the volume, move the camera, end the meeting. Panda Control is set up in a browser on a small computer in your building, so changes take minutes, not a programming job.',
  metaTitle: 'Meeting Room Control Singapore | Panda Control',
  metaDescription:
    'Panda Control: meeting room AV control for Singapore offices, training rooms and classrooms. Set up in a browser, runs on site. From S$1,200 per room.',
  whoTitle: 'Who this is for',
  audiences: ['Small and mid-size meeting rooms', 'Training rooms', 'Classrooms', 'Clinics and offices', 'Event and multi-purpose rooms'],
  groupsTitle: 'What it does',
  groups: [
    {
      id: 'tablet',
      title: 'One tablet per room',
      body: 'Large buttons for the things people actually do: start and end the meeting, choose what is on the screen, set the volume, mute, move the camera to a preset.',
      items: ['Start / end meeting', 'Sources', 'Volume and mute', 'Camera presets'],
    },
    {
      id: 'designer',
      title: 'Set up in a browser',
      body: 'Paste the room’s equipment list and Panda Control builds the rooms, the scenes and a first tablet layout. Adjust buttons in a visual designer, then publish; the tablets update on their own.',
      items: ['Equipment list import', 'Visual designer', 'Draft, check, publish'],
    },
    {
      id: 'scenes',
      title: 'One tap for the whole room',
      body: 'A room scene switches on the display, selects the source, sets the sound and lowers the screen in the right order. The same scene can be run from the tablet or on a timer.',
      items: ['Room scenes', 'Projector and screen mode', 'Divisible rooms'],
    },
    {
      id: 'schedule',
      title: 'Timers and holidays',
      body: 'End every meeting at 10 pm, or start the room at 7:45 on weekdays. Public holidays can be skipped.',
      items: ['Weekly or one-off', 'Skip public holidays'],
    },
    {
      id: 'test',
      title: 'Tested before it touches the room',
      body: 'Every device can run in a simulated mode first. Switch a room to the real equipment one device at a time and test each connection.',
      items: ['Simulated mode', 'Device-by-device test', 'Live status'],
    },
    {
      id: 'local',
      title: 'Runs on your network',
      body: 'A small Linux computer on site runs the control service. It is built for the local network, not the internet, and the tablet can be locked to the room.',
      items: ['On-site computer', 'Local network', 'Tablet PIN or device lock'],
    },
  ],
  devicesTitle: 'Equipment it can talk to',
  devicesLead:
    'Panda Control has drivers for these protocols and product families. Where a device is not on the list, tell us the model and we check it before quoting.',
  devices: [
    {
      id: 'displays',
      title: 'Displays and projectors',
      items: ['PJLink displays and projectors (Epson, Panasonic, Sony, Sharp, NEC, Optoma, BenQ)', 'Huawei IdeaHub'],
    },
    {
      id: 'video',
      title: 'Video switching and LED',
      items: ['Extron SIS matrices', 'Kramer Protocol 3000', 'Lightware LW3', 'Blustream', 'Blackmagic Videohub', 'NovaStar and Pixelhue processors'],
    },
    {
      id: 'audio',
      title: 'Audio and microphones',
      items: ['Q-SYS', 'Biamp Tesira', 'Shure', 'Yamaha MTX, TF and ADECIA', 'Bose ControlSpace', 'Audio-Technica', 'Allen & Heath', 'Behringer'],
    },
    {
      id: 'cameras',
      title: 'Cameras',
      items: ['Sony VISCA over IP', 'VISCA over TCP PTZ cameras'],
    },
    {
      id: 'lighting',
      title: 'Lighting and relays',
      items: ['Art-Net', 'Sunlite', 'Avolites', 'Modbus TCP relays'],
    },
  ],
  devicesNote:
    'Most drivers are written from each maker’s published control protocol. Every device in your room is tested on site before handover. Brand names belong to their owners and do not imply partnership.',
  packageTitle: 'The meeting room package',
  packageLead:
    'Control, a door panel and a screen in the corridor, set up together so a room is booked, shown and run from one place.',
  packageItems: [
    {
      id: 'control',
      title: 'Panda Control in the room',
      body: 'The tablet starts the meeting, picks the source and sets the sound.',
    },
    {
      id: 'panels',
      title: 'A door panel outside',
      body: 'Panda Signage shows whether the room is free and what is booked next.',
    },
    {
      id: 'signage',
      title: 'Screens in the lobby',
      body: 'Room lists, wayfinding and notices on the same Panda Signage console.',
    },
  ],
  compareTitle: 'Where it fits next to the big control brands',
  compare: [
    {
      title: 'No programming job',
      body: 'Many control systems are configured by a certified programmer, and each change is a new job. Panda Control is set up in a browser, and a renamed source or a new preset is published in minutes.',
    },
    {
      title: 'Uses the equipment you have',
      body: 'It controls displays, matrices, audio processors and cameras over their own network protocols, including rooms that already have other brands installed.',
    },
    {
      title: 'Built for everyday rooms',
      body: 'It suits small and mid-size meeting rooms, training rooms and classrooms. Where a consultant’s specification names a control brand, that specification decides.',
    },
  ],
  processTitle: 'How a room is set up',
  steps: [
    { title: 'Send the equipment list', body: 'Room by room: displays, sources, audio, cameras, lights and blinds.' },
    { title: 'Check and quote', body: 'We check each model against the drivers and write the scope and price.' },
    { title: 'Build in simulation', body: 'Rooms, scenes and tablet layout are built and tried before anything is connected.' },
    { title: 'Connect on site', body: 'Each device is switched to the real equipment and tested one by one.' },
    { title: 'Handover', body: 'Your team is shown the tablet, and gets the admin access and the equipment list.' },
  ],
  priceTitle: 'Pricing',
  priceBody:
    'These are indicative starting prices. The tablet and the small on-site computer are not included; one computer can run several rooms on the same site, and both are listed in the quote at cost. The price you pay is written in the quote after we have seen the equipment list.',
  priceLabel: 'Indicative price',
  priceFrom: 'from {amount}',
  prices: [
    {
      title: 'First room',
      body: 'Panda Control set up for one room: equipment connected and tested on site, the room’s scenes and tablet layout, and staff shown how to use it.',
      priceSgd: 1200,
    },
    {
      title: 'Each additional room',
      body: 'Another room on the same site, sharing the same on-site computer.',
      priceSgd: 800,
    },
    {
      title: 'Meeting room package',
      body: 'Panda Control in the room plus a Panda Signage door panel outside it, booked and run from one place.',
      priceSgd: 1500,
    },
  ],
  pilotTitle: 'Start with one room',
  pilotBody: 'Try Panda Control in one room first. Ask us about a pilot room.',
  enquire: 'Discuss your rooms',
  enquireAll: "Hi Panda Smart, I'd like to discuss Panda Control for our meeting rooms. Number of rooms / main equipment: ",
  homeTitle: 'Panda Control',
  homeLead:
    'Meeting room control on a tablet: display, sources, sound, cameras and lights. Set up in a browser, no programmer needed.',
  homeCta: 'Explore Panda Control',
  finePrint: [
    'The main picture is a real screenshot of the Panda Control tablet. The rooms and devices are sample data, not a client installation.',
    'Which actions a device supports depends on its model and firmware. Each device is tested on site before handover.',
    'Panda Control runs on the local network. Remote access is not part of the standard setup.',
  ],
  faqTitle: 'Before you ask for a quote',
  faq: [
    {
      q: 'Does it replace a Crestron or Extron control system?',
      a: 'In everyday meeting rooms and training rooms it can do the same job: one panel for the display, sources, sound and cameras. Where a project specification names a control brand, that specification decides.',
    },
    {
      q: 'Do we need to buy new AV equipment?',
      a: 'Usually not. Panda Control talks to displays, matrices, audio processors and cameras over their own network protocols. Send the model numbers and we check them before quoting.',
    },
    {
      q: 'What runs it?',
      a: 'A small Linux computer in your building, such as a mini PC, and a tablet in each room. Both are listed in the quote.',
    },
    {
      q: 'Who can change the buttons?',
      a: 'Changes are made in a browser designer, saved as a draft and published to the tablets. We make them for you, or show your team how.',
    },
    {
      q: 'Does it need the internet?',
      a: 'No. It runs on your local network. It should not be reachable from the internet, and remote access is not part of the standard setup.',
    },
  ],
}
