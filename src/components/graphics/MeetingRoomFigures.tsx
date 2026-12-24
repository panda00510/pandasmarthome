import { Monitor, Radio, SlidersHorizontal, Video } from 'lucide-react'
import { useI18n } from '../../i18n/context'

/**
 * Clean Engineering product preview for the homepage hero and /room-control/:
 * a matte control tablet UI paired with a compact on-site room status & LAN
 * connection strip. Uses the existing MeetingRoomLabels prop verbatim.
 */
export type MeetingRoomLabels = {
  source: string
  room: string
  status: string
  until: string
  buttons: [string, string, string, string]
  volume: string
}

export function MeetingRoomArt({ labels }: { labels: MeetingRoomLabels }) {
  const { lang } = useI18n()
  const activeSource = labels.source
  const [btn0, btn1, btn2, btn3] = labels.buttons

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[#f5f6f5] p-4 sm:p-5"
    >
      {/* Top status bar: door panel state + active display input */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-950/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="text-[0.8125rem] font-semibold text-ink-950">{labels.room}</span>
          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-brand/10 px-2 py-0.5 text-[0.6875rem] font-semibold text-brand">
            <span className="size-1.5 rounded-full bg-brand" />
            {labels.status}
          </span>
          <span className="text-[0.75rem] text-ink-500">{labels.until}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-ink-950/12 bg-surface px-2 py-0.5 font-mono text-[0.6875rem] font-medium text-ink-700">
          <Monitor size={12} className="text-brand" />
          {activeSource}
        </span>
      </div>

      {/* Main control tablet preview */}
      <div className="my-3 flex-1 rounded-[8px] border border-ink-950/12 bg-surface p-3.5 shadow-[0_1px_2px_rgb(16_21_18/0.04)] sm:p-4">
        <div className="grid grid-cols-2 gap-2.5">
          {[btn0, btn1, btn2, btn3].map((label, i) => {
            const active = i === 1
            return (
              <div
                key={label}
                className={`flex min-h-11 items-center justify-center rounded-[6px] border px-3 py-2 text-center text-[0.8125rem] font-semibold sm:min-h-12 ${
                  active
                    ? 'border-brand bg-brand text-white'
                    : 'border-ink-950/12 bg-paper-alt text-ink-800'
                }`}
              >
                {label}
              </div>
            )
          })}
        </div>

        {/* Audio level bar */}
        <div className="mt-4 flex items-center gap-3 border-t border-ink-950/8 pt-3.5">
          <span className="shrink-0 text-[0.75rem] font-medium text-ink-600">{labels.volume}</span>
          <div className="relative h-1.5 flex-1 rounded-full bg-ink-950/10">
            <div className="h-full w-[62%] rounded-full bg-brand" />
            <span className="absolute top-1/2 left-[62%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-surface" />
          </div>
          <span className="w-8 shrink-0 text-right font-mono text-[0.75rem] font-medium text-ink-700 tabular-nums">
            62%
          </span>
        </div>
      </div>

      {/* Compact local AV topology footer */}
      <div className="grid grid-cols-3 gap-2">
        <div className="flex items-center gap-1.5 rounded-[5px] border border-ink-950/10 bg-surface px-2.5 py-1.5 text-[0.6875rem] font-medium text-ink-700">
          <Monitor size={12} className="shrink-0 text-brand" />
          <span className="truncate font-mono">PJLink</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-[5px] border border-ink-950/10 bg-surface px-2.5 py-1.5 text-[0.6875rem] font-medium text-ink-700">
          <SlidersHorizontal size={12} className="shrink-0 text-brand" />
          <span className="truncate font-mono">DSP Audio</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-[5px] border border-ink-950/10 bg-surface px-2.5 py-1.5 text-[0.6875rem] font-medium text-ink-700">
          <Video size={12} className="shrink-0 text-brand" />
          <span className="truncate font-mono">PTZ · LAN</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end gap-1.5 text-[0.6875rem] text-ink-500">
        <Radio size={11} className="text-brand" />
        <span className="font-mono">
          {lang === 'zh' ? '现场 Linux 主机 · 局域网运行' : 'On-site Linux host · Local network'}
        </span>
      </div>
    </div>
  )
}
