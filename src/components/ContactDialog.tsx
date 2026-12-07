import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { hasInlineContact } from '../lib/contact'

const Contact = lazy(() => import('./sections/Contact').then((m) => ({ default: m.Contact })))

const TITLE_ID = 'contact-dialog-title'

/**
 * The enquiry form in a modal, mounted once for the whole site. Every enquiry
 * button is a real link to /contact/ (so it works without JavaScript and for
 * crawlers); a click on one marked `data-contact-dialog`, or on a link to
 * `#contact` of the current page, opens this instead. Arriving from another
 * page with `/#contact` (older guide links) opens it too. The form is only
 * rendered while open, so it is not part of any prerendered page.
 *
 * A native <dialog>: focus moves in, Tab stays inside, Esc closes, and focus
 * goes back to the button that opened it.
 */
export function ContactDialog() {
  const { t, path } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const inline = hasInlineContact(path)

  useEffect(() => {
    if (inline) return
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (!link || link.target === '_blank') return
      const url = new URL(link.href, window.location.href)
      const samePageAnchor = url.hash === '#contact' && url.pathname === window.location.pathname
      if (!link.hasAttribute('data-contact-dialog') && !samePageAnchor) return
      event.preventDefault()
      setOpen(true)
    }
    document.addEventListener('click', onClick)
    // Arrived from another page with /#contact: open, and drop the hash so Back does not reopen it.
    let arrival: number | undefined
    if (window.location.hash === '#contact') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      arrival = window.setTimeout(() => setOpen(true), 0)
    }
    return () => {
      document.removeEventListener('click', onClick)
      window.clearTimeout(arrival)
    }
  }, [inline, path])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.documentElement.classList.toggle('has-dialog', open)
    return () => document.documentElement.classList.remove('has-dialog')
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={TITLE_ID}
      onClose={() => setOpen(false)}
      // A click on the backdrop lands on the dialog element itself, not on its content.
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false)
      }}
      className="contact-dialog"
    >
      {open ? (
        <div data-track-source="contact" className="relative">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.a11y.closeDialog}
            className="absolute top-2 right-2 z-10 grid size-11 cursor-pointer place-items-center rounded-full text-ink-700 transition-colors hover:bg-ink-950/8 hover:text-ink-950"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <Suspense fallback={<div className="min-h-[26rem]" aria-hidden="true" />}>
            <Contact variant="dialog" titleId={TITLE_ID} />
          </Suspense>
        </div>
      ) : null}
    </dialog>
  )
}
