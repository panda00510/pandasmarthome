import { ArrowRight, CalendarClock, ChevronDown, LayoutDashboard, MessageCircle, ShoppingBag } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ChatArt } from '../graphics/ChatArt'
import { ProjectBrief } from '../ProjectBrief'
import { Button, PhotoTag } from '../ui'
import { enquiryHref } from '../../lib/whatsapp'
import { pageHref, useI18n } from '../../i18n/context'

/**
 * /ai-booking/: WhatsApp AI booking and ordering for Singapore shops, sold as
 * a monthly service (until 2026-12-22 this view was /software/, custom
 * builds). Prices are indicative starting prices; the site owner set the
 * monthly fee at about half of comparable platforms. The only action is a
 * WhatsApp message. No client list and no reviews.
 */

const ICONS: Record<string, LucideIcon> = {
  booking: CalendarClock,
  orders: ShoppingBag,
}

function formatPrice(template: string, amount: number) {
  return template.replaceAll('{amount}', `S$${amount.toLocaleString('en-SG')}`)
}

export function SoftwarePage() {
  const { t, lang } = useI18n()
  const s = t.software

  return (
    <>
      <section className="border-b border-ink-200/70">
        <div className="shell page-head pb-10 lg:pb-14">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
            <div>
              <p className="eyebrow">
                {s.eyebrow}
              </p>
              <h1 className="mt-5 max-w-4xl title-display text-ink-950">
                {s.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lead text-ink-600">{s.lead}</p>

              <div className="mt-6">
                <Button
                  as="a"
                  href={enquiryHref(s.enquireAll)}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  {s.enquire}
                </Button>
              </div>
            </div>
            <figure className="plate-frame mx-auto w-full max-w-md lg:max-w-none">
              <div className="art-stage relative grid w-full place-items-center overflow-hidden rounded-[2px] px-4 py-8 sm:py-10">
                <ChatArt />
                <PhotoTag className="top-3! bottom-auto! left-3! z-10">{t.products.illustration}</PhotoTag>
              </div>
            </figure>
          </div>

          <h2 className="mt-10 font-mono text-xs font-semibold tracking-[0.14em] text-ember-500 uppercase lg:mt-12">{s.whoTitle}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {s.audiences.map((name) => (
              <li
                key={name}
                className="rounded-full bg-ink-50 px-3 py-1.5 text-[0.8125rem] font-medium text-ink-800 ring-1 ring-ink-200"
              >
                {name}
              </li>
            ))}
          </ul>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {s.points.map((point) => (
              <li key={point.title} className="card p-4">
                <p className="text-[0.9375rem] font-semibold text-ink-950">{point.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-label={s.eyebrow}>
        <div className="shell">
          <ul className="grid gap-4 lg:grid-cols-2">
            {s.packages.map((item) => {
              const Icon = ICONS[item.id] ?? LayoutDashboard
              const price = formatPrice(s.priceFrom, item.priceSgd)
              const message = s.enquireTemplate.replaceAll('{package}', item.title)
              return (
                <li key={item.id}>
                  <article id={item.id} className="card flex h-full scroll-mt-28 flex-col p-5 sm:p-6">
                    <span className="icon-tile">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-[1.2rem] leading-snug font-semibold tracking-[-0.02em] text-ink-950">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.includes.map((line) => (
                        <li
                          key={line}
                          className="rounded-full bg-ink-50 px-3 py-1.5 text-[0.8125rem] font-medium text-ink-700 ring-1 ring-ink-200"
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <p className="text-xs font-semibold tracking-wide text-ink-500 uppercase">{s.priceLabel}</p>
                      <p className="mt-1 text-2xl font-semibold tracking-tight text-ink-950">{price}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-600">{s.support}</p>
                      <Button
                        as="a"
                        href={enquiryHref(message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="lg"
                        className="mt-4 w-full sm:w-auto"
                        aria-label={`${item.cta}: ${item.title}`}
                      >
                        <MessageCircle size={18} aria-hidden="true" />
                        {item.cta}
                      </Button>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="shops" className="band scroll-mt-20 border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <h2 className="title-section text-ink-950">{s.requests.title}</h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-600">{s.requests.lead}</p>
            <a href={pageHref(lang, 'contact/')} data-contact-dialog className="link-more mt-5">
              {s.requests.contactCta}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {s.requests.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1.0625rem] leading-snug font-medium text-ink-900 transition-colors group-hover:text-bamboo-700">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={19}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink-200/70">
        <div className="shell py-8 lg:py-12">
          <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="max-w-2xl">
              <h2 className="text-[1.25rem] leading-snug font-semibold tracking-[-0.02em] text-ink-950 sm:text-[1.4rem]">
                {s.hardwareTitle}
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{s.hardwareBody}</p>
            </div>
            <a
              href={pageHref(lang, 'signage/')}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-bamboo-700 hover:text-bamboo-600"
            >
              {s.hardwareCta}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell">
          <h2 className="max-w-3xl title-section text-ink-950">
            {s.processTitle}
          </h2>
          <ol className="mt-8 grid gap-x-5 gap-y-5 lg:grid-cols-5">
            {s.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 lg:block">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-[0.8125rem] font-semibold text-white tabular-nums">
                  {i + 1}
                </span>
                <div className="lg:mt-4">
                  <h3 className="title-card text-ink-950">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProjectBrief brief={s.brief} id="software" />

      <section className="border-t border-ink-200/70">
        <div className="shell py-8 lg:py-10">
          <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-ink-600">
            {s.finePrint.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="title-section text-ink-950">
            {s.faqTitle}
          </h2>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {s.faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1.0625rem] leading-snug font-medium text-ink-900 transition-colors group-hover:text-bamboo-700">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={19}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
