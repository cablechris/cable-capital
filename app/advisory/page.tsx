import type { Metadata } from 'next'
import V2Shell from '../v2/V2Shell'
import styles from './page.module.css'

const description =
  'Chris Cable works alongside founders and emerging fund managers on commercial strategy, partnerships, capital and technology.'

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
            <p className={styles.lead}>I work alongside founders and emerging fund managers as a commercial partner.</p>
            <p>Bring me in to work through a decision, take the lead on a project or work with you part-time as the business grows.</p>
            <a className={styles.action} href="#founders">Founders</a>
            <a className={styles.action} href="#capital">Fund managers</a>
            <a className={styles.action} href="#transformation">AI &amp; transformation</a>
            <a className={styles.action} href="#special-situations">Crypto special situations</a>
          </div>
        </header>

        <section id="founders" className={styles.practice} aria-labelledby="founders-heading">
          <div>
            <p className={styles.label}>Founders</p>
            <h2 id="founders-heading">Beyond the <em>cheque.</em></h2>
          </div>
          <div>
            <p>I’ve written more than 25 angel cheques and stayed closely involved with most of the founders I’ve backed.</p>
            <p>At one company, I helped the founders put together a substantially larger capital raise and recapitalise the business. I also worked with them as they shifted the company’s focus to AI. The company has since grown significantly.</p>
            <p>What I value about those relationships is the continuity. Knowing the business and the people behind it means I can challenge a decision, make a useful introduction or take the lead on a negotiation when it matters.</p>
            <p>You don’t need to be raising capital to work with me. I can come in when you’re deciding which market to pursue, looking for a commercial partner or rethinking the direction of the business.</p>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Working%20together">Tell me what you’re building</a>
          </div>
        </section>

        <section id="capital" className={styles.practice} aria-labelledby="capital-heading">
          <div>
            <p className={styles.label}>Emerging fund managers</p>
            <h2 id="capital-heading">Building the firm <em>around the strategy.</em></h2>
          </div>
          <div>
            <p>I seeded Numerai and Polychain Capital. When I look at a new manager, I want to understand where the edge comes from, when it might disappear and how much capital the strategy can put to work before returns suffer.</p>
            <p>I can help you decide which investors are a good fit, prepare for diligence and work out what needs to be in place before you take on more capital. That can mean choosing which roles to hire for first or putting a reporting process in place that keeps investors informed without pulling the team away from research.</p>
            <a className={styles.action} href="mailto:info@cable.capital?subject=Fund%20management">Discuss your fund</a>
          </div>
        </section>

        <section id="transformation" className={styles.practice} aria-labelledby="workflow">
          <div>
            <p className={styles.label}>Business transformation</p>
            <h2 id="workflow">Where would AI <em>actually help?</em></h2>
          </div>
          <div>
            <p>I’ll identify where your team loses time, compare automation with simpler fixes and test the most promising change. If it works, I can manage vendors, integrate systems and lead the rollout.</p>
            <details id="diageo">
              <summary>Diageo · Rethinking a billion-dollar advertising budget</summary>
              <p><strong>Were we spending enough to reach Baby Boomers?</strong> At Diageo, our US business spent US$1 billion a year on advertising and promotions. I wanted to understand how the attention we gave Millennials compared with the opportunity to reach older consumers.</p>
              <p>Over three years, I worked with providers of consumer, shopper, brand and sales data. The challenge was knowing which questions each source could answer and where we needed to combine evidence from several of them.</p>
              <p>When we brought that evidence together, we found we were substantially underinvesting in Baby Boomers relative to Millennials. The finding helped shift advertising spend towards Baby Boomers.</p>
            </details>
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
