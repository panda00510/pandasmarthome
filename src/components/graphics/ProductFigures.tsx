import { useId } from 'react'
import { CHRISTMAS_THEME } from '../../config/seasonal'
import type { Lang } from '../../i18n/context'

/**
 * Drawings of the four desk devices.
 *
 * Studio-style vector renders: real proportions, matte plastic and glass
 * shading, a visible enclosure depth, a USB cable and a soft contact shadow, so
 * they read as hardware rather than icons. They are still illustrations of a
 * kind of device, not photographs and not a finished unit; the page labels each
 * one. Gradient ids are prefixed per figure (each figure appears once a page).
 */

const UI_DIM = '#96a39b'
const UI_TEXT = '#f4efe6'
const GREEN = 'var(--color-bamboo-300)'
const AMBER = '#d9a459'

const GLYPH: Record<string, string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '001', '001', '001'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  ':': ['0', '1', '0', '1', '0'],
}

/** 5×5 sun, lit cells as "row,col" inside the glyph. */
const SUN = ['0,2', '1,1', '1,2', '1,3', '2,0', '2,1', '2,2', '2,3', '2,4', '3,1', '3,2', '3,3', '4,2']

/** 7×5 pixel pine tree for the seasonal AWTRIX face: star + ornaments (amber), pine (green), trunk. */
const TREE: { cell: string; kind: 'tree' | 'star' | 'trunk' }[] = [
  { cell: '0,2', kind: 'star' },
  { cell: '1,2', kind: 'tree' },
  { cell: '2,1', kind: 'tree' },
  { cell: '2,2', kind: 'tree' },
  { cell: '2,3', kind: 'tree' },
  { cell: '3,1', kind: 'tree' },
  { cell: '3,2', kind: 'star' },
  { cell: '3,3', kind: 'tree' },
  { cell: '4,0', kind: 'tree' },
  { cell: '4,1', kind: 'tree' },
  { cell: '4,2', kind: 'tree' },
  { cell: '4,3', kind: 'tree' },
  { cell: '4,4', kind: 'tree' },
  { cell: '5,0', kind: 'tree' },
  { cell: '5,1', kind: 'star' },
  { cell: '5,2', kind: 'tree' },
  { cell: '5,3', kind: 'star' },
  { cell: '5,4', kind: 'tree' },
  { cell: '6,2', kind: 'trunk' },
]

type PixelKind = 'time' | 'sun' | 'tree' | 'star' | 'trunk'

function stamp(text: string, col: number, row: number, on: Map<string, PixelKind>, kind: PixelKind) {
  let x = col
  for (const ch of text) {
    const glyph = GLYPH[ch]
    if (!glyph) continue
    glyph.forEach((line, y) => {
      ;[...line].forEach((bit, dx) => {
        if (bit === '1') on.set(`${row + y},${x + dx}`, kind)
      })
    })
    x += glyph[0].length + 1
  }
}

/** Shared material gradients and the blurred contact shadow, under one id prefix. */
function Materials({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-shell`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fcfaf6" />
        <stop offset="0.58" stopColor="#efe9de" />
        <stop offset="1" stopColor="#d8cfc0" />
      </linearGradient>
      <linearGradient id={`${p}-side`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#cec4b4" />
        <stop offset="1" stopColor="#b2a896" />
      </linearGradient>
      <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fcfaf6" stopOpacity="0.14" />
        <stop offset="0.38" stopColor="#fcfaf6" stopOpacity="0.03" />
        <stop offset="0.39" stopColor="#fcfaf6" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${p}-metal`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#9f907a" />
        <stop offset="0.5" stopColor="#d9cbb6" />
        <stop offset="1" stopColor="#857763" />
      </linearGradient>
      <radialGradient id={`${p}-shadow`}>
        <stop offset="0" stopColor="#14221c" stopOpacity="0.28" />
        <stop offset="0.6" stopColor="#14221c" stopOpacity="0.08" />
        <stop offset="1" stopColor="#14221c" stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

function Cable({ d }: { d: string }) {
  return (
    <>
      <path d={d} stroke="#3a3f46" strokeWidth="4.2" fill="none" strokeLinecap="round" />
      <path d={d} stroke="#5d636b" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7" transform="translate(-0.6 -1)" />
    </>
  )
}

export function ProductArt({ id, lang }: { id: string; lang: Lang }) {
  const uid = useId().replace(/:/g, '')
  if (id === 'panel') return <PanelArt lang={lang} p={`pp-${uid}`} />
  if (id === 'pixel') return <PixelArt p={`px-${uid}`} />
  if (id === 'weather') return <WeatherArt lang={lang} p={`pw-${uid}`} />
  return <VoiceArt lang={lang} p={`pv-${uid}`} />
}

/** Small speaker box with a square LCD (Xiaozhi-style face), mic holes and a grille. */
function VoiceArt({ lang, p }: { lang: Lang; p: string }) {
  const listening = CHRISTMAS_THEME
    ? lang === 'zh'
      ? '圣诞快乐'
      : 'Merry Christmas'
    : lang === 'zh'
      ? '聆听中…'
      : 'Listening…'
  const faceTint = CHRISTMAS_THEME ? '#fff4e2' : '#d9f2e4'
  const barTint = CHRISTMAS_THEME ? AMBER : GREEN
  const holes = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      holes.push(<circle key={`${r}-${c}`} cx={102 + c * 6} cy={122 + r * 6} r="1.5" fill="#9a9b95" />)
    }
  }
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
      <Materials p={p} />
      <ellipse cx="124" cy="160" rx="66" ry="9" fill={`url(#${p}-shadow)`} />
      <Cable d="M150 150 C168 158 190 160 214 152" />
      {/* depth, then front shell */}
      <rect x="84" y="24" width="88" height="130" rx="20" fill={`url(#${p}-side)`} />
      <rect x="76" y="20" width="88" height="132" rx="20" fill={`url(#${p}-shell)`} stroke="#c8c8c2" strokeWidth="0.8" />
      <rect x="77.5" y="21.5" width="85" height="129" rx="18.5" fill="none" stroke="#fff" strokeWidth="1" opacity="0.9" />
      {/* mic holes on the top edge */}
      <circle cx="112" cy="27" r="1.1" fill="#7d7e78" />
      <circle cx="128" cy="27" r="1.1" fill="#7d7e78" />
      {/* screen */}
      <rect x="88" y="36" width="64" height="64" rx="9" fill="#0f1215" />
      <rect x="92" y="40" width="56" height="56" rx="5" fill="#06080a" />
      <text
        x="120"
        y="51"
        fill={CHRISTMAS_THEME ? AMBER : UI_DIM}
        fontSize={CHRISTMAS_THEME && lang === 'en' ? '5.2' : '6'}
        fontFamily="inherit"
        textAnchor="middle"
      >
        {listening}
      </text>
      {CHRISTMAS_THEME && (
        <>
          <path d="M98 55 l0.8 2 l2 0.8 l-2 0.8 l-0.8 2 l-0.8 -2 l-2 -0.8 l2 -0.8 z" fill={AMBER} opacity="0.85" />
          <path d="M142 56 l0.6 1.5 l1.5 0.6 l-1.5 0.6 l-0.6 1.5 l-0.6 -1.5 l-1.5 -0.6 l1.5 -0.6 z" fill={AMBER} opacity="0.7" />
        </>
      )}
      <rect x="104" y="60" width="9" height="13" rx="4.5" fill={faceTint} />
      <rect x="127" y="60" width="9" height="13" rx="4.5" fill={faceTint} />
      <path d="M111 79 q9 5 18 0" stroke={faceTint} strokeWidth="2" fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={110 + i * 4.4} y={93 - [2, 4, 6, 3, 2][i]} width="2.2" height={[2, 4, 6, 3, 2][i]} rx="1" fill={barTint} />
      ))}
      <rect x="88" y="36" width="64" height="64" rx="9" fill={`url(#${p}-glass)`} />
      {/* speaker grille and status LED */}
      {holes}
      <circle cx="120" cy="113" r="1.3" fill={barTint} />
    </svg>
  )
}

/** 5-inch class touch panel on an aluminium desk stand, showing NEA and LTA cards. */
function PanelArt({ lang, p }: { lang: Lang; p: string }) {
  const bus = lang === 'zh' ? '巴士' : 'Bus'
  const mins = lang === 'zh' ? '4 分钟' : '4 min'
  const next = lang === 'zh' ? '下一班 11 分钟' : 'Next 11 min'
  const weather = lang === 'zh' ? '局部多云' : 'Partly cloudy'
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <Materials p={p} />
      <ellipse cx="142" cy="184" rx="96" ry="9" fill={`url(#${p}-shadow)`} />
      {/* stand: back leg and base plate */}
      <path d="M124 140 L112 176 H170 L158 140 Z" fill={`url(#${p}-metal)`} stroke="#9a9da1" strokeWidth="0.6" />
      <rect x="92" y="174" width="98" height="7" rx="3.5" fill={`url(#${p}-metal)`} stroke="#9a9da1" strokeWidth="0.6" />
      <Cable d="M150 178 C176 186 214 186 246 176" />
      {/* device body with a sliver of depth */}
      <rect x="40" y="22" width="204" height="130" rx="11" fill="#2b3038" />
      <rect x="36" y="18" width="204" height="130" rx="11" fill="#14171c" stroke="#3a4049" strokeWidth="0.8" />
      <rect x="45" y="27" width="186" height="112" rx="4" fill="#0a0c0f" />
      {/* status bar */}
      <circle cx="54" cy="36" r="2.4" fill={GREEN} />
      <text x="60" y="38.5" fill={UI_DIM} fontSize="7" fontFamily="inherit">
        Home Assistant
      </text>
      {CHRISTMAS_THEME && (
        <g>
          <rect x="136" y="30.5" width="54" height="11" rx="5.5" fill="#2d2417" stroke={AMBER} strokeWidth="0.6" strokeOpacity="0.7" />
          <circle cx="143" cy="36" r="1.7" fill={AMBER} />
          <text x="148" y="38.2" fill={AMBER} fontSize="5.8" fontFamily="inherit" fontWeight="600">
            {lang === 'zh' ? '圣诞灯景' : 'Holiday'}
          </text>
        </g>
      )}
      <text x="222" y="38.5" fill={UI_TEXT} fontSize="7.5" fontFamily="inherit" fontWeight="600" textAnchor="end">
        08:30
      </text>
      {/* NEA card */}
      <rect x="52" y="46" width="84" height="86" rx="7" fill="#1a1e24" />
      <circle cx="70" cy="66" r="7" fill={AMBER} />
      <path d="M66 74 a6 6 0 0 1 6-6 a8 8 0 0 1 15 2 a5 5 0 0 1 0 10 h-17 a5 5 0 0 1-4-6 z" fill="#e8ebee" />
      <text x="60" y="104" fill={UI_TEXT} fontSize="21" fontFamily="inherit" fontWeight="600">
        31°
      </text>
      <text x="60" y="116" fill={UI_DIM} fontSize="7" fontFamily="inherit">
        {weather}
      </text>
      <text x="60" y="126" fill={UI_DIM} fontSize="6.5" fontFamily="inherit" opacity="0.8">
        NEA
      </text>
      {/* LTA card */}
      <rect x="142" y="46" width="82" height="86" rx="7" fill="#1a1e24" />
      <text x="150" y="64" fill={UI_TEXT} fontSize="11" fontFamily="inherit" fontWeight="600">
        {bus}
      </text>
      <text x="150" y="92" fill={GREEN} fontSize="17" fontFamily="inherit" fontWeight="600">
        {mins}
      </text>
      <text x="150" y="106" fill={UI_DIM} fontSize="7" fontFamily="inherit">
        {next}
      </text>
      <text x="150" y="126" fill={UI_DIM} fontSize="6.5" fontFamily="inherit" opacity="0.8">
        LTA
      </text>
      <rect x="45" y="27" width="186" height="112" rx="4" fill={`url(#${p}-glass)`} />
    </svg>
  )
}

/** AWTRIX-style 32×8 LED clock: white case, smoked diffuser, lit LEDs with glow. */
function PixelArt({ p }: { p: string }) {
  const cols = 32
  const rows = 8
  const cell = 5.4
  const gap = 1.8
  const step = cell + gap
  const on = new Map<string, PixelKind>()
  stamp('08:30', 3, 1, on, 'time')
  if (CHRISTMAS_THEME) {
    for (const { cell: cellId, kind } of TREE) {
      const [y, x] = cellId.split(',').map(Number)
      on.set(`${y},${23 + x}`, kind)
    }
  } else {
    for (const cellId of SUN) {
      const [y, x] = cellId.split(',').map(Number)
      on.set(`${1 + y},${23 + x}`, 'sun')
    }
  }
  const gridW = cols * cell + (cols - 1) * gap
  const gridH = rows * cell + (rows - 1) * gap
  const ox = (320 - gridW) / 2
  const oy = 58
  const lit = []
  const dark = []
  const pixelFill = (kind: PixelKind) => {
    if (kind === 'sun' || kind === 'star') return AMBER
    if (kind === 'tree') return GREEN
    if (kind === 'trunk') return '#a97446'
    return '#fff4e2'
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const kind = on.get(`${y},${x}`)
      const r = { x: ox + x * step, y: oy + y * step, width: cell, height: cell, rx: 1 }
      if (kind) lit.push(<rect key={`${x}-${y}`} {...r} fill={pixelFill(kind)} />)
      else dark.push(<rect key={`${x}-${y}`} {...r} fill="#20242a" />)
    }
  }
  const caseX = ox - 18
  const caseY = oy - 16
  const caseW = gridW + 36
  const caseH = gridH + 32
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <Materials p={p} />
      <defs>
        <filter id={`${p}-glow`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="164" cy={caseY + caseH + 8} rx="140" ry="9" fill={`url(#${p}-shadow)`} />
      <Cable d={`M${caseX + caseW - 6} ${caseY + caseH - 4} C${caseX + caseW + 10} ${caseY + caseH + 10} 300 ${caseY + caseH + 10} 316 ${caseY + caseH + 4}`} />
      {/* three buttons on top */}
      {[-18, 0, 18].map((dx) => (
        <rect key={dx} x={160 + dx - 6} y={caseY - 3} width="12" height="5" rx="2" fill="#d4d4ce" stroke="#bdbdb6" strokeWidth="0.5" />
      ))}
      {/* depth, shell, smoked front */}
      <rect x={caseX + 5} y={caseY + 4} width={caseW} height={caseH} rx="10" fill={`url(#${p}-side)`} />
      <rect x={caseX} y={caseY} width={caseW} height={caseH} rx="10" fill={`url(#${p}-shell)`} stroke="#c8c8c2" strokeWidth="0.8" />
      <rect x={ox - 8} y={oy - 8} width={gridW + 16} height={gridH + 16} rx="4" fill="#0c0e11" />
      {dark}
      <g filter={`url(#${p}-glow)`}>{lit}</g>
      <rect x={ox - 8} y={oy - 8} width={gridW + 16} height={gridH + 16} rx="4" fill={`url(#${p}-glass)`} />
    </svg>
  )
}

/** Small cube with a square colour screen: time, date, NEA weather and a week strip. */
function WeatherArt({ lang, p }: { lang: Lang; p: string }) {
  const date = CHRISTMAS_THEME
    ? lang === 'zh'
      ? '12月25日 圣诞'
      : 'Fri 25 Dec'
    : lang === 'zh'
      ? '11月11日 周二'
      : 'Tue 11 Nov'
  const activeDay = CHRISTMAS_THEME ? 4 : 1
  const days = lang === 'zh' ? ['一', '二', '三', '四', '五'] : ['M', 'T', 'W', 'T', 'F']
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
      <Materials p={p} />
      <defs>
        <linearGradient id={`${p}-screen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#193127" />
          <stop offset="1" stopColor="#0e1c16" />
        </linearGradient>
      </defs>
      <ellipse cx="124" cy="162" rx="72" ry="9" fill={`url(#${p}-shadow)`} />
      <Cable d="M168 150 C184 158 204 160 226 152" />
      {/* top face and right side give the cube its depth */}
      <path d="M62 30 L74 18 H190 L178 30 Z" fill="#fbfbf9" stroke="#d2d2cc" strokeWidth="0.6" />
      <path d="M178 30 L190 18 V142 L178 154 Z" fill={`url(#${p}-side)`} />
      <rect x="62" y="30" width="116" height="124" rx="3" fill={`url(#${p}-shell)`} stroke="#c8c8c2" strokeWidth="0.8" />
      {/* screen */}
      <rect x="72" y="40" width="96" height="96" rx="5" fill="#0d1014" />
      <rect x="76" y="44" width="88" height="88" rx="2" fill={`url(#${p}-screen)`} />
      {CHRISTMAS_THEME && (
        <path d="M154 51 l1 2.8 l2.8 1 l-2.8 1 l-1 2.8 l-1 -2.8 l-2.8 -1 l2.8 -1 z" fill={AMBER} opacity="0.9" />
      )}
      <text x="83" y="70" fill={UI_TEXT} fontSize="22" fontFamily="inherit" fontWeight="600">
        08:30
      </text>
      <text x="84" y="82" fill={CHRISTMAS_THEME ? AMBER : UI_DIM} fontSize="7" fontFamily="inherit">
        {date}
      </text>
      <circle cx="90" cy="100" r="6" fill={AMBER} />
      <path d="M86 106 a5 5 0 0 1 5-5 a6.5 6.5 0 0 1 12 1.5 a4 4 0 0 1 0 8 h-14 a4 4 0 0 1-3-4.5 z" fill="#e8ebee" />
      <text x="110" y="106" fill={UI_TEXT} fontSize="12" fontFamily="inherit" fontWeight="600">
        31°
      </text>
      <text x="136" y="106" fill={UI_DIM} fontSize="6.5" fontFamily="inherit">
        NEA
      </text>
      {days.map((d, i) => (
        <g key={i}>
          <rect
            x={83 + i * 15}
            y="115"
            width="12"
            height="11"
            rx="2"
            fill={i === activeDay ? (CHRISTMAS_THEME ? AMBER : GREEN) : '#1d3048'}
          />
          <text
            x={89 + i * 15}
            y="123"
            fill={i === activeDay ? (CHRISTMAS_THEME ? '#14221c' : '#fff') : UI_DIM}
            fontSize="6"
            fontFamily="inherit"
            fontWeight={i === activeDay ? '600' : '400'}
            textAnchor="middle"
          >
            {d}
          </text>
        </g>
      ))}
      <rect x="72" y="40" width="96" height="96" rx="5" fill={`url(#${p}-glass)`} />
    </svg>
  )
}
