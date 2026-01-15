import {useEffect, useState} from 'react'
import {client} from '@/lib/sanity'
import {LANDING_PAGE_QUERY} from '@/lib/queries'

import Hero from '@/components/Hero/Hero'
import Services from '@/components/Services/Services'
import Partners from '@/components/Partners/Partners'
import About from '@/components/About/About'
import TrustedBy from '@/components/TrustedBy/TrustedBy'
import Footer from '@/components/Footer/Footer'
import ContactOverlay from '@/components/ContactOverlay/ContactOverlay'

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

  // Update SEO meta tags from Sanity
  useEffect(() => {
    if (!data) return

    const title = lang === 'ar' ? data.seoTitle_ar : data.seoTitle_en
    const customDesc = lang === 'ar' ? data.seoDesc_ar : data.seoDesc_en

    // Hardcoded base description
    const baseDesc =
      lang === 'ar'
        ? 'معدات مزارع الألبان والنقل المبرد في الأردن'
        : 'Authorized dealer of Thermo King, World Wide Sires, génia, UVMILK, Coburn in Jordan. Dairy farming equipment, milking machines, refrigerated transport, bovine genetics.'

    // Combine hardcoded + custom (if provided)
    const fullDesc = customDesc ? `${baseDesc} ${customDesc}` : baseDesc

    // Update title
    if (title) {
      document.title = title
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
      document.querySelector('meta[property="twitter:title"]')?.setAttribute('content', title)
    }

    // Update description
    document.querySelector('meta[name="description"]')?.setAttribute('content', fullDesc)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', fullDesc)
    document
      .querySelector('meta[property="twitter:description"]')
      ?.setAttribute('content', fullDesc)
  }, [data, lang])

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

      {/* Contact overlay (use component so its CSS applies) */}
      <ContactOverlay
        open={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        title={lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
        email={data.emailAddress}
        phoneDisplay={phoneDisplay}
        phoneHref={phoneHref}
        locationText={lang === 'ar' ? data.locationText_ar : data.locationText_en}
        mapsHref={data.mapsUrl}
        whatsappHref={whatsappHref}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      />

      <Hero data={data} lang={lang} />
      <Services data={data} lang={lang} />
      <Partners data={data} lang={lang} />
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
