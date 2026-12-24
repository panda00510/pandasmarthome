import type { LucideIcon } from 'lucide-react'

/**
 * Clean Engineering capability card for the first two highlights on
 * /room-control/ and /signage/: light surface, crisp border, icon tile,
 * and unified chips — matching the rest of the redesigned site without
 * dark wireframe filler boxes.
 */
export function FeatureCard({
  icon: Icon,
  title,
  body,
  items,
}: {
  icon?: LucideIcon
  title: string
  body: string
  items: string[]
}) {
  return (
    <li data-reveal className="flex">
      <article className="flex w-full flex-col rounded-card border border-ink-950/12 bg-surface p-6 sm:p-7">
        {Icon ? (
          <span className="icon-tile">
            <Icon size={20} aria-hidden="true" />
          </span>
        ) : null}
        <h3 className={`title-section text-ink-950 ${Icon ? 'mt-5' : ''}`}>{title}</h3>
        <p className="mt-2.5 max-w-xl text-[0.95rem] leading-relaxed text-ink-600">{body}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-[6px] border border-ink-950/10 bg-paper-alt px-2.5 py-1 text-[0.8125rem] font-medium text-ink-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </article>
    </li>
  )
}
