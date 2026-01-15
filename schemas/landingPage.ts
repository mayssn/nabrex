import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',

  fields: [
    /* =========================
       HERO
    ========================= */

    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {hotspot: true},
    }),

    defineField({name: 'heroText_en', title: 'Hero Text (EN)', type: 'string'}),
    defineField({name: 'heroText_ar', title: 'Hero Text (AR)', type: 'string'}),

    defineField({
      name: 'heroVideoUrl',
      title: 'Hero Background Video URL',
      type: 'url',
      description: 'Host externally (Cloudflare / S3 / server).',
    }),

    defineField({
      name: 'heroPoster',
      title: 'Hero Video Poster',
      type: 'image',
      options: {hotspot: true},
    }),

    /* =========================
       SERVICES
    ========================= */

    defineField({name: 'servicesTitle_en', title: 'Services Title (EN)', type: 'string'}),
    defineField({name: 'servicesTitle_ar', title: 'Services Title (AR)', type: 'string'}),

    defineField({
      name: 'servicesSubtitle_en',
      title: 'Services Subtitle (EN)',
      type: 'string',
    }),
    defineField({
      name: 'servicesSubtitle_ar',
      title: 'Services Subtitle (AR)',
      type: 'string',
    }),

    defineField({
      name: 'services',
      title: 'Services',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'service',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
            }),

            defineField({name: 'title_en', title: 'Title (EN)', type: 'string'}),
            defineField({name: 'title_ar', title: 'Title (AR)', type: 'string'}),

            defineField({name: 'text_en', title: 'Text (EN)', type: 'text'}),
            defineField({name: 'text_ar', title: 'Text (AR)', type: 'text'}),

            defineField({name: 'link1Label_en', title: 'Link 1 Label (EN)', type: 'string'}),
            defineField({name: 'link1Label_ar', title: 'Link 1 Label (AR)', type: 'string'}),
            defineField({name: 'link1Url', title: 'Link 1 URL', type: 'url'}),

            defineField({name: 'link2Label_en', title: 'Link 2 Label (EN)', type: 'string'}),
            defineField({name: 'link2Label_ar', title: 'Link 2 Label (AR)', type: 'string'}),
            defineField({name: 'link2Url', title: 'Link 2 URL', type: 'url'}),
          ],
        },
      ],
    }),

    /* =========================
       PARTNERS / REPRESENTATIVES
    ========================= */

    defineField({
      name: 'partnersTitle_en',
      title: 'Partners Title (EN)',
      type: 'string',
      description: 'e.g., "Representing" or "Our Partners"',
    }),
    defineField({
      name: 'partnersTitle_ar',
      title: 'Partners Title (AR)',
      type: 'string',
    }),

    defineField({
      name: 'partnerLogos',
      title: 'Partner Logos',
      type: 'array',
      description: 'Upload multiple logos at once (drag & drop supported)',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text (Company Name)',
              type: 'string',
              description: 'For accessibility and SEO',
            }),
          ],
        },
      ],
    }),

    /* =========================
       ABOUT
    ========================= */

    defineField({name: 'aboutTitle_en', title: 'About Title (EN)', type: 'string'}),
    defineField({name: 'aboutTitle_ar', title: 'About Title (AR)', type: 'string'}),

    defineField({name: 'aboutText_en', title: 'About Text (EN)', type: 'text'}),
    defineField({name: 'aboutText_ar', title: 'About Text (AR)', type: 'text'}),

    defineField({
      name: 'trustedByTitle_en',
      title: 'Trusted By Title (EN)',
      type: 'string',
    }),
    defineField({
      name: 'trustedByTitle_ar',
      title: 'Trusted By Title (AR)',
      type: 'string',
    }),

    defineField({
      name: 'trustedBy',
      title: 'Trusted By (Companies)',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'trustedCompany',
          fields: [
            defineField({
              name: 'name_en',
              title: 'Company Name (EN)',
              type: 'string',
            }),
            defineField({
              name: 'name_ar',
              title: 'Company Name (AR)',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    /* =========================
       FOOTER / CONTACT
    ========================= */

    defineField({name: 'footerTitle_en', title: 'Footer Title (EN)', type: 'string'}),
    defineField({name: 'footerTitle_ar', title: 'Footer Title (AR)', type: 'string'}),

    // Email
    defineField({name: 'emailTitle_en', title: 'Email Title (EN)', type: 'string'}),
    defineField({name: 'emailTitle_ar', title: 'Email Title (AR)', type: 'string'}),
    defineField({name: 'emailAddress', title: 'Email Address', type: 'string'}),

    // Phone (BILINGUAL)
    defineField({name: 'phoneTitle_en', title: 'Phone Title (EN)', type: 'string'}),
    defineField({name: 'phoneTitle_ar', title: 'Phone Title (AR)', type: 'string'}),

    defineField({
      name: 'phoneNumber_en',
      title: 'Phone Number (EN)',
      type: 'string',
      description: 'Example: +962 777 333 808',
    }),
    defineField({
      name: 'phoneNumber_ar',
      title: 'Phone Number (AR)',
      type: 'string',
      description: 'Example: ٠٧٧٧ ٣٣٣ ٨٠٨',
    }),

    defineField({name: 'phoneText_en', title: 'Phone Helper Text (EN)', type: 'string'}),
    defineField({name: 'phoneText_ar', title: 'Phone Helper Text (AR)', type: 'string'}),

    // Location
    defineField({name: 'locationTitle_en', title: 'Location Title (EN)', type: 'string'}),
    defineField({name: 'locationTitle_ar', title: 'Location Title (AR)', type: 'string'}),
    defineField({name: 'locationText_en', title: 'Location Text (EN)', type: 'string'}),
    defineField({name: 'locationText_ar', title: 'Location Text (AR)', type: 'string'}),
    defineField({name: 'mapsLabel_en', title: 'Maps Label (EN)', type: 'string'}),
    defineField({name: 'mapsLabel_ar', title: 'Maps Label (AR)', type: 'string'}),
    defineField({name: 'mapsUrl', title: 'Maps URL', type: 'url'}),

    /* =========================
       SEO
    ========================= */

    defineField({name: 'seoTitle_en', title: 'SEO Title (EN)', type: 'string'}),
    defineField({name: 'seoTitle_ar', title: 'SEO Title (AR)', type: 'string'}),

    defineField({name: 'seoDesc_en', title: 'SEO Description (EN)', type: 'text'}),
    defineField({name: 'seoDesc_ar', title: 'SEO Description (AR)', type: 'text'}),

    defineField({
      name: 'ogImage',
      title: 'Social Share Image (OG)',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
})
