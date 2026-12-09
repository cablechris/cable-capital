import type { Metadata } from 'next'
import V2Shell from '../v2/V2Shell'
import styles from './page.module.css'

const description =
  'Independent advisory from Chris Cable: emerging manager reviews, deal and SPV terms, frontier tech coverage, and special situations and restructuring for family offices, funds and protocols.'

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

const privateMarkets = [
  {
    title: 'Emerging manager reviews',
    description:
      'Checking GP track records, fund terms and ecosystem reputation for specialist Fund I and II managers.',
  },
  {
    title: 'Deal and SPV terms',
    description:
      'Modelling what a secondary, SPV or warrant structure actually gives you once fee layers, carry and liquidation preferences are taken out.',
  },
  {
    title: 'Ongoing frontier coverage',
    description:
      'A part-time external sounding board across AI infrastructure, robotics, power and digital assets, particularly for Australian allocators looking at US deal flow.',
  },
]

const contactHref = 'mailto:chris@cable.capital?subject=Advisory%20enquiry'

export default function Advisory() {
  return (
    <V2Shell>
      <article className={styles.page}>
        <header className={styles.hero}>
          <p className={styles.label}>Advisory</p>
          <h1 className={styles.title}>
            Independent<br />
            <em>advisory.</em>
          </h1>
          <div className={styles.introduction}>
            <p className={styles.lead}>
              I invest my own capital first and advise selectively. When you work with me, you work
              with me, not a team behind me.
            </p>
            <a className={styles.contactLink} href={contactHref}>Get in touch</a>
          </div>
        </header>

        <section className={styles.capabilities} aria-labelledby="private-markets-heading">
          <h2 id="private-markets-heading" className={styles.label}>Private markets and frontier tech</h2>
          <div className={styles.prose}>
            <p>
              Family offices and allocators see plenty of US AI and digital-asset pitches, but
              judging a specialist first-time manager or a layered private structure from the
              outside is difficult.
            </p>
            <p>
              Having been one of the first LPs in Numerai, Polychain, Ox Partners and Bankless Ventures, and invested
              privately across AI, robotics, space and nuclear, I work with a small number of
              allocators on three things:
            </p>
          </div>
          <div className={`${styles.capabilityGrid} ${styles.capabilityGridThree}`}>
            {privateMarkets.map(item => (
              <div key={item.title} className={styles.capability}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="special-situations-heading">
          <h2 id="special-situations-heading" className={styles.label}>Special situations and restructuring</h2>
          <div className={styles.prose}>
            <p>
              Protocols, funds and private holders often end up with capital structures that no
              longer match the business underneath: tokens drifting from equity value, stranded cap
              tables, or drawers full of illiquid SPVs, SAFTs and fund side pockets.
            </p>
            <p>
              Traditional M&amp;A advisers rarely understand token-holder and DAO dynamics, and
              crypto-native teams rarely have corporate finance experience. Drawing on an
              investment banking background and a decade on the holder and DAO side, I work
              alongside founders, boards, holders and legal counsel to model the realistic
              options, map secondary or wind-down paths, and structure a plan both sides can clear.
            </p>
            <p>
              I helped Derive work through its move from Lyra, and most recently scoped a
              restructuring for a large crypto infrastructure protocol.
            </p>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="approach-heading">
          <h2 id="approach-heading" className={styles.label}>How I work</h2>
          <div className={styles.prose}>
            <p>
              Most engagements start with a single fixed-scope question, like whether a manager
              you&rsquo;re weighing up is worth backing, or what a deal&rsquo;s terms really give
              you. They can run anywhere from a couple of weeks to a couple of years, as long as the
              work needs, and I stay hands-on throughout.
            </p>
            <p>I work with a small number of clients at a time.</p>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="advisory-contact-heading">
          <h2 id="advisory-contact-heading">Have a specific deal or mandate in mind?</h2>
          <p>Write to me at chris@cable.capital.</p>
          <a className={styles.contactLink} href={contactHref}>Email Chris</a>
        </section>
      </article>
    </V2Shell>
  )
}
