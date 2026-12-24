import { Check, CheckCheck, MessageCircle } from 'lucide-react'
import { useI18n } from '../../i18n/context'

/**
 * Clean Engineering booking chat preview for the /ai-booking/ hero:
 * shows a realistic, readable WhatsApp-style booking sequence with real
 * bilingual copy instead of blank skeleton bars. Clearly marked as an
 * illustration by the parent figure.
 */
export function ChatArt() {
  const { lang } = useI18n()
  const zh = lang === 'zh'

  const services = zh
    ? ['初次咨询', '常规预约', '查询营业时间']
    : ['First visit', 'Standard booking', 'Opening hours']
  const slots = ['10:00', '11:30', '14:00', '15:30', '16:00', '17:30']

  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[18.5rem] overflow-hidden rounded-[12px] border border-ink-950/15 bg-surface shadow-[0_6px_24px_-12px_rgb(16_21_18/0.14)]"
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 border-b border-ink-950/10 bg-ink-950 px-3.5 py-2.5 text-paper">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white">
          <MessageCircle size={14} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.75rem] font-semibold leading-tight">
            {zh ? '预约助手' : 'Booking assistant'}
          </p>
          <p className="flex items-center gap-1 text-[0.6875rem] text-paper/70">
            <span className="size-1.5 rounded-full bg-[#6ee7b7]" />
            {zh ? '按常见问题回复' : 'FAQ-based replies'}
          </p>
        </div>
      </div>

      {/* Chat body */}
      <div className="flex flex-col gap-2.5 bg-[#f5f6f5] p-3 text-[0.75rem] leading-snug">
        {/* Prompt */}
        <div className="max-w-[90%] rounded-[8px] rounded-tl-[2px] border border-ink-950/8 bg-surface px-3 py-2 text-ink-800">
          {zh ? '你好，请选择需要的服务：' : 'Hi! Choose what you would like to book:'}
        </div>

        {/* Interactive service list */}
        <div className="max-w-[90%] overflow-hidden rounded-[8px] border border-ink-950/10 bg-surface">
          {services.map((label, i) => {
            const selected = i === 1
            return (
              <div
                key={label}
                className={`flex items-center justify-between px-3 py-2 ${i ? 'border-t border-ink-950/8' : ''} ${
                  selected ? 'bg-brand/[0.06] font-semibold text-brand' : 'text-ink-700'
                }`}
              >
                <span>{label}</span>
                {selected ? (
                  <span className="grid size-4 place-items-center rounded-full bg-brand text-white">
                    <Check size={10} strokeWidth={3} />
                  </span>
                ) : (
                  <span className="size-3.5 rounded-full border border-ink-950/20" />
                )}
              </div>
            )
          })}
        </div>

        {/* Available time slots */}
        <div className="max-w-[90%] rounded-[8px] border border-ink-950/10 bg-surface p-2.5">
          <p className="mb-1.5 text-[0.6875rem] font-medium text-ink-500">
            {zh ? '本周二空闲时段' : 'Available Tue slots'}
          </p>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[0.6875rem] tabular-nums">
            {slots.map((time, i) => {
              const chosen = i === 2
              const taken = i === 1
              return (
                <span
                  key={time}
                  className={`rounded-[4px] border px-1.5 py-1 text-center font-medium ${
                    chosen
                      ? 'border-brand bg-brand text-white'
                      : taken
                        ? 'border-ink-950/6 bg-paper-alt text-ink-400 line-through'
                        : 'border-ink-950/12 bg-surface text-ink-700'
                  }`}
                >
                  {time}
                </span>
              )
            })}
          </div>
        </div>

        {/* Confirmation bubble */}
        <div className="flex max-w-[88%] flex-col gap-0.5 self-end rounded-[8px] rounded-tr-[2px] border border-brand/20 bg-brand/10 px-3 py-2 text-ink-900">
          <span className="font-semibold text-ink-950">
            {zh ? '已确认 · 周二 14:00' : 'Confirmed · Tue 14:00'}
          </span>
          <span className="flex items-center justify-end gap-1 text-[0.6875rem] text-brand">
            {zh ? '前一天自动提醒' : 'Reminder day before'}
            <CheckCheck size={13} />
          </span>
        </div>
      </div>
    </div>
  )
}
