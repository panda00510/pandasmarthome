import { Check, CheckCheck } from 'lucide-react'

/**
 * A WhatsApp-style booking chat for the /ai-booking/ hero: a question, a list
 * of services to tap (one picked), free time slots (one taken), and the
 * confirmation. Text-free on purpose (bars stand in for words), so it needs no
 * translation and claims no client. Decoration only (aria-hidden).
 */
export function ChatArt() {
  const slots = Array.from({ length: 8 }, (_, i) => i)
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-60 overflow-hidden rounded-[22px] border border-ink-950/16 bg-surface shadow-soft sm:w-64"
    >
      <div className="flex items-center gap-2.5 bg-ink-950 px-4 py-3">
        <span className="grid size-7 place-items-center rounded-full bg-bamboo-300/80">
          <span className="size-2.5 rounded-full bg-ink-950" />
        </span>
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-1.5 w-20 bg-paper/70" />
          <span className="h-1 w-12 bg-bamboo-300/70" />
        </span>
      </div>

      <div className="flex flex-col gap-2.5 bg-paper-alt px-3 py-4">
        <span className="flex w-4/5 flex-col gap-1.5 rounded-[10px] rounded-tl-[2px] bg-surface px-3 py-2.5 shadow-[0_1px_2px_rgb(20_34_28/0.08)]">
          <span className="h-1.5 w-full bg-ink-950/25" />
          <span className="h-1.5 w-3/5 bg-ink-950/25" />
        </span>

        <span className="flex w-4/5 flex-col overflow-hidden rounded-[10px] bg-surface shadow-[0_1px_2px_rgb(20_34_28/0.08)]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`flex items-center justify-between px-3 py-2 ${i ? 'border-t border-ink-950/8' : ''}`}
            >
              <span className={`h-1.5 ${['w-20', 'w-16', 'w-24'][i]} ${i === 1 ? 'bg-brand' : 'bg-ink-950/20'}`} />
              {i === 1 ? (
                <span className="grid size-4 place-items-center rounded-full bg-brand text-paper">
                  <Check size={10} strokeWidth={3} />
                </span>
              ) : (
                <span className="size-4 rounded-full border border-ink-950/20" />
              )}
            </span>
          ))}
        </span>

        <span className="grid w-4/5 grid-cols-4 gap-1.5 rounded-[10px] bg-surface p-2.5 shadow-[0_1px_2px_rgb(20_34_28/0.08)]">
          {slots.map((i) => (
            <span
              key={i}
              className={`h-5 rounded-[3px] ${
                i === 5 ? 'bg-ember-400' : i === 2 || i === 7 ? 'bg-ink-950/6' : 'border border-ink-950/14'
              }`}
            />
          ))}
        </span>

        <span className="flex w-3/5 flex-col gap-1.5 self-end rounded-[10px] rounded-tr-[2px] bg-bamboo-100 px-3 py-2.5">
          <span className="h-1.5 w-full bg-ink-950/25" />
          <span className="flex items-center justify-end gap-1.5">
            <span className="h-1.5 w-1/2 bg-ink-950/25" />
            <CheckCheck size={13} className="text-brand" />
          </span>
        </span>
      </div>
    </div>
  )
}
