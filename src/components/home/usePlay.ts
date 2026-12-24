import { useEffect, useState } from 'react'

const hhmm = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

/** Local clock for the demo screens. '--:--' in the prerendered HTML, so hydration matches. */
export function useClock() {
  const [now, setNow] = useState('--:--')
  useEffect(() => {
    const first = setTimeout(() => setNow(hhmm()), 0)
    const id = setInterval(() => setNow(hhmm()), 20000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])
  return now
}

/** Fills {name} slots in a content string. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all))
}

export function nowHHMM() {
  return hhmm()
}
