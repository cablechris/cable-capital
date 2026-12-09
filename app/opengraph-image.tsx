import { ogCard, ogSize as size, ogContentType as contentType } from './lib/og'

export { size, contentType }
// Avoid next/og's Node filesystem URL handling on Windows.
export const runtime = 'edge'
export const alt = 'Cable Capital: private investing and independent advisory'

// Default link-preview card for the site (inherited by any page without its own).
export default function Image() {
  return ogCard({
    kind: 'Cable Capital',
    title: 'Private investing and independent advisory.',
    footer: 'Chris Cable · Sydney',
  })
}
