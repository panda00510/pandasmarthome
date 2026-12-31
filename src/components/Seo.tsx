import { useEffect } from 'react'
import { brand, brandAssets } from '../config/brand'
import { businessProfile } from '../config/business'
import { ogImageFor } from '../config/ogImages'
import { site, socialLinks } from '../config/site'
import { faqGroups, homeFaqItems } from '../content/faqGroups'
import { findGuide, guidePath, guidesIn, hubOf, pageMeta, pagesIn } from '../content/guides'
import { langPath, useI18n } from '../i18n/context'

/** An indicative "from S$X" price, as shown on the page; `monthly` for a subscription. */
const fromPrice = (minPrice: number, monthly = false) => ({
  priceCurrency: 'SGD',
  priceSpecification: {
    '@type': monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
    priceCurrency: 'SGD',
    minPrice,
    unitText: monthly ? 'month' : undefined,
  },
})

/** Upsert a `<meta>` tag by its name/property attribute. */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

/** Upsert a `<link>` tag keyed by rel (+ hreflang when present). */
function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    if (hreflang) el.hreflang = hreflang
    document.head.appendChild(el)
  }
  el.href = href
}

/**
 * Keeps the document head in sync with the active language and emits the
 * structured data.
 *
 * Contact details are only ever written into the JSON-LD when they are
 * genuinely configured — an unconfigured deployment publishes a business
 * description with no phone, email or address rather than a placeholder.
 */
export function Seo() {
  const { lang, t, path } = useI18n()
  const { title, description, guide } = pageMeta(lang, path)
  const url = site.url ? site.url + langPath(lang, path) : undefined
  // Per-page share card; same lookup as the prerender (entry-server.tsx).
  const card = ogImageFor(lang, path, guide?.kind === 'guide' && guide.card ? guide.heading : undefined)
  const detailed = path === '' || path === 'about/'
  // Stable node ids so the graph's pieces reference each other.
  const id = (node: string) => (url ? `${url}#${node}` : undefined)
  const ref = (node: string) => (url ? { '@id': `${url}#${node}` } : undefined)
  const businessRef = site.url ? { '@id': `${site.url}#business` } : undefined

  useEffect(() => {
    document.title = title

    setMeta('name', 'description', description)
    document.head.querySelector('meta[name="keywords"]')?.remove()
    setMeta('property', 'og:type', guide ? 'article' : 'website')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image:alt', card?.alt ?? t.meta.ogImageAlt)
    setMeta('property', 'og:locale', lang === 'zh' ? 'zh_SG' : 'en_SG')
    setMeta('property', 'og:locale:alternate', lang === 'zh' ? 'en_SG' : 'zh_SG')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)

    // Absolute URLs need a configured origin; without one we publish neither a
    // canonical nor hreflang rather than guessing at the deployed domain.
    if (site.url && url) {
      setLink('canonical', url)
      setLink('alternate', site.url + langPath('en', path), 'en')
      setLink('alternate', site.url + langPath('zh', path), 'zh-Hans')
      setLink('alternate', site.url + langPath('en', path), 'x-default')
      setMeta('property', 'og:url', url)
      setMeta('property', 'og:image', site.url + (card?.src ?? brandAssets.ogImage))
      setMeta('name', 'twitter:image', site.url + (card?.src ?? brandAssets.ogImage))
    }
  }, [lang, t, path, title, description, guide, url, card?.src, card?.alt])

  // Singapore plus its five planning regions, so "smart home in Tampines"-style
  // queries have something explicit to match against.
  const areaServed = [
    { '@type': 'Country', name: 'Singapore' },
    ...t.homes.areas.regions.map((region) => ({
      '@type': 'AdministrativeArea',
      name: region.name,
      containedInPlace: { '@type': 'Country', name: 'Singapore' },
    })),
  ]

  // Named in the business node's list of services.
  const customSystems = findGuide(lang, 'custom-systems/')

  const authorId = site.url ? `${site.url}#author` : undefined
  const authorBio = lang === 'zh' ? businessProfile.author.bioZh : businessProfile.author.bioEn
  const authorNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': authorId,
    name: businessProfile.author.name,
    url: site.url ? site.url + langPath(lang, 'about/') : undefined,
    image:
      businessProfile.author.photo && site.url
        ? `${site.url}${businessProfile.author.photo}`
        : undefined,
    description: authorBio ?? undefined,
    sameAs: businessProfile.author.sameAs.length ? [...businessProfile.author.sameAs] : undefined,
  }

  const business: Record<string, unknown> = {
    // HomeAndConstructionBusiness is the specific type for installation.
    // ProfessionalService covers room control, signage and WhatsApp booking work as well as homes.
    '@type': ['HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': site.url ? `${site.url}#business` : undefined,
    name: lang === 'zh' ? site.companyNameZh : site.companyName,
    alternateName: lang === 'zh' ? [brand.name, businessProfile.serviceName, brand.domain] : [brand.nameZh, businessProfile.serviceName, brand.domain],
    description: t.meta.description,
    url: site.url ?? undefined,
    logo: site.url ? { '@type': 'ImageObject', url: `${site.url}/icon-512.png`, width: 512, height: 512 } : undefined,
    image: site.url ? site.url + brandAssets.ogImage : undefined,
    areaServed,
    knowsLanguage: ['en', 'zh-Hans'],
    knowsAbout: ['Meeting room control', 'AV control', 'Panda Control', 'Digital signage', 'Panda Signage', 'WhatsApp booking', 'WhatsApp AI customer service', 'Small business systems and website maintenance', 'LED video wall', 'Smart home installation', 'Home Assistant', 'Matter', 'Zigbee', 'Thread'],
    // Registered entity number (UEN), only when configured.
    identifier: site.registrationNumber
      ? { '@type': 'PropertyValue', propertyID: 'UEN', value: site.registrationNumber }
      : undefined,
    founder: businessProfile.founderName ? { '@type': 'Person', name: businessProfile.founderName } : undefined,
    slogan: lang === 'zh' ? brand.taglineZh : brand.taglineEn,
    // Contact channels appear only when a real value is configured.
    email: site.email ?? undefined,
    telephone: site.telephone ?? undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street ?? undefined,
      addressLocality: site.address.locality ?? undefined,
      postalCode: site.address.postalCode ?? undefined,
      addressCountry: site.address.country,
    },
    sameAs: socialLinks.length ? socialLinks.map(([, url]) => url) : undefined,
    // The full service list goes with the home and about pages; every other
    // page names the business by the same @id and describes its own service.
    makesOffer: !detailed ? undefined : [
      ...t.solutions.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.title,
          description: item.body,
          serviceType: 'Smart home installation',
          areaServed,
        },
      })),
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t.control.homeTitle,
          description: t.control.homeLead,
          serviceType: t.control.eyebrow,
          url: site.url ? site.url + langPath(lang, 'room-control/') : undefined,
          areaServed,
        },
        ...fromPrice(t.control.prices[0].priceSgd),
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t.signage.homeTitle,
          description: t.signage.homeLead,
          serviceType: t.signage.eyebrow,
          url: site.url ? site.url + langPath(lang, 'signage/') : undefined,
          areaServed,
        },
        ...fromPrice(t.signage.prices[0].priceSgd),
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t.software.homeTitle,
          description: t.software.homeLead,
          serviceType: t.software.eyebrow,
          url: site.url ? site.url + langPath(lang, 'ai-booking/') : undefined,
          areaServed,
        },
        ...fromPrice(t.software.packages[0].priceSgd, true),
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t.maintenance.navLabel,
          description: t.maintenance.lead,
          serviceType: t.maintenance.eyebrow,
          url: site.url ? site.url + langPath(lang, 'website-maintenance/') : undefined,
          areaServed,
        },
        ...fromPrice(t.maintenance.prices[0].priceSgd, true),
      },
      ...(customSystems
        ? [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: customSystems.heading,
                serviceType: customSystems.heading,
                url: site.url ? site.url + langPath(lang, 'custom-systems/') : undefined,
                areaServed,
              },
            },
          ]
        : []),
    ],
  }

  const homeFaq = {
    '@type': 'FAQPage',
    '@id': id('faq'),
    isPartOf: site.url ? { '@id': `${site.url}#website` } : undefined,
    mainEntity: homeFaqItems(t).map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const faq = {
    '@type': 'FAQPage',
    '@id': id('faq'),
    isPartOf: site.url ? { '@id': `${site.url}#website` } : undefined,
    mainEntity: t.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  // /faq/ repeats every page's questions, so it carries them all as one FAQPage.
  const allFaq = {
    '@type': 'FAQPage',
    '@id': id('faq'),
    isPartOf: site.url ? { '@id': `${site.url}#website` } : undefined,
    mainEntity: faqGroups(t).flatMap((group) =>
      group.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    ),
  }

  // Article pages describe the article and its place in the site; the FAQ
  // belongs to the homepage only.
  const topicHub = guide?.kind === 'page' ? hubOf(guide.path.replace(/[^/]+\/$/, '')) : null
  // Breadcrumb names follow the menu, so a crumb reads the same as the link that led there.
  const navLabel = (id: string) => t.nav.items.find((item) => item.id === id)?.label ?? id
  const smartHomeCrumb = site.url ? { name: t.nav.groups.smartHome, item: site.url + langPath(lang, 'smart-home/') } : null
  const article = guide
    ? [
        {
          '@type': guide.kind === 'guide' ? 'BlogPosting' : guide.path === 'about/' ? 'AboutPage' : 'WebPage',
          '@id': id(guide.kind === 'page' ? 'webpage' : 'article'),
          isPartOf: site.url ? { '@id': `${site.url}#website` } : undefined,
          breadcrumb: ref('breadcrumb'),
          about: businessRef && guide.kind === 'page' ? businessRef : undefined,
          headline: guide.title,
          description: guide.description,
          datePublished: guide.published,
          dateModified: guide.updated,
          inLanguage: lang === 'zh' ? 'zh-Hans-SG' : 'en-SG',
          mainEntityOfPage: url,
          url,
          image: site.url ? site.url + (card?.src ?? brandAssets.ogImage) : undefined,
          author: authorId ? { '@id': authorId } : { '@type': 'Person', name: businessProfile.author.name },
          publisher: site.url ? { '@id': `${site.url}#business` } : undefined,
        },
        guide.kind === 'page' && (topicHub || guide.path === 'custom-systems/')
          ? {
              '@type': 'Service',
              '@id': id('service'),
              name: guide.title,
              description: guide.description,
              url: url ?? undefined,
              provider: site.url ? { '@id': `${site.url}#business` } : undefined,
              areaServed: { '@type': 'Country', name: 'Singapore' },
            }
          : null,
        guide.faq.length
          ? {
              '@type': 'FAQPage',
              '@id': id('faq'),
              isPartOf: site.url ? { '@id': `${site.url}#website` } : undefined,
              mainEntity: guide.faq.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            }
          : null,
        site.url
          ? {
              '@type': 'BreadcrumbList',
              '@id': id('breadcrumb'),
              itemListElement: [
                { name: lang === 'zh' ? brand.nameZh : brand.name, item: site.url + langPath(lang) },
                ...(guide.kind === 'guide'
                  ? [{ name: t.guides.eyebrow, item: site.url + langPath(lang, 'guides/') }]
                  : []),
                // Smart home topic pages sit under the overview, then their hub (named as in the menu).
                ...(topicHub || guide.path === 'how-it-works/' ? [smartHomeCrumb] : []),
                ...(topicHub
                  ? [{ name: navLabel(topicHub), item: site.url + langPath(lang, `${topicHub}/`) }]
                  : []),
                { name: guide.title, item: site.url + langPath(lang, guide.path) },
              ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
            }
          : null,
      ].filter(Boolean)
    : []

  // WhatsApp AI booking: monthly starting prices. No client list and no ratings.
  const softwareList =
    path === 'ai-booking/'
      ? {
          '@type': 'ItemList',
          name: t.software.title,
          itemListElement: t.software.packages.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: item.title,
              description: `${item.body} ${t.software.support}`,
              provider: site.url ? { '@id': `${site.url}#business` } : undefined,
              areaServed: { '@type': 'Country', name: 'Singapore' },
              offers: {
                '@type': 'Offer',
                ...fromPrice(item.priceSgd, true),
                url: url ? `${url}#${item.id}` : undefined,
                description: t.software.priceFrom.replaceAll('{amount}', `S$${item.priceSgd}`),
              },
            },
          })),
        }
      : null

  const softwareFaq =
    path === 'ai-booking/'
      ? {
          '@type': 'FAQPage',
          mainEntity: [...t.software.faq, ...t.software.requests.items].map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

  // Panda Control: one Service with its capabilities as an OfferCatalog, and its indicative starting prices.
  const controlService =
    path === 'room-control/'
      ? {
          '@type': 'Service',
          name: t.control.title,
          serviceType: t.control.eyebrow,
          description: `${t.control.lead} ${t.control.priceBody}`,
          provider: site.url ? { '@id': `${site.url}#business` } : undefined,
          areaServed: { '@type': 'Country', name: 'Singapore' },
          url: url ?? undefined,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: t.control.groupsTitle,
            itemListElement: t.control.groups.map((group) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: group.title, description: group.body },
            })),
          },
          offers: t.control.prices.map((item) => ({
            '@type': 'Offer',
            name: item.title,
            description: item.body,
            ...fromPrice(item.priceSgd),
          })),
        }
      : null

  const controlFaq =
    path === 'room-control/'
      ? {
          '@type': 'FAQPage',
          mainEntity: t.control.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

  // Panda Signage: one Service with its capabilities as an OfferCatalog. No prices.
  const signageService =
    path === 'signage/'
      ? {
          '@type': 'Service',
          name: t.signage.title,
          serviceType: t.signage.eyebrow,
          description: `${t.signage.lead} ${t.signage.priceBody}`,
          provider: site.url ? { '@id': `${site.url}#business` } : undefined,
          areaServed: { '@type': 'Country', name: 'Singapore' },
          url: url ?? undefined,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: t.signage.groupsTitle,
            itemListElement: t.signage.groups.map((group) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: group.title, description: group.body },
            })),
          },
          // Indicative starting prices, as on the page.
          offers: t.signage.prices.map((item) => ({
            '@type': 'Offer',
            name: item.title,
            description: item.body,
            ...fromPrice(item.priceSgd),
          })),
        }
      : null

  const signageFaq =
    path === 'signage/'
      ? {
          '@type': 'FAQPage',
          mainEntity: [...t.signage.faq, ...t.signage.menus.items].map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

  // Monthly maintenance: one Service with its two indicative monthly prices.
  const maintenanceService =
    path === 'website-maintenance/'
      ? {
          '@type': 'Service',
          '@id': id('service'),
          name: t.maintenance.eyebrow,
          serviceType: t.maintenance.eyebrow,
          description: `${t.maintenance.lead} ${t.maintenance.priceBody}`,
          provider: site.url ? { '@id': `${site.url}#business` } : undefined,
          areaServed: { '@type': 'Country', name: 'Singapore' },
          url: url ?? undefined,
          offers: t.maintenance.prices.map((item) => ({
            '@type': 'Offer',
            name: item.title,
            description: `${item.body} ${item.hours}`,
            ...fromPrice(item.priceSgd, true),
          })),
        }
      : null

  const maintenanceFaq =
    path === 'website-maintenance/'
      ? {
          '@type': 'FAQPage',
          mainEntity: t.maintenance.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null

  // Smart home installation: no list prices, so none in the markup either.
  const smartHomeService =
    path === 'smart-home/'
      ? {
          '@type': 'Service',
          '@id': id('service'),
          name: t.smartHomePage.navLabel,
          serviceType: 'Smart home installation',
          description,
          provider: site.url ? { '@id': `${site.url}#business` } : undefined,
          areaServed,
          url: url ?? undefined,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: t.hubs.solutions.title,
            itemListElement: t.solutions.items.map((item) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: item.title, description: item.body },
            })),
          },
        }
      : null

  // /solutions/ and /homes/ list their topic pages; /guides/ lists every guide.
  const hubName = hubOf(path)
  const listed = hubName
    ? pagesIn(lang)
        .filter((page) => page.path.startsWith(`${hubName}/`))
        .map((page) => ({ name: page.title, path: page.path }))
    : path === 'guides/'
      ? guidesIn(lang).map((item) => ({ name: item.title, path: guidePath(item.slug) }))
      : null
  const pageList =
    listed && site.url
      ? {
          '@type': 'ItemList',
          '@id': id('list'),
          itemListElement: listed.map(({ path: itemPath, ...item }, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            ...item,
            url: site.url + langPath(lang, itemPath),
          })),
        }
      : null

  // Index pages (hubs, guides, products, software): a CollectionPage/WebPage
  // node with a two-step breadcrumb. Guides and topic pages have their own above.
  const indexPage =
    !guide && path !== '' && site.url
      ? [
          {
            '@type': hubOf(path) || path === 'guides/' ? 'CollectionPage' : path === 'contact/' ? 'ContactPage' : 'WebPage',
            '@id': id('webpage'),
            url,
            name: title,
            description,
            inLanguage: lang === 'zh' ? 'zh-Hans-SG' : 'en-SG',
            isPartOf: { '@id': `${site.url}#website` },
            about: businessRef,
            breadcrumb: ref('breadcrumb'),
            mainEntity: pageList ? ref('list') : undefined,
          },
          ...(pageList ? [pageList] : []),
          {
            '@type': 'BreadcrumbList',
            '@id': id('breadcrumb'),
            itemListElement: [
              { name: lang === 'zh' ? brand.nameZh : brand.name, item: site.url + langPath(lang) },
              ...(hubOf(path) ? [smartHomeCrumb] : []),
              // The menu name for a hub, otherwise the page title without the "| brand" part.
              { name: hubOf(path) ? navLabel(hubOf(path)!) : title.split(/\s*[|｜]\s*/)[0], item: url },
            ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
          },
        ]
      : []

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      authorNode,
      ...(path === ''
        ? [homeFaq]
        : path === 'smart-home/'
          ? [smartHomeService, faq]
          : path === 'room-control/'
          ? [controlService, controlFaq]
          : path === 'ai-booking/'
            ? [softwareList, softwareFaq]
              : path === 'signage/'
                ? [signageService, signageFaq]
                : path === 'website-maintenance/'
                ? [maintenanceService, maintenanceFaq]
                : path === 'faq/'
                  ? [allFaq]
                  : article),
      ...indexPage,
      {
        '@type': 'WebSite',
        '@id': site.url ? `${site.url}#website` : undefined,
        url: site.url ?? undefined,
        name: brand.name,
        // People also search the domain itself ("smartpanda", "smart panda").
        alternateName: [brand.nameZh, brand.domain],
        inLanguage: lang === 'zh' ? 'zh-Hans-SG' : 'en-SG',
        publisher: site.url ? { '@id': `${site.url}#business` } : undefined,
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // JSON.stringify drops the `undefined` values above, so unconfigured
      // details never reach the markup.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  )
}
