import { homeFontVars } from './components/home/fonts'
import JsonLd from './components/JsonLd'
import SiteFrame from './components/site/SiteFrame'
import { siteIdentityStructuredData } from './lib/structured-data'
import { relatedReadingByPath } from './data/related-reading'
import './components/site/site.css'
import "./globals.css"

export const metadata = {
  metadataBase: new URL('https://cable.capital'),
  title: {
    default: 'Cable Capital · Private investing and independent advisory',
    template: '%s · Cable Capital',
  },
  description: "Private investing and independent advisory. Chris Cable works with a small number of family offices, funds and founders on private-market research and special situations.",
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: "Cable Capital · Private investing and independent advisory",
    description: "Private investing and independent advisory. Chris Cable works with a small number of family offices, funds and founders on private-market research and special situations.",
    url: "https://cable.capital",
    siteName: "Cable Capital",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cable Capital · Private investing and independent advisory",
    description: "Private investing and independent advisory. Chris Cable works with a small number of family offices, funds and founders on private-market research and special situations.",
    creator: "@cablechris",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={homeFontVars}>
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className="min-h-screen antialiased">
        <JsonLd data={siteIdentityStructuredData} />
        <SiteFrame relatedReadingByPath={relatedReadingByPath}>{children}</SiteFrame>
      </body>
    </html>
  )
}
