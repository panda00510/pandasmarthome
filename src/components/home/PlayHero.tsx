import { useEffect, useEffectEvent, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import hallWide960 from '../../assets/photos/play-hall-960.webp'
import hallWide1600 from '../../assets/photos/play-hall-1600.webp'
import hallPhone from '../../assets/photos/play-hall-phone-780.webp'
import { Button } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { prefersReducedMotion } from '../../hooks/motion'
import type { Hall, HallState } from '../../demo/hall'
import { fill, useClock } from './usePlay'

type Page = 'home' | 'video' | 'light' | 'audio'
type SceneId = 'start' | 'end' | 'break'
type Out = 'led' | 'tv'

const SCENES: Record<SceneId, Partial<HallState>> = {
  start: { led: 1, tv: 1, ledPreset: 1, light: 1, mute: false },
  end: { led: 0, tv: 0, ledPreset: 0, light: 0, mute: true },
  break: { ledPreset: 2, light: 2 },
}

const ICONS: Record<Page, string> = {
  home: 'M3 11 12 4l9 7v9H3z',
  video: 'M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  light: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
  audio: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
}

/**
 * True only for a GPU that can draw the hall smoothly. Software rendering
 * (SwiftShader, llvmpipe and the like, as on many old laptops, VMs and test
 * machines) would block the page for seconds, so those keep the still picture.
 */
const hasFastWebGL = () => {
  try {
    const c = document.createElement('canvas')
    const opts = { failIfMajorPerformanceCaveat: true }
    const gl = (c.getContext('webgl2', opts) || c.getContext('webgl', opts)) as WebGLRenderingContext | null
    if (!gl) return false
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
  } catch {
    return false
  }
}

/**
 * Home page first screen: a 3D function hall (three.js, loaded after the page
 * is idle) and a Panda Control tablet in the venue theme that works at once.
 * The tablet copies the product's own layout and wording; the hall and its
 * content are sample. Text stays in the HTML for search engines; until the 3D
 * view is ready a still picture of the same hall is shown.
 */
export function PlayHero() {
  const { t, lang } = useI18n()
  const h = t.homePage
  const p = t.play
  const tb = p.tablet

  const [st, setSt] = useState<HallState>({ led: 0, tv: 0, ledPreset: 0, light: 0, vol: 50, mute: true })
  const [running, setRunning] = useState<SceneId | ''>('')
  const [page, setPage] = useState<Page>('home')
  const [pickIn, setPickIn] = useState(0)
  const [pickOut, setPickOut] = useState<Out[]>([])
  const [toast, setToast] = useState('')
  const [view, setView] = useState<'poster' | 'ready' | 'failed'>('poster')
  const clock = useClock()

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const hallRef = useRef<Hall | null>(null)
  const toastTimer = useRef(0)

  const say = (text: string) => {
    setToast(text)
    clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 1800)
  }

  const onHall = useEffectEvent((hall: Hall) => {
    hallRef.current = hall
    hall.apply(st)
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    const start = () => {
      if (cancelled) return
      // Keep the still picture without a fast GPU, or when the visitor asked to save data.
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      if (!hasFastWebGL() || saveData) {
        setView('failed')
        return
      }
      import('../../demo/hall.js')
        .then(({ boot }) => {
          if (cancelled) return
          const hall = boot(canvas, {
            reduce: prefersReducedMotion(),
            mobile: window.matchMedia('(max-width: 900px)').matches,
            copyEl: copyRef.current,
            onReady: () => window.setTimeout(() => setView('ready'), 150),
          })
          onHall(hall)
        })
        .catch(() => setView('failed'))
    }
    // Safari has no requestIdleCallback.
    const idle = 'requestIdleCallback' in window
    const handle = idle ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 300)
    return () => {
      cancelled = true
      if (idle) window.cancelIdleCallback(handle)
      else clearTimeout(handle)
    }
  }, [])

  useEffect(() => {
    hallRef.current?.apply(st)
  }, [st])

  const runScene = (id: SceneId) => {
    setSt((s) => ({ ...s, ...SCENES[id] }))
    setRunning(id)
    say(fill(tb.done, { scene: tb.scenes[id].label }))
  }

  const takeRoute = () => {
    setSt((s) => ({ ...s, ...Object.fromEntries(pickOut.map((o) => [o, pickIn])), ...(pickOut.includes('led') ? { ledPreset: 1 } : {}) }))
    say(`${tb.routing.inputs[pickIn - 1]} → ${pickOut.map((o) => tb.routing[o]).join(' + ')}`)
    setPickIn(0)
    setPickOut([])
    setRunning('')
  }

  const outLabel = (o: Out, n: number) =>
    st[o] ? fill(tb.routing.current, { input: tb.routing.inputs[st[o] - 1] }) : `${fill(tb.routing.output, { n })} · ${tb.routing.notSet}`

  return (
    <section id="top" className="pl-hero" aria-label={tb.name}>
      <div className="pl-view">
        <canvas ref={canvasRef} className="pl-stage" role="img" aria-label={p.hero.canvasLabel} />
        <div className={`pl-poster${view === 'ready' ? ' is-gone' : ''}`}>
          <picture>
            <source media="(max-width: 900px)" srcSet={hallPhone} />
            <img
              src={hallWide1600}
              srcSet={`${hallWide960} 960w, ${hallWide1600} 1600w`}
              sizes="100vw"
              alt=""
              width={1600}
              height={888}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <span>{view === 'failed' ? p.hero.failed : p.hero.loading}</span>
        </div>
        <span className="pl-tag">{p.hero.tag}</span>
      </div>

      <div ref={copyRef} className="pl-copy">
        <p className="eyebrow">{h.eyebrow}</p>
        <h1
          className={`mt-3 font-display font-semibold text-ink-950 ${
            lang === 'zh'
              ? 'text-[1.875rem] leading-[1.22] tracking-[-0.02em] sm:text-[2.5rem] xl:text-[2.75rem]'
              : 'text-[2rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem] xl:text-[2.85rem]'
          }`}
        >
          {h.titleLead}
          {lang === 'zh' ? <br /> : ' '}
          <span className="text-brand">{h.titleAccent}</span>
        </h1>
        <p className="mt-5 text-[0.9375rem] leading-[1.7] text-ink-600 sm:text-base">{p.hero.lead}</p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <Button as="a" href={pageHref(lang, 'contact/')} data-contact-dialog variant="primary" size="md" className="w-full sm:w-auto">
            {h.primaryCta}
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button as="a" href={pageHref(lang, 'room-control/')} variant="secondary" size="md" className="w-full sm:w-auto">
            {h.secondaryCta}
          </Button>
        </div>
        <p className="pl-try">
          <i aria-hidden="true" />
          {p.hero.tryHint}
        </p>
      </div>

      <div className="pl-tab">
        <div className="pl-scr">
          <div className="pl-th">
            <span className="n">{tb.name}</span>
            <span className="ok">{tb.devicesOk}</span>
            <span className="ck">{clock}</span>
          </div>
          <div className="pl-tb">
            <div className="pl-side" role="tablist" aria-label={tb.pages}>
              {(Object.keys(ICONS) as Page[]).map((id) => (
                <button key={id} type="button" role="tab" aria-selected={page === id} onClick={() => setPage(id)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d={ICONS[id]} />
                  </svg>
                  {tb.tabs[id]}
                </button>
              ))}
            </div>

            {page === 'home' && (
              <div className="pl-pane" role="tabpanel">
                <div className="pl-home">
                  {(['start', 'end', 'break'] as SceneId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`pl-scene ${id === 'start' ? 'go' : id === 'end' ? 'end' : 'brk'}${running === id ? ' on' : ''}`}
                      aria-pressed={running === id}
                      onClick={() => runScene(id)}
                    >
                      <span className="ic" aria-hidden="true">
                        {id === 'start' ? '▶' : id === 'end' ? '⏻' : '❚❚'}
                      </span>
                      <strong>{tb.scenes[id].label}</strong>
                      <small>{tb.scenes[id].sub}</small>
                      {running === id && <span className="pl-run">{tb.running}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {page === 'video' && (
              <div className="pl-pane" role="tabpanel">
                <div className="pl-box is-video">
                  <h3>{tb.routing.title}</h3>
                  <p className="h">{tb.routing.help}</p>
                  <div className="pl-lab">{tb.routing.step1}</div>
                  <div className="pl-g4">
                    {tb.routing.inputs.map((label, i) => (
                      <button key={label} type="button" className="pl-opt" aria-pressed={pickIn === i + 1} onClick={() => setPickIn(i + 1)}>
                        {label}
                        <small>{tb.routing.inputNames[i]}</small>
                      </button>
                    ))}
                  </div>
                  <div className="pl-lab">{tb.routing.step2}</div>
                  <div className="pl-g2">
                    {(['led', 'tv'] as Out[]).map((o, i) => (
                      <button
                        key={o}
                        type="button"
                        className="pl-opt"
                        aria-pressed={pickOut.includes(o)}
                        onClick={() => setPickOut((cur) => (cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]))}
                      >
                        {tb.routing[o]}
                        <small>{outLabel(o, i + 1)}</small>
                      </button>
                    ))}
                  </div>
                  <div className="pl-foot">
                    <span>{tb.routing.pickHint}</span>
                    <button type="button" className="pl-gold" disabled={!(pickIn && pickOut.length)} onClick={takeRoute}>
                      {tb.routing.confirm}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {page === 'light' && (
              <div className="pl-pane" role="tabpanel">
                <div className="pl-box">
                  <h3>{tb.lighting.title}</h3>
                  <p className="h">{tb.lighting.help}</p>
                  <div className="pl-ls">
                    {[1, 2, 3, 4].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className="pl-opt"
                        aria-pressed={st.light === n}
                        onClick={() => {
                          setSt((s) => ({ ...s, light: s.light === n ? 0 : n }))
                          setRunning('')
                        }}
                      >
                        {fill(tb.lighting.scene, { n })}
                        <small>{st.light === n ? tb.lighting.on : tb.lighting.off}</small>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {page === 'audio' && (
              <div className="pl-pane" role="tabpanel">
                <div className="pl-box is-audio">
                  <div className="pl-vol">
                    <h3>{tb.audio.title}</h3>
                    <b>
                      {st.vol}
                      <small className="text-xs">%</small>
                    </b>
                  </div>
                  <p className="h">{tb.audio.help}</p>
                  <input
                    type="range"
                    className="pl-range"
                    min={0}
                    max={100}
                    value={st.vol}
                    aria-label={tb.audio.title}
                    style={{ '--p': `${st.vol}%` } as CSSProperties}
                    onChange={(e) => setSt((s) => ({ ...s, vol: Number(e.target.value) }))}
                  />
                  <div className="pl-mt">
                    <button type="button" className="pl-opt mute" aria-pressed={st.mute} onClick={() => setSt((s) => ({ ...s, mute: true }))}>
                      ● {tb.audio.mute}
                    </button>
                    <button type="button" className="pl-opt unmute" aria-pressed={!st.mute} onClick={() => setSt((s) => ({ ...s, mute: false }))}>
                      ● {tb.audio.unmute}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className={`pl-toast${toast ? ' on' : ''}`} role="status">
            {toast}
          </div>
        </div>
      </div>
    </section>
  )
}
