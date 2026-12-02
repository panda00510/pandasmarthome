import { ExternalLink } from 'lucide-react'
import huePhoto from '../assets/cases/philips-hue-bridge-bulbs.webp'
import { findGuide } from '../content/guides'
import type { CasePlace, HardwareCasesCopy } from '../content/hardwareCases'
import { pageHref, useI18n } from '../i18n/context'

/** Width and height of the stored file. Only cases with a reusable licence get a photo. */
const PHOTOS: Record<string, { src: string; width: number; height: number }> = {
  'hue-white-color-e27': { src: huePhoto, width: 800, height: 503 },
}

/**
 * Third-party examples for one or more product groups. Rendered inside
 * /products/ and /signage/, not as its own page. No inline script.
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
              const photo = item.image ? PHOTOS[item.id] : undefined
              return (
                <li key={item.id} className="flex">
                  <article className="card flex w-full flex-col overflow-hidden bg-paper">
                    {photo && item.image ? (
                      <figure>
                        <img
                          src={photo.src}
                          alt={item.image.alt}
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[800/503] w-full bg-paper-alt object-contain"
                        />
                        <figcaption className="border-b border-ink-950/10 px-5 py-3 text-xs leading-relaxed text-ink-500 sm:px-6">
                          {item.image.note}{' '}
                          <a
                            href={item.image.creditHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-ink-300 underline-offset-2 hover:text-ink-800"
                          >
                            {item.image.credit}
                          </a>
                          {', '}
                          <a
                            href={item.image.licenseHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-ink-300 underline-offset-2 hover:text-ink-800"
                          >
                            {item.image.license}
                          </a>
                          .
                        </figcaption>
                      </figure>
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
