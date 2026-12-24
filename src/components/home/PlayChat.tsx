import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { prefersReducedMotion } from '../../hooks/motion'
import { fill, nowHHMM } from './usePlay'

type Msg = { id: number; who: 'in' | 'out'; text: string; time: string }
type Act = { label: string; sub?: string; go: () => void }
type Pick = { svc?: { name: string; price: string }; day?: { id: string; label: string }; time?: string; timeLabel?: string }

const SLOTS = ['14:00', '15:00', '16:30']
const ROWS = [...SLOTS, '17:30']

/**
 * WhatsApp AI booking on the home page: a phone that runs the booking bot's
 * real flow (service, day, time, confirm) with its own wording, and the shop's
 * booking view beside it where the new booking lands. Sample shop and data;
 * nothing is sent anywhere. The chat starts when it scrolls into view.
 */
/** `onProductPage` drops the link to /ai-booking/ when the demo already sits there. */
export function PlayChat({ onProductPage = false }: { onProductPage?: boolean }) {
  const { t, lang } = useI18n()
  const c = t.play.chat
  const b = c.bot
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [acts, setActs] = useState<Act[]>([])
  const [typing, setTyping] = useState(false)
  const [booked, setBooked] = useState<Required<Pick> | null>(null)
  const pick = useRef<Pick>({})
  const confirmed = useRef(false)
  const timer = useRef(0)
  const seq = useRef(0)
  const bodyRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const price = `S$${t.software.packages[0].priceSgd}`

  const push = (who: Msg['who'], text: string) => {
    seq.current += 1
    const id = seq.current
    setMsgs((m) => [...m, { id, who, text, time: nowHHMM() }])
  }
  const bot = (step: () => void) => {
    setTyping(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(
      () => {
        setTyping(false)
        step()
      },
      prefersReducedMotion() ? 0 : 650,
    )
  }
  const offer = (list: { label: string; sub?: string; next: () => void }[]) =>
    setActs(
      list.map((a) => ({
        label: a.label,
        sub: a.sub,
        go: () => {
          setActs([])
          push('out', a.label)
          bot(a.next)
        },
      })),
    )

  const vals = () => {
    const p = pick.current
    return { service: p.svc?.name ?? '', date: p.day?.label ?? '', time: p.timeLabel ?? p.time ?? '', staff: c.staffName, price: p.svc?.price ?? '' }
  }
  const welcome = () => {
    push('in', fill(b.welcome, { shop: c.shop }))
    offer([
      { label: b.btnBook, next: service },
      { label: b.btnMine, next: mine },
      { label: b.btnHuman, next: () => (push('in', b.handoff), setActs([])) },
    ])
  }
  const service = () => {
    push('in', b.pickService)
    offer(
      c.services.map((s) => ({
        label: s.name,
        sub: fill(b.svcDesc, { min: s.min, price: s.price }),
        next: () => {
          pick.current = { svc: s }
          day()
        },
      })),
    )
  }
  const day = () => {
    push('in', fill(b.pickDate, vals()))
    offer(c.days.map((d) => ({ label: d.label, next: () => ((pick.current.day = d), slot()) })))
  }
  const slot = () => {
    const sat = pick.current.day?.id === 'sat'
    const free = SLOTS.filter((tm) => !(sat && c.taken.some((x) => x.time === tm && x.staff === c.staffName)))
    push('in', fill(b.pickSlot, vals()))
    const label = (tm: string) => c.slotLabels[SLOTS.indexOf(tm)] ?? tm
    offer(free.map((tm) => ({ label: label(tm), next: () => ((pick.current.time = tm), (pick.current.timeLabel = label(tm)), confirm()) })))
  }
  const confirm = () => {
    push('in', fill(b.confirm, vals()))
    offer([
      { label: b.btnConfirm, next: done },
      { label: b.btnChange, next: slot },
      { label: b.btnCancel, next: () => (push('in', b.reset), welcome()) },
    ])
  }
  const done = () => {
    push('in', fill(b.booked, vals()))
    confirmed.current = true
    setBooked({ ...pick.current } as Required<Pick>)
    offer([{ label: b.btnMine, next: mine }])
  }
  const mine = () => {
    if (confirmed.current) {
      push('in', fill(b.upcoming, vals()))
      setActs([])
    } else {
      push('in', b.none)
      offer([{ label: b.btnBook, next: service }])
    }
  }
  const reset = () => {
    clearTimeout(timer.current)
    pick.current = {}
    confirmed.current = false
    setMsgs([])
    setActs([])
    setBooked(null)
    bot(welcome)
  }

  const onStart = useEffectEvent(reset)
  useEffect(() => {
    const el = phoneRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        onStart()
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [msgs, typing])

  const onSat = booked?.day.id === c.days[1].id

  return (
    <section id="ai-booking-demo" className="band scroll-mt-16 border-t border-ink-950/10">
      <div className="shell">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
        <div className="pl-chat-grid mt-8 lg:mt-10">
          <div ref={phoneRef} className="pl-phone">
            <div className="pl-ph-top">
              <span className="av" aria-hidden="true">
                S
              </span>
              <div>
                <b>{c.shop}</b>
                <small>{c.botNote}</small>
              </div>
            </div>
            <div ref={bodyRef} className="pl-ph-body" aria-live="polite">
              {msgs.map((m) => (
                <div key={m.id} className={`pl-msg ${m.who}`}>
                  {m.text}
                  <small>
                    {m.time}
                    {m.who === 'out' ? ' ✓✓' : ''}
                  </small>
                </div>
              ))}
              {typing && (
                <div className="pl-typing" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>
            <div className="pl-ph-acts">
              {acts.map((a) => (
                <button key={a.label} type="button" onClick={a.go}>
                  {a.label}
                  {a.sub && <small>{a.sub}</small>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="pl-shop-card">
              <div className="pl-sc-h">
                <b>{c.calTitle}</b>
                <span>{booked && !onSat ? fill(c.calAdded, { date: booked.day.label }) : c.calDay}</span>
              </div>
              <div className="pl-cal">
                <div className="hdr" />
                <div className="hdr">Amy</div>
                <div className="hdr">Ben</div>
                {ROWS.map((tm) => (
                  <Row key={tm} time={tm} taken={c.taken} newLabel={c.newBooking} booked={onSat ? booked : null} />
                ))}
              </div>
            </div>
            <ul className="pl-facts">
              {c.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
              <li>{fill(c.priceFact, { amount: price })}</li>
            </ul>
            <div className="pl-row">
              <button type="button" className="pl-line" onClick={reset}>
                {c.reset}
              </button>
              {onProductPage ? null : (
                <a href={pageHref(lang, 'ai-booking/')} className="link-more">
                  {c.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
            <span className="pl-mini">{c.caption}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Row({
  time,
  taken,
  newLabel,
  booked,
}: {
  time: string
  taken: { time: string; staff: string; text: string }[]
  newLabel: string
  booked: Required<Pick> | null
}) {
  return (
    <>
      <div className="t">{time}</div>
      {['Amy', 'Ben'].map((staff) => {
        const b = taken.find((x) => x.time === time && x.staff === staff)
        const mine = booked && staff === 'Amy' && booked.time === time
        return (
          <div className="c" key={staff}>
            {b ? (
              <div className="pl-bk">{b.text}</div>
            ) : mine ? (
              <div className="pl-bk new">
                {newLabel}
                <br />
                {booked.svc.name}
              </div>
            ) : null}
          </div>
        )
      })}
    </>
  )
}
