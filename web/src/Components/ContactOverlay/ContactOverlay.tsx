import {useEffect, useMemo, useState} from 'react'
import './ContactOverlay.css'

type Props = {
  open: boolean
  onClose: () => void

  title?: string

  emailLabel?: string
  phoneLabel?: string
  locationLabel?: string

  email: string

  phoneDisplay: string
  phoneCopyValue?: string
  phoneHref: string

  locationText: string
  mapsLabel?: string
  mapsHref: string

  whatsappLabel?: string
  whatsappHref: string

  dir?: 'ltr' | 'rtl'
}

export default function ContactOverlay({
  open,
  onClose,

  title = 'Contact Us',

  emailLabel = 'INQUIRIES',
  phoneLabel = 'PHONE',
  locationLabel = 'LOCATION',

  email,

  phoneDisplay,
  phoneCopyValue,
  phoneHref,

  locationText,
  mapsLabel = 'Open Maps',
  mapsHref,

  whatsappLabel = 'Chat on WhatsApp >',
  whatsappHref,

  dir = 'ltr',
}: Props) {
  const [toast, setToast] = useState('')
  const [isMobilePointer, setIsMobilePointer] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(pointer: coarse)')
    const update = () => setIsMobilePointer(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const copy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setToast(msg)
      window.setTimeout(() => setToast(''), 1400)
    } catch {}
  }

  const phoneToCopy = useMemo(() => phoneCopyValue || phoneDisplay, [phoneCopyValue, phoneDisplay])

  if (!open) return null

  return (
    <div className="nbx-ol" dir={dir}>
      {/* backdrop */}
      <button className="nbx-ol__backdrop" aria-label="Close contact overlay" onClick={onClose} />

      {/* card */}
      <section className="nbx-ol__card" role="dialog" aria-modal="true" aria-label={title}>
        <button className="nbx-ol__close" type="button" onClick={onClose} aria-label="Close">
          ×
        </button>

        <h2 className="nbx-ol__title">{title}</h2>

        <div className="nbx-ol__twoCol">
          {/* LEFT */}
          <div className="nbx-ol__left">
            <div className="nbx-ol__block">
              <div className="nbx-ol__label">{emailLabel}</div>
              <button
                className="nbx-ol__copyBtn nbx-ol__value"
                type="button"
                onClick={() => copy(email, 'Copied email')}
              >
                {email}
              </button>
            </div>

            <div className="nbx-ol__block">
              <div className="nbx-ol__label">{phoneLabel}</div>

              {isMobilePointer ? (
                <a className="nbx-ol__copyBtn nbx-ol__value" href={phoneHref}>
                  {phoneDisplay}
                </a>
              ) : (
                <button
                  className="nbx-ol__copyBtn nbx-ol__value"
                  type="button"
                  onClick={() => copy(phoneToCopy, 'Copied number')}
                >
                  {phoneDisplay}
                </button>
              )}

              {/* WhatsApp: ONLY mobile */}
              <a className="nbx-ol__whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
                {whatsappLabel}
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="nbx-ol__right">
            <div className="nbx-ol__label">{locationLabel}</div>
            <div className="nbx-ol__location">{locationText}</div>
            <a className="nbx-ol__maps" href={mapsHref} target="_blank" rel="noreferrer">
              {mapsLabel}
            </a>
          </div>
        </div>

        {toast ? <div className="nbx-ol__toast">{toast}</div> : null}
      </section>
    </div>
  )
}
