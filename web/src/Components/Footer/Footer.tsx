import {useEffect, useMemo, useState} from 'react'
import './Footer.css'

type Props = {
  title: string

  emailLabel?: string
  phoneLabel?: string
  locationLabel?: string

  email: string

  phoneDisplay: string // "+962 777 333 808"
  phoneCopyValue?: string // "+962777333808" (optional)
  phoneHref: string // "tel:+962777333808"

  locationText: string // "Quesimeh , Amman"
  mapsLabel?: string // "Open Maps"
  mapsHref: string

  whatsappLabel?: string
  whatsappHref: string

  dir?: 'ltr' | 'rtl'
}

export default function Footer({
  title,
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

  const copy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setToast(msg)
      window.setTimeout(() => setToast(''), 1400)
    } catch {}
  }

  const phoneToCopy = useMemo(() => phoneCopyValue || phoneDisplay, [phoneCopyValue, phoneDisplay])

  return (
    <footer className="nbx-footer" dir={dir}>
      <div className="nbx-footer__inner">
        <h2 className="nbx-footer__title">{title}</h2>

        {/* ✅ EXACT structure like your reference */}
        <div className="nbx-footer__twoCol">
          {/* LEFT stack */}
          <div className="nbx-footer__left">
            <div className="nbx-footer__block">
              <div className="nbx-footer__label">{emailLabel}</div>
              <button
                className="nbx-footer__copyBtn nbx-footer__value"
                type="button"
                onClick={() => copy(email, 'Copied email')}
              >
                {email}
              </button>
            </div>

            <div className="nbx-footer__block">
              <div className="nbx-footer__label">{phoneLabel}</div>

              {isMobilePointer ? (
                <a className="nbx-footer__copyBtn nbx-footer__value" href={phoneHref}>
                  {phoneDisplay}
                </a>
              ) : (
                <button
                  className="nbx-footer__copyBtn nbx-footer__value"
                  type="button"
                  onClick={() => copy(phoneToCopy, 'Copied number')}
                >
                  {phoneDisplay}
                </button>
              )}

              {/* WhatsApp: only mobile */}
              <a
                className="nbx-footer__whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                {whatsappLabel}
              </a>
            </div>
          </div>

          {/* RIGHT location */}
          <div className="nbx-footer__right">
            <div className="nbx-footer__label">{locationLabel}</div>
            <div className="nbx-footer__location">{locationText}</div>
            <a className="nbx-footer__maps" href={mapsHref} target="_blank" rel="noreferrer">
              {mapsLabel}
            </a>
          </div>
        </div>

        <div className="nbx-footer__divider" />
        {toast ? <div className="nbx-footer__toast">{toast}</div> : null}
      </div>
    </footer>
  )
}
