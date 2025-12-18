import {useEffect, useState} from 'react'
import {sanity} from '../../lib/sanity'
import {LANDING_PAGE_QUERY} from '../../lib/queries'
import Hero from '../../Components/Hero/Hero'
import Services from '../../components/Services/Services'
import About from '../../components/About/About/'
import TrustedBy from '../../components/TrustedBy/TrustedBy'
import Footer from '../../components/Footer/Footer'

export type Lang = 'en' | 'ar'

export default function Home() {
  const [lang, setLang] = useState<Lang>('en')
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    sanity.fetch(LANDING_PAGE_QUERY).then(setData)
  }, [])

  if (!data) return <div className="p-6">Loading…</div>

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="bg-white text-black font-sans antialiased overflow-x-hidden"
    >
      {/* language toggle (hardcoded like you wanted) */}
      <button
        onClick={() => setLang((p) => (p === 'en' ? 'ar' : 'en'))}
        className="fixed top-6 right-8 z-50 mix-blend-difference text-white text-xs font-bold uppercase tracking-widest hidden md:block opacity-60 hover:opacity-100"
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
