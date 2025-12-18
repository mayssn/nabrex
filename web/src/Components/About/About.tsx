import type {Lang} from '../../pages/Home/Home'

export default function About({data, lang}: {data: any; lang: Lang}) {
  const title = lang === 'ar' ? data.aboutTitle_ar : data.aboutTitle_en
  const text = lang === 'ar' ? data.aboutText_ar : data.aboutText_en

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 max-w-4xl text-center md:text-left">
        <h2 className="text-2xl font-bold mb-8 text-black">{title}</h2>
        <p className="text-lg md:text-xl font-light leading-relaxed text-gray-800 text-balance whitespace-pre-line">
          {text}
        </p>
      </div>
    </section>
  )
}
