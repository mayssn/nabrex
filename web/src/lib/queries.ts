export const LANDING_PAGE_QUERY = `*[_type=="landingPage"][0]{
  logo,
  heroText_en, heroText_ar,
  heroVideoUrl,
  heroPoster,

  servicesTitle_en, servicesTitle_ar,
  servicesSubtitle_en, servicesSubtitle_ar,
  services[]{
    image,
    title_en, title_ar,
    text_en, text_ar,
    link1Label_en, link1Label_ar, link1Url,
    link2Label_en, link2Label_ar, link2Url
  },

  partnersTitle_en, partnersTitle_ar,
  partnerLogos[]{
    asset,
    alt
  },

  aboutTitle_en, aboutTitle_ar,
  aboutText_en, aboutText_ar,

  trustedByTitle_en, trustedByTitle_ar,
  trustedBy[]{ name_en, name_ar },

  footerTitle_en, footerTitle_ar,
  emailTitle_en, emailTitle_ar,
  emailAddress,

  phoneTitle_en, phoneTitle_ar,
  phoneNumber_en, phoneNumber_ar,
  phoneText_en, phoneText_ar,

  locationTitle_en, locationTitle_ar,
  locationText_en, locationText_ar,
  mapsLabel_en, mapsLabel_ar,
  mapsUrl,

  seoTitle_en, seoTitle_ar,
  seoDesc_en, seoDesc_ar,
  ogImage
}`
