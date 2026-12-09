import Link from "next/link";
import SiteFooter from "../site/SiteFooter";
import SiteHeader from "../site/SiteHeader";
import Ocean from "./Ocean";
import { homeFontVars } from "./fonts";
import "./ocean-home.css";

const offers = [
  {
    title: "Weighing a new fund manager or a private deal",
    body: "I help family offices assess emerging managers and private technology investments. I meet the people, work through the terms and the open risks with you, and stay involved through to signed documents. Having been one of the first LPs in Polychain, Numerai and Bankless Ventures, I know what an early manager looks like up close.",
    cta: "Send me the manager or deal you’re looking at",
    subject: "A manager or deal I'm looking at",
  },
  {
    title: "When the token and the equity pull in different directions",
    body: "I work with crypto teams on structural problems where the token, the equity and the business don’t line up. I helped Derive work through its move from Lyra, and most recently scoped a restructuring for a large crypto infrastructure protocol.",
    cta: "Tell me about the problem",
    subject: "A structural problem",
  },
];

export default function OceanHome() {
  return (
    <main id="top" className={`cable-home ${homeFontVars}`}>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <section className="hero hero-short" aria-label="Cable Capital">
        <Ocean />
        <div className="hero-shade" />
        <SiteHeader home />
        <div className="hero-copy hero-copy-v2">
          <h1 className="hero-statement">
            I like finding things
            <br />
            <em>before they&rsquo;re obvious.</em>
          </h1>
          <p className="hero-intro hero-intro-strong">
            I&rsquo;ve invested in crypto and AI since 2013, often as one of the first backers of new
            funds and companies. These days I also work hands-on with a small number of family
            offices and crypto teams.
          </p>
          <p className="hero-proof">
            One of the first LPs in Polychain, Numerai and Bankless Ventures &middot; helped
            establish Flamingo DAO
          </p>
        </div>
      </section>

      <section className="home-plain content-width" id="work" aria-label="How I can help">
        {offers.map((o) => (
          <div className="offer" key={o.title}>
            <h2>{o.title}</h2>
            <p>{o.body}</p>
            <a
              className="text-link"
              href={`mailto:chris@cable.capital?subject=${encodeURIComponent(o.subject)}`}
            >
              {o.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
        <p className="plain-note">
          Engagements run anywhere from a couple of weeks to a couple of years, as long as the work
          needs.{" "}
          <Link className="text-link" href="/advisory">
            How I work <span aria-hidden="true">↗</span>
          </Link>
        </p>
      </section>

      <section className="home-plain home-plain-last content-width" aria-label="Investing since 2013">
        <p className="plain-lead">
          My first bitcoin meant paying cash into a stranger&rsquo;s bank account and hoping the
          coins turned up. They did, and I&rsquo;ve been backing things early ever since.
        </p>
        <Link className="text-link" href="/investments">
          The full story <span aria-hidden="true">↗</span>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
