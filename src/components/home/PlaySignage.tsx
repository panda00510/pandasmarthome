import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { fill, useClock } from './usePlay'

/**
 * Panda Signage on the home page: one screen that switches between a food
 * stall menu, a school timetable, a clinic queue and a lobby welcome screen,
 * plus the front desk's emergency notice. Layouts follow Panda Signage's own
 * widgets (menu, table, ticker, queue number, clock); all content is sample.
 */
export function PlaySignage() {
  const { t, lang } = useI18n()
  const s = t.play.signage
  const [venue, setVenue] = useState(s.venues[0].id)
  const [alert, setAlert] = useState(false)
  const clock = useClock()
  const price = `S$${t.signage.prices[0].priceSgd.toLocaleString('en-SG')}`

  return (
    <section id="signage-demo" className="band border-t border-ink-950/10 bg-paper-alt">
      <div className="shell">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <div className="pl-sig-grid mt-8 lg:mt-10">
          <div className="pl-wall">
            <div className="pl-tvbox">
              <div className="pl-tv" aria-live="polite">
                {venue === 'food' && (
                  <div className="pl-lay pl-food" key="food">
                    <div className="hd">
                      <b>{s.food.shop}</b>
                      <span>{clock}</span>
                    </div>
                    <div className="cols">
                      <div>
                        <div className="ph" aria-hidden="true" />
                        <h4>{s.food.breakfast}</h4>
                        {s.food.breakfastItems.map((it) => (
                          <div className="it" key={it.name}>
                            <span>{it.name}</span>
                            <b>{it.price}</b>
                          </div>
                        ))}
                      </div>
                      <div>
                        <h4>{s.food.allDay}</h4>
                        {s.food.items.map((it) => (
                          <div className={`it${it.out ? ' out' : ''}`} key={it.name}>
                            <span>{it.name}</span>
                            <b>{it.price}</b>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="ft">{s.food.footer}</div>
                  </div>
                )}
                {venue === 'school' && (
                  <div className="pl-lay pl-school" key="school">
                    <div className="hd">
                      <b>{s.school.title}</b>
                      <span>
                        {clock} · {s.school.weather}
                      </span>
                    </div>
                    <table>
                      <tbody>
                        {s.school.rows.map((r) => (
                          <tr key={r.time} className={r.now ? 'now' : undefined}>
                            <td>{r.time}</td>
                            <td>{r.what}</td>
                            <td>{r.where}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="pl-mq">
                      <span>{s.school.ticker}</span>
                    </div>
                  </div>
                )}
                {venue === 'clinic' && (
                  <div className="pl-lay pl-clinic" key="clinic">
                    <div className="call">
                      <small>{s.clinic.callTo}</small>
                      <b>{s.clinic.number}</b>
                      <span>{s.clinic.callSub}</span>
                    </div>
                    <div className="side">
                      <h4>{s.clinic.waiting}</h4>
                      {s.clinic.queue.map((q) => (
                        <div className="q" key={q.no}>
                          <span>{q.no}</span>
                          <span>{q.where}</span>
                        </div>
                      ))}
                      <div className="hrs">
                        {s.clinic.hoursTitle}
                        {s.clinic.hours.map((line) => (
                          <span key={line}>
                            <br />
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {venue === 'lobby' && (
                  <div className="pl-lay pl-lobby" key="lobby">
                    <div className="wel">
                      <small>{s.lobby.welcomeSmall}</small>
                      <b>{s.lobby.welcome}</b>
                      <span>{s.lobby.visitors}</span>
                    </div>
                    <div className="ev">
                      <h4>{s.lobby.today}</h4>
                      {s.lobby.events.map((e) => (
                        <div className="e" key={e.name}>
                          <b>{e.name}</b>
                          <span>{e.when}</span>
                        </div>
                      ))}
                    </div>
                    <div className="clk">{clock}</div>
                  </div>
                )}
              </div>
              {alert && (
                <div className="pl-alert" role="alert">
                  <b>{s.alertTitle}</b>
                  <span>{s.alertBody}</span>
                </div>
              )}
            </div>
            <span className="pl-mini">{s.caption}</span>
          </div>

          <div>
            <div className="pl-pick" role="tablist" aria-label={s.venuesLabel}>
              {s.venues.map((v) => (
                <button key={v.id} type="button" role="tab" aria-selected={venue === v.id} onClick={() => setVenue(v.id)}>
                  <b>{v.label}</b>
                  <small>{v.sub}</small>
                </button>
              ))}
            </div>
            <div className="pl-row">
              <button type="button" className="pl-line" aria-pressed={alert} onClick={() => setAlert((a) => !a)}>
                {alert ? s.alertStop : s.alertButton}
              </button>
              <span className="pl-note">{s.alertNote}</span>
            </div>
            <ul className="pl-facts">
              <li>{fill(s.priceFact, { amount: price })}</li>
              {s.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href={pageHref(lang, 'signage/')} className="link-more">
              {s.cta}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
