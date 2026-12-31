import { useState } from 'react'
import { ArrowRight, CalendarClock, Check, ChevronDown, ExternalLink, FileLock2, FileText, HelpCircle, KeyRound, MailQuestion, MessageCircle, Minus, UserX } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '../ui'
import { findGuide } from '../../content/guides'
import { pageHref, useI18n } from '../../i18n/context'
import { track } from '../../lib/track'
import { enquiryHref } from '../../lib/whatsapp'

/**
 * /website-maintenance/: monthly care for websites and small systems. The
 * five-question check sits in the first screen; it runs in the browser and
 * only names the gaps in the WhatsApp message the visitor sends themselves.
 */

const CASE_ICONS: Record<string, LucideIcon> = {
  left: UserX,
  silent: MailQuestion,
  login: KeyRound,
  old: FileLock2,
}

const GUIDES = [
  'website-small-system-maintenance-singapore',
  'take-over-website-system-previous-developer',
  'replace-spreadsheet-with-small-system-singapore',
] as const

type Answer = 'yes' | 'no'

function SelfCheck() {
  const { t } = useI18n()
  const c = t.maintenance.check
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const done = Object.keys(answers).length
  const total = c.items.length
  const gaps = c.items.filter((item) => answers[item.id] === 'no')
  const complete = done === total

  const answer = (id: string, value: Answer) => {
    const next = { ...answers, [id]: value }
    if (Object.keys(next).length === total && !complete) {
      track('maintenance_check_complete', { gaps: String(Object.values(next).filter((v) => v === 'no').length) })
    }
    setAnswers(next)
  }

  return (
    <section id="check" aria-labelledby="check-title" className="card scroll-mt-24 p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="check-title" className="title-group text-ink-950">{c.title}</h2>
        <p className="shrink-0 text-[0.8125rem] font-medium text-ink-500 tabular-nums">
          {c.progress.replace('{done}', String(done)).replace('{total}', String(total))}
        </p>
      </div>
      <p className="mt-1 text-sm text-ink-600">{c.lead}</p>
      <ol className="mt-3 divide-y divide-ink-950/10 border-y border-ink-950/10">
        {c.items.map((item) => (
          <li key={item.id}>
            <div
              role="radiogroup"
              aria-labelledby={`check-q-${item.id}`}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <p id={`check-q-${item.id}`} className="text-[0.9375rem] leading-snug font-medium text-ink-900">{item.q}</p>
              <div className="flex shrink-0 gap-2">
                {(['yes', 'no'] as const).map((value) => (
                  <label
                    key={value}
                    className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-[6px] border border-ink-950/16 bg-surface px-3 text-sm font-medium whitespace-nowrap text-ink-700 transition-colors hover:border-ink-950/45 has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand sm:min-h-10 sm:flex-none"
                  >
                    <input
                      type="radio"
                      name={`check-${item.id}`}
                      value={value}
                      className="sr-only"
                      checked={answers[item.id] === value}
                      onChange={() => answer(item.id, value)}
                    />
                    {value === 'yes' ? c.yes : c.no}
                  </label>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        {complete ? (
          <div className="pt-4">
            <h3 className="title-card text-ink-950">
              {gaps.length ? c.gapsTitle.replace('{n}', String(gaps.length)) : c.allGoodTitle}
            </h3>
            {gaps.length ? (
              <>
                <ul className="mt-2.5 space-y-2 text-[0.9375rem] leading-relaxed text-ink-700">
                  {gaps.map((item) => (
                    <li key={item.id} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {item.fix}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{c.gapsNote}</p>
                <Button
                  as="a"
                  href={enquiryHref(c.message.replace('{gaps}', gaps.map((item) => c.shortNames[item.id]).join(c.join)))}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-source="maintenance-check"
                  className="mt-4 w-full sm:w-auto"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  {c.send}
                </Button>
              </>
            ) : (
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-700">{c.allGoodBody}</p>
            )}
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-[0.8125rem] text-ink-500">{c.privacy}</p>
    </section>
  )
}

function ScopeList({ icon: Icon, title, items, tone }: { icon: LucideIcon; title: string; items: string[]; tone: string }) {
  return (
    <div>
      <h3 className="title-card text-ink-950">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-ink-700">
            <Icon size={16} aria-hidden="true" className={`mt-1 shrink-0 ${tone}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MaintenancePage() {
  const { t, lang } = useI18n()
  const m = t.maintenance
  const enquire = (
    <Button
      as="a"
      href={enquiryHref(m.enquireAll)}
      target="_blank"
      rel="noopener noreferrer"
      variant="primary"
      size="lg"
      className="w-full sm:w-auto"
    >
      <MessageCircle size={18} aria-hidden="true" />
      {m.enquire}
    </Button>
  )
  const guides = GUIDES.map((slug) => findGuide(lang, `guides/${slug}/`)).filter(
    (guide): guide is NonNullable<typeof guide> => Boolean(guide),
  )

  return (
    <>
      <section className="border-b border-ink-950/12 bg-paper text-ink-950">
        <div className="border-b border-ink-950/12">
          <div className="shell py-3">
            <p className="eyebrow">{m.eyebrow}</p>
          </div>
        </div>
        <div className="shell grid gap-10 pt-9 pb-12 sm:pt-12 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:pt-14 lg:pb-18">
          <div>
            <h1 className="title-display text-ink-950">{m.title}</h1>
            <p className="text-lead mt-5 max-w-2xl text-ink-700">{m.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-8">
              {enquire}
              <Button as="a" href="#price" variant="secondary" size="lg" className="w-full sm:w-auto">
                {m.priceCta}
              </Button>
            </div>
            <dl className="mt-9 divide-y divide-ink-950/10 border-y border-ink-950/10">
              {m.facts.map((fact) => (
                <div key={fact.value} className="grid gap-x-5 gap-y-0.5 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline">
                  <dt className="text-[1.125rem] font-semibold tracking-[-0.015em] text-ink-950">{fact.value}</dt>
                  <dd className="text-[0.9375rem] text-ink-600">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <SelfCheck />
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="title-section text-ink-950">{m.casesTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10">
            {m.cases.map((item) => {
              const Icon = CASE_ICONS[item.id] ?? HelpCircle
              return (
                <li key={item.id} className="card flex flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="title-card text-ink-950">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
                  {item.link ? (
                    <a href={pageHref(lang, item.link.path)} className="link-more mt-auto pt-3">
                      {item.link.label}
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="price" className="scroll-mt-20 border-t border-ink-200/70 bg-paper-alt">
        <div className="shell py-12 lg:py-20">
          <h2 className="title-section text-ink-950">{m.priceTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {m.prices.map((item) => (
              <li key={item.id} className="card flex flex-col p-6 sm:p-7">
                <h3 className="text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
                <div className="mt-auto pt-5">
                  <div className="border-t border-ink-950/10 pt-5">
                    <p className="text-[0.75rem] font-medium text-ink-500">{m.priceLabel}</p>
                    <p className="price-figure mt-1.5 text-ink-950">{m.priceFrom.replaceAll('{amount}', `S$${item.priceSgd}`)}</p>
                    <p className="mt-2 text-[0.9375rem] font-medium text-ink-800">{item.hours}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="card mt-4 grid gap-8 p-6 sm:p-7 lg:grid-cols-3">
            <ScopeList icon={Check} title={m.inTitle} items={m.inItems} tone="text-brand" />
            <ScopeList icon={FileText} title={m.extraTitle} items={m.extraItems} tone="text-ink-500" />
            <ScopeList icon={Minus} title={m.outTitle} items={m.outItems} tone="text-ink-400" />
          </div>
          <div className="card mt-4 flex flex-col gap-6 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-ink-600">{m.priceBody}</p>
            <div className="shrink-0">{enquire}</div>
          </div>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="title-section text-ink-950">{m.hoursTitle}</h2>
          <dl className="divide-y divide-ink-200 border-y border-ink-200">
            {m.hours.map((item) => (
              <div key={item.term} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <dt className="font-semibold text-ink-950">{item.term}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell">
          <h2 className="title-section text-ink-950">{m.processTitle}</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {m.steps.map((step, i) => (
              <li key={step.title} className="border-t border-ink-200 pt-5">
                <span className="numeral text-sm font-semibold text-bamboo-700">{i + 1}</span>
                <h3 className="mt-2 title-card text-ink-950">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="dates" className="band scroll-mt-20 border-t border-ink-200/70 bg-paper-alt">
        <div className="shell">
          <h2 className="title-section text-ink-950">{m.datesTitle}</h2>
          <p className="text-lead mt-3 max-w-3xl text-ink-600">{m.datesLead}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {m.dates.map((item) => (
              <li key={item.date} className="card flex flex-col p-6 sm:p-7">
                <p className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand">
                  <CalendarClock size={17} aria-hidden="true" />
                  {item.date}
                </p>
                <h3 className="mt-2.5 text-[1.125rem] leading-snug font-semibold tracking-[-0.015em] text-ink-950">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{item.body}</p>
                <a href={item.source.href} target="_blank" rel="noopener noreferrer" className="link-more mt-auto pt-4">
                  {item.source.label}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band border-t border-ink-200/70">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <h2 className="title-section text-ink-950">{m.faqTitle}</h2>
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {m.faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1.0625rem] leading-snug font-medium text-ink-900 transition-colors group-hover:text-bamboo-700">{item.q}</h3>
                  <ChevronDown size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="pr-10 pb-5 text-[0.9375rem] leading-relaxed text-ink-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        {guides.length ? (
          <nav aria-label={t.guides.related} className="shell mt-14 lg:mt-16">
            <h2 className="title-group text-ink-950">{t.guides.related}</h2>
            <ul className="mt-4 divide-y divide-ink-200 border-y border-ink-200">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <a
                    href={pageHref(lang, guide.path)}
                    className="group flex min-h-14 items-center justify-between gap-4 py-3 text-[1.02rem] font-medium text-ink-900 hover:text-bamboo-700"
                  >
                    {guide.heading}
                    <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-bamboo-700" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </section>
    </>
  )
}
