import type {Lang} from '@/pages/Home/Home'
import {urlFor} from '@/lib/sanity'
import './Services.css'

type Props = {
  data: any
  lang: Lang
}

export default function Services({data, lang}: Props) {
  const title = lang === 'ar' ? data.servicesTitle_ar : data.servicesTitle_en
  const subtitle = lang === 'ar' ? data.servicesSubtitle_ar : data.servicesSubtitle_en

  const services = Array.isArray(data.services) ? data.services : []

  return (
    <section className="nbx-services">
      <div className="nbx-services__bg" />

      <div className="nbx-services__inner">
        <header className="nbx-services__header">
          <h2 className="nbx-services__title">{title}</h2>
          {subtitle && <p className="nbx-services__subtitle">{subtitle}</p>}
        </header>

        <div className="nbx-services__grid">
          {services.slice(0, 3).map((s: any, idx: number) => {
            const serviceTitle = lang === 'ar' ? s.title_ar : s.title_en
            const serviceText = lang === 'ar' ? s.text_ar : s.text_en

            const imageUrl = s.image ? urlFor(s.image).width(1200).height(900).url() : ''

            // Prefer link1, fallback to link2
            const link1Url = s.link1Url || ''
            const link2Url = s.link2Url || ''
            const ctaUrl = link1Url || link2Url

            const ctaLabel =
              (link1Url
                ? lang === 'ar'
                  ? s.link1Label_ar
                  : s.link1Label_en
                : lang === 'ar'
                  ? s.link2Label_ar
                  : s.link2Label_en) || ''

            return (
              <div className="nbx-service" key={idx}>
                <div className="nbx-service__media">
                  {imageUrl ? (
                    <div
                      className="nbx-service__img"
                      style={{backgroundImage: `url('${imageUrl}')`}}
                    />
                  ) : (
                    <div className="nbx-service__img nbx-service__img--empty" />
                  )}
                </div>

                <h3 className="nbx-service__title">{serviceTitle}</h3>
                <p className="nbx-service__text">{serviceText}</p>

                {ctaUrl && ctaLabel && (
                  <a className="nbx-service__cta" href={ctaUrl} target="_blank" rel="noreferrer">
                    {ctaLabel}
                    <span className="nbx-service__arrow" aria-hidden>
                      →
                    </span>
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
