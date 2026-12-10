import type { Metadata } from 'next'
import V2Shell from '../v2/V2Shell'
import styles from './page.module.css'

const description =
  'Independent advisory from Chris Cable for family offices, funds and founders: deal diligence, manager selection, special situations and restructuring.'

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

const offers = [
  {
    title: 'Family offices and allocators',
    note: 'Usually an ongoing retainer. Anything from a single question to regular support, for example:',
    items: [
      'Deciding whether to back a manager, a private deal or a secondary, and whether the terms are fair',
      'Reviewing the portfolio you already have, especially tech and crypto',
      'Getting up to speed on a new area like AI, robotics or energy',
      'Helping you bring AI into how the family office or business runs day to day',
      'Being a sounding board on bigger decisions, investment or otherwise',
    ],
  },
  {
    title: 'Founders, boards and investors',
    note: 'Usually a project, from a few weeks to a few months.',
    items: [
      'Tokens and equity that no longer line up, and the governance around them',
      'Cap tables, funds or DAOs that need cleaning up or winding down',
      'Getting ready for a raise or a transaction: the model, the data room, the story',
      'Working alongside you through a specific decision, start to finish',
    ],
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
              I help family offices, funds and founders make better decisions about new
              technology, whether that’s backing a manager or a deal, fixing a structure that’s
              stopped working, or bringing AI into how they operate.
            </p>
            <p>
              I’ve been doing this with my own money for over a decade. I was one of the first
              LPs in Numerai in 2015 and Polychain in 2016, well before it was obvious how
              important AI and digital assets would become. Clients get that same early read, and
              I do the work alongside them, from the first question to the final decision.
            </p>
            <a className={styles.contactLink} href={contactHref}>Get in touch</a>
          </div>
        </header>

        <section className={styles.capabilities} aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading" className={styles.label}>Who I work with</h2>
          <div className={styles.capabilityGrid}>
            {offers.map(offer => (
              <div key={offer.title} className={styles.capability}>
                <h3>{offer.title}</h3>
                <p>{offer.note}</p>
                <ul className={styles.list}>
                  {offer.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="background-heading">
          <h2 id="background-heading" className={styles.label}>Background</h2>
          <div className={styles.prose}>
            <p>
              I spent my early career at RBS and Diageo before going out on my own in 2020. I’ve
              been investing in crypto since 2013, was one of the first LPs in Numerai (2015),
              Polychain (2016), Ox Partners (2019) and Bankless Ventures (2022), and helped set
              up Flamingo DAO in 2020.
            </p>
            <p>
              I’ve also backed companies including Apptronik, Varda, Aalo, Prime Intellect and
              Pluralis. I’m based in Sydney and work across Australian and US hours.
            </p>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="approach-heading">
          <h2 id="approach-heading" className={styles.label}>How I work</h2>
          <div className={styles.prose}>
            <p>
              I do the work myself, and engagements have run from a couple of weeks to a couple
              of years. I’m paid by the client, and if I’m ever paid by another party to a deal,
              I’ll tell you before we start. I don’t invest alongside advisory clients.
            </p>
            <p>
              I’m also fully AI-native. I use it across almost everything I do, from research and
              investing to everyday admin. I really enjoy helping people work out where it can
              make things easier, whether in a business, an investment process or their personal
              life.
            </p>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="advisory-contact-heading">
          <h2 id="advisory-contact-heading">Looking at something?</h2>
          <p>
            Or just want to talk something through? Drop me a note at chris@cable.capital.
            I’d love to hear from you.
          </p>
          <a className={styles.contactLink} href={contactHref}>Email Chris</a>
        </section>
      </article>
    </V2Shell>
  )
}
