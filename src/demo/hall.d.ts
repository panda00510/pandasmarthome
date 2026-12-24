export type HallState = { led: number; tv: number; ledPreset: number; light: number; vol: number; mute: boolean }
export type Hall = { apply: (state: HallState) => void; kick: () => void }
export function boot(
  canvas: HTMLCanvasElement,
  options?: { reduce?: boolean; mobile?: boolean; copyEl?: HTMLElement | null; onReady?: () => void },
): Hall
