import type {Lang} from '../../pages/Home/Home'
import './About.css'

export default function About({data, lang}: {data: any; lang: Lang}) {
  const title = lang === 'ar' ? data.aboutTitle_ar : data.aboutTitle_en
  const text = lang === 'ar' ? data.aboutText_ar : data.aboutText_en

  return (
    <section className="nbx-about">
      <div className="nbx-about__inner container">
        <div className="nbx-about__col nbx-about__col--title">
          <h2 className="nbx-about__title">{title}</h2>
        </div>

        <div className="nbx-about__col nbx-about__col--text">
          <p className="nbx-about__text">{text}</p>
        </div>
      </div>
    </section>
  )
}
