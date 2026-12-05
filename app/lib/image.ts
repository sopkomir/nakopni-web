import { createImageUrlBuilder } from '@sanity/image-url'
import { client } from './sanity'

const builder = createImageUrlBuilder(client)

// Apply resizing and modern format defaults at the source CDN.
// Component-level width/height calls can still override these dimensions.
function optimizedImage(source: any) {
  return builder.image(source).width(1600).auto('format').quality(80)
}

export function urlFor(source: any) {
  return optimizedImage(source)
}

export function urlForImage(source: any) {
  return optimizedImage(source)
}
