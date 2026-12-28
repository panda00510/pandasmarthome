import { useEffect, useRef, useState } from 'react'
import { Snowflake } from 'lucide-react'
import { prefersReducedMotion } from '../../hooks/motion'
import { useI18n } from '../../i18n/context'

type Flake = {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  sway: number
  phase: number
  alpha: number
  spray?: boolean
}

const STEP = 3 // px per heightmap bucket
const MAX_DEPTH = 44 // max snowdrift height (px)
const BRUSH_RADIUS = 36 // mouse/touch sweep radius (px)

/** Create a subtle powdery grain texture once offscreen (zero network requests). */
function makeNoisePattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  const tile = document.createElement('canvas')
  tile.width = 64
  tile.height = 64
  const tctx = tile.getContext('2d')
  if (!tctx) return null
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * 64
    const y = Math.random() * 64
    const isLight = Math.random() > 0.45
    tctx.fillStyle = isLight ? 'rgba(255,255,255,0.55)' : 'rgba(176,204,230,0.22)'
    tctx.fillRect(x, y, 1.5, 1.5)
  }
  return ctx.createPattern(tile, 'repeat')
}

/**
 * Claude-inspired winter Easter egg for the homepage:
 * - Soft drifting snow on a single pointer-events-none Canvas 2D layer
 * - Organic accumulating snowdrift sitting along the top edge of `.pl-tab`
 * - Interactive mouse / touch sweeping that scoops snow and flings powder
 *
 * Skips entirely when `prefers-reduced-motion: reduce` is enabled, pauses
 * when the tab is hidden, and exposes a small toggle button in the corner.
 */
export function SnowOverlay() {
  const { lang } = useI18n()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [enabled, setEnabled] = useState(true)
  const [reduced] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (reduced || !enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const pattern = makeNoisePattern(ctx)
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Target element whose top edge holds the accumulating snowdrift.
    const findTarget = () => document.querySelector<HTMLElement>('.pl-tab')
    let targetEl = findTarget()
    let rect = targetEl?.getBoundingClientRect() ?? null
    let heights = new Float32Array(0)

    const initHeights = (w: number, seed = true) => {
      const count = Math.max(2, Math.ceil(w / STEP) + 1)
      const next = new Float32Array(count)
      if (seed) {
        // Gentle starter mounds so the drift is visible right away.
        for (let i = 0; i < count; i++) {
          const t = i / (count - 1)
          const edge = Math.sin(t * Math.PI) ** 0.65
          const wave = 18 + 9 * Math.sin(t * Math.PI * 2.2 - 0.5) + 4 * Math.sin(t * Math.PI * 5.0)
          next[i] = Math.max(0, Math.min(MAX_DEPTH - 8, wave * edge))
        }
      }
      heights = next
    }

    if (rect && rect.width > 40) initHeights(rect.width, true)

    // Drifting ambient flakes.
    const ambientCount = width < 640 ? 42 : 76
    const flakes: Flake[] = Array.from({ length: ambientCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 1.9,
      vy: 0.45 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.35,
      sway: 0.25 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.42,
    }))

    // Track pointer velocity for snow-sweeping spray.
    let lastPx = -9999
    let lastPy = -9999

    const sweep = (px: number, py: number, vx: number, vy: number) => {
      if (!rect || heights.length === 0) return
      // Only interact near the top edge of the target card.
      if (py < rect.top - MAX_DEPTH - 28 || py > rect.top + 36) return
      if (px < rect.left - BRUSH_RADIUS || px > rect.right + BRUSH_RADIUS) return

      const relX = px - rect.left
      const minI = Math.max(0, Math.floor((relX - BRUSH_RADIUS) / STEP))
      const maxI = Math.min(heights.length - 1, Math.ceil((relX + BRUSH_RADIUS) / STEP))
      let removed = 0

      for (let i = minI; i <= maxI; i++) {
        const bx = i * STEP
        const dist = Math.abs(bx - relX)
        if (dist >= BRUSH_RADIUS) continue
        const falloff = Math.cos((dist / BRUSH_RADIUS) * (Math.PI / 2))
        const carve = Math.min(heights[i], 3.2 * falloff + Math.abs(vx) * 0.14 * falloff)
        if (carve > 0.05) {
          heights[i] -= carve
          removed += carve
          // Push a tiny amount of swept snow to the leading side.
          const side = vx >= 0 ? Math.min(heights.length - 1, i + 4) : Math.max(0, i - 4)
          if (side !== i) heights[side] = Math.min(MAX_DEPTH, heights[side] + carve * 0.14)
        }
      }

      if (removed > 0.5 && flakes.length < 180) {
        const spawn = Math.min(8, Math.ceil(removed / 2.2))
        for (let k = 0; k < spawn; k++) {
          flakes.push({
            x: px + (Math.random() - 0.5) * 20,
            y: Math.min(py, rect.top - 2) + (Math.random() - 0.5) * 8,
            r: 1.4 + Math.random() * 2.2,
            vx: vx * 0.25 + (Math.random() - 0.5) * 2.4,
            vy: Math.min(-0.8, vy * 0.18 - 1.2 - Math.random() * 1.8),
            sway: 0.15,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.85,
            spray: true,
          })
        }
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const vx = lastPx > -9000 ? Math.max(-24, Math.min(24, e.clientX - lastPx)) : 0
      const vy = lastPy > -9000 ? Math.max(-24, Math.min(24, e.clientY - lastPy)) : 0
      lastPx = e.clientX
      lastPy = e.clientY
      sweep(e.clientX, e.clientY, vx, vy)
    }

    const onPointerLeave = () => {
      lastPx = -9999
      lastPy = -9999
    }

    const onResize = () => {
      resize()
      targetEl = findTarget()
      const nextRect = targetEl?.getBoundingClientRect() ?? null
      if (nextRect && (!rect || Math.abs(nextRect.width - rect.width) > 24)) {
        initHeights(nextRect.width, true)
      }
      rect = nextRect
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', onResize)

    let raf = 0
    let paused = document.hidden
    let tick = 0

    const onVisibility = () => {
      paused = document.hidden
      if (!paused) {
        lastTime = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    let lastTime = performance.now()

    const smoothHeights = () => {
      const len = heights.length
      if (len < 3) return
      // Keep edges gently rounded and prevent jagged spikes.
      for (let i = 1; i < len - 1; i++) {
        heights[i] = heights[i] * 0.82 + (heights[i - 1] + heights[i + 1]) * 0.09
      }
      heights[0] *= 0.88
      heights[len - 1] *= 0.88
    }

    const drawDrift = (r: DOMRect) => {
      const len = heights.length
      if (len < 2) return
      const topY = r.top
      const inset = 12 // match .pl-tab rounded top corners so snow sits neatly on the bezel
      const leftX = r.left + inset
      const span = Math.max(20, r.width - inset * 2)
      const baseY = topY + 6

      ctx.save()
      ctx.beginPath()
      ctx.moveTo(leftX, baseY)
      for (let i = 0; i < len; i++) {
        const x = leftX + (i / (len - 1)) * span
        const y = topY - heights[i] + 2
        if (i === 0) {
          ctx.lineTo(x, y)
        } else {
          const px = leftX + ((i - 1) / (len - 1)) * span
          const py = topY - heights[i - 1] + 2
          ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2)
        }
      }
      ctx.lineTo(leftX + span, baseY)
      ctx.closePath()

      // Soft powdery fill with subtle cool blue diagonal shading (Claude-style).
      const grad = ctx.createLinearGradient(leftX, topY - MAX_DEPTH, leftX + r.width * 0.65, baseY + 6)
      grad.addColorStop(0, '#ffffff')
      grad.addColorStop(0.52, '#f1f6fc')
      grad.addColorStop(1, '#dce9f7')
      ctx.fillStyle = grad
      ctx.fill()

      if (pattern) {
        ctx.fillStyle = pattern
        ctx.fill()
      }

      // Soft bottom shadow hugging the card rim.
      ctx.strokeStyle = 'rgba(155, 184, 214, 0.45)'
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()
    }

    const frame = (now: number) => {
      if (paused) return
      const dt = Math.min(2.2, (now - lastTime) / 16.667)
      lastTime = now
      tick++

      // Keep target coordinates fresh while scrolling.
      if (!targetEl) targetEl = findTarget()
      if (targetEl) {
        const nextRect = targetEl.getBoundingClientRect()
        if (heights.length === 0 && nextRect.width > 40) initHeights(nextRect.width, true)
        rect = nextRect
      }

      ctx.clearRect(0, 0, width, height)

      // Smooth snowdrift softly every few frames.
      if (tick % 3 === 0) smoothHeights()

      // Draw flakes behind the card's front snow rim.
      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i]
        if (f.spray) {
          f.vy += 0.14 * dt
          f.vx *= 0.985
          f.x += f.vx * dt
          f.y += f.vy * dt
          f.alpha -= 0.018 * dt
          if (f.alpha <= 0.04 || f.y > height + 10) {
            flakes.splice(i, 1)
            continue
          }
        } else {
          f.phase += 0.015 * dt
          f.x += (f.vx + Math.sin(f.phase) * f.sway) * dt
          f.y += f.vy * dt

          // Check landing on the target card's snowdrift.
          if (rect && heights.length > 1 && f.x >= rect.left && f.x <= rect.right) {
            const idx = Math.max(0, Math.min(heights.length - 1, Math.round((f.x - rect.left) / STEP)))
            const surfaceY = rect.top - heights[idx] + 3
            if (f.y >= surfaceY && f.y <= surfaceY + 8) {
              if (heights[idx] < MAX_DEPTH) {
                heights[idx] = Math.min(MAX_DEPTH, heights[idx] + 0.35 + f.r * 0.15)
              }
              f.y = -8 - Math.random() * 20
              f.x = Math.random() * width
              continue
            }
          }

          if (f.y > height + 10) {
            f.y = -8
            f.x = Math.random() * width
          } else if (f.x < -10) {
            f.x = width + 8
          } else if (f.x > width + 10) {
            f.x = -8
          }
        }

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = f.spray
          ? `rgba(235, 244, 253, ${f.alpha})`
          : `rgba(182, 208, 232, ${f.alpha})`
        ctx.fill()
      }

      if (rect && rect.bottom > 0 && rect.top < height + MAX_DEPTH) {
        drawDrift(rect)
      }

      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [enabled, reduced])

  if (reduced) return null

  return (
    <>
      {enabled ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 print:hidden"
        />
      ) : null}
      <button
        type="button"
        onClick={() => setEnabled((v) => !v)}
        aria-pressed={enabled}
        aria-label={
          lang === 'zh'
            ? enabled
              ? '关闭落雪效果'
              : '开启落雪效果'
            : enabled
              ? 'Turn off snow effect'
              : 'Turn on snow effect'
        }
        title={
          lang === 'zh'
            ? enabled
              ? '关闭落雪（鼠标划过积雪可除雪）'
              : '开启落雪'
            : enabled
              ? 'Turn off snow (sweep across the drift to clear)'
              : 'Turn on snow'
        }
        className={`fixed bottom-5 left-5 z-40 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border shadow-sm transition-colors sm:inline-flex print:hidden ${
          enabled
            ? 'border-ink-950/15 bg-white/90 text-brand hover:bg-white'
            : 'border-ink-950/12 bg-white/75 text-ink-500 hover:bg-white hover:text-ink-900'
        }`}
      >
        <Snowflake size={15} aria-hidden="true" />
      </button>
    </>
  )
}
