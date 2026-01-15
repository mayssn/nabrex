import type {Lang} from '@/pages/Home/Home'
import {urlFor} from '@/lib/sanity'
import './Partners.css'

type Props = {
  data: any
  lang: Lang
}

export default function Partners({data, lang}: Props) {
  const title = lang === 'ar' ? data.partnersTitle_ar : data.partnersTitle_en
  const logos = Array.isArray(data.partnerLogos) ? data.partnerLogos : []

  if (!logos.length) return null

  return (
    <section className="nbx-partners">
      <div className="nbx-partners__inner">
        <h2 className="nbx-partners__title">{title}</h2>

        <div className="nbx-partners__grid">
          {logos.map((logo: any, idx: number) => {
            const imageUrl = logo ? urlFor(logo).width(400).height(300).url() : ''
            const alt = logo?.alt || `Partner ${idx + 1}`

            return (
              <div className="nbx-partners__item" key={idx}>
                {imageUrl && <img src={imageUrl} alt={alt} className="nbx-partners__logo" />}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
