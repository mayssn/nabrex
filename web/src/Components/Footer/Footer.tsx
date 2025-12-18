import type {Lang} from '../../pages/Home/Home'

export default function Footer({data, lang}: {data: any; lang: Lang}) {
  const footerTitle = lang === 'ar' ? data.footerTitle_ar : data.footerTitle_en

  const emailTitle = lang === 'ar' ? data.emailTitle_ar : data.emailTitle_en
  const phoneTitle = lang === 'ar' ? data.phoneTitle_ar : data.phoneTitle_en
  const locTitle = lang === 'ar' ? data.locationTitle_ar : data.locationTitle_en

  const phoneNumber = lang === 'ar' ? data.phoneNumber_ar : data.phoneNumber_en
  const phoneText = lang === 'ar' ? data.phoneText_ar : data.phoneText_en

  const locationText = lang === 'ar' ? data.locationText_ar : data.locationText_en
  const mapsLabel = lang === 'ar' ? data.mapsLabel_ar : data.mapsLabel_en

  return (
    <footer className="bg-black text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start border-b border-gray-800 pb-20 mb-12">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end">
            <div className="mb-10 md:mb-0">
              <h2 className="text-3xl md:text-5xl font-serif font-light mb-8">{footerTitle}</h2>

              <div className="space-y-6 font-light text-gray-300 text-lg">
                <div className="flex flex-col gap-1">
                  <span className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-1">
                    {emailTitle}
                  </span>
                  <a
                    className="hover:text-white transition-colors"
                    href={`mailto:${data.emailAddress}`}
                  >
                    {data.emailAddress}
                  </a>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-1">
                    {phoneTitle}
                  </span>
                  <a
                    className="hover:text-white transition-colors"
                    href={`tel:${data.phoneNumber_en?.replace(/\s/g, '')}`}
                  >
                    {phoneNumber}
                  </a>
                  {phoneText ? <div className="text-sm text-gray-400">{phoneText}</div> : null}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 text-right w-full md:w-auto self-start md:self-end">
              <span className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2 md:mb-1">
                {locTitle}
              </span>
              <div className="font-light text-gray-300 text-lg flex flex-col md:items-end">
                <span>{locationText}</span>
                {data.mapsUrl ? (
                  <a
                    className="italic text-white border-b border-white/50 pb-0.5 hover:border-white w-max mt-2 md:mt-1"
                    href={data.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {mapsLabel}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Nabrex Group</p>
        </div>
      </div>
    </footer>
  )
}
