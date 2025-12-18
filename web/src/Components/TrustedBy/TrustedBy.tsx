import type {Lang} from '../../pages/Home/Home'

export default function TrustedBy({data, lang}: {data: any; lang: Lang}) {
  const title = lang === 'ar' ? data.trustedByTitle_ar : data.trustedByTitle_en

  return (
    <section className="py-12 bg-gray-50 border-y border-gray-200">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <span className="text-sm font-bold text-black whitespace-nowrap">{title}</span>

        <div className="w-full overflow-hidden relative">
          <div className="flex items-center justify-around md:justify-end gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {(data.trustedBy || []).map((c: any, i: number) => (
              <div
                key={i}
                className="h-8 flex items-center font-bold tracking-tighter text-gray-800 text-xl"
              >
                {lang === 'ar' ? c.name_ar : c.name_en}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
