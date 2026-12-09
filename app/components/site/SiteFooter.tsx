import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-closing">
      <div className="site-closing-grid">
        <div>
          <p className="site-small-label">WORKING THROUGH AN INVESTMENT OR A STRUCTURAL PROBLEM?</p>
          <a className="site-hello" href="mailto:chris@cable.capital">
            Send it <em>over.</em>
            <span aria-hidden>↗</span>
          </a>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/advisory">Advisory ↗</Link>
          <Link href="/writing">Writing ↗</Link>
          <Link href="/investments">Investments ↗</Link>
          <Link href="/barbell">The barbell manifesto ↗</Link>
          <Link href="/about">About Chris ↗</Link>
        </nav>
      </div>
      <p className="site-disclaimer">
        General information only. Nothing on this site is financial product advice or an offer of
        securities. I may hold positions in assets or funds discussed. Advisory services are
        provided by CPC Consulting LLC.
      </p>
      <div className="site-colophon">
        <span>© {new Date().getFullYear()} Chris Cable / Cable Capital</span>
        <div>
          <a href="https://x.com/cablechris" target="_blank" rel="noopener noreferrer">X / Twitter ↗</a>
          <a href="/feed.xml">RSS ↗</a>
          <Link href="/#top">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
