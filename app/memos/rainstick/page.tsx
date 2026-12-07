import JsonLd from '../../components/JsonLd'
import { articleStructuredData } from '../../lib/structured-data'
import V2Shell from '../../v2/V2Shell'

const title = 'Rainstick: STARTER'
const description =
  'A starter position in a Cairns company that treats seeds with tuned electric fields. I passed earlier in the year. I now think it is a mine-rehabilitation business first, with a long-dated option on agriculture and on a working model of bioelectricity.'

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'article',
    url: 'https://cable.capital/memos/rainstick',
  },
}

const linkStyle = { color: 'var(--v2-oxblood)', textDecoration: 'underline', textUnderlineOffset: '3px' }

export default function RainstickMemo() {
  return (
    <V2Shell>
      <JsonLd
        data={articleStructuredData({
          path: '/memos/rainstick',
          title,
          description,
          datePublished: '2026-12-07',
          section: 'Investment memo',
          keywords: ['Rainstick', 'bioelectricity', 'seed treatment', 'mine rehabilitation', 'Rio Tinto'],
        })}
      />
      <main className="max-w-[820px] mx-auto px-6 lg:px-10 pt-32 lg:pt-40 pb-28">
        <div className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-5" style={{ color: 'var(--v2-oxblood)' }}>
          Investment memo · 7 December 2026 · Starter
        </div>
        <h1 className="v2-serif" style={{ fontSize: 'clamp(2.75rem, 6vw, 4.5rem)', lineHeight: 1, letterSpacing: '-0.02em' }}>
          Rainstick
        </h1>
        <p className="mt-6 text-[19px] leading-[1.65] max-w-[62ch]" style={{ color: 'var(--v2-ink-2)' }}>
          I passed on this company earlier in the year. I have now invested, because I think it is a mine-rehabilitation business first, and the price finally reflected that.
        </p>
        <p className="mt-5 text-[16px] leading-[1.75] max-w-[68ch]" style={{ color: 'var(--v2-ink-3)' }}>
          Rainstick, based in Cairns, treats seeds with carefully tuned electric fields to help them germinate and establish. There is no chemistry and no genetic modification, and the treatment uses so little power it could run off a small solar setup. Bioelectricity has been a long-running interest of mine, so I wanted to set down why my view changed, what I think the business really is, and what would prove me wrong.
        </p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 py-5" style={{ borderTop: '1px solid var(--v2-rule)', borderBottom: '1px solid var(--v2-rule)' }}>
          <Fact label="Stage" value="Pre-Series A" />
          <Fact label="Based" value="Cairns, QLD" />
          <Fact label="Core market" value="Mine rehab" />
          <Fact label="Position" value="Starter" />
        </div>

        <article className="mt-12 space-y-8 text-[16px] leading-[1.8]" style={{ color: 'var(--v2-ink-2)' }}>
          <section>
            <h2 className="v2-serif text-[27px] mb-3" style={{ color: 'var(--v2-ink)' }}>Why I passed the first time</h2>
            <p>
              Earlier this year I looked at Rainstick as an agtech company selling treated seed to farmers, and three things held me back.
            </p>
            <p className="mt-4">
              The first was the moat. Treating a seed with an electric field is a process, not a product. A treated seed looks exactly like an untreated one, and process patents are among the weakest forms of protection in agriculture. If the effect was real in canola, I could not see what would stop a large seed company from running its own trials.
            </p>
            <p className="mt-4">
              The second was that the company was measuring inputs and outcomes, such as germination, vigour and biomass, but not what was happening inside the plant in between. That meant slow, empirical iteration rather than a platform.
            </p>
            <p className="mt-4">
              The third was the team’s staying power. Some of that has since played out: one of the two co-founders, the original technologist, is stepping back.
            </p>
          </section>

          <section>
            <h2 className="v2-serif text-[27px] mb-3" style={{ color: 'var(--v2-ink)' }}>The problem Rainstick is really solving</h2>
            <p>
              Mining companies have to return land to its natural state once a mine closes. In the Pilbara that is very hard. The soil is degraded, the climate is brutal, and the native species used for rehabilitation, spinifex in particular, have never been bred for performance. Some germinate so poorly that land has to be heavily over-seeded and replanted over several years, so rehabilitation keeps falling behind new disturbance. That is not really an agronomy problem. It is a balance-sheet and regulatory one, and it is getting bigger.
            </p>
            <p className="mt-4">
              Rainstick came into Rio Tinto through the <a href="https://foundersfactory.com/articles/mining-tech-press-release/" target="_blank" rel="noreferrer" style={linkStyle}>Founders Factory Mining Tech Accelerator</a> in 2025, with Rio Tinto Ventures investing alongside. It is now in the <a href="https://im-mining.com/2026/10/05/fifth-cohort-of-start-ups-join-founders-factorys-mining-tech-accelerator-with-rio-tinto/" target="_blank" rel="noreferrer" style={linkStyle}>second phase of a multi-year commercial pilot</a> with Rio, working on spinifex and other native species. Rio’s iron ore chief executive has <a href="https://www.investmets.com/rio-tinto-looks-for-more-lightning-in-a-bottle/" target="_blank" rel="noreferrer" style={linkStyle}>pointed to it publicly</a> as one of the stand-out stories from that program.
            </p>
            <p className="mt-4">
              Three things make this market defensible in a way canola never was. The science is strongest here: electrical seed treatment has been studied for more than sixty years, and while results for most crops have been inconsistent, the most reliable effects have always been on hard-coated, dormant seed (<a href="https://trace.tennessee.edu/utk_gradthes/8693" target="_blank" rel="noreferrer" style={linkStyle}>a 1961 thesis</a> was already saying so). Native Australian species sit right in that sweet spot. Nobody else is working on it, because the big seed companies have no interest in spinifex and the plasma seed-treatment start-ups are focused on vegetables. And the customer is motivated, because rehabilitation is a legal obligation with very large closure provisions attached.
            </p>
          </section>

          <section>
            <h2 className="v2-serif text-[27px] mb-3" style={{ color: 'var(--v2-ink)' }}>The bull case</h2>
            <p>
              If Rainstick can show in the field what it has shown in the lab, Rio becomes an ongoing customer, and every other Pilbara operator faces exactly the same problem. A company that did nothing but native restoration, at high margins, could be a very valuable business on its own.
            </p>
            <p className="mt-4">
              Beyond that sit three options. Leafy greens and horticulture are a faster place to prove yield gains, since indoor growers sell by weight and harvest in weeks, and Rainstick has <a href="https://www.agnavigator.com/Article/2025/08/13/rainstick-gears-up-next-phase-of-trials-to-convince-industry-of-ag-bioelectricity-potential/" target="_blank" rel="noreferrer" style={linkStyle}>reported trials</a> across canola, bok choy and tomatoes. Carbon and nature markets open up if native species can be reliably established on degraded land. And the company is now collecting gene-expression data on treated seeds, with the ambition of a model that predicts the right treatment for a given species and trait. If that ever works, Rainstick stops being a seed-treatment company and becomes something closer to a new class of agricultural input. That is the long-dated, high-variance part of the story, and it is also why I find it so interesting.
            </p>
          </section>

          <section>
            <h2 className="v2-serif text-[27px] mb-3" style={{ color: 'var(--v2-ink)' }}>What worries me</h2>
            <p>
              The founding team has changed, and there is no CTO yet. The company has built a small technical team, but bringing in a strong technical leader is the most important hire it will make.
            </p>
            <p className="mt-4">
              Rio is still a pilot. Whether it moves from lab and small field trials to a scaled program, and then to a commercial contract, is the single biggest swing factor. Until then this is a promising pilot, not a revenue line.
            </p>
            <p className="mt-4">
              Leafy greens is contested. Plasma seed-treatment companies such as Zayndu and <a href="https://agfundernews.com/seed-treatment-without-compromise-cold-plasma-is-ready-for-prime-time-says-clean-crop-technologies" target="_blank" rel="noreferrer" style={linkStyle}>Clean Crop Technologies</a> are already selling into vegetables and vertical farming. I treat that market as upside, not the core case.
            </p>
            <p className="mt-4">
              Patents alone are a thin moat given decades of prior art. The durable protection is the know-how, the hardware and the dataset, which makes keeping the technical team together matter a great deal. And the AI is still a plan: the data is being gathered, but not yet at a scale that supports a meaningful model.
            </p>
          </section>

          <section>
            <h2 className="v2-serif text-[27px] mb-3" style={{ color: 'var(--v2-ink)' }}>What would change my mind</h2>
            <p>
              <strong style={{ color: 'var(--v2-ink)' }}>Bullish:</strong> Rio commits to a scaled field program and then a commercial contract; a second Pilbara miner starts a pilot; a strong technical leader joins; and the company correctly predicts a working treatment for a species it has never tested, in a blind trial.
            </p>
            <p className="mt-4">
              <strong style={{ color: 'var(--v2-ink)' }}>Bearish:</strong> field results in the Pilbara fail to match the lab, Rio does not move past the current pilot, or key members of the technical team leave.
            </p>
          </section>

          <section>
            <h2 className="v2-serif text-[27px] mb-3" style={{ color: 'var(--v2-ink)' }}>View</h2>
            <p>
              <strong style={{ color: 'var(--v2-ink)' }}>Starter position.</strong> I came close to passing a second time because I am not sure this has a clear path to becoming a billion-dollar company. In the end I realised it does not need one. At the price I came in at, a solid outcome in mine rehabilitation alone would be a very good result, and everything beyond that is optionality on a genuinely new way of working with biology. I will revisit this when the Rio field decision is known.
            </p>
          </section>

          <p className="pt-5 text-[13px] leading-[1.6]" style={{ color: 'var(--v2-ink-4)', borderTop: '1px solid var(--v2-rule)' }}>
            I hold a position in Rainstick. Company facts are drawn from public sources linked above. This memo is an opinion, not investment advice.
          </p>
        </article>
        <footer className="mt-14 pt-5 v2-mono text-[10px] tracking-[0.12em] uppercase" style={{ color: 'var(--v2-ink-4)', borderTop: '1px solid var(--v2-rule)' }}>
          Cable Capital · December 2026
        </footer>
      </main>
    </V2Shell>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="v2-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--v2-ink-4)' }}>{label}</div>
      <div className="mt-1 v2-serif text-[20px]" style={{ color: 'var(--v2-ink)' }}>{value}</div>
    </div>
  )
}
