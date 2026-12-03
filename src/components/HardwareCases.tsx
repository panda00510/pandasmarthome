import panel from '../assets/cases/01-waveshare-esp32-p4-86-panel.webp'
import relay from '../assets/cases/02-waveshare-esp32-s3-relay-6ch.webp'
import mmwave from '../assets/cases/03-seeed-mr60bha2-mmwave.webp'
import air from '../assets/cases/04-m5stack-air-quality.webp'
import motor from '../assets/cases/05-kincony-mt4-motor-controller.webp'
import camera from '../assets/cases/06-m5stack-poe-cam-w.webp'
import lock from '../assets/cases/07-corunsmart-smart-door-lock.webp'
import gateway from '../assets/cases/08-espressif-thread-zigbee-gateway.webp'
import irRf from '../assets/cases/09-kincony-kc868-agv3-ir-rf.webp'
import irMate from '../assets/cases/10-seeed-xiao-ir-mate.webp'
import box from '../assets/cases/11-espressif-esp32-s3-box-3.webp'
import dial from '../assets/cases/12-m5stack-dial.webp'
import { formatCaseMaker, HARDWARE_CASES, type HardwareCaseId } from '../content/hardwareCases'
import { hardwareCaseCopy as copyEn, hardwareCaseHeading as headingEn } from '../content/hardwareCases.en'
import { hardwareCaseCopy as copyZh, hardwareCaseHeading as headingZh } from '../content/hardwareCases.zh'
import type { Lang } from '../i18n/context'

/**
 * Stored WebP size + subtle scale compensation for photos that ship with large
 * built-in margins so PCBs and enclosed devices appear balanced in size.
 * Nothing on the card links out or names a source.
 */
const PHOTOS: Record<HardwareCaseId, { src: string; width: number; height: number; scale?: number }> = {
  'waveshare-esp32-p4-86-panel': { src: panel, width: 1200, height: 900, scale: 1.38 },
  'waveshare-esp32-s3-relay-6ch': { src: relay, width: 1200, height: 900, scale: 1.25 },
  'seeed-mr60bha2-mmwave': { src: mmwave, width: 1200, height: 900, scale: 1.22 },
  'm5stack-air-quality': { src: air, width: 800, height: 800, scale: 1.38 },
  'kincony-mt4-motor-controller': { src: motor, width: 920, height: 960 },
  'm5stack-poe-cam-w': { src: camera, width: 800, height: 800, scale: 1.28 },
  'corunsmart-smart-door-lock': { src: lock, width: 1000, height: 1000, scale: 1.24 },
  'espressif-thread-zigbee-gateway': { src: gateway, width: 800, height: 1200, scale: 1.24 },
  'kincony-kc868-agv3-ir-rf': { src: irRf, width: 790, height: 712 },
  'seeed-xiao-ir-mate': { src: irMate, width: 1200, height: 900, scale: 1.3 },
  'espressif-esp32-s3-box-3': { src: box, width: 1104, height: 1200, scale: 1.15 },
  'm5stack-dial': { src: dial, width: 800, height: 800, scale: 1.38 },
}

const COPY = { en: copyEn, zh: copyZh }
const HEADING = { en: headingEn, zh: headingZh }

/**
 * Example cards for one existing /products/ group.
 * Grid columns divide evenly by item count so no orphan half-width card appears.
 */
export function HardwareCaseList({
  lang,
  group,
  titleAs = 'h3',
  tone = 'surface',
  showHeading = false,
  className = '',
}: {
  lang: Lang
  group: string
  titleAs?: 'h3' | 'h4'
  tone?: 'surface' | 'paper'
  showHeading?: boolean
  className?: string
}) {
  const copy = COPY[lang]
  const items = HARDWARE_CASES.filter((item) => item.group === group)
  if (!items.length) return null
  const Title = titleAs
  const gridCols = items.length === 3 ? 'lg:grid-cols-3' : 'sm:grid-cols-2'
  const surfaceClass = tone === 'paper' ? 'bg-paper!' : ''
  const tileBgClass = tone === 'paper' ? 'bg-paper' : 'bg-surface'

  const list = (
    <ul className={`grid grid-cols-1 gap-4 ${gridCols} ${showHeading ? 'mt-4' : className}`.trim()}>
      {items.map((item) => {
        const photo = PHOTOS[item.id]
        const text = copy[item.id]
        return (
          <li key={item.id} className="flex min-w-0">
            <article className={`card flex w-full min-w-0 flex-col overflow-hidden ${surfaceClass}`.trim()}>
              <div
                className={`flex h-44 items-center justify-center overflow-hidden border-b border-ink-950/12 p-4 sm:h-48 ${tileBgClass}`}
              >
                <img
                  src={photo.src}
                  alt={text.name}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  style={photo.scale ? { transform: `scale(${photo.scale})` } : undefined}
                  className="h-full w-full object-contain mix-blend-multiply brightness-[1.03]"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
                <Title className="title-card wrap-break-word text-ink-950">{text.name}</Title>
                <p className="mt-2 wrap-break-word text-sm font-medium text-ink-800">
                  {formatCaseMaker(item.maker, lang)}
                </p>
                <p className="mt-1 wrap-break-word font-mono text-[0.75rem] leading-snug text-ink-600">
                  {item.chip}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{text.summary}</p>
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )

  if (!showHeading) return list

  return (
    <div className={className}>
      <p className="eyebrow">{HEADING[lang]}</p>
      {list}
    </div>
  )
}
