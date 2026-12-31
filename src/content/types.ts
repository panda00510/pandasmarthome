/** Shape of the site copy. Each top-level key is one block file in content/en/ and content/zh/; en.ts and zh.ts assemble them. */

export type NavItem = { id: string; label: string }

export type Content = {
  htmlLang: string
  meta: {
    title: string
    description: string
    ogImageAlt: string
  }
  a11y: {
    skipToContent: string
    /** The phone-only bar fixed to the bottom of the screen. */
    quickActions: string
    openMenu: string
    closeMenu: string
    closeDialog: string
    homeLink: string
    languageSwitcher: string
    navPrimary: string
    navMobile: string
    navFooter: string
  }
  nav: {
    items: NavItem[]
    /** Label for the 3D showroom link. Not a NavItem: those are in-page
     *  anchors, this one leaves the page. */
    showroom: string
    cta: string
    /** Top-level header/footer group labels (dropdowns, not pages). */
    groups: { smartHome: string; business: string; resources: string }
  }
  /** Playable home page (2026-12-24): 3D function hall with a working Panda Control tablet, a signage screen that switches by venue, a WhatsApp booking chat and one HDB flat. All sample data. */
  play: Play
  /** Homepage copy: business first (meeting room control, signage, WhatsApp booking), then smart homes. */
  homePage: {
    eyebrow: string
    seasonal: {
      greeting: string
      sceneLabel: string
      sceneDaylight: string
      sceneHoliday: string
      holidayAlt: string
      holidayReadout: string
    }
    titleLead: string
    titleAccent: string
    lead: string
    primaryCta: string
    secondaryCta: string
    ctaNote: string
    trust: string[]
    /** Text drawn inside the hero meeting room illustration (MeetingRoomArt). Keep it short. */
    heroArt: {
      source: string
      room: string
      status: string
      until: string
      buttons: [string, string, string, string]
      volume: string
    }
    systems: {
      eyebrow: string
      title: string
      smartHomeBadge: string
      smartHomeTitle: string
      smartHomeLead: string
      smartHomeCta: string
      showroomCta: string
      /** Small link beside a row's main link that opens the product page at its demo. */
      tryCta: string
      controlBadge: string
      signageBadge: string
      softwareBadge: string
      /** Slim row under the ledger linking the two smaller services. */
      alsoLabel: string
      alsoCustom: string
    }
    faq: {
      eyebrow: string
      title: string
      lead: string
      guidesTitle: string
      items: { q: string; a: string }[]
    }
    contact: {
      title: string
      lead: string
      projectTypeLabel: string
      projectTypes: Record<'control' | 'package' | 'signage' | 'software' | 'custom' | 'maintenance' | 'home' | 'other', string>
      messagePlaceholder: string
      mailSubject: string
    }
  }
  /** Dedicated /smart-home/ product overview page metadata. */
  smartHomePage: {
    navLabel: string
    overviewLabel: string
    metaTitle: string
    metaDescription: string
  }
  hero: {
    /** Overlay link on the hero photo into the 3D showroom. */
    showroomCta: string
    eyebrow: string
    titleLead: string
    titleAccent: string
    lead: string
    primaryCta: string
    secondaryCta: string
    /** One line under the hero buttons: facts already stated elsewhere on the site (languages, home types, area). */
    ctaNote: string
    /** Alt text for the hero render of the showroom living room. */
    renderAlt: string
    trust: string[]
    /** Compact row under the trust strip linking the other three lines of business. */
    also: { label: string; signage: string; hardware: string; software: string }
    /** Label pinned to the hero panel from 1024px: the protocols named in the platform section ("Protocols we work with"). */
    protocols: string
    imageAlt: string
    panel: {
      title: string
      subtitle: string
      rooms: string[]
      scenes: { name: string; detail: string }[]
      status: string
    }
  }
  solutions: {
    eyebrow: string
    title: string
    lead: string
    items: { id: string; title: string; body: string; bullets: string[] }[]
  }
  /** Homepage band linking the three pages by situation (solutions/away-from-home/ …). */
  situations: {
    eyebrow: string
    items: { id: string; path: string; title: string; body: string; imageAlt: string }[]
  }
  /** Index pages for the topic pages: /solutions/ and /homes/. */
  hubs: Record<
    'solutions' | 'homes',
    {
      eyebrow: string
      title: string
      lead: string
      all: string
      metaTitle: string
      metaDescription: string
      /** Heading over the pages organised by situation (/solutions/ only). */
      situations?: string
    }
  >
  /**
   * Finished screen devices open for pre-order. Not in stock yet.
   * Prices are indicative starting prices, never a checkout price.
   */
  products: {
    eyebrow: string
    /** Page heading. */
    title: string
    lead: string
    metaTitle: string
    metaDescription: string
    /** Shown on every product. e.g. "Pre-order / Coming soon". */
    status: string
    priceLabel: string
    /** "{amount}" is replaced with "S$69". */
    priceFrom: string
    /** Corner label on every drawing. */
    illustration: string
    /** Caption under a real product screenshot that uses sample data. */
    sampleScreen: string
    enquire: string
    /** "{product}" and "{price}" are replaced. Names that product. */
    enquireTemplate: string
    /** WhatsApp message for the page-level button, already complete. */
    enquireAll: string
    homeTitle: string
    homeLead: string
    /** One line on the home strip: features can be customized. */
    homeCustom: string
    homeCta: string
    noteLabel: string
    /** Prominent "we build features to order" block. No price is stated. */
    custom: {
      eyebrow: string
      title: string
      body: string
      examples: string[]
      cta: string
      /** WhatsApp message for the page banner. Complete. */
      message: string
      /** "{product}" is replaced with the device name. */
      cardTemplate: string
      /** Short tag on every product card. */
      tag: string
    }
    points: { title: string; body: string }[]
    items: {
      id: string
      /** Full product name, used in the WhatsApp message. */
      title: string
      /** Short label for jump links. */
      short: string
      summary: string
      body: string
      /** Indicative starting price in Singapore dollars. */
      priceSgd: number
      specs: string[]
      note: string
    }[]
    /**
     * Smart home devices supplied and installed as part of a plan. No brand,
     * model, price or stock claim: these are quoted with the plan.
     */
    /** Header "Products" dropdown: its label and the two entries for this page. */
    nav: { group: string; devices: string; install: string }
    install: {
      eyebrow: string
      title: string
      lead: string
      /** Why no prices are shown. */
      note: string
      cta: string
      /** WhatsApp message for the section button. Complete. */
      message: string
      learn: string
      groups: {
        id: string
        title: string
        body: string
        items: string[]
        /** Site path of the page that explains this area. */
        path: string
        /** Optional second link, when a guide covers the same devices. */
        also?: { label: string; path: string }
      }[]
    }
    finePrint: string[]
    preparing: string
    preparingLink: string
    faqTitle: string
    faq: { q: string; a: string }[]
  }
  /**
   * Custom software for small businesses. Prices are indicative starting
   * prices. There is no checkout and no list of clients.
   */
  software: {
    eyebrow: string
    title: string
    lead: string
    metaTitle: string
    metaDescription: string
    whoTitle: string
    audiences: string[]
    points: { title: string; body: string }[]
    priceLabel: string
    /** "{amount}" is replaced with "S$1,200". */
    priceFrom: string
    /** Shown under every package price. */
    support: string
    packages: {
      id: string
      title: string
      body: string
      priceSgd: number
      includes: string[]
      cta: string
    }[]
    hardwareTitle: string
    hardwareBody: string
    hardwareCta: string
    processTitle: string
    steps: { title: string; body: string }[]
    enquire: string
    /** Page-level WhatsApp message. Complete. */
    enquireAll: string
    /** "{package}" is replaced with the package name. */
    enquireTemplate: string
    homeTitle: string
    homeLead: string
    homeCta: string
    /** Project brief near the end of the page (components/ProjectBrief.tsx). */
    brief: Brief
    finePrint: string[]
    faqTitle: string
    faq: { q: string; a: string }[]
    /**
     * Requests from F&B, salons, clinics and tuition centres. Same starting
     * prices as `packages`. Shown as its own section; folded into the page FAQ.
     */
    requests: {
      title: string
      lead: string
      contactCta: string
      items: { q: string; a: string }[]
    }
  }
  /** Homepage band for the 3D showroom (separate build at /showroom/). */
  showroom: {
    eyebrow: string
    title: string
    lead: string
    /** Line on the video card saying it is a screen recording of the real showroom. */
    status: string
    /** Accessible names of the clip's play / pause button. */
    play: string
    pause: string
    /** Floor plans the showroom opens directly with ?plan=<id>. */
    plans: { id: string; label: string }[]
  }
  /**
   * Panda Signage: digital signage and meeting-room displays, self-hosted.
   * No prices, no client list, no screen-brand claims beyond Android 11+.
   */
  signage: {
    /** Header dropdown and footer label. */
    navLabel: string
    sectionEyebrows: { capabilities: string; setup: string; process: string; related: string; useCases: string }
    eyebrow: string
    title: string
    lead: string
    metaTitle: string
    metaDescription: string
    whoTitle: string
    audiences: string[]
    /**
     * Where it is used, one card per kind of place. Each card only names features in `groups`
     * (door panels, meeting lists, arrows, front-desk text, alerts, templates, uploads,
     * clock and weather, multi-site roles, offline play); no clients, no new features.
     */
    useCasesTitle: string
    useCasesLead: string
    useCases: { id: string; title: string; body: string; uses: string[] }[]
    groupsTitle: string
    groups: { id: string; title: string; body: string; items: string[] }[]
    setupTitle: string
    /** Screens and deployment cards. */
    setup: { id: string; title: string; body: string; items: string[] }[]
    processTitle: string
    steps: { title: string; body: string }[]
    priceTitle: string
    priceBody: string
    /** Indicative starting prices, shown as "from S$X". */
    priceLabel: string
    priceFrom: string
    prices: { title: string; body: string; priceSgd: number }[]
    relatedTitle: string
    /** `id` picks the link target: control, software or home. */
    related: { id: string; title: string; body: string; cta: string }[]
    enquire: string
    /** Page-level WhatsApp message. Complete. */
    enquireAll: string
    homeTitle: string
    homeLead: string
    homeCta: string
    /** Text drawn inside the hero illustration. */
    art: { headline: string; room: string; status: string; next: string; admin: string; screens: string }
    finePrint: string[]
    faqTitle: string
    faq: { q: string; a: string }[]
    /**
     * Digital menu screens for F&B and retail. No prices. Folded into the page FAQ.
     * `guides` are descriptive links to existing signage articles.
     */
    menus: {
      title: string
      lead: string
      guides: { label: string; path: string }[]
      items: { q: string; a: string }[]
    }
  }
  /**
   * /website-maintenance/: monthly care for websites and small systems. Prices,
   * included hours, working hours and the 4-hour start were set by the site
   * owner on 2026-12-31. No response promise, report or service beyond these.
   */
  maintenance: {
    navLabel: string
    eyebrow: string
    title: string
    lead: string
    metaTitle: string
    metaDescription: string
    enquire: string
    /** Page-level WhatsApp message. Complete. */
    enquireAll: string
    priceCta: string
    facts: { value: string; label: string }[]
    /** Five-question self-check in the hero. Runs in the browser; only gap names go into the WhatsApp message. */
    check: {
      title: string
      lead: string
      yes: string
      no: string
      items: { id: string; q: string; fix: string }[]
      /** "{done}" and "{total}" are counts. */
      progress: string
      allGoodTitle: string
      allGoodBody: string
      /** "{n}" is the number of gaps. */
      gapsTitle: string
      gapsNote: string
      send: string
      /** "{gaps}" is the short names of the gaps, joined by `join`. */
      message: string
      join: string
      shortNames: Record<string, string>
      privacy: string
    }
    casesTitle: string
    cases: { id: string; title: string; body: string; link?: { label: string; path: string } }[]
    priceTitle: string
    priceLabel: string
    priceFrom: string
    prices: { id: string; title: string; body: string; hours: string; priceSgd: number }[]
    inTitle: string
    inItems: string[]
    extraTitle: string
    extraItems: string[]
    outTitle: string
    outItems: string[]
    priceBody: string
    hoursTitle: string
    hours: { term: string; body: string }[]
    processTitle: string
    steps: { title: string; body: string }[]
    datesTitle: string
    datesLead: string
    dates: { date: string; title: string; body: string; source: { label: string; href: string } }[]
    faqTitle: string
    faq: { q: string; a: string }[]
  }
  /**
   * /room-control/: Panda Control, meeting room control (the site owner's
   * av-control system). Indicative starting prices per room (set 2026-12-22);
   * the tablet and the on-site computer are quoted separately. Brands are named only
   * where a protocol driver exists; "official-spec" drivers are written from
   * the published protocol and checked on site before handover.
   */
  control: {
    navLabel: string
    sectionEyebrows: { capabilities: string; devices: string; package: string; process: string }
    eyebrow: string
    title: string
    lead: string
    metaTitle: string
    metaDescription: string
    whoTitle: string
    audiences: string[]
    groupsTitle: string
    groups: { id: string; title: string; body: string; items: string[] }[]
    devicesTitle: string
    devicesLead: string
    devices: { id: string; title: string; items: string[] }[]
    devicesNote: string
    packageTitle: string
    packageLead: string
    /** `id` picks the link: control (this page, #top), panels and signage (/signage/). */
    packageItems: { id: string; title: string; body: string }[]
    compareTitle: string
    compare: { title: string; body: string }[]
    processTitle: string
    steps: { title: string; body: string }[]
    priceTitle: string
    priceBody: string
    /** Indicative starting prices, shown as "from S$X". */
    priceLabel: string
    priceFrom: string
    prices: { title: string; body: string; priceSgd: number }[]
    pilotTitle: string
    pilotBody: string
    enquire: string
    /** Page-level WhatsApp message. Complete. */
    enquireAll: string
    homeTitle: string
    homeLead: string
    homeCta: string
    finePrint: string[]
    faqTitle: string
    faq: { q: string; a: string }[]
  }
  /** "What you receive": the written records of a job, shown as illustrations. */
  deliver: {
    eyebrow: string
    items: { id: string; tag: string; title: string; body: string }[]
  }
  platform: {
    protocolsTitle: string
    compatLabel: string
    protocols: { label: string; note: string }[]
  }
  homes: {
    eyebrow: string
    title: string
    lead: string
    items: {
      id: string
      title: string
      subtitle: string
      body: string
      bullets: string[]
      imageAlt: string
    }[]
    /** Service-area block — plain text on purpose, so crawlers and AI answers can quote it. */
    areas: { title: string; lead: string; regions: { name: string; towns: string }[] }
    note: string
  }
  process: {
    eyebrow: string
    title: string
    lead: string
    steps: { title: string; body: string }[]
    note: string
  }
  compatibility: {
    eyebrow: string
    title: string
    lead: string
    groups: { title: string; brands: string[] }[]
    disclaimer: string
  }
  faq: {
    more: string
    eyebrow: string
    title: string
    lead: string
    items: { q: string; a: string }[]
    /** Link from the homepage FAQ to /faq/. */
    all: string
    /** /faq/: every FAQ on the site, grouped by business line. */
    page: {
      metaTitle: string
      metaDescription: string
      title: string
      lead: string
      /** Group name for the homepage questions. */
      homeGroup: string
      jumpTo: string
      /** "More on {page}" link under each group. */
      groupLink: string
    }
  }
  contact: {
    eyebrow: string
    title: string
    lead: string
    detailsTitle: string
    pendingDetails: string
    pendingDetailsNote: string
    labels: {
      email: string
      phone: string
      whatsapp: string
      address: string
      serviceArea: string
    }
    form: {
      title: string
      name: string
      namePlaceholder: string
      contact: string
      contactPlaceholder: string
      contactHelp: string
      homeType: string
      homeTypeOptions: string[]
      startWith: string
      startWithOptions: string[]
      message: string
      messagePlaceholder: string
      submit: string
      submitViaEmail: string
      submitting: string
      /** Shown under the submit button; "{privacy}" becomes a link labelled privacyLink. */
      consent: string
      privacyLink: string
      viaEmailNote: string
    }
    states: {
      unconfiguredTitle: string
      unconfiguredBody: string
      successTitle: string
      successBody: string
      mailtoTitle: string
      mailtoBody: string
      mailtoFallback: string
      errorTitle: string
      errorBody: string
      required: string
      invalidContact: string
    }
    /** Subject line used when the enquiry is handed to the mail client. */
    mailSubject: string
    whatsappCta: string
    /** Pre-filled first message when a visitor opens WhatsApp from the site. */
    whatsappGreeting: string
    emailCta: string
  }
  cta: {
    title: string
    lead: string
    primary: string
    secondary: string
    /** The closing block on pages for every reader (guides, FAQ, glossary): business first, Panda Control as the second link. */
    generalTitle: string
    generalLead: string
    generalSecondary: string
  }
  /** Articles section: homepage strip, /guides/ index and article pages. */
  guides: {
    eyebrow: string
    title: string
    lead: string
    /** <title> / description of the /guides/ index page. */
    metaTitle: string
    metaDescription: string
    all: string
    /** Visible "Published" label. The date is the guide's front matter. */
    published: string
    updated: string
    more: string
    backHome: string
    related: string
    learnMore: string
    pagesTitle: string
    ctaTitle: string
    ctaBody: string
    /** The closing box under guides about meeting rooms, signage and booking. */
    ctaBusinessTitle: string
    ctaBusinessBody: string
    ctaButton: string
    /** Topic filter labels, keyed by topic id (see TOPICS in content/guides.ts). */
    topics: Record<string, string>
    allTopics: string
    featured: string
    /** "{n}" is replaced by the minutes. */
    readMin: string
    keyPoints: string
    contents: string
    showMore: string
    /** Operator details block on /about/ and /privacy/; rows appear only when configured. */
    companyTitle: string
    companyName: string
    registration: string
  }

  /**
   * /renovation-checklist/: a printable one-page list for the ID and electrician.
   * Every item restates a guide (sources lists them); no new technical claims.
   */
  checklist: {
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    /** One sentence: who to hand the page to. */
    lead: string
    print: string
    /** Under the button: nothing is saved, tick on paper. */
    printNote: string
    /** Blank write-in fields at the top of the sheet. */
    fields: string[]
    columns: { room: string; control: string; power: string; network: string }
    rows: { room: string; control: string[]; power: string[]; network: string[] }[]
    finalTitle: string
    final: string[]
    /** Short reminders printed under the lists. */
    notes: string[]
    sourcesTitle: string
    sources: { label: string; path: string }[]
  }

  /** Page shown for an unknown address (served with HTTP 404, noindex). */
  notFound: {
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    lead: string
    linksTitle: string
    home: string
    contact: string
  }

  footer: {
    blurb: string
    navTitle: string
    /** Column headings in the footer; Products and Custom reuse the header's group names. */
    groups: { home: string; resources: string }
    legalTitle: string
    contactTitle: string
    credits: string
    creditsHref: string
    about: string
    privacy: string
    rights: string
    builtWith: string
    disclaimer: string
    /** Plain statement about the stock photography. */
    imageNote: string
    /** Corner label on every stock photo. */
    imageTag: string
    /** Corner label on every still from our own 3D showroom (not a photo of an installation). */
    renderTag: string
  }
  /**
   * Homepage "plan starter" (components/sections/Planner.tsx): three questions
   * that point at device groups from products.install. Never prices or quantities.
   */
  planner: {
    /** Footer link label. */
    navLabel: string
    eyebrow: string
    title: string
    lead: string
    homeLabel: string
    homes: { id: string; label: string; /** Shown with the result; "{link}" becomes a link to `path` labelled linkLabel. */ note: string; path: string; linkLabel: string }[]
    roomsLabel: string
    rooms: { id: string; label: string }[]
    prioritiesLabel: string
    prioritiesHelp: string
    /** Each priority points at one or more products.install group ids, with the line shown under that group. */
    priorities: { id: string; label: string; picks: { group: string; reason: string }[] }[]
    /** Always listed under the hubs-gateways group. */
    hubReason: string
    submit: string
    incomplete: string
    resultTitle: string
    disclaimer: string
    learnMore: string
    whatsappCta: string
    /** Used when no WhatsApp number is configured: a link to the form below. */
    formCta: string
    /** "{home}", "{rooms}", "{priorities}" are the visitor's choices (labels joined by `join`). Nothing else goes in. */
    message: string
    join: string
  }
  /** Opening WhatsApp line per page (src/lib/whatsapp.ts). Says where the visitor came from, never who they are. */
  whatsapp: {
    general: string
    /** Guide pages: "{title}" is the guide heading, shortened so the message stays within 200 characters. */
    guide: string
    /** The 404 page. */
    notFound: string
    /** Complete messages keyed by page path ("homes/bto-smart-home/"). Unlisted pages use the general greeting. */
    pages: Record<string, string>
  }
  contactPage: {
    navLabel: string
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    lead: string
    nextTitle: string
    next: { title: string; body: string }[]
    /** What sending the form does not do. */
    note: string
    otherTitle: string
    other: { path: string; label: string; body: string }[]
  }
  glossary: {
    navLabel: string
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    lead: string
    jumpTo: string
    /** Before the 1–2 links under a term. */
    readMore: string
    /** Under every guide: "{link}" becomes a link to the glossary labelled `noteLink`. */
    note: string
    noteLink: string
  }
}

/** One glossary entry: `id` is its stable #anchor; `links` are 1–2 page paths ("guides/what-is-matter/"), labelled with that page's heading. */
export type GlossaryTerm = { id: string; term: string; body: string; links: string[] }
export type Glossary = { groups: { id: string; title: string; terms: GlossaryTerm[] }[] }

/**
 * Short brief on the custom hardware / software pages: a few questions whose
 * answers become a WhatsApp message. Choices only — no prices, no lead times.
 */
export type Brief = {
  eyebrow: string
  title: string
  lead: string
  /** `id`s are tracking props (the event carries option ids only); `short` (with its colon) labels the answer in the message. */
  questions: { id: string; label: string; short: string; help?: string; multiple?: boolean; options: { id: string; label: string }[] }[]
  submit: string
  incomplete: string
  summaryTitle: string
  disclaimer: string
  whatsappCta: string
  /** Used only when no WhatsApp number is configured but an email is. */
  emailCta: string
  emailSubject: string
  /** "{answers}" becomes one "short + labels" part per question, joined by `sep`; labels joined by `join`. Nothing else goes in. */
  message: string
  sep: string
  join: string
}

type Option = { id: string; label: string; sub: string }

export type Play = {
  hero: {
    lead: string
    tryHint: string
    /** Tag over the 3D view: says what is a mock-up and what copies the real product. */
    tag: string
    loading: string
    failed: string
    canvasLabel: string
  }
  /** Panda Control tablet, venue theme. Wording follows the product's own tablet text. */
  tablet: {
    name: string
    devicesOk: string
    pages: string
    tabs: { home: string; video: string; light: string; audio: string }
    scenes: { start: Option; end: Option; break: Option }
    /** "{scene} · done" */
    done: string
    running: string
    routing: {
      title: string
      help: string
      step1: string
      step2: string
      inputs: string[]
      inputNames: string[]
      led: string
      tv: string
      /** "Output {n}" */
      output: string
      notSet: string
      /** "Now: {input}" */
      current: string
      pickHint: string
      confirm: string
    }
    lighting: { title: string; help: string; scene: string; on: string; off: string }
    audio: { title: string; help: string; mute: string; unmute: string }
  }
  signage: {
    eyebrow: string
    title: string
    lead: string
    venues: Option[]
    venuesLabel: string
    alertButton: string
    alertStop: string
    alertNote: string
    alertTitle: string
    alertBody: string
    /** "{amount}" is the first price on the signage page. */
    priceFact: string
    facts: string[]
    cta: string
    caption: string
    food: { shop: string; breakfast: string; allDay: string; items: { name: string; price: string; out?: boolean }[]; breakfastItems: { name: string; price: string }[]; footer: string }
    school: { title: string; weather: string; rows: { time: string; what: string; where: string; now?: boolean }[]; ticker: string }
    clinic: { callTo: string; number: string; callSub: string; waiting: string; queue: { no: string; where: string }[]; hoursTitle: string; hours: string[] }
    lobby: { welcomeSmall: string; welcome: string; visitors: string; today: string; events: { name: string; when: string }[] }
  }
  chat: {
    eyebrow: string
    title: string
    lead: string
    shop: string
    botNote: string
    services: { id: string; name: string; min: number; price: string }[]
    days: { id: string; label: string }[]
    staffName: string
    slotLabels: string[]
    /** Bot lines, from the product's own copy. {shop} {service} {date} {time} {staff} {price} {min} */
    bot: {
      welcome: string
      pickService: string
      pickDate: string
      pickSlot: string
      confirm: string
      booked: string
      upcoming: string
      none: string
      handoff: string
      reset: string
      svcDesc: string
      btnBook: string
      btnMine: string
      btnHuman: string
      btnConfirm: string
      btnChange: string
      btnCancel: string
    }
    calTitle: string
    calDay: string
    calAdded: string
    newBooking: string
    taken: { time: string; staff: string; text: string }[]
    priceFact: string
    facts: string[]
    reset: string
    cta: string
    caption: string
  }
  home: {
    eyebrow: string
    title: string
    lead: string
    frameTitle: string
    load: string
    caption: string
    cta: string
  }
}
