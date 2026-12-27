import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '../components/JsonLd'
import { profileDescription as description, profilePageStructuredData } from '../lib/structured-data'
import V2Shell from '../v2/V2Shell'

const title = 'Chris Cable | Investor and Operator'
const images = [{ url: '/images/headshot.png', alt: 'Chris Cable' }]

export const metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, images, url: '/about', type: 'profile', siteName: 'Cable Capital' },
  twitter: { card: 'summary', title, description, images, creator: '@cablechris' },
}

export default function About() {
  return (
    <V2Shell>
      <JsonLd data={profilePageStructuredData} />
      <div className="about-personal max-w-[800px] mx-auto px-6 lg:px-10 pt-32 lg:pt-40 pb-28">
        <header className="flex items-center gap-5 md:gap-8 mb-8">
          <Image src="/images/headshot.png" alt="Chris Cable" width={128} height={128} priority className="w-20 h-20 md:w-32 md:h-32 shrink-0 rounded object-cover grayscale" />
          <div>
            <p className="about-label">Sydney, Australia</p>
            <h1 className="v2-serif text-4xl md:text-6xl">Chris Cable</h1>
          </div>
        </header>
        <p className="about-intro">I invest my own capital and help founders decide how to finance and grow their businesses.</p>
        <nav aria-label="Explore my work" className="flex flex-wrap gap-x-8 mb-7 -mt-8">
          <Link className="about-inline-link min-h-11" href="/advisory">Work with me <span aria-hidden="true">↗</span></Link>
          <Link className="about-inline-link min-h-11" href="/investments">Investments <span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="about-prose">
          <p>I seeded Numerai, Polychain Capital and 1kx. Since 2020, I’ve managed my own portfolio of funds and direct investments.</p>
          <p>I began my career in equity research at RBS before moving to New York to lead Insights &amp; Analytics at Diageo.</p>
          <p>Over three years, I led the development of an analytics platform that sales and marketing teams across the US used every day. I owned the programme budget and personally selected and negotiated with data providers across consumer, shopper, brand and sales intelligence.</p>
          <p>I took particular pride in knowing how each dataset was built, what it could reliably tell us and where it fell short. Bringing those sources together helped us challenge assumptions about how to allocate US$1 billion a year in advertising and promotions.</p>
          <p>Before leaving Diageo, I presented to the company’s global board at its investor day.</p>
        </div>
        <section className="about-chapter" aria-labelledby="research-heading">
          <h2 id="research-heading">What catches my attention</h2>
          <div className="about-prose">
            <p>Bitcoin caught my attention in 2013. These days I’m curious about who will own the infrastructure behind AI and how we might use it to extend human abilities. I write about what I’m learning and what would change my mind.</p>
          </div>
          <Link className="about-inline-link" href="/research">Read my research <span aria-hidden="true">↗</span></Link>
        </section>
        <section className="about-chapter" aria-labelledby="barbell-heading">
          <p className="about-label">A philosophy for life</p>
          <h2 id="barbell-heading">The barbell, beyond investing.</h2>
          <div className="about-prose">
            <p>I like the idea of a barbell in life as much as in investing. Protect the things that matter most and leave plenty of room to take risks elsewhere.</p>
            <p>I’m a father of three. I train with kettlebells in front of the kids so they grow up seeing it as an ordinary part of the day. I’m also trying to get us out on the water more often to fish around Little Manly Point.</p>
          </div>
          <Link className="about-inline-link" href="/barbell">Read my barbell philosophy <span aria-hidden="true">↗</span></Link>
        </section>
        <a className="about-water-card" href="https://little-manly-aerial.cablechriscable.chatgpt.site/" target="_blank" rel="noopener noreferrer">
          <span className="about-label">On the water</span>
          <span className="about-water-title">A little corner of Sydney Harbour.<span aria-hidden="true">↗</span></span>
          <span className="about-water-copy">Explore Little Manly Point from above.</span>
          <span className="about-water-action">Visit Little Manly <span className="sr-only">(opens in a new tab)</span></span>
        </a>
        <section className="about-chapter" aria-labelledby="conversation-heading">
          <p id="conversation-heading" className="about-label">Good conversations</p>
          <div className="about-prose"><p>I&rsquo;m always interested in meeting founders and builders, fellow investors, and researchers working on questions that deserve more attention. If something here overlaps with your work, or you see it differently, I&rsquo;d enjoy hearing from you.</p></div>
          <a className="about-inline-link" href="mailto:info@cable.capital">Say hello <span aria-hidden="true">↗</span></a>
        </section>
      </div>
    </V2Shell>
  )
}
