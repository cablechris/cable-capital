import Image from 'next/image'
import Link from 'next/link'
import V2Shell from '../v2/V2Shell'

export const metadata = {
  title: 'Investments',
  description: 'How I invest around technological shifts through specialist funds and high-conviction direct investments, alongside a selected investment record.',
}

type LogoItem = { name: string; href?: string; src?: string; alt?: string; note?: string }

const selectedRecord = [
  { year: '2013', name: 'Bitcoin', role: 'First purchase', story: 'Buying it meant paying cash into a stranger\u2019s bank account and waiting for him to send me coins he\u2019d mined. I later moved them to Mt Gox and sold before it collapsed, which was luck more than anything.' },
  { year: '2015', name: 'Numerai', role: 'One of the first LPs', story: 'I was hooked the moment I heard Richard Craib\u2019s idea: a hedge fund run on predictions from thousands of anonymous data scientists. It sounded like science fiction, and Richard was clearly brilliant.' },
  { year: '2016', name: 'Polychain Capital', role: 'One of the first LPs', story: 'Olaf Carlson-Wee, Coinbase\u2019s first employee, was leaving to start a fund just for crypto, at a time when holding it safely was hard. I read his undergrad thesis on bitcoin, spoke with him and made one of his first commitments, which was a big amount for me then.' },
  { year: '2019', name: 'Ox Partners', role: 'One of the first LPs', story: 'A market-neutral DeFi fund, back when DeFi was still mostly an experiment.' },
  { year: '2020', name: 'Flamingo DAO', role: 'Helped establish', story: 'I\u2019d been fascinated by how DAOs could govern themselves, so when I heard an NFT DAO was forming I helped organise it, and brought in Union Square Ventures, Thrive and Polychain as members.' },
  { year: '2022', name: 'Bankless Ventures', role: 'One of the first LPs', story: 'I\u2019d got to know the Bankless team and knew Ben from an earlier venture. With the podcast behind them, I figured they\u2019d see great deals early.' },
  { year: '2024', name: 'Pluralis', role: 'Early investor', story: 'When I met Alexander Long, Pluralis was a single white paper on training AI models across lots of computers at once. I loved the idea and invested early.' },
]

const logos: { funds: LogoItem[]; companies: LogoItem[] } = {
  funds: [
    { href: 'https://numer.ai/', src: '/assets/logos/numerai.png', alt: 'Numerai logo', name: 'Numerai' },
    { href: 'https://polychain.capital/', src: '/assets/logos/Polychain.png', alt: 'Polychain Capital logo', name: 'Polychain' },
    { href: 'https://bankless.ventures/', src: '/assets/logos/banklessventures.png', alt: 'Bankless Ventures logo', name: 'Bankless Ventures' },
    { href: 'https://ox.partners/', src: '/assets/logos/0xpartners.png', alt: 'Ox Partners logo', name: 'Ox Partners' },
    { href: 'https://flamingodao.xyz/', src: '/assets/logos/flamingo.png', alt: 'Flamingo DAO logo', name: 'Flamingo DAO' },
  ],
  // Logos to be added per-company: drop a PNG in /public/assets/logos and set
  // `src` (+ `href`). Until then each tile renders the name as a wordmark.
  companies: [
    { name: 'Pluralis', href: 'https://pluralis.ai/', note: 'Decentralised AI' },
    { name: 'Prime Intellect', href: 'https://www.primeintellect.ai/', note: 'Decentralised AI' },
    { name: 'Prometheus', note: 'Jeff Bezos’s physical AI company' },
    { name: 'Apptronik', href: 'https://apptronik.com/', note: 'Humanoid robotics' },
    { name: 'Figure', href: 'https://www.figure.ai/', note: 'Humanoid robotics' },
    { name: 'Varda', href: 'https://www.varda.com/', note: 'Space manufacturing' },
    { name: 'Aalo Atomics', href: 'https://aalo.com/', note: 'Nuclear power' },
    { name: 'General Tensor', href: 'https://www.generaltensor.io/' },
    { name: 'Innerworks', href: 'https://innerworks.me/' },
    { name: 'Sourceful', href: 'https://srcful.io/' },
  ],
}

function Tile({ item }: { item: LogoItem }) {
  const cls = 'investment-tile group'
  const style = { background: 'var(--v2-ivory-dim)', border: '1px solid var(--v2-rule)' } as const

  const inner = item.src ? (
    <>
      <div className="investment-logo">
        <div className="investment-logo-art">
          <Image src={item.src} alt={item.alt || item.name} fill className="object-contain" style={{ filter: 'grayscale(100%)', opacity: 0.75 }} sizes="(max-width: 767px) 140px, 260px" />
        </div>
      </div>
      <span
        className="investment-label v2-mono"
        style={{ color: 'var(--v2-ink-3)' }}
      >
        {item.name}
      </span>
    </>
  ) : (
    <span className="investment-wordmark flex flex-col items-center gap-2 px-3 text-center">
      <span
        className="v2-serif"
        style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)', letterSpacing: '-0.01em', color: 'var(--v2-ink-2)' }}
      >
        {item.name}
      </span>
      {item.note && (
        <span className="v2-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--v2-ink-3)' }}>
          {item.note}
        </span>
      )}
    </span>
  )

  return item.href ? (
    <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.name} className={cls} style={style}>
      {inner}
    </a>
  ) : (
    <div key={item.name} className={cls} style={style}>
      {inner}
    </div>
  )
}

function LogoGrid({ items }: { items: LogoItem[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
      {items.map((item) => (
        <Tile key={item.name} item={item} />
      ))}
    </div>
  )
}

export default function Investments() {
  return (
    <V2Shell>
      <div className="max-w-[1080px] mx-auto px-6 lg:px-10 pt-32 lg:pt-40 pb-28">
        {/* Page header */}
        <div className="pb-14 mb-14" style={{ borderBottom: '1px solid var(--v2-rule-strong)' }}>
          <div className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-5" style={{ color: 'var(--v2-oxblood)' }}>
            Investment approach
          </div>
          <h1
            className="v2-serif"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 4.5rem)', lineHeight: 1.0, letterSpacing: '-0.02em' }}
          >
            Investments
          </h1>
          <div className="mt-8 grid gap-5 text-[17px] leading-[1.75] max-w-[72ch]" style={{ color: 'var(--v2-ink-2)' }}>
            <p>
              I invest around technological shifts before they become institutionally obvious. I
              look for exceptional founders and specialist managers with differentiated insight,
              access or technical depth, operating in markets where new capabilities can create
              nonlinear outcomes.
            </p>
            <p>
              I use funds to access ecosystems and domain expertise, and make direct investments
              where I have stronger conviction in the team, timing and market structure. Because
              these opportunities are inherently uncertain, I accept a high individual failure
              rate in exchange for asymmetric upside, managing risk through position sizing,
              diversification and long holding periods.
            </p>
          </div>
        </div>

        <div className="mb-12 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-4 lg:mb-0 lg:col-span-3" style={{ color: 'var(--v2-oxblood)' }}>
            Selected investments
          </div>
          <p className="text-[16px] leading-[1.7] lg:col-span-9 max-w-[58ch]" style={{ color: 'var(--v2-ink-3)' }}>
            Funds where I was one of the first LPs, a DAO I helped establish, and private companies I hold directly or through SPVs.
          </p>
        </div>

        <section className="mb-16" aria-labelledby="selected-record-heading">
          <div
            id="selected-record-heading"
            className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-6"
            style={{ color: 'var(--v2-ink-4)' }}
          >
            Investing since 2013
          </div>
          <div style={{ borderTop: '1px solid var(--v2-rule)' }}>
            {selectedRecord.map((item) => (
              <div
                key={`${item.year}-${item.name}`}
                className="grid grid-cols-[4.5rem_1fr] md:grid-cols-[6rem_1fr_1fr] gap-x-4 gap-y-1 py-4 items-baseline"
                style={{ borderBottom: '1px solid var(--v2-rule)' }}
              >
                <span className="v2-mono text-[11px] tracking-[0.14em]" style={{ color: 'var(--v2-oxblood)' }}>
                  {item.year}
                </span>
                <span className="v2-serif text-[20px]" style={{ color: 'var(--v2-ink)' }}>
                  {item.name}
                </span>
                <span className="col-start-2 md:col-start-3 text-[13px] uppercase tracking-[0.08em]" style={{ color: 'var(--v2-ink-3)' }}>
                  {item.role}
                </span>
                <p className="col-start-2 md:col-span-2 text-[16px] leading-[1.7] mt-2 max-w-[70ch]" style={{ color: 'var(--v2-ink-2)' }}>
                  {item.story}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[16px] leading-[1.7] max-w-[70ch]" style={{ color: 'var(--v2-ink-2)' }}>
            I&rsquo;ve passed on plenty too, and I write those up as carefully as the ones I back.
            The one I regret most is Anthropic at $350bn.{' '}
            <Link className="about-inline-link" href="/writing">Read the memos <span aria-hidden="true">↗</span></Link>
          </p>
        </section>

        {/* Funds and DAOs */}
        <section className="mb-16">
          <div className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-6" style={{ color: 'var(--v2-ink-4)' }}>
            Funds and DAOs
          </div>
          <LogoGrid items={logos.funds} />
        </section>

        {/* Private companies */}
        <section>
          <div className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-6" style={{ color: 'var(--v2-ink-4)' }}>
            Private companies
          </div>
          <LogoGrid items={logos.companies} />
        </section>
        <Link className="about-inline-link" href="/advisory">
          Advisory <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </V2Shell>
  )
}
