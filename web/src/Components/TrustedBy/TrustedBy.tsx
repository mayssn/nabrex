import type {Lang} from '@/pages/Home/Home'
import './TrustedBy.css'

type Props = {
  data: any
  lang: Lang
}

export default function TrustedBy({data, lang}: Props) {
  const title = lang === 'ar' ? data.trustedByTitle_ar : data.trustedByTitle_en
  const companies = Array.isArray(data.trustedBy) ? data.trustedBy : []

  // labels (uppercase for EN; AR stays as-is)
  const labels = companies
    .map((c: any) => (lang === 'ar' ? c?.name_ar : c?.name_en))
    .filter(Boolean) as string[]

  // Need duplication for seamless loop
  const loopItems = [...labels, ...labels, ...labels]

  return (
    <section className="nbx-trusted">
      <div className="nbx-trusted__inner">
        <div className="nbx-trusted__title">{title}</div>

        <div className="nbx-trusted__marquee" aria-label="Trusted by companies">
          <div className="nbx-trusted__track">
            {loopItems.map((name, idx) => (
              <span className="nbx-trusted__item" key={`${name}-${idx}`}>
                {lang === 'en' ? name.toUpperCase() : name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
