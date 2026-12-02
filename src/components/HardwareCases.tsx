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
import { HARDWARE_CASES, type HardwareCaseId } from '../content/hardwareCases'
import { hardwareCaseCopy as copyEn } from '../content/hardwareCases.en'
import { hardwareCaseCopy as copyZh } from '../content/hardwareCases.zh'
import type { Lang } from '../i18n/context'

/** Stored WebP size. Nothing on the card links out or names a source. */
const PHOTOS: Record<HardwareCaseId, { src: string; width: number; height: number }> = {
  'waveshare-esp32-p4-86-panel': { src: panel, width: 1200, height: 900 },
  'waveshare-esp32-s3-relay-6ch': { src: relay, width: 1200, height: 900 },
  'seeed-mr60bha2-mmwave': { src: mmwave, width: 1200, height: 900 },
  'm5stack-air-quality': { src: air, width: 800, height: 800 },
  'kincony-mt4-motor-controller': { src: motor, width: 920, height: 960 },
  'm5stack-poe-cam-w': { src: camera, width: 800, height: 800 },
  'corunsmart-smart-door-lock': { src: lock, width: 1000, height: 1000 },
  'espressif-thread-zigbee-gateway': { src: gateway, width: 800, height: 1200 },
  'kincony-kc868-agv3-ir-rf': { src: irRf, width: 790, height: 712 },
  'seeed-xiao-ir-mate': { src: irMate, width: 1200, height: 900 },
  'espressif-esp32-s3-box-3': { src: box, width: 1104, height: 1200 },
  'm5stack-dial': { src: dial, width: 800, height: 800 },
}

const COPY = { en: copyEn, zh: copyZh }

/**
 * Example cards for one existing /products/ group. No heading of its own:
 * the surrounding group already names the category.
 */
export function HardwareCaseList({
  lang,
  group,
  titleAs = 'h3',
  className = 'grid gap-4 sm:grid-cols-2',
}: {
  lang: Lang
  group: string
  titleAs?: 'h3' | 'h4'
  className?: string
}) {
  const copy = COPY[lang]
  const items = HARDWARE_CASES.filter((item) => item.group === group)
  if (!items.length) return null
  const Title = titleAs

  return (
    <ul className={className}>
      {items.map((item) => {
        const photo = PHOTOS[item.id]
        const text = copy[item.id]
        return (
          <li key={item.id} className="flex">
            <article className="card flex w-full flex-col overflow-hidden bg-white!">
              <div className="flex h-44 items-center justify-center border-b border-ink-950/10 bg-white px-6 py-5 sm:h-52">
                <img
                  src={photo.src}
                  alt={text.name}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
                <Title className="title-card text-ink-950">{text.name}</Title>
                <p className="mt-2 text-sm font-medium text-ink-800">{item.maker}</p>
                <p className="mt-1 font-mono text-[0.75rem] leading-snug text-ink-600">{item.chip}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{text.summary}</p>
              </div>
            </article>
          </li>
        )
      })}
    </ul>
  )
}
