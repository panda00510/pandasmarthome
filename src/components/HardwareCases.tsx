import { ExternalLink } from 'lucide-react'
import curtain from '../assets/cases/aqara-curtain-e1-track.webp'
import doorbell from '../assets/cases/aqara-doorbell-g4.webp'
import door from '../assets/cases/aqara-door-window-t1.webp'
import motion from '../assets/cases/aqara-motion-p1.webp'
import wallSwitch from '../assets/cases/aqara-switch-h1-eu.webp'
import leak from '../assets/cases/aqara-water-leak-t1.webp'
import ariston from '../assets/cases/ariston-velis-tech-wifi.webp'
import daikin from '../assets/cases/daikin-mobile-controller.webp'
import echo from '../assets/cases/echo-4th-gen.webp'
import homepod from '../assets/cases/homepod-mini-2.webp'
import hue from '../assets/cases/hue-white-color-e27.webp'
import igloo from '../assets/cases/igloohome-deadbolt-2s.webp'
import nestDoorbell from '../assets/cases/nest-doorbell-battery.webp'
import nestHub from '../assets/cases/nest-hub-2nd-gen.webp'
import sensibo from '../assets/cases/sensibo-air.webp'
import switchbot from '../assets/cases/switchbot-curtain-3.webp'
import yale from '../assets/cases/yale-ydm7116a.webp'
import { findGuide } from '../content/guides'
import type { CasePlace, HardwareCasesCopy } from '../content/hardwareCases'
import { pageHref, useI18n } from '../i18n/context'

/** Stored file size. The page shows no source caption. */
const PHOTOS: Record<string, { src: string; width: number; height: number }> = {
  'hue-white-color-e27': { src: hue, width: 1200, height: 1200 },
  'aqara-switch-h1-eu': { src: wallSwitch, width: 1024, height: 561 },
  'aqara-motion-p1': { src: motion, width: 466, height: 1029 },
  'aqara-door-window-t1': { src: door, width: 1200, height: 1173 },
  'aqara-water-leak-t1': { src: leak, width: 1200, height: 1168 },
  'igloohome-deadbolt-2s': { src: igloo, width: 1200, height: 600 },
  'yale-ydm7116a': { src: yale, width: 1200, height: 1200 },
  'aqara-doorbell-g4': { src: doorbell, width: 448, height: 461 },
  'nest-doorbell-battery': { src: nestDoorbell, width: 736, height: 588 },
  'aqara-curtain-e1-track': { src: curtain, width: 655, height: 1000 },
  'switchbot-curtain-3': { src: switchbot, width: 1200, height: 1200 },
  'sensibo-air': { src: sensibo, width: 540, height: 540 },
  'daikin-mobile-controller': { src: daikin, width: 1200, height: 655 },
  'ariston-velis-tech-wifi': { src: ariston, width: 948, height: 1488 },
  'homepod-mini-2': { src: homepod, width: 1200, height: 630 },
  'nest-hub-2nd-gen': { src: nestHub, width: 1200, height: 900 },
  'echo-4th-gen': { src: echo, width: 1000, height: 1000 },
}

/**
 * Third-party examples inside /products/. Not its own page, and no inline script.
 */
export function HardwareCaseGroups({
  copy,
  places,
  showLead = false,
  showOurs = false,
}: {
  copy: HardwareCasesCopy
  places: CasePlace[]
  showLead?: boolean
  showOurs?: boolean
}) {
  const { lang } = useI18n()
  const groups = copy.groups.filter((group) => places.includes(group.place))
  if (!groups.length && !showOurs) return null

  return (
    <div className="mt-14 border-t border-ink-950/12 pt-10">
      {showLead ? (
        <>
          <p className="eyebrow">{copy.eyebrow}</p>
          <p className="mt-4 max-w-3xl text-lead text-ink-600">{copy.lead}</p>
        </>
      ) : (
        <p className="eyebrow">{copy.eyebrow}</p>
      )}

      {groups.map((group) => (
        <div key={group.id} id={`examples-${group.id}`} className="scroll-mt-28 mt-10">
          <h3 className="title-group text-ink-950">{group.title}</h3>
          <ul className="mt-5 grid gap-5 lg:grid-cols-2">
            {group.cases.map((item) => {
              const photo = PHOTOS[item.id]
              return (
                <li key={item.id} className="flex">
                  <article className="card flex w-full flex-col overflow-hidden bg-paper">
                    {photo && item.image ? (
                      <div className="flex h-56 items-center justify-center border-b border-ink-950/10 bg-paper-alt px-4 py-3">
                        <img
                          src={photo.src}
                          alt={item.image.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-ember-500 uppercase">
                        {copy.thirdParty}
                      </p>
                      <h4 className="title-card mt-2 text-ink-950">{item.name}</h4>
                      <p className="mt-1 text-sm font-medium text-ink-700">{item.brand}</p>
                      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-700">{item.problem}</p>
                      <ul className="mt-4 space-y-2 border-t border-ink-950/10 pt-4 text-sm leading-relaxed text-ink-800">
                        {item.specs.map((spec) => (
                          <li key={spec} className="flex gap-2.5">
                            <span className="mt-[0.6em] h-1 w-2 shrink-0 bg-brand" aria-hidden="true" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-sm leading-relaxed text-ink-600">
                        <span className="font-semibold text-ink-800">{copy.sourcesLabel} </span>
                        {item.sources.map((source, i) => (
                          <span key={source.href}>
                            {i ? ' · ' : null}
                            <a
                              href={source.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-brand underline decoration-brand/30 underline-offset-2 hover:text-ink-950"
                            >
                              {source.label}
                              <ExternalLink size={12} aria-hidden="true" className="ml-0.5 inline" />
                            </a>
                          </span>
                        ))}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">
                        <span className="font-semibold text-ink-800">{copy.guidesLabel} </span>
                        {item.guides.map((path, i) => (
                          <span key={path}>
                            {i ? ' · ' : null}
                            <a
                              href={pageHref(lang, path)}
                              className="font-medium text-brand underline decoration-brand/30 underline-offset-2 hover:text-ink-950"
                            >
                              {findGuide(lang, path)?.heading ?? path}
                            </a>
                          </span>
                        ))}
                      </p>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>
      ))}

      {showOurs ? (
        <aside className="mt-12 border border-dashed border-ink-950/25 bg-paper px-5 py-6 sm:px-7">
          <h3 className="title-group text-ink-950">{copy.ourProjectsTitle}</h3>
          <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-600">{copy.ourProjectsBody}</p>
        </aside>
      ) : null}
    </div>
  )
}
