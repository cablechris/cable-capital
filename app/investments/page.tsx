import Image from 'next/image'
import Link from 'next/link'
import V2Shell from '../v2/V2Shell'

export const metadata = {
  title: 'Investments',
  description: 'How I invest around technological shifts through specialist funds and high-conviction direct investments, alongside a selected investment record.',
}

type LogoItem = { name: string; href?: string; src?: string; alt?: string; note?: string }

const selectedRecord = [
  { year: '2013', name: 'Bitcoin', role: 'Initial investment' },
  { year: '2015', name: 'Numerai', role: 'Backed at inception' },
  { year: '2016', name: 'Polychain Capital', role: 'Backed at inception' },
  { year: '2017', name: '1kx', role: 'Backed at inception' },
  { year: '2020', name: 'Flamingo DAO', role: 'Helped establish' },
  { year: '2022', name: 'Bankless Ventures', role: 'Backed at inception' },
]

const logos: { funds: LogoItem[]; companies: LogoItem[] } = {
  funds: [
    { href: 'https://numer.ai/', src: '/assets/logos/numerai.png', alt: 'Numerai logo', name: 'Numerai' },
    { href: 'https://polychain.capital/', src: '/assets/logos/Polychain.png', alt: 'Polychain Capital logo', name: 'Polychain' },
    { href: 'https://1kx.capital/', name: '1kx' },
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
            Funds I backed at inception, a DAO I helped establish, and private company positions.
          </p>
        </div>

        <section className="mb-16" aria-labelledby="selected-record-heading">
          <div
            id="selected-record-heading"
            className="v2-mono text-[11px] tracking-[0.22em] uppercase mb-6"
            style={{ color: 'var(--v2-ink-4)' }}
          >
            Selected record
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
                <span className="col-start-2 md:col-start-3 text-[14px]" style={{ color: 'var(--v2-ink-3)' }}>
                  {item.role}
                </span>
              </div>
            ))}
          </div>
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
