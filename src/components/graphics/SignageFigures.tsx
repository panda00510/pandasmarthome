import { ArrowRight, Clock, CloudSun, DoorOpen, Monitor } from 'lucide-react'

/**
 * Clean Engineering preview for /signage/: a crisp non-overlapping grid with
 * the landscape welcome display on top, paired with a meeting room door panel
 * and the multi-screen console status list below.
 */
type Labels = { headline: string; room: string; status: string; next: string; admin: string; screens: string }

export function SignageArt({ labels }: { labels: Labels }) {
  const screenStates = [
    { name: labels.headline, online: true },
    { name: labels.room, online: true },
    { name: 'Lobby 02', online: true },
  ]

  return (
    <div aria-hidden="true" className="flex h-full w-full flex-col gap-3">
      {/* Main landscape lobby screen */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-[8px] border border-ink-950/20 bg-ink-950 text-paper">
        <div className="flex items-center justify-between border-b border-paper/10 px-4 py-2.5">
          <span className="text-[0.9375rem] font-semibold tracking-tight">{labels.headline}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.8125rem] font-semibold text-[#6ee7b7] tabular-nums">
            <Clock size={13} />
            09:30
          </span>
        </div>

        <div className="grid flex-1 grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-3 p-4">
          <div className="flex flex-col justify-between rounded-[6px] border border-paper/10 bg-paper/[0.04] p-3">
            <div className="flex items-center gap-2 text-[0.75rem] text-paper/65">
              <Monitor size={13} className="text-[#6ee7b7]" />
              <span className="font-mono">1920 × 1080 · Offline cache</span>
            </div>
            <div className="space-y-1.5">
              <div className="text-[1.125rem] font-semibold leading-snug text-paper">{labels.room}</div>
              <div className="text-[0.75rem] text-paper/65">{labels.next}</div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between rounded-[6px] border border-paper/10 bg-paper/[0.04] px-3 py-2.5">
              <CloudSun size={16} className="text-paper/80" />
              <span className="font-mono text-[1rem] font-semibold tabular-nums">31°C</span>
            </div>
            <div className="rounded-[6px] border border-paper/10 bg-paper/[0.04] px-3 py-2 text-[0.75rem] text-paper/75">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#6ee7b7]" />
                {labels.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2-column grid: door panel + browser console list */}
      <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3">
        <div className="flex flex-col justify-between rounded-[8px] border border-ink-950/16 bg-ink-950 p-3.5 text-paper">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold">
              <DoorOpen size={14} className="text-[#6ee7b7]" />
              {labels.room}
            </span>
          </div>
          <div className="mt-2.5 rounded-[5px] bg-brand px-2.5 py-1.5 text-[0.75rem] font-semibold text-white">
            {labels.status}
          </div>
          <div className="mt-2 flex items-center justify-between text-[0.6875rem] text-paper/65">
            <span>{labels.next}</span>
            <ArrowRight size={12} className="text-[#6ee7b7]" />
          </div>
        </div>

        <div className="flex flex-col rounded-[8px] border border-ink-950/14 bg-surface p-3.5">
          <div className="flex items-center justify-between border-b border-ink-950/8 pb-2">
            <span className="text-[0.75rem] font-semibold text-ink-950">{labels.screens}</span>
            <span className="font-mono text-[0.6875rem] text-ink-500">{labels.admin}</span>
          </div>
          <ul className="mt-2 space-y-1.5">
            {screenStates.map((row) => (
              <li
                key={row.name}
                className="flex items-center justify-between rounded-[4px] border border-ink-950/8 bg-paper-alt px-2.5 py-1 text-[0.75rem] text-ink-800"
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                  <span className="truncate">{row.name}</span>
                </span>
                <span className="font-mono text-[0.625rem] text-ink-500">LAN</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
