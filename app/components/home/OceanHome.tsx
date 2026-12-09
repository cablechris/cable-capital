import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../site/SiteFooter";
import SiteHeader from "../site/SiteHeader";
import Ocean from "./Ocean";
import { archive } from "../../data/archive";
import { homeFontVars } from "./fonts";
import "./ocean-home.css";

// The four pieces shown on the homepage, in this order. Everything else lives at /writing.
const featuredSlugs = ["photonic-interconnect", "panthalassa", "textql"];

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

const earlyBacker = [
  { year: "2015", name: "Numerai" },
  { year: "2016", name: "Polychain Capital" },
  { year: "2019", name: "Ox Partners" },
  { year: "2020", name: "Flamingo DAO" },
  { year: "2022", name: "Bankless Ventures" },
];

const services = [
  {
    title: "Private markets and frontier tech",
    description:
      "For family offices and allocators evaluating specialist US managers, private AI and crypto deals, or SPV and secondary terms.",
  },
  {
    title: "Special situations and restructuring",
    description:
      "For crypto teams and holders whose token, equity and business have drifted apart. I helped Derive work through its move from Lyra.",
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
        <div className="hero-copy hero-copy-v2">
          <p className="hero-kicker">CABLE CAPITAL · SYDNEY</p>
          <h1 className="hero-statement">
            I like finding things
            <br />
            <em>before they&rsquo;re obvious.</em>
          </h1>
          <p className="hero-intro">
            I&rsquo;ve invested in crypto and AI since 2013, often as one of the first backers of
            new funds and companies. These days I also work hands-on with a small number of family
            offices, funds and crypto teams on private markets and special situations.
          </p>
          <div className="hero-links">
            <Link href="/advisory" className="explore-link">
              Advisory <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/writing" className="explore-link">
              Writing <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="proof-strip content-width" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="eyebrow">
          SEEDED
        </h2>
        <ul className="proof-list">
          {earlyBacker.map((item) => (
            <li key={item.name}>
              <span className="proof-year">{item.year}</span>
              <span className="proof-name">{item.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section content-width" id="help" aria-labelledby="help-heading">
        <h2 id="help-heading" className="eyebrow">
          01 / HOW I CAN HELP
        </h2>
        <div className="help-grid">
          {services.map((service) => (
            <Link className="help-card" href="/advisory" key={service.title}>
              <h3>
                {service.title}&nbsp;<span aria-hidden="true">↗</span>
              </h3>
              <p>{service.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="home-section content-width"
        id="background"
        aria-labelledby="background-heading"
      >
        <div className="split">
          <h2 id="background-heading" className="eyebrow">
            02 / BACKGROUND
          </h2>
          <div className="about-copy">
            <p>
              I found bitcoin one evening in 2013 and was still reading forums at 3am. The idea of
              money run by an algorithm, and truly owned by the person holding it, has stayed with
              me ever since. Buying my first coins meant paying cash into a stranger&rsquo;s bank
              account and hoping they&rsquo;d turn up. They did.
            </p>
            <p>
              Since then I&rsquo;ve been one of the first LPs in a handful of new funds, helped start
              Flamingo DAO, and been through enough cycles to know what the way down feels like. One
              of my favourite trades was buying Solana at $12, after most people had given up on it,
              and watching it slowly grind back. By 2020 I was spending so much of my time investing
              that I left Diageo to do it full time.
            </p>
            <p>
              That curiosity has since spread into AI, robotics, space and nuclear, through
              companies like Pluralis, Varda and Aalo Atomics. If you&rsquo;re looking at something
              early and want someone who&rsquo;s been there a few times, I&rsquo;d be glad to help.
            </p>
            <Link className="text-link" href="/investments">
              All investments <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="home-section content-width"
        id="writing"
        aria-labelledby="writing-heading"
      >
        <div className="section-heading">
          <h2 id="writing-heading" className="eyebrow">
            03 / RECENT WRITING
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

      <section className="home-section content-width" id="about" aria-labelledby="about-heading">
        <div className="split">
          <h2 id="about-heading" className="eyebrow">
            04 / A LITTLE CONTEXT
          </h2>
          <div className="context">
            <div className="context-photo">
              <Image
                src="/images/headshot.png"
                alt="Chris Cable"
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
            <div className="about-copy">
              <p>
                I live in Manly with my family. Most mornings start with kettlebells alongside the
                kids, and the best weekends end with a line in the water off Little Manly Point.
              </p>
              <Link className="text-link" href="/about">
                More about me <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
