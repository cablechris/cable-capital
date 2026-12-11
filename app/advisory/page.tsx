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
  {
    title: 'Technology companies coming to Australia',
    note: 'A short sprint, usually ahead of your first full-time local hire.',
    items: [
      'Testing whether there is real Australian demand before you commit',
      'Adapting your positioning and commercial approach for the local market',
      'Opening doors to the first executives, partners and customers',
    ],
  },
]

const recentWork = [
  {
    title: 'GPU financing',
    client: 'US AI compute business',
    description:
      'Structuring a senior secured, asset-backed debt raise for a business that buys and hosts GPUs for AI workloads.',
  },
  {
    title: 'Cap table restructure',
    client: 'DeFi lending protocol',
    description:
      'Untangled and streamlined the company’s cap table ahead of its next round, which helped it raise at a significantly higher valuation.',
  },
  {
    title: 'Relaunch and transition',
    client: 'DeFi derivatives protocol',
    description:
      'Worked with the team through the early issues of moving to a new name and platform, keeping the transition on track.',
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
            A clear view,<br />
            <em>before it’s obvious.</em>
          </h1>
          <div className={styles.introduction}>
            <p className={styles.lead}>
              AI lab SPVs, token deals, robotics rounds and GPU financings now land on family office
              desks every week, often with a few days to decide. I help family offices, funds and
              founders work out what’s real, what it’s worth and what to do about it.
            </p>
            <p>
              That might be a manager, a private deal, a structure that’s stopped working, or AI
              inside your own business. I’ve made these calls with my own money for over a decade,
              and I do the work alongside you.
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

        <section className={styles.capabilities} aria-labelledby="work-heading">
          <h2 id="work-heading" className={styles.label}>Recent work</h2>
          <div className={styles.workGrid}>
            {recentWork.map(work => (
              <div key={work.title} className={styles.capability}>
                <p className={styles.workClient}>{work.client}</p>
                <h3>{work.title}</h3>
                <p>{work.description}</p>
              </div>
            ))}
          </div>
        </section>

        <figure className={styles.quote}>
          <blockquote>
            “Chris was instrumental in helping us navigate a tricky restructure. He is a creative
            problem solver and great to work with. I wouldn’t hesitate in recommending him to help
            navigate complex strategic decisions.”
          </blockquote>
          <figcaption>Co-founder, DeFi lending protocol</figcaption>
        </figure>

        <section className={styles.chapter} aria-labelledby="judgement-heading">
          <h2 id="judgement-heading" className={styles.label}>Judgement, on the record</h2>
          <div className={styles.prose}>
            <p>
              I was one of the first LPs in Numerai in 2015 and Polychain in 2016, well before it
              was obvious how important AI and digital assets would become.
            </p>
            <p>
              I passed on FTX twice. I was worried that their trading business was too closely
              tied to the exchange, and that customer funds could end up mixed together. They did.
            </p>
            <p>
              I publish my reasoning, including the deals I walk away from. My{' '}
              <a className={styles.inlineLink} href="/memos/panthalassa">Panthalassa memo</a> is a
              good example of what a diligence piece from me looks like.
            </p>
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
              Most work starts with a short call. If it looks like a fit, I’ll send a written
              proposal with the scope, what you’ll get and the fee.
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
