import Link from "next/link";
import SiteFooter from "../site/SiteFooter";
import SiteHeader from "../site/SiteHeader";
import Ocean from "./Ocean";
import { archive } from "../../data/archive";
import { homeFontVars } from "./fonts";
import "./ocean-home.css";

// The four pieces shown on the homepage, in this order. Everything else lives at /writing.
const featuredSlugs = ["photonic-interconnect", "panthalassa", "textql", "rainstick"];

const writing = featuredSlugs
  .map((slug) => archive.find((entry) => entry.slug === slug))
  .filter((entry): entry is (typeof archive)[number] => Boolean(entry))
  .map((entry, index) => ({
    n: String(index + 1).padStart(2, "0"),
    type:
      entry.type === "Memo"
        ? "Investment memo"
        : entry.type === "Thesis"
          ? "Investment thesis"
          : entry.type,
    title: entry.title,
    description: entry.deck,
    href: entry.href,
    date: entry.date,
    displayDate: entry.displayDate,
  }));

const services = [
  {
    title: "Private markets and frontier tech",
    description:
      "For family offices and allocators evaluating specialist US managers, private AI and crypto deals, or SPV and secondary terms.",
  },
  {
    title: "Special situations and restructuring",
    description:
      "For protocols, funds and holders dealing with token-to-equity mismatches, stranded cap tables or messy illiquid books.",
  },
];

export default function OceanHome() {
  return (
    <main id="top" className={`cable-home ${homeFontVars}`}>
      <a className="skip-link" href="#help">
        Skip to content
      </a>
      <section className="hero" aria-label="Cable Capital">
        <Ocean />
        <div className="hero-shade" />
        <SiteHeader home />
        <div className="hero-copy">
          <h1>
            Cable
            <br />
            <em>Capital.</em>
          </h1>
          <p className="hero-tagline">Private investing and independent advisory.</p>
          <p className="hero-intro">
            I started in investment banking and have been investing my own capital across digital
            assets and frontier technology since 2013. Alongside my portfolio, I work with a small
            number of family offices, funds and founders on private-market research and special
            situations.
          </p>
          <div className="hero-links">
            <Link href="/advisory" className="explore-link">
              Advisory <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/writing" className="explore-link explore-link-quiet">
              Read the writing
            </Link>
          </div>
        </div>
      </section>

      <section className="about-section content-width" id="help" aria-labelledby="help-heading">
        <p className="eyebrow">01 / HOW I CAN HELP</p>
        <div className="about-body">
          <h2 id="help-heading">
            How I can <em>help.</em>
          </h2>
          <div className="help-list">
            {services.map((service) => (
              <Link className="help-item" href="/advisory" key={service.title}>
                <h3>
                  {service.title} <span aria-hidden="true">↗</span>
                </h3>
                <p>{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="about-section content-width"
        id="background"
        aria-labelledby="background-heading"
      >
        <p className="eyebrow">02 / BACKGROUND</p>
        <div className="about-body">
          <h2 id="background-heading">
            Getting there <em>early.</em>
          </h2>
          <div className="about-copy">
            <p>
              I bought my first bitcoin in 2013 while working at Diageo in Sydney. From 2015 I
              started backing specialist investment managers at inception: Numerai (2015),
              Polychain Capital (2016), 1kx (2017) and later Bankless Ventures (2022). In 2020 I
              helped establish Flamingo DAO and left corporate work to invest full time. Alongside
              funds, I hold private positions across decentralised AI (Pluralis, Prime Intellect),
              physical AI (Prometheus, Apptronik, Figure), space manufacturing (Varda) and nuclear
              power (Aalo Atomics).
            </p>
            <Link className="text-link" href="/investments">
              All investments <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="writing-section content-width"
        id="writing"
        aria-labelledby="writing-heading"
      >
        <div className="section-top">
          <p className="eyebrow">03 / RECENT WRITING</p>
        </div>
        <div className="section-heading">
          <h2 id="writing-heading">
            Recent <em>writing.</em>
          </h2>
          <Link className="text-link" href="/writing">
            All writing <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="writing-list">
          {writing.map((w) => (
            <Link prefetch={false} className="writing-row" href={w.href} key={w.n}>
              <span className="row-number">{w.n}</span>
              <div className="row-content">
                <p className="row-type">{w.type}</p>
                <h3>{w.title}</h3>
                <p className="row-description">{w.description}</p>
              </div>
              <span className="row-meta">
                <time dateTime={w.date}>{w.displayDate}</time>
              </span>
              <span className="row-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section content-width" id="about" aria-labelledby="about-heading">
        <p className="eyebrow">04 / A LITTLE CONTEXT</p>
        <div className="about-body">
          <h2 id="about-heading">
            Based in <em>Manly.</em>
          </h2>
          <div className="about-copy">
            <p>
              I&rsquo;m Chris Cable, based in Manly, Sydney. I build most of my own AI research
              tools, partly for speed and mostly because running models on real work is the
              easiest way to see what actually holds up.
            </p>
            <Link className="text-link" href="/about">
              More about me <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
