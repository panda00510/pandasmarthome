import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import {
  ChevronDown,
  CircleCheck,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  TriangleAlert,
} from 'lucide-react'
import lighting640 from '../../assets/photos/bedroom-lighting-640.webp'
import lighting960 from '../../assets/photos/bedroom-lighting-960.webp'
import { formattedAddress, hasAnyContactDetail, site } from '../../config/site'
import { Button, PhotoTag, SectionHeading } from '../ui'
import { pageHref, useI18n } from '../../i18n/context'
import { track } from '../../lib/track'
import { whatsappHref } from '../../lib/whatsapp'

type Status = 'idle' | 'submitting' | 'success' | 'mailto' | 'error'
type Errors = { name?: string; contact?: string }

/**
 * How the enquiry gets delivered.
 *
 *  'post'   — VITE_FORM_ENDPOINT is set: JSON POST, fully in-page.
 *  'mailto' — no endpoint but VITE_CONTACT_EMAIL is: hand the filled-in
 *             enquiry to the visitor's mail client. Works with no backend at
 *             all, at the cost of one extra tap in their mail app.
 *  'none'   — neither is set: the form stays disabled and says so.
 */
const MODE: 'post' | 'mailto' | 'none' = site.formEndpoint
  ? 'post'
  : site.email
    ? 'mailto'
    : 'none'

/**
 * Window event the plan starter fires to fill this form (in memory only:
 * nothing goes into storage or the URL). Values are option labels from
 * contact.form; an empty string means "no honest match, leave it".
 */
export const CONTACT_PREFILL = 'contact-prefill'
export type ContactPrefill = { homeType: string; startWith: string; message: string }

/** Accepts either an email address or a phone number with at least 8 digits. */
function isUsableContact(value: string): boolean {
  const trimmed = value.trim()
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return true
  return /^[+()\d][\s\-()\d]{6,}$/.test(trimmed) && trimmed.replace(/\D/g, '').length >= 8
}

export function Contact({ mode = 'hardware' }: { mode?: 'hardware' | 'home' }) {
  const { t, lang, path } = useI18n()
  const ids = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  // Phones show one panel at a time; wide screens show both.
  const [tab, setTab] = useState<'form' | 'chat'>('form')

  const enabled = MODE !== 'none'
  const c = t.contact
  const isHardware = mode === 'hardware'
  const project = t.aiHome.contact
  const isContactPage = path === 'contact/'
  const [projectType, setProjectType] = useState('')
  const residential = !isHardware || projectType === project.projectTypes.home
  const sectionTitle = isContactPage ? t.contactPage.title : isHardware ? project.title : c.title
  const sectionLead = isContactPage ? t.contactPage.lead : isHardware ? project.lead : c.lead
  const messagePlaceholder = residential ? c.form.messagePlaceholder : project.messagePlaceholder
  const whatsappGreeting = isHardware ? t.whatsapp.general : c.whatsappGreeting
  const mailSubject = isHardware ? t.aiHome.contact.mailSubject : c.mailSubject
  const formRef = useRef<HTMLFormElement>(null)
  // What the last prefill wrote into each field. A field is only replaced while
  // it still holds exactly that (or is empty); anything the visitor typed or
  // picked is kept, and a new summary is appended below their own message.
  const prefilled = useRef<Partial<ContactPrefill>>({})

  useEffect(() => {
    function onPrefill(event: Event) {
      const form = formRef.current
      if (!form) return
      const detail = (event as CustomEvent<ContactPrefill>).detail
      for (const name of ['homeType', 'startWith', 'message'] as const) {
        const field = form.elements.namedItem(name) as HTMLSelectElement | HTMLTextAreaElement | null
        if (!field) continue
        const current = field.value.trim()
        const untouched = !current || current === (prefilled.current[name] ?? '').trim()
        if (untouched) {
          field.value = detail[name]
          prefilled.current[name] = field.value
        } else if (name === 'message' && !current.includes(detail.message.trim())) {
          // Appended text is not recorded, so a later prefill can never replace what the visitor wrote.
          field.value = `${field.value.trimEnd()}\n\n${detail.message}`
          prefilled.current.message = undefined
        }
      }
      // The message sits in a collapsed <details>; on phones the form may be the hidden tab.
      form.querySelector('details')?.setAttribute('open', '')
      flushSync(() => setTab('form'))
      document.getElementById('contact')?.scrollIntoView()
      form.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true })
    }
    window.addEventListener(CONTACT_PREFILL, onPrefill)
    return () => window.removeEventListener(CONTACT_PREFILL, onPrefill)
  }, [])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (MODE === 'none' || status === 'submitting') return

    // Captured up front: `currentTarget` is cleared once the handler yields.
    const form = event.currentTarget
    const data = new FormData(form)
    // Honeypot: real users never see this field, bots fill everything.
    if ((data.get('company') as string)?.trim()) return

    const name = ((data.get('name') as string) ?? '').trim()
    const contact = ((data.get('contact') as string) ?? '').trim()
    const message = ((data.get('message') as string) ?? '').trim()
    const selectedProject = ((data.get('projectType') as string) ?? '').trim()
    const device = ((data.get('device') as string) ?? '').trim()
    const homeType = ((data.get('homeType') as string) ?? '').trim()
    const startWith = ((data.get('startWith') as string) ?? '').trim()

    const nextErrors: Errors = {}
    if (!name) nextErrors.name = c.states.required
    if (!contact) nextErrors.contact = c.states.required
    else if (!isUsableContact(contact)) nextErrors.contact = c.states.invalidContact

    // Render the errors (aria-invalid + described-by) first, then move focus to
    // the first bad field so a screen reader announces it with its message.
    flushSync(() => setErrors(nextErrors))
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus()
      return
    }

    if (MODE === 'mailto') {
      const body = [
        `${c.form.name}: ${name}`,
        `${c.form.contact}: ${contact}`,
        ...(selectedProject ? [`${project.projectTypeLabel}: ${selectedProject}`] : []),
        ...(device ? [`${project.deviceLabel}: ${device}`] : []),
        ...(homeType ? [`${c.form.homeType}: ${homeType}`] : []),
        ...(startWith ? [`${c.form.startWith}: ${startWith}`] : []),
        ...(message ? ['', c.form.message, message] : []),
      ].join('\n')

      window.location.href =
        `mailto:${site.email}` +
        `?subject=${encodeURIComponent(`${mailSubject} — ${name}`)}` +
        `&body=${encodeURIComponent(body)}`

      // Deliberately NOT "sent": it only counts once they press send in their
      // mail app, and the page has no way to know whether they did.
      setStatus('mailto')
      track('contact_form_submit', { method: 'mailto' })
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch(site.formEndpoint!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          // `access_key`, `subject` and `from_name` are what hosted form
          // services (Web3Forms and friends) read to route and title the
          // notification email. A custom endpoint can simply ignore them.
          ...(site.formAccessKey ? { access_key: site.formAccessKey } : {}),
          subject: `${mailSubject} — ${name}`,
          from_name: name,
          // Give the service a real reply-to when the visitor left an email.
          ...(contact.includes('@') ? { email: contact } : {}),
          name,
          contact,
          // Omitted rather than sent as null, so it does not show up as an
          // empty row in the notification email.
          ...(selectedProject ? { projectType: selectedProject } : {}),
          ...(device ? { device } : {}),
          ...(homeType ? { homeType } : {}),
          ...(startWith ? { startWith } : {}),
          page: window.location.pathname,
          message,
          language: lang,
          submittedAt: new Date().toISOString(),
        }),
      })
      if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`)
      setStatus('success')
      track('contact_form_submit', { method: 'endpoint' })
      form.reset()
      setProjectType('')
      prefilled.current = {}
    } catch {
      setStatus('error')
      track('contact_form_error')
    }
  }

  return (
    <section id="contact" className={`band border-t border-ink-950/12 ${isHardware ? 'bg-paper-alt' : 'bg-paper'}`}>
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1fr)] lg:gap-16">
        {/* ---- Details ---------------------------------------------------- */}
        <div>
          <SectionHeading eyebrow={isContactPage ? t.contactPage.eyebrow : c.eyebrow} title={sectionTitle} lead={sectionLead} shortOnPhone={!isContactPage} level={isContactPage ? 1 : 2} />

          {site.whatsappLink ? (
            <div
              role="tablist"
              aria-label={sectionTitle}
              className="mt-6 grid grid-cols-2 overflow-hidden rounded-[3px] border border-ink-950/16 bg-surface lg:hidden"
            >
              {(['form', 'chat'] as const).map((id, idx) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`h-11 cursor-pointer text-sm font-semibold transition-colors ${
                    idx > 0 ? 'border-l border-ink-950/14' : ''
                  } ${
                    tab === id ? 'bg-ink-950 text-paper' : 'text-ink-700 hover:text-ink-950'
                  }`}
                >
                  {id === 'form' ? c.form.title : c.whatsappCta}
                </button>
              ))}
            </div>
          ) : null}

          <div className={`${tab === 'chat' || !site.whatsappLink ? '' : 'hidden'} lg:block`}>
            {(site.whatsappLink ?? site.email) ? (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
                {site.whatsappLink ? (
                  <Button
                    as="a"
                    href={whatsappHref(whatsappGreeting)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                    size="lg"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    {c.whatsappCta}
                  </Button>
                ) : null}
                {site.email ? (
                  <Button as="a" href={`mailto:${site.email}`} variant="secondary" size="lg">
                    <Mail size={17} aria-hidden="true" />
                    {c.emailCta}
                  </Button>
                ) : null}
              </div>
            ) : null}

            {/* The footer lists the same details on every page, so only the contact page repeats them here. */}
            {isContactPage ? (
              <>
              <dl className="mt-8 space-y-4 border-t border-ink-950/12 pt-7">
                {site.email ? (
                  <DetailRow icon={<Mail size={15} />} label={c.labels.email}>
                    <a href={`mailto:${site.email}`} className="transition-colors hover:text-brand">
                      {site.email}
                    </a>
                  </DetailRow>
                ) : null}

                {site.telephone ? (
                  <DetailRow icon={<Phone size={15} />} label={c.labels.phone}>
                    <a href={`tel:${site.telephone.replace(/\s+/g, '')}`} className="transition-colors hover:text-brand">
                      {site.telephone}
                    </a>
                  </DetailRow>
                ) : null}

                {site.whatsappNumber ? (
                  <DetailRow icon={<MessageCircle size={15} />} label={c.labels.whatsapp}>
                    +{site.whatsappNumber}
                  </DetailRow>
                ) : null}

                {formattedAddress ? (
                  <DetailRow icon={<MapPin size={15} />} label={c.labels.address}>
                    {formattedAddress}
                  </DetailRow>
                ) : null}

                <DetailRow icon={<MapPin size={15} />} label={c.labels.serviceArea}>
                  {lang === 'zh' ? site.serviceAreaZh : site.serviceArea}
                </DetailRow>
              </dl>

              {/*
                Nothing is invented: when no channel is configured the page says so
                plainly instead of rendering a placeholder phone number.
              */}
              {!hasAnyContactDetail ? (
                <div className="mt-6 flex items-start gap-3 rounded-card border border-dashed border-ink-950/24 bg-surface px-5 py-4">
                  <Info size={17} className="mt-0.5 shrink-0 text-ink-500" aria-hidden="true" />
                  <div>
                    <p className="text-[0.9375rem] font-medium text-ink-950">{c.pendingDetails}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">{c.pendingDetailsNote}</p>
                  </div>
                </div>
              ) : null}
              </>
            ) : null}

            {!isHardware ? (
              <figure className="plate-frame mt-8 hidden lg:block">
                <div className="relative overflow-hidden rounded-[2px]">
                  <img
                    src={lighting960}
                    srcSet={`${lighting640} 640w, ${lighting960} 960w`}
                    sizes="(min-width: 1200px) 430px, 36vw"
                    alt=""
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/8] w-full object-cover"
                  />
                  <PhotoTag>{t.footer.imageTag}</PhotoTag>
                </div>
              </figure>
            ) : null}
          </div>
        </div>

        {/* ---- Form ------------------------------------------------------- */}
        <div className={`card relative overflow-hidden rounded-panel p-5 sm:p-8 lg:p-9 ${tab === 'form' || !site.whatsappLink ? '' : 'hidden'} lg:block`}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-ink-950" />
          <h3 className="title-group text-ink-950">{c.form.title}</h3>

          {MODE === 'none' ? (
            <div
              role="note"
              className="mt-5 flex items-start gap-3 rounded-[3px] border border-ember-500/35 bg-paper px-5 py-4"
            >
              <TriangleAlert size={17} className="mt-0.5 shrink-0 text-ember-600" aria-hidden="true" />
              <div>
                <p className="text-[0.9375rem] font-medium text-ink-950">
                  {c.states.unconfiguredTitle}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">
                  {c.states.unconfiguredBody}
                </p>
              </div>
            </div>
          ) : null}

          {MODE === 'mailto' ? (
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-ink-600">
              <Mail size={15} className="mt-0.5 shrink-0 text-ink-500" aria-hidden="true" />
              {c.form.viaEmailNote}
            </p>
          ) : null}

          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
            <fieldset disabled={!enabled || status === 'submitting'} className="space-y-5">
              {/* Honeypot — visually and programmatically hidden from people. */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <Field
                id={`${ids}-name`}
                name="name"
                label={c.form.name}
                placeholder={c.form.namePlaceholder}
                autoComplete="name"
                error={errors.name}
                required
              />

              <Field
                id={`${ids}-contact`}
                name="contact"
                label={c.form.contact}
                placeholder={c.form.contactPlaceholder}
                help={c.form.contactHelp}
                autoComplete="email"
                error={errors.contact}
                required
              />

              {isHardware && (
                <SelectField
                  id={`${ids}-project`}
                  name="projectType"
                  label={project.projectTypeLabel}
                  options={[c.form.homeTypeOptions[0], ...Object.values(project.projectTypes)]}
                  onChange={setProjectType}
                />
              )}
              {residential && (
                <SelectField id={`${ids}-home`} name="homeType" label={c.form.homeType} options={c.form.homeTypeOptions} />
              )}
              {projectType === project.projectTypes.preorder && (
                <SelectField
                  id={`${ids}-device`}
                  name="device"
                  label={project.deviceLabel}
                  options={[c.form.homeTypeOptions[0], ...t.products.items.map((item) => item.title)]}
                />
              )}

              <details
                className="group rounded-[3px] border border-ink-950/15 bg-paper/75"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                  {c.form.message}
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-ink-500 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <div className="space-y-5 px-4 pb-4">
                  {residential && (
                    <SelectField
                      id={`${ids}-start`}
                      name="startWith"
                      label={c.form.startWith}
                      options={c.form.startWithOptions}
                    />
                  )}

                  <Field
                    id={`${ids}-message`}
                    name="message"
                    label={c.form.message}
                    placeholder={messagePlaceholder}
                    multiline
                  />
                </div>
              </details>

              <Button type="submit" size="lg" className="w-full">
                {status === 'submitting' ? (
                  c.form.submitting
                ) : (
                  <>
                    {MODE === 'mailto' ? (
                      <Mail size={16} aria-hidden="true" />
                    ) : (
                      <Send size={16} aria-hidden="true" />
                    )}
                    {MODE === 'mailto' ? c.form.submitViaEmail : c.form.submit}
                  </>
                )}
              </Button>

              <p className="text-xs leading-relaxed text-ink-500">
                {c.form.consent.split('{privacy}')[0]}
                <a
                  href={pageHref(lang, 'privacy/')}
                  className="underline decoration-ink-400 underline-offset-2 hover:text-brand"
                >
                  {c.form.privacyLink}
                </a>
                {c.form.consent.split('{privacy}')[1]}
              </p>
            </fieldset>
          </form>

          {/* Submission result — announced to assistive tech. */}
          <div aria-live="polite" className="empty:hidden">
            {status === 'success' ? (
              <Banner
                tone="success"
                icon={<CircleCheck size={17} aria-hidden="true" />}
                title={c.states.successTitle}
                body={c.states.successBody}
              />
            ) : null}
            {status === 'mailto' ? (
              <Banner
                tone="success"
                icon={<Mail size={17} aria-hidden="true" />}
                title={c.states.mailtoTitle}
                body={c.states.mailtoBody}
              >
                {site.email ? (
                  <p className="mt-2 text-sm text-ink-600">
                    {c.states.mailtoFallback}{' '}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-medium text-bamboo-700 underline underline-offset-2"
                    >
                      {site.email}
                    </a>
                  </p>
                ) : null}
              </Banner>
            ) : null}
            {status === 'error' ? (
              <Banner
                tone="error"
                icon={<TriangleAlert size={17} aria-hidden="true" />}
                title={c.states.errorTitle}
                body={c.states.errorBody}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex items-start gap-3.5">
      <span
        className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[2px] border border-ink-950/14 bg-surface text-brand"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div>
        <dt className="font-mono text-[0.65rem] font-semibold tracking-[0.14em] text-ink-500 uppercase">{label}</dt>
        <dd className="mt-0.5 text-[0.9375rem] font-medium text-ink-900">{children}</dd>
      </div>
    </div>
  )
}

/** A labelled drop-down whose first option is the empty placeholder. */
function SelectField({
  id,
  name,
  label,
  options,
  onChange,
}: {
  id: string
  name: string
  label: string
  options: string[]
  onChange?: (value: string) => void
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink-800">
        {label}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          name={name}
          defaultValue=""
          onChange={(event) => onChange?.(event.target.value)}
          className="field appearance-none bg-none pr-10"
          style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
        >
          {options.map((option, i) => (
            <option key={option} value={i === 0 ? '' : option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-500"
        />
      </div>
    </div>
  )
}

function Field({
  id,
  name,
  label,
  placeholder,
  help,
  error,
  required,
  multiline,
  autoComplete,
}: {
  id: string
  name: string
  label: string
  placeholder?: string
  help?: string
  error?: string
  required?: boolean
  multiline?: boolean
  autoComplete?: string
}) {
  const describedBy = [help ? `${id}-help` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(' ')

  const shared = {
    id,
    name,
    placeholder,
    required,
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': describedBy || undefined,
    className: 'field mt-2',
  }

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink-800">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-bamboo-600">
            *
          </span>
        ) : null}
      </label>

      {multiline ? (
        <textarea {...shared} rows={4} className="field mt-2 resize-y" />
      ) : (
        <input {...shared} type="text" autoComplete={autoComplete} />
      )}

      {help ? (
        <p id={`${id}-help`} className="mt-1.5 text-xs text-ink-500">
          {help}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#c0392b]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function Banner({
  tone,
  icon,
  title,
  body,
  children,
}: {
  tone: 'success' | 'error'
  icon: ReactNode
  title: string
  body: string
  children?: ReactNode
}) {
  const success = tone === 'success'
  return (
    <div
      className={`mt-5 flex items-start gap-3 rounded-2xl px-5 py-4 ring-1 ${
        success ? 'bg-bamboo-50 ring-bamboo-200' : 'bg-[#fdeceb] ring-[#f3c3bd]'
      }`}
    >
      <span className={`mt-0.5 shrink-0 ${success ? 'text-bamboo-600' : 'text-[#c0392b]'}`}>
        {icon}
      </span>
      <div>
        <p className="text-[0.9375rem] font-medium text-ink-900">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-600">{body}</p>
        {children}
      </div>
    </div>
  )
}
