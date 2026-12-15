import type { Metadata } from 'next'
import V2Shell from '../v2/V2Shell'
import styles from './page.module.css'

const description =
  'Work directly with Chris Cable on AI and business transformation, token restructuring and special situations. Based in Sydney.'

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
            <h1>Strategy.<br />Technology.<br /><em>Transformation.</em></h1>
          </div>
          <div>
            <p className={styles.lead}>I help leadership teams put AI to work and advise crypto founders on funding and ownership.</p>
            <p>Work directly with me on a specific decision, or bring me in part-time to lead delivery.</p>
            <a className={styles.action} href="#transformation">AI &amp; transformation</a>
            <a className={styles.action} href="#special-situations">Crypto special situations</a>
          </div>
        </header>

        <section id="transformation" className={styles.practice} aria-labelledby="workflow">
          <div>
            <p className={styles.label}>Business transformation</p>
            <h2 id="workflow">Where would AI <em>actually help?</em></h2>
          </div>
          <div>
            <p>I’ll identify where your team loses time, compare automation with simpler fixes and test the most promising change. If it works, I can manage vendors, integrate systems and lead the rollout.</p>
            <p>At Diageo, I led a <strong>US$10 million</strong>, three-year transformation that gave US sales and marketing teams one reporting platform they used daily. I also helped assess the effectiveness of <strong>US$1 billion</strong> in annual advertising and promotions.</p>
            <details>
              <summary>Example project · Capacity planning across multiple sites</summary>
              <p><strong>Can we serve more clients without hiring?</strong> A provider has long waiting lists and rising overtime costs, yet some staff have gaps in their schedules. Before approving new hires, the CEO wants to know where capacity is genuinely constrained.</p>
              <p>I’d bring referral, rostering and payroll data together to compare demand with available hours by location, skill and time of day. With operations and finance, I’d separate staffing shortages from scheduling gaps, travel time and delays in matching clients to services.</p>
              <p>I’d pilot a revised process at one site, testing whether AI can extract service requirements from de-identified referrals more accurately or quickly than the existing process. Staff would verify each match. We’d compare results with a simpler rules-based approach.</p>
              <p>You’d get a recommendation on where to hire, where to change scheduling and whether automation pays for itself. The business case would weigh waiting times, overtime and cost per completed visit against integration costs, privacy risks and staff training.</p>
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
            <p>I’ve invested in crypto since 2013 and was an early backer of Polychain Capital and 1kx.</p>
            <details>
              <summary>Example project · A pre-raise review</summary>
              <p>Suppose the company needs working capital while tokenholders expect protocol fees to fund buybacks. I’d compare the existing arrangement with two alternatives and model the impact of lower usage and the next token unlock.</p>
              <p>You’d get a working model and a board paper showing the effect on runway, shareholder interests and tokenholder incentives, with the outstanding questions for legal and tax advisers.</p>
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
