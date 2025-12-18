import {useEffect, useState} from 'react'
import {client} from '@/lib/sanity'
import {LANDING_PAGE_QUERY} from '@/lib/queries'

import Hero from '@/components/Hero/Hero'
import Services from '@/components/Services/Services'
import About from '@/components/About/About'
import TrustedBy from '@/components/TrustedBy/TrustedBy'
import Footer from '@/components/Footer/Footer'

import type {Lang} from '@/App'
import './Home.css'

type Props = {
  lang: Lang
  setLang: (lang: Lang) => void
}

export default function Home({lang, setLang}: Props) {
  const [data, setData] = useState<any>(null)
  const [isContactOpen, setIsContactOpen] = useState(false)

  // Fetch Sanity data
  useEffect(() => {
    client
      .fetch(LANDING_PAGE_QUERY)
      .then(setData)
      .catch((err) => {
        console.error('Sanity fetch error', err)
      })
  }, [])

  // Set html lang + dir
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  // Listen for Services fallback CTA
  useEffect(() => {
    const open = () => setIsContactOpen(true)
    window.addEventListener('nbx:openContactOverlay', open)
    return () => window.removeEventListener('nbx:openContactOverlay', open)
  }, [])

  if (!data) return <div style={{padding: 24}}>Loading…</div>

  const phoneDisplay = lang === 'ar' ? data.phoneNumber_ar : data.phoneNumber_en
  const phoneHref = `tel:${phoneDisplay.replace(/[^+0-9]/g, '')}`
  const whatsappHref = `https://wa.me/${phoneDisplay.replace(/[^0-9]/g, '')}`

  return (
    <div className="nbx-page">
      {/* Language toggle */}
      <button
        type="button"
        className="nbx-lang-toggle"
        onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      >
        {lang === 'en' ? 'العربية' : 'English'}
      </button>

      {/* Contact overlay */}
      {isContactOpen && (
        <div className="nbx-contact-overlay" onClick={() => setIsContactOpen(false)}>
          <div className="nbx-contact-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="nbx-contact-close"
              onClick={() => setIsContactOpen(false)}
            >
              ✕
            </button>

            <h3>{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</h3>

            <a href={`mailto:${data.emailAddress}`}>{data.emailAddress}</a>
            <a href={phoneHref}>{phoneDisplay}</a>
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      )}

      <Hero data={data} lang={lang} />
      <Services data={data} lang={lang} />
      <About data={data} lang={lang} />
      <TrustedBy data={data} lang={lang} />

      <Footer
        title={lang === 'ar' ? data.footerTitle_ar : data.footerTitle_en}
        email={data.emailAddress}
        phoneDisplay={phoneDisplay}
        phoneHref={phoneHref}
        locationText={lang === 'ar' ? data.locationText_ar : data.locationText_en}
        mapsHref={data.mapsUrl}
        mapsLabel={lang === 'ar' ? data.mapsLabel_ar : data.mapsLabel_en}
        whatsappHref={whatsappHref}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      />
    </div>
  )
}
