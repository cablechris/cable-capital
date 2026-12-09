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

type RecordEntry = { year: string; name: string; role: string; story: string };

const record: RecordEntry[] = [
  {
    year: "2013",
    name: "Bitcoin",
    role: "First purchase",
    story: "You couldn\u2019t just buy it back then. I paid cash into a stranger\u2019s bank account and waited for him to send me coins he\u2019d mined. Later I moved them to Mt Gox and sold before it collapsed, which was luck more than anything.",
  },
  {
    year: "2015",
    name: "Numerai",
    role: "Seeded",
    story: "I was hooked the moment I heard Richard Craib\u2019s idea: a hedge fund run on predictions from thousands of anonymous data scientists. It sounded like science fiction, and Richard was clearly brilliant.",
  },
  {
    year: "2016",
    name: "Polychain Capital",
    role: "Seeded",
    story: "Olaf Carlson-Wee, Coinbase\u2019s first employee, was leaving to start a fund just for crypto. I read his undergrad thesis on bitcoin, spoke with him and wrote one of his first cheques, which was a big amount for me at the time. Polychain managed over $5bn in 2025.",
  },
  {
    year: "2019",
    name: "Ox Partners",
    role: "Seeded",
    story: "A market-neutral DeFi fund, back when DeFi was still mostly an experiment.",
  },
  {
    year: "2020",
    name: "Flamingo DAO",
    role: "Helped establish",
    story: "I\u2019d been fascinated by how DAOs could govern themselves, so when I heard an NFT DAO was forming I jumped in to help organise it, and brought in Union Square Ventures, Thrive and Polychain as members.",
  },
  {
    year: "2022",
    name: "Bankless Ventures",
    role: "Seeded",
    story: "I\u2019d got to know the Bankless team and knew Ben from an earlier venture. With the podcast behind them, I figured they\u2019d see great deals early.",
  },
  {
    year: "2024",
    name: "Pluralis",
    role: "Seeded",
    story: "When I met Alexander Long, Pluralis was a single white paper about training AI models across lots of computers at once. I loved the idea and wrote a cheque.",
  },
];

const services = [
  {
    title: "Thinking about a new manager or a private AI deal?",
    description:
      "I\u2019ll dig into the people and the terms, tell you honestly what I\u2019d do, and if you go ahead, help you get it done.",
  },
  {
    title: "Got something stuck?",
    description:
      "A token that doesn\u2019t line up with the equity, a messy cap table or an illiquid position. Most recently I scoped a restructuring for a large crypto infrastructure protocol.",
  },
];

export default function OceanHome() {
  return (
    <main id="top" className={`cable-home ${homeFontVars}`}>
      <a className="skip-link" href="#record">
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
            My first bitcoin came from a stranger I&rsquo;d met online. I handed over cash at a bank
            and hoped the coins would turn up (they did). I&rsquo;ve been backing new ideas early
            ever since, and these days I also help a few family offices and funds do the same.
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

      <section className="home-section content-width" id="record" aria-labelledby="record-heading">
        <div className="section-heading">
          <h2 id="record-heading" className="eyebrow">
            01 / THE RECORD
          </h2>
          <Link className="text-link" href="/investments">
            All investments <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <p className="record-lead">A few of the things I&rsquo;ve backed, and why.</p>
        <ol className="record-list">
          {record.map((r) => (
            <li className="record-row" key={r.name}>
              <span className="record-year">{r.year}</span>
              <div className="record-name">
                <h3>{r.name}</h3>
                <p className="record-role">{r.role}</p>
              </div>
              <p className="record-then">{r.story}</p>
            </li>
          ))}
        </ol>
        <p className="record-also">
          I&rsquo;ve also backed Prime Intellect, Prometheus, Apptronik, Figure, Varda and Aalo
          Atomics.
        </p>
        <div className="record-passes">
          <h3>And a couple I passed on</h3>
          <p>
            I passed on FTX twice because I never felt comfortable with its ties to Alameda. I also
            passed on Anthropic at $350bn, which I still think about. I write up the deals I pass on
            too.{" "}
            <Link className="text-link" href="/writing">
              Read the memos <span aria-hidden="true">↗</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="home-section content-width" id="help" aria-labelledby="help-heading">
        <div className="section-heading">
          <h2 id="help-heading" className="eyebrow">
            02 / HOW I CAN HELP
          </h2>
          <Link className="text-link" href="/advisory">
            Advisory <span aria-hidden="true">↗</span>
          </Link>
        </div>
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
