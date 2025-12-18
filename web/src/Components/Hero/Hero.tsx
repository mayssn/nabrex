import type {Lang} from '../../pages/Home/Home'
import {urlFor} from '../../lib/sanity'

export default function Hero({data, lang}: {data: any; lang: Lang}) {
  const heroText = lang === 'ar' ? data.heroText_ar : data.heroText_en
  const logoUrl = data.logo ? urlFor(data.logo).width(220).url() : ''
  const posterUrl = data.heroPoster ? urlFor(data.heroPoster).width(2400).url() : ''

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-white">
      {/* VIDEO background (preferred) */}
      {data.heroVideoUrl ? (
        <video
          className="absolute inset-0 z-0 w-full h-full object-cover opacity-20"
          src={data.heroVideoUrl}
          poster={posterUrl}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <div className="absolute inset-0 z-0 opacity-10">
          <div
            className="w-full h-full bg-cover bg-center grayscale scale-110"
            style={{backgroundImage: `url(${posterUrl})`}}
          />
        </div>
      )}

      {/* Center card */}
      <div className="relative z-20 bg-white p-12 md:p-20 shadow-2xl max-w-2xl w-full mx-6 text-center border border-gray-100">
        <div className="flex flex-col items-center gap-6">
          {logoUrl ? (
            <img src={logoUrl} alt="Nabrex logo" className="h-16 w-auto object-contain" />
          ) : (
            <div className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-4xl font-light">water_drop</span>
            </div>
          )}

          <h1 className="font-serif text-4xl md:text-6xl tracking-tight text-black uppercase">
            NABREX GROUP
          </h1>

          <div className="w-12 h-[1px] bg-black my-2" />

          <p className="text-xs md:text-sm font-medium tracking-widest uppercase text-gray-800">
            {heroText}
          </p>
        </div>
      </div>
    </section>
  )
}
