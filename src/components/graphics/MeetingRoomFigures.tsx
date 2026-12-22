/**
 * Homepage hero drawing (2026-12-22): a meeting room run by Panda Control.
 * Wall display with a camera bar, a door panel beside it (Panda Signage), and
 * the control tablet and a laptop on the table. Flat shapes in the site's ink,
 * bamboo and ember tokens, like SignageFigures. An illustration of the kind of
 * room, not a photo of an installation; the page labels it.
 */

const INK = 'var(--color-ink-300)'
const GREEN = 'var(--color-bamboo-500)'
const SCREEN = 'var(--color-ink-950)'
const PANE = '#171b21'
const PAPER = 'var(--color-paper)'
const MUTED = 'var(--color-ink-400)'
const EMBER = 'var(--color-ember-400)'

export type MeetingRoomLabels = {
  source: string
  room: string
  status: string
  until: string
  buttons: [string, string, string, string]
  volume: string
}

export function MeetingRoomArt({ labels }: { labels: MeetingRoomLabels }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      {/* Wall and floor line */}
      <rect x="0" y="0" width="640" height="300" fill="var(--color-paper-alt)" />
      <rect x="0" y="300" width="640" height="100" fill="var(--color-ink-100)" />

      {/* Camera bar */}
      <rect x="290" y="14" width="96" height="14" rx="7" fill={SCREEN} />
      <circle cx="338" cy="21" r="4" fill={GREEN} />

      {/* Wall display */}
      <rect x="168" y="34" width="340" height="200" rx="10" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="178" y="44" width="320" height="180" rx="5" fill={SCREEN} />
      <rect x="196" y="62" width="150" height="10" rx="5" fill={PAPER} opacity="0.9" />
      <rect x="196" y="80" width="96" height="6" rx="3" fill={MUTED} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={206 + i * 34} y={190 - [44, 66, 52, 84, 100][i]} width="20" height={[44, 66, 52, 84, 100][i]} rx="3" fill={i === 4 ? GREEN : 'var(--color-ink-700)'} />
      ))}
      <rect x="388" y="96" width="96" height="94" rx="6" fill={PANE} />
      <circle cx="436" cy="136" r="24" fill="none" stroke={EMBER} strokeWidth="10" strokeDasharray="100 151" />
      <circle cx="436" cy="136" r="24" fill="none" stroke="var(--color-ink-700)" strokeWidth="10" strokeDasharray="51 151" strokeDashoffset="-100" />
      <rect x="178" y="204" width="320" height="20" fill={PANE} />
      <rect x="190" y="211" width="7" height="7" rx="2" fill={GREEN} />
      <text x="204" y="218" fill={PAPER} fontSize="10" fontFamily="inherit" fontWeight="600">
        {labels.source}
      </text>

      {/* Door panel (Panda Signage) */}
      <rect x="40" y="96" width="92" height="120" rx="10" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="48" y="104" width="76" height="104" rx="5" fill={SCREEN} />
      <text x="56" y="124" fill={PAPER} fontSize="11" fontFamily="inherit" fontWeight="650">
        {labels.room}
      </text>
      <rect x="56" y="134" width="60" height="22" rx="4" fill={EMBER} />
      <text x="62" y="149" fill={SCREEN} fontSize="10" fontFamily="inherit" fontWeight="700">
        {labels.status}
      </text>
      <text x="56" y="176" fill={MUTED} fontSize="9" fontFamily="inherit">
        {labels.until}
      </text>
      <rect x="56" y="186" width="44" height="5" rx="2.5" fill="var(--color-ink-700)" />

      {/* Table */}
      <path d="M110 288 H560 L620 372 H50 Z" fill="var(--color-ink-200)" stroke={INK} strokeWidth="1.2" />
      <path d="M50 372 H620 V382 H50 Z" fill="var(--color-ink-300)" />

      {/* Laptop */}
      <path d="M150 292 L222 292 L230 330 L142 330 Z" fill="var(--color-ink-700)" />
      <path d="M134 330 H238 L242 338 H130 Z" fill="var(--color-ink-400)" />
      <circle cx="186" cy="310" r="5" fill={GREEN} />

      {/* Panda Control tablet */}
      <ellipse cx="470" cy="364" rx="92" ry="5" fill="var(--color-ink-950)" opacity="0.15" />
      <rect x="378" y="250" width="184" height="110" rx="10" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="386" y="258" width="168" height="94" rx="5" fill="#fff" />
      {labels.buttons.map((label, i) => {
        const x = 392 + (i % 2) * 80
        const y = 264 + Math.floor(i / 2) * 32
        const on = i === 1
        return (
          <g key={label}>
            <rect x={x} y={y} width="76" height="26" rx="4" fill={on ? GREEN : 'var(--color-ink-50)'} stroke={on ? GREEN : 'var(--color-ink-200)'} />
            <text x={x + 38} y={y + 17} textAnchor="middle" fill={on ? PAPER : 'var(--color-ink-800)'} fontSize="9.5" fontFamily="inherit" fontWeight="650">
              {label}
            </text>
          </g>
        )
      })}
      <text x="392" y="342" fill="var(--color-ink-600)" fontSize="9" fontFamily="inherit" fontWeight="600">
        {labels.volume}
      </text>
      <rect x="430" y="336" width="116" height="6" rx="3" fill="var(--color-ink-100)" />
      <rect x="430" y="336" width="70" height="6" rx="3" fill={GREEN} />
      <circle cx="500" cy="339" r="6" fill={PAPER} stroke={GREEN} strokeWidth="2" />
    </svg>
  )
}
