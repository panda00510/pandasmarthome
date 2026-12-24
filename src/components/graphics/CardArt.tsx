import {
  ArrowLeft,
  ArrowRight,
  Blinds,
  DoorOpen,
  Droplets,
  Lightbulb,
  Lock,
  Monitor,
  MonitorUp,
  MousePointer2,
  Play,
  Plug,
  Power,
  Snowflake,
  Sun,
  Thermometer,
  Video,
  Volume2,
} from 'lucide-react'

/**
 * Clean Engineering vector previews for feature cards without photos:
 * neutral graphite/white surfaces and calm jade accent, no brass glow.
 * Decoration only (aria-hidden): no readings, no numbers.
 */
export function CardArt({ id, tone = 'dark' }: { id: string; tone?: 'light' | 'dark' }) {
  if (id === 'climate') return <ClimateArt light={tone === 'light'} />
  if (id === 'control') return <ControlArt light={tone === 'light'} />
  if (id === 'screens') return <ScreensArt />
  if (id === 'room-tablet') return <RoomTabletArt />
  if (id === 'designer') return <DesignerArt />
  if (id === 'rooms') return <RoomArt />
  return <EnergyArt light={tone === 'light'} />
}

const tileDark = 'rounded-[6px] border border-paper/14 bg-paper/[0.06]'
const tileLight = 'rounded-[6px] border border-ink-950/12 bg-surface shadow-[0_1px_3px_rgb(16_21_18/0.06)]'

function ClimateArt({ light }: { light: boolean }) {
  const tile = light ? tileLight : tileDark
  return (
    <div aria-hidden="true" className="relative mx-auto grid size-28 place-items-center sm:size-32">
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90">
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={light ? 'rgb(16 21 18 / 0.1)' : 'rgb(255 255 255 / 0.1)'}
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke={light ? 'rgb(16 21 18 / 0.08)' : 'rgb(255 255 255 / 0.1)'}
          strokeWidth="6"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke={light ? '#0f5c3e' : '#6ee7b7'}
          strokeWidth="6"
          strokeLinecap="butt"
          strokeDasharray="289"
          strokeDashoffset="96"
        />
      </svg>
      <span className={`${tile} grid size-14 place-items-center`}>
        <Thermometer size={24} className={light ? 'text-ink-950' : 'text-paper'} />
      </span>
      <span className={`${tile} absolute -top-1 -right-2 grid size-9 place-items-center`}>
        <Snowflake size={15} className={light ? 'text-brand' : 'text-[#6ee7b7]'} />
      </span>
      <span className={`${tile} absolute -bottom-1 -left-2 grid size-9 place-items-center`}>
        <Droplets size={15} className={light ? 'text-ink-600' : 'text-paper/75'} />
      </span>
    </div>
  )
}

function ControlArt({ light }: { light: boolean }) {
  const buttons = [Lightbulb, Blinds, Thermometer, Lock]
  return (
    <div
      aria-hidden="true"
      className={`mx-auto grid w-32 grid-cols-2 gap-2 rounded-[8px] border p-2.5 sm:w-36 ${
        light ? 'border-ink-950/12 bg-surface shadow-soft' : 'border-paper/14 bg-paper/[0.04]'
      }`}
    >
      {buttons.map((Icon, i) => (
        <span
          key={i}
          className={`grid aspect-square place-items-center rounded-[5px] border ${
            i === 0
              ? light
                ? 'border-brand bg-brand text-white'
                : 'border-[#6ee7b7]/50 bg-paper text-ink-950'
              : light
                ? 'border-ink-950/10 bg-paper-alt text-ink-700'
                : 'border-paper/12 bg-paper/[0.07] text-paper/80'
          }`}
        >
          <Icon size={18} />
        </span>
      ))}
    </div>
  )
}

function EnergyArt({ light }: { light: boolean }) {
  const bars = [38, 54, 46, 70, 90, 64, 50, 76, 58, 42]
  const tile = light ? tileLight : tileDark
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-52">
      <div
        className={`flex h-20 items-end gap-1.5 rounded-[6px] border p-3 pb-2 sm:h-24 ${
          light ? 'border-ink-950/12 bg-surface' : 'border-paper/12 bg-paper/[0.04]'
        }`}
      >
        {bars.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-[2px] ${
              i === 4
                ? light
                  ? 'bg-brand'
                  : 'bg-[#6ee7b7]'
                : light
                  ? 'bg-ink-950/18'
                  : 'bg-paper/28'
            }`}
          />
        ))}
      </div>
      <div className="mt-2.5 flex justify-between">
        <span className={`${tile} grid size-8 place-items-center`}>
          <Sun size={14} className={light ? 'text-ink-700' : 'text-paper/80'} />
        </span>
        <span className={`${tile} grid size-8 place-items-center`}>
          <Plug size={14} className={light ? 'text-brand' : 'text-[#6ee7b7]'} />
        </span>
      </div>
    </div>
  )
}

/** Six screens in a grid, one active: many screens under one console. */
function ScreensArt() {
  return (
    <div aria-hidden="true" className="mx-auto mt-4 grid w-44 grid-cols-3 gap-2 sm:mt-6 sm:w-60 sm:gap-2.5">
      {Array.from({ length: 6 }, (_, i) => (
        <span
          key={i}
          className={`grid aspect-video place-items-center rounded-[5px] border ${
            i === 1 ? 'border-[#6ee7b7]/60 bg-paper text-ink-950' : 'border-paper/14 bg-paper/[0.06] text-paper/55'
          }`}
        >
          <Monitor size={16} />
        </span>
      ))}
    </div>
  )
}

/** A door panel: the room state bar, schedule lines, and wayfinding arrows. */
function RoomArt() {
  return (
    <div aria-hidden="true" className="mx-auto mt-4 flex items-center gap-3 sm:mt-6">
      <span className={`${tileDark} grid size-10 place-items-center`}>
        <ArrowLeft size={17} className="text-[#6ee7b7]" />
      </span>
      <span className={`${tileDark} flex w-32 flex-col gap-2 p-3 sm:w-40`}>
        <span className="flex h-9 items-center gap-2 rounded-[4px] bg-paper px-2.5 text-ink-950">
          <DoorOpen size={16} />
          <span className="h-1.5 flex-1 rounded-full bg-ink-950/30" />
        </span>
        <span className="h-1.5 w-4/5 rounded-full bg-paper/25" />
        <span className="h-1.5 w-3/5 rounded-full bg-paper/15" />
        <span className="h-1.5 w-2/3 rounded-full bg-paper/15" />
      </span>
      <span className={`${tileDark} grid size-10 place-items-center`}>
        <ArrowRight size={17} className="text-[#6ee7b7]" />
      </span>
    </div>
  )
}

/** A meeting room tablet: four action tiles (one active) and a volume slider. */
function RoomTabletArt() {
  const buttons = [Play, MonitorUp, Video, Power]
  return (
    <div aria-hidden="true" className={`${tileDark} mx-auto w-56 p-3 sm:w-64 sm:p-3.5`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="h-1.5 w-16 rounded-full bg-paper/35" />
        <span className="h-1.5 w-8 rounded-full bg-[#6ee7b7]/75" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {buttons.map((Icon, i) => (
          <span
            key={i}
            className={`flex h-12 items-center gap-2 rounded-[5px] border px-3 sm:h-14 ${
              i === 1 ? 'border-[#6ee7b7]/60 bg-paper text-ink-950' : 'border-paper/12 bg-paper/[0.07] text-paper/80'
            }`}
          >
            <Icon size={17} />
            <span className={`h-1.5 flex-1 rounded-full ${i === 1 ? 'bg-ink-950/35' : 'bg-paper/20'}`} />
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2.5 text-paper/70">
        <Volume2 size={15} />
        <span className="relative h-1 flex-1 rounded-full bg-paper/15">
          <span className="absolute inset-y-0 left-0 w-3/5 rounded-full bg-[#6ee7b7]" />
          <span className="absolute top-1/2 left-3/5 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper" />
        </span>
      </div>
    </div>
  )
}

/** The browser designer: rooms sidebar, tablet canvas, one tile being placed. */
function DesignerArt() {
  return (
    <div aria-hidden="true" className={`${tileDark} mx-auto w-64 overflow-hidden sm:w-80`}>
      <div className="flex items-center gap-1.5 border-b border-paper/12 px-3 py-2">
        <span className="size-1.5 rounded-full bg-paper/30" />
        <span className="size-1.5 rounded-full bg-paper/30" />
        <span className="size-1.5 rounded-full bg-paper/30" />
        <span className="ml-3 h-1.5 w-24 rounded-full bg-paper/15" />
      </div>
      <div className="flex gap-3 p-3">
        <div className="flex w-14 flex-col gap-2 sm:w-16">
          <span className="h-1.5 w-full rounded-full bg-[#6ee7b7]/75" />
          <span className="h-1.5 w-4/5 rounded-full bg-paper/20" />
          <span className="h-1.5 w-full rounded-full bg-paper/20" />
          <span className="h-1.5 w-3/5 rounded-full bg-paper/20" />
        </div>
        <div className="relative flex-1 rounded-[5px] border border-dashed border-paper/20 p-2.5">
          <div className="grid grid-cols-2 gap-1.5">
            <span className="h-7 rounded-[4px] border border-paper/14 bg-paper/[0.07]" />
            <span className="h-7 rounded-[4px] border border-paper/14 bg-paper/[0.07]" />
            <span className="h-7 rounded-[4px] border border-paper/14 bg-paper/[0.07]" />
            <span className="h-7 rounded-[4px] border border-dashed border-[#6ee7b7]/70" />
          </div>
          <span className="absolute right-1 bottom-2 h-7 w-[42%] translate-x-2 -translate-y-1 rounded-[4px] bg-paper shadow-lg" />
          <MousePointer2 size={16} className="absolute -right-1 bottom-0 fill-[#6ee7b7] text-[#6ee7b7]" />
        </div>
      </div>
      <div className="flex justify-end border-t border-paper/12 px-3 py-2">
        <span className="h-4 w-14 rounded-[4px] bg-[#6ee7b7]/80" />
      </div>
    </div>
  )
}
