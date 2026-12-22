import { ArrowRight, Blinds, Gauge, History, LayoutDashboard, Lightbulb, Lock, Luggage, Moon, Sun, Thermometer, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { responsive } from '../../content/photos'
import { pagesIn, type Guide, type Hub, SITUATION_PATHS, UPCOMING_PATH } from '../../content/guides'
import '../../content/guideDescriptions'
import { pageHref, useI18n, type Lang } from '../../i18n/context'
import { PageCta } from '../PageCta'
import { PhotoTag, SectionHeading } from '../ui'

const ICONS: Record<string, LucideIcon> = {
  'solutions/smart-lighting/': Lightbulb,
  'solutions/home-control/': LayoutDashboard,
  'solutions/energy-monitoring/': Gauge,
  'solutions/smart-aircon-control/': Thermometer,
  'solutions/motorised-curtains/': Blinds,
  'solutions/smart-door-locks/': Lock,
}

/** Pages organised by situation rather than by device: a second row on /solutions/. */
const SITUATIONS: Record<string, LucideIcon> = {
  'solutions/away-from-home/': Luggage,
  'solutions/nights-and-sleep/': Moon,
  'solutions/family-home/': Users,
  'solutions/heat-and-humidity/': Sun,
}

const PHOTOS: Record<string, ReturnType<typeof responsive>> = {
  'homes/bto-smart-home/': responsive('home-bto'),
  'homes/hdb-resale-smart-home/': responsive('home-hdb'),
  'homes/condo-smart-home/': responsive('home-condo'),
  'homes/landed-smart-home/': responsive('home-landed'),
}

const PHOTO_ALTS: Record<string, Record<Lang, string>> = {
  'homes/bto-smart-home/': {
    en: 'Illustrative Singapore BTO flat living room interior',
    zh: '示意图：新加坡 BTO 新组屋客厅室内效果',
  },
  'homes/hdb-resale-smart-home/': {
    en: 'Illustrative renovated Singapore HDB resale flat living and dining area',
    zh: '示意图：新加坡转售组屋翻新后客餐厅室内效果',
  },
  'homes/condo-smart-home/': {
    en: 'Illustrative Singapore condominium living room and balcony interior',
    zh: '示意图：新加坡公寓客厅与阳台室内效果',
  },
  'homes/landed-smart-home/': {
    en: 'Illustrative tropical-modernist Singapore landed home living atrium',
    zh: '示意图：新加坡有地住宅挑高客厅室内效果',
  },
}

const OLDER = 'homes/older-home-upgrade/'

/** /solutions/ and /homes/: the topic pages beneath each, as a short visual menu. */
export function HubPage({ hub }: { hub: Hub }) {
  const { t, lang } = useI18n()
  const copy = t.hubs[hub]
  const items = pagesIn(lang).filter((page) => page.path.startsWith(`${hub}/`))

  return (
    <section className="page-head pb-16 lg:pb-24">
      <div className="shell">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} level={1} />
        {hub === 'solutions' ? (
          <SolutionsMenu items={items} lang={lang} more={t.guides.learnMore} situations={copy.situations} />
        ) : (
          <HomesMenu items={items} lang={lang} more={t.guides.learnMore} tag={t.footer.imageTag} />
        )}
        <PageCta className="mt-14 lg:mt-20" />
      </div>
    </section>
  )
}

function SolutionsMenu({ items, lang, more, situations }: { items: Guide[]; lang: Lang; more: string; situations?: string }) {
  const upcoming = items.find((page) => page.path === UPCOMING_PATH)
  const bySituation = SITUATION_PATHS.flatMap((path) => items.filter((page) => page.path === path))
  return (
    <>
      <IconCards pages={items.filter((page) => ICONS[page.path])} icons={ICONS} lang={lang} more={more} />
      {situations && bySituation.length ? (
        <>
          <h2 className="mt-12 title-group text-ink-950 lg:mt-16">{situations}</h2>
          <IconCards pages={bySituation} icons={SITUATIONS} lang={lang} more={more} heading="h3" cols="lg:grid-cols-4" />
        </>
      ) : null}
      {upcoming ? (
        <a
          href={pageHref(lang, upcoming.path)}
          className="mt-4 flex flex-col gap-1 rounded-card border border-dashed border-ink-300 p-5 transition-colors hover:border-bamboo-300 hover:bg-white sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <span>
            <span className="block text-[1rem] font-semibold text-ink-950">{upcoming.title}</span>
            <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-ink-600">{upcoming.description}</span>
          </span>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-bamboo-700">
            {more}
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </a>
      ) : null}
    </>
  )
}

type CardProps = { pages: Guide[]; icons: Record<string, LucideIcon>; lang: Lang; more: string; heading?: 'h2' | 'h3'; cols?: string }

function IconCards({ pages, icons, lang, more, heading: Heading = 'h2', cols = 'lg:grid-cols-3' }: CardProps) {
  return (
      <ul className={`reveal-group mt-8 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:gap-4 ${cols}`}>
        {pages.map((page) => {
          const Icon = icons[page.path]
          return (
            <li key={page.path} data-reveal>
              <a
                href={pageHref(lang, page.path)}
                className="card group flex h-full flex-col p-5 transition-colors hover:border-bamboo-200 lg:p-6"
              >
                <span className="icon-tile">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <Heading className="mt-4 title-card text-ink-950">{page.title}</Heading>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{page.description}</p>
                <span className="link-more mt-auto pt-3">
                  {more}
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>
            </li>
          )
        })}
      </ul>
  )
}

function HomesMenu({ items, lang, more, tag }: { items: Guide[]; lang: Lang; more: string; tag: string }) {
  const main = items.filter((page) => PHOTOS[page.path])
  const older = items.find((page) => page.path === OLDER)
  return (
    <>
      <ul className="reveal-group mt-8 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:gap-4">
        {main.map((page) => {
          const photo = PHOTOS[page.path]
          return (
            <li key={page.path} data-reveal>
              <a
                href={pageHref(lang, page.path)}
                className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-bamboo-200"
              >
                <span className="relative block overflow-hidden">
                <img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 1200px) 560px, (min-width: 640px) 45vw, 100vw"
                  alt={PHOTO_ALTS[page.path]?.[lang] ?? ''}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/9] w-full object-cover transition-transform duration-500 ease-(--ease-out-soft) group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <PhotoTag>{tag}</PhotoTag>
                </span>
                <span className="flex flex-1 flex-col p-5 lg:p-6">
                  <h2 className="title-card text-ink-950">{page.title}</h2>
                  <span className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-600">{page.description}</span>
                  <span className="link-more mt-auto pt-3">
                    {more}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      {older ? (
        <a
          href={pageHref(lang, older.path)}
          className="card mt-4 flex items-start gap-4 p-5 transition-colors hover:border-bamboo-200 sm:items-center lg:p-6"
        >
          <span className="icon-tile">
            <History size={24} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[1.0625rem] font-semibold text-ink-950">{older.title}</span>
            <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-ink-600">{older.description}</span>
          </span>
          <ArrowRight size={18} aria-hidden="true" className="hidden shrink-0 text-bamboo-700 sm:block" />
        </a>
      ) : null}
    </>
  )
}
