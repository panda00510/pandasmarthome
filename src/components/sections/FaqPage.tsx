import { ArrowRight } from 'lucide-react'
import { faqGroups } from '../../content/faqGroups'
import { PageCta } from '../PageCta'
import { pageHref, useI18n } from '../../i18n/context'

/**
 * /faq/: every question already answered on the site, grouped by business
 * line (content/faqGroups.ts), answers open so they can be read and found
 * without a click. The FAQPage JSON-LD comes from <Seo>.
 */
export function FaqPage() {
  const { t, lang } = useI18n()
  const p = t.faq.page
  const groups = faqGroups(t)

  return (
    <article className="shell page-head pb-16 lg:pb-24">
      <p className="eyebrow">
        {t.faq.eyebrow}
      </p>
      <h1 className="mt-5 max-w-4xl title-display text-ink-950">
        {p.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lead text-ink-600">{p.lead}</p>

      {/* Mobile quick-jump pills */}
      <nav aria-label={p.jumpTo} className="mt-8 lg:hidden">
        <ul className="flex flex-wrap gap-2">
          {groups.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-ink-300 px-4 text-sm font-medium text-ink-700 hover:border-ink-500 hover:bg-white"
              >
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        {/* Desktop sticky group sidebar */}
        <nav aria-label={p.jumpTo} className="hidden lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[0.6875rem] font-semibold tracking-[0.14em] text-ember-500 uppercase">
              {p.jumpTo}
            </p>
            <ul className="mt-3 space-y-1 border-l border-ink-950/14">
              {groups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="-ml-px flex min-h-10 items-center border-l border-transparent py-1.5 pl-4 text-sm font-medium text-ink-700 transition-colors hover:border-brand hover:text-brand"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="max-w-3xl space-y-14">
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={group.id}>
              <h2
                id={group.id}
                className="scroll-mt-24 border-b border-ink-200 pb-3 title-group text-ink-950"
              >
                {group.title}
              </h2>
              <div className="divide-y divide-ink-200/70">
                {group.items.map((item) => (
                  <div key={item.q} className="py-6">
                    <h3 className="text-lg font-semibold text-ink-950">{item.q}</h3>
                    <p className="mt-2 text-[1.0625rem] leading-[1.65] text-ink-700">{item.a}</p>
                  </div>
                ))}
              </div>
              <a
                href={pageHref(lang, group.path)}
                className="link-more mt-2 hover:text-bamboo-600"
              >
                {p.groupLink.replace('{page}', group.title)}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </section>
          ))}
        </div>
      </div>
      <PageCta variant="general" className="mt-14 lg:mt-20" />
    </article>
  )
}
