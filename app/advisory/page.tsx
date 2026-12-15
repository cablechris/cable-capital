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
            <p className={styles.lead}>I help leadership teams decide what to change and lead the work to make it happen.</p>
            <p>I work with organisations introducing AI into everyday operations, and with crypto founders facing complex decisions about funding and ownership.</p>
            <a className={styles.action} href="#transformation">AI &amp; transformation</a>
            <a className={styles.action} href="#special-situations">Crypto special situations</a>
          </div>
        </header>

        <section className={styles.caseStudy} aria-labelledby="diageo">
          <p className={styles.label}>Enterprise experience &nbsp; / &nbsp; Diageo, New York</p>
          <h2 id="diageo">One reporting platform for US sales and marketing.</h2>
          <div className={styles.metrics}>
            <div><strong>US$10m</strong>Three-year transformation programme I led</div>
            <div><strong>US$1bn</strong>Annual advertising and promotional spend I helped evaluate</div>
            <div><strong>Daily</strong>Use across the US sales and marketing teams</div>
          </div>
          <details>
            <summary>What the programme involved</summary>
            <p>I led Insights and Analytics at Diageo in New York. Part of my job was to help the US business get more from its advertising and promotions budget.</p>
            <p>I led the rollout of an analytics platform that brought together data from supply through to consumer insights. The work involved complex systems migrations, multiple technology vendors and coordination across business functions.</p>
            <p>The platform became the system of record for all internal and external reporting across the US business. Sales and marketing teams used it every day to guide commercial decisions.</p>
          </details>
        </section>

        <section id="transformation" className={styles.practice} aria-labelledby="workflow">
          <div>
            <p className={styles.label}>Business transformation</p>
            <h2 id="workflow">Where would AI <em>actually help?</em></h2>
          </div>
          <div>
            <p>I work with the people doing the job to find where time goes, what errors cost and which systems get in the way. Sometimes a better integration solves the problem. Sometimes it’s worth testing AI.</p>
            <details>
              <summary>Example project · Client intake</summary>
              <p>Suppose staff copy referral emails into two systems and chase missing details by phone. I’d map the handoffs, measure handling time and test a workflow using synthetic referrals. Staff would check the proposed entries before anything reached a client record.</p>
              <p>You’d get a costed pilot plan, a list of privacy and access decisions, and a comparison of time saved, errors and rework. If the pilot makes sense, I can coordinate vendors and lead the rollout with your team.</p>
            </details>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Business%20transformation">Discuss a workflow</a>
          </div>
        </section>

        <section id="special-situations" className={styles.practice} aria-labelledby="structure">
          <div>
            <p className={styles.label}>Crypto special situations</p>
            <h2 id="structure">Can you raise equity <em>without undermining the token?</em></h2>
          </div>
          <div>
            <p>I help founders, foundations and investors work through token restructures, funding decisions and potential acquisitions. We trace where revenue goes, who controls it and what each party stands to gain or lose.</p>
            <details>
              <summary>Example project · A pre-raise review</summary>
              <p>Suppose the company needs working capital while tokenholders expect protocol fees to fund buybacks. I’d compare the existing arrangement with two alternatives and model the impact of lower usage and the next token unlock.</p>
              <p>You’d get a working model and a board paper showing the effect on runway, shareholder interests and tokenholder incentives, with the outstanding questions for legal and tax advisers.</p>
            </details>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Token%20structure%20review">Discuss a restructuring</a>
          </div>
        </section>

        <section className={styles.practice} aria-labelledby="working">
          <div>
            <p className={styles.label}>Working together</p>
            <h2 id="working">You work with me <em>directly.</em></h2>
          </div>
          <div>
            <p>I started in equity research before moving to Diageo. I’ve invested in crypto since 2013 and was an early backer of Polychain Capital and 1kx.</p>
            <p>We start with a specific decision and agree on the scope, fee and deliverables before work begins. I take on focused projects and longer assignments where you need someone to lead implementation part-time.</p>
            <a className={styles.action} href="/about">More about Chris</a>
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
