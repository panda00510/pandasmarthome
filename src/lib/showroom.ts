import type { Lang } from '../i18n/context'

/**
 * Link to the 3D showroom (a separate build), optionally opening one floor
 * plan. English is the canonical `/showroom/`; Chinese is `/showroom/zh/`.
 * Do not add `?lang=` — that is a second URL for the same page. Inside the
 * showroom, the language toggle may still write `?lang=` for a copied link.
 * BASE_URL keeps it right on both hosts.
 */
export function showroomHref(lang: Lang, plan?: string) {
  const query = plan ? `?plan=${plan}` : ''
  return `${import.meta.env.BASE_URL}showroom/${lang === 'zh' ? 'zh/' : ''}${query}`
}
