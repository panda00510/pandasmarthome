import { ArrowRight, MessageCircle } from 'lucide-react'
import { CardArt } from '../graphics/CardArt'
import { responsive } from '../../content/photos'
import { Button, PhotoTag } from '../ui'
import { enquiryHref } from '../../lib/whatsapp'
import { pageHref, useI18n } from '../../i18n/context'

/**
 * The smart home devices we supply and install as part of a plan (content
 * `products.install`). Lived on /products/ until the desk devices were
 * withdrawn (2026-12-22); /products/ now redirects here, and the group ids
 * (#switches-lighting, #sensors, #curtains-locks-security) are kept so old
 * links still land on the right card.
 */

const INSTALL_VISUALS: Record<string, ReturnType<typeof responsive>> = {
  'switches-lighting': responsive('hero-morning'),
  sensors: responsive('home-bto'),
  'curtains-locks-security': responsive('hero-away'),
}

const INSTALL_VISUAL_ALTS: Record<string, Record<'en' | 'zh', string>> = {
  'switches-lighting': {
    en: 'Illustrative Singapore living room with wall switch keypad and morning lighting',
    zh: '示意图：新加坡客厅晨间灯光与墙面开关面板效果',
  },
  sensors: {
    en: 'Illustrative Singapore BTO living room interior for sensor planning',
    zh: '示意图：新加坡 BTO 客厅传感器布置室内参考',
  },
  'curtains-locks-security': {
    en: 'Illustrative Singapore apartment living room in away lighting scene',
    zh: '示意图：新加坡公寓离家场景室内效果',
  },
}

export function SmartHomeDevices() {
  const { t, lang } = useI18n()
  const p = t.products
  return (
      <section id="smart-home-devices" className="band scroll-mt-24 border-t border-ink-950/12 bg-surface">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow">{p.install.eyebrow}</p>
              <h2 className="title-display mt-4 text-ink-950">
                {p.install.title}
              </h2>
            </div>
            <p className="text-lead text-ink-600 lg:border-l lg:border-ink-950/12 lg:pl-6">{p.install.lead}</p>
          </div>

          <ul className="reveal-group mt-10 grid gap-10 lg:mt-14">
            {p.install.groups.map((group, i) => {
              const visual = INSTALL_VISUALS[group.id]
              return (
                <li key={group.id} data-reveal>
                  <article
                    id={group.id}
                    className="card scroll-mt-28 overflow-hidden bg-paper! lg:grid lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-ink-950/12 bg-ink-950 lg:aspect-auto lg:border-r lg:border-b-0">
                      {visual ? (
                        <>
                          <img
                            src={visual.src}
                            srcSet={visual.srcSet}
                            sizes="(min-width: 1024px) 352px, 100vw"
                            alt={INSTALL_VISUAL_ALTS[group.id]?.[lang] ?? ''}
                            width={1376}
                            height={768}
                            loading="lazy"
                            decoding="async"
                            className="block size-full object-cover lg:absolute lg:inset-0 lg:h-full"
                          />
                          <PhotoTag className="top-3! bottom-auto! left-3!">{t.footer.imageTag}</PhotoTag>
                        </>
                      ) : (
                        <div className="art-stage relative grid size-full place-items-center p-6 lg:absolute lg:inset-0">
                          <CardArt id="control" tone="light" />
                          <PhotoTag className="top-3! bottom-auto! left-3!">{p.illustration}</PhotoTag>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col p-5 sm:p-7">
                      <span className="numeral text-xs font-semibold text-ember-500">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="title-group mt-2 text-ink-950">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{group.body}</p>
                      <ul className="mt-4 space-y-2 border-t border-ink-950/10 pt-4 text-[0.9375rem] leading-relaxed text-ink-800">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span className="mt-[0.65em] h-1 w-2 shrink-0 bg-brand" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      {group.also ? (
                        <a href={pageHref(lang, group.also.path)} className="link-more mt-4 hover:text-ink-950">
                          {group.also.label}
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      ) : null}
                      <a href={pageHref(lang, group.path)} className="link-more mt-auto pt-5 hover:text-ink-950">
                        {p.install.learn}
                        <ArrowRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 flex flex-col gap-4 border-t border-ink-950/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-600">{p.install.note}</p>
            <Button
              as="a"
              href={enquiryHref(p.install.message)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="w-full shrink-0 sm:w-auto"
            >
              <MessageCircle size={17} aria-hidden="true" />
              {p.install.cta}
            </Button>
          </div>
        </div>
      </section>
  )
}
