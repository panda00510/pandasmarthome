import { businessProfile } from '../config/business'
import { pageHref, useI18n } from '../i18n/context'

/**
 * Author line for the About page and every guide.
 *
 * The name comes from `businessProfile.author`. Photo and bio render only
 * after those fields are filled; until then this is the text byline.
 */
export function AuthorByline({ linked }: { linked: boolean }) {
  const { lang } = useI18n()
  const { name, photo, bioEn, bioZh } = businessProfile.author
  const bio = lang === 'zh' ? bioZh : bioEn
  const label = lang === 'zh' ? `作者：${name}` : `By ${name}`
  const text = linked ? (
    <a
      href={pageHref(lang, 'about/')}
      className="-my-3 py-3 font-medium text-ink-800 underline decoration-ink-300 underline-offset-2 hover:decoration-bamboo-600"
    >
      {label}
    </a>
  ) : (
    <span className="font-medium text-ink-800">{label}</span>
  )

  if (!photo && !bio) return text

  return (
    <span className="inline-flex items-center gap-2">
      {photo ? (
        <img src={photo} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
      ) : null}
      <span className="flex flex-col">
        {text}
        {bio ? <span className="font-normal text-ink-600">{bio}</span> : null}
      </span>
    </span>
  )
}
