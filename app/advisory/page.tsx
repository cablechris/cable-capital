import type { Metadata } from 'next'
import V2Shell from '../v2/V2Shell'
import styles from './page.module.css'

const description =
  'Chris Cable works with founders and fund managers on financing, investor communications, technology projects and token restructuring.'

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

export default function Advisory() {
  return (
    <V2Shell>
      <article className={styles.page}>
        <header className={styles.hero}>
          <div>
            <p className={styles.label}>Advisory by Chris Cable</p>
            <h1>Working<br /><em>with me.</em></h1>
          </div>
          <div>
            <p className={styles.lead}>I help founders and fund managers make financing decisions, explain their strategy to investors and put technology to work.</p>
            <p>Work directly with me on a specific decision, or bring me in part-time to lead delivery.</p>
            <a className={styles.action} href="#capital">Capital strategy</a>
            <a className={styles.action} href="#transformation">AI &amp; transformation</a>
            <a className={styles.action} href="#special-situations">Crypto special situations</a>
          </div>
        </header>

        <section id="capital" className={styles.practice} aria-labelledby="capital-heading">
          <div>
            <p className={styles.label}>Capital strategy</p>
            <h2 id="capital-heading">What will investors <em>ask next?</em></h2>
          </div>
          <div>
            <p>I seeded Numerai and Polychain Capital. I bring that investor’s perspective to the questions worth answering before you raise capital.</p>
            <p>For a fund manager, I’d start with the evidence behind the strategy. Where does the edge come from? When might it disappear? How much capital can the strategy put to work before returns suffer?</p>
            <p>I work with founders to compare financing terms and decide what to negotiate. A higher valuation can come with strings attached. I’ll model what each offer leaves you with at different exit prices and flag any investor rights that could limit your ability to raise again or sell the company.</p>
            <p>For a pitch review, you’ll get a marked-up deck and a short memo on where the investment case needs stronger evidence. For a term sheet review, you’ll get a side-by-side comparison of the offers and a shortlist of negotiation priorities.</p>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Capital%20strategy">Discuss a capital review</a>
          </div>
        </section>

        <section id="transformation" className={styles.practice} aria-labelledby="workflow">
          <div>
            <p className={styles.label}>Business transformation</p>
            <h2 id="workflow">Where would AI <em>actually help?</em></h2>
          </div>
          <div>
            <p>I’ll identify where your team loses time, compare automation with simpler fixes and test the most promising change. If it works, I can manage vendors, integrate systems and lead the rollout.</p>
            <p>At Diageo, I led a <strong>US$10 million</strong>, three-year transformation that gave US sales and marketing teams one reporting platform they used daily. I also helped assess the effectiveness of <strong>US$1 billion</strong> in annual advertising and promotions.</p>
            <details>
              <summary>Prior project · Capacity planning across multiple sites</summary>
              <p><strong>Can we serve more clients without hiring?</strong> A provider had long waiting lists and rising overtime costs, yet some staff had gaps in their schedules. Before approving new hires, the CEO wanted to know where capacity was genuinely constrained.</p>
              <p>I integrated referral, rostering and payroll data to compare demand with available hours by location, skill and time of day. Working with operations and finance, I distinguished staffing shortages from scheduling gaps, travel time and delays in matching clients to services.</p>
              <p>At one site, I tested whether AI could extract service requirements from de-identified referrals faster or more accurately than the existing process. Staff verified each match and compared the results with a simpler rules-based approach.</p>
              <p>We recommended where to hire and where to adjust schedules, and estimated the return on investment in automation.</p>
              <p>The analysis identified more than 250 hours of potential labour savings and hundreds of thousands of dollars in cost reduction opportunities through improved workforce utilisation, reduced overtime and a lower cost per completed visit.</p>
            </details>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Business%20transformation">Discuss a transformation project</a>
          </div>
        </section>

        <section id="special-situations" className={styles.practice} aria-labelledby="structure">
          <div>
            <p className={styles.label}>Crypto special situations</p>
            <h2 id="structure">Can you raise equity <em>without undermining the token?</em></h2>
          </div>
          <div>
            <p>I help founders, foundations and investors work through token restructures, funding decisions and potential acquisitions. We trace where revenue goes, who controls it and what each party stands to gain or lose.</p>
            <p>I’ve invested in crypto since 2013 and was an early backer of 1kx.</p>
            <details>
              <summary>Current engagement · Token restructuring and transition to private ownership</summary>
              <p><strong>How do you transition a tokenised business to private ownership while protecting stakeholder interests?</strong></p>
              <p>I’m working with an established decentralised finance protocol to evaluate and structure a transition to private ownership, addressing the competing economic interests of tokenholders, shareholders and the operating business.</p>
              <p>The engagement focuses on assessing alternative transaction structures, tokenholder compensation, valuation methodologies and the implications for governance, capital allocation and future financing.</p>
              <p>The objective is to simplify the capital structure, establish a sustainable long-term ownership model and give management greater flexibility to raise capital, pursue acquisitions and reinvest in the business.</p>
            </details>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Token%20structure%20review">Discuss a restructuring</a>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="contact">
          <h2 id="contact">What decision is coming up?</h2>
          <p>Send a few lines about the situation and your timing. Please leave out confidential details until we’ve checked for conflicts.</p>
          <a className={styles.action} href="mailto:info@cable.capital?subject=Advisory%20enquiry">info@cable.capital</a>
        </section>
      </article>
    </V2Shell>
  )
}
