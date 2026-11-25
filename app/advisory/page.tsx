import type { Metadata } from 'next'
import V2Shell from '../v2/V2Shell'
import styles from './page.module.css'

const description =
  'Independent research, strategy and capital advisory for founders, fund managers and investors. Led by Chris Cable.'

export const metadata: Metadata = {
  title: 'Advisory',
  description,
  alternates: { canonical: '/advisory' },
  openGraph: {
    title: 'Advisory | Cable Capital',
    description,
    url: '/advisory',
    type: 'website',
  },
  twitter: {
    title: 'Advisory | Cable Capital',
    description,
  },
}

const capabilities = [
  {
    title: 'Strategic research & positioning',
    description:
      'Build the evidence and investment case behind a business, fund or opportunity. From market mapping and commercial diligence to investment theses and investor materials, we help clarify what matters and communicate it convincingly.',
  },
  {
    title: 'Capital strategy & fundraising',
    description:
      'Determine what capital is needed, who it should come from and how to approach them. We support fundraising preparation, investor identification, introductions and engagement for companies and investment funds.',
  },
  {
    title: 'Partnerships & commercial opportunities',
    description:
      'Identify and develop relationships that can change a business\'s trajectory. This can include strategic investors, commercial partners, research institutions and opportunities to enter new markets.',
  },
  {
    title: 'Restructuring & special situations',
    description:
      'Work through complex questions of ownership, incentives and liquidity. We evaluate strategic alternatives, develop transaction proposals and coordinate the stakeholders and specialist advisers needed to pursue them.',
  },
]

const contactHref = 'mailto:info@cable.capital?subject=Advisory%20enquiry'

export default function Advisory() {
  return (
    <V2Shell>
      <article className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.label}>Advisory</p>
          <h1 className={styles.title}>
            Research.<br />
            Strategy.<br />
            <em>Capital.</em>
          </h1>
          <div className={styles.introduction}>
            <p className={styles.lead}>
              Cable Capital works with founders, fund managers and investors on questions of
              growth, capital and ownership.
            </p>
            <p>
              We combine independent research, commercial judgment and established relationships
              to help clients assess opportunities, make decisions and move them forward.
            </p>
            <a className={styles.contactLink} href={contactHref}>Get in touch</a>
          </div>
        </header>

        <section className={styles.capabilities} aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading" className={styles.label}>Where we help</h2>
          <div className={styles.capabilityGrid}>
            {capabilities.map(capability => (
              <div key={capability.title} className={styles.capability}>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="approach-heading">
          <h2 id="approach-heading" className={styles.label}>How we work</h2>
          <div className={styles.prose}>
            <p>
              Every engagement starts with a specific question or opportunity. We establish the
              facts, test the alternatives and agree on a practical course of action.
            </p>
            <p>
              Work can range from a focused research assignment to an ongoing advisory
              relationship, with direct involvement from Chris Cable throughout.
            </p>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="perspective-heading">
          <h2 id="perspective-heading" className={styles.label}>Our perspective</h2>
          <div className={styles.prose}>
            <p>
              Cable Capital brings an investor’s perspective to advisory work, with a particular
              interest in emerging technology and situations where commercial potential is
              difficult to assess or realise.
            </p>
            <p>
              We take on a limited number of engagements where our research, judgment and
              relationships can make a meaningful contribution.
            </p>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="advisory-contact-heading">
          <h2 id="advisory-contact-heading">Have something you’re working through?</h2>
          <p>Get in touch to discuss a potential engagement.</p>
          <a className={styles.contactLink} href={contactHref}>Email Chris</a>
        </section>
      </article>
    </V2Shell>
  )
}
