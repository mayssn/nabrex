import type {Lang} from '@/pages/Home/Home'
import {urlFor} from '@/lib/sanity'
import heroVideo from '@/assets/hero.mov'
// optional poster file from assets:
// import heroPoster from "@/assets/hero-poster.jpg";

import './Hero.css'

export default function Hero({data, lang}: {data: any; lang: Lang}) {
  const heroText = lang === 'ar' ? data.heroText_ar : data.heroText_en
  const logoUrl = data.logo ? urlFor(data.logo).width(520).url() : ''

  return (
    <section 
      className="nbx-hero"
      onClick={() => {
        const el = document.getElementById('services')
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'})
      }}
    >
      <video
        className="nbx-hero__video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        // poster={heroPoster}
      />

      <div className="nbx-hero__card">
        {logoUrl ? <img className="nbx-hero__logo" src={logoUrl} alt="Nabrex Group" /> : null}

        <p className="nbx-hero__tag">{heroText}</p>
      </div>
    </section>
  )
}
