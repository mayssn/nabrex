import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '0qj2q8pe'
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2025-01-01'
const token = import.meta.env.VITE_SANITY_API_TOKEN

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: token ? false : true,
  perspective: 'published',
  ...(token && {token}),
})

// keep your old name working:
export const sanity = client

const builder = createImageUrlBuilder(client)
export const urlFor = (source: any) => builder.image(source)
