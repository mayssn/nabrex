import type {Lang} from '../../pages/Home/Home'
import {urlFor} from '../../lib/sanity'

export default function Services({data, lang}: {data: any; lang: Lang}) {
  const title = lang === 'ar' ? data.servicesTitle_ar : data.servicesTitle_en
  const subtitle = lang === 'ar' ? data.servicesSubtitle_ar : data.servicesSubtitle_en

  return (
    <section className="relative py-32 bg-black text-white">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-light mb-6 text-white">{title}</h2>
          <p className="text-gray-400 font-light text-sm tracking-wide max-w-lg mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(data.services || []).map((s: any, i: number) => {
            const img = s.image ? urlFor(s.image).width(1200).url() : ''
            const t = lang === 'ar' ? s.title_ar : s.title_en
            const tx = lang === 'ar' ? s.text_ar : s.text_en

            return (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden bg-gray-900 mb-6 grayscale relative">
                  <div
                    className="w-full h-full bg-cover bg-center opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105"
                    style={{backgroundImage: img ? `url('${img}')` : undefined}}
                  />
                </div>

                <h3 className="text-lg font-bold mb-3">{t}</h3>
                <p className="text-gray-500 text-xs leading-relaxed max-w-xs">{tx}</p>

                <div className="mt-4 flex gap-4 text-xs text-gray-300">
                  {s.link1Url ? (
                    <a
                      className="hover:text-white"
                      href={s.link1Url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {lang === 'ar' ? s.link1Label_ar : s.link1Label_en}
                    </a>
                  ) : null}
                  {s.link2Url ? (
                    <a
                      className="hover:text-white"
                      href={s.link2Url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {lang === 'ar' ? s.link2Label_ar : s.link2Label_en}
                    </a>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900/20 via-black to-black pointer-events-none" />
    </section>
  )
}
