import {useEffect, useState} from 'react'
import {sanity} from '@/lib/sanity'
import {LANDING_PAGE_QUERY} from '@/lib/queries'
import Hero from '@/components/Hero/Hero'
import Services from '@/components/Services/Services'
import About from '@/components/About/About'
import TrustedBy from '@/components/TrustedBy/TrustedBy'
import Footer from '@/components/Footer/Footer'
import './Home.css'

export type Lang = 'en' | 'ar'

export default function Home() {
  const [lang, setLang] = useState<Lang>('en')
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    sanity.fetch(LANDING_PAGE_QUERY).then(setData)
  }, [])

  // ✅ also set document language for better font/RTL behavior
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  if (!data) return <div style={{padding: 24}}>Loading…</div>

  return (
    <div className="nbx-page">
      {/* minimal language toggle */}
      <button
        type="button"
        onClick={() => setLang((p) => (p === 'en' ? 'ar' : 'en'))}
        className="nbx-lang-toggle"
        aria-label="Toggle language"
      >
        {lang === 'en' ? 'العربية' : 'English'}
      </button>

      <Hero data={data} lang={lang} />
      <Services data={data} lang={lang} />
      <About data={data} lang={lang} />
      <TrustedBy data={data} lang={lang} />
      <Footer data={data} lang={lang} />
    </div>
  )
}
