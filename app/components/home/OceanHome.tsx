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

type RecordEntry = {
  year: string;
  name: string;
  role: string;
  then: string;
  now?: string;
};

const record: RecordEntry[] = [
  {
    year: "2013",
    name: "Bitcoin",
    role: "Bought person to person",
    then: "There was no easy way to buy it, so I deposited cash at a bank for someone I\u2019d met online and trusted him to send me coins he\u2019d mined. I moved them to Mt Gox and, more by luck than judgement, sold before it collapsed.",
    now: "Roughly 30x within a year",
  },
  {
    year: "2015",
    name: "Numerai",
    role: "Early backer",
    then: "Richard Craib was running a market-neutral hedge fund on crowdsourced machine learning. It felt like science fiction, and it was about a decade ahead of both AI and decentralised coordination.",
  },
  {
    year: "2016",
    name: "Polychain Capital",
    role: "One of the first cheques",
    then: "Olaf Carlson-Wee, Coinbase\u2019s first employee, was leaving to start a fund just for digital assets, at a time when holding them safely was genuinely hard. I read his undergraduate thesis on bitcoin and wrote one of his first cheques. It was a huge amount for me then.",
    now: "Over $5bn under management by 2025",
  },
  {
    year: "2019",
    name: "Ox Partners",
    role: "Backed at inception",
    then: "A market-neutral DeFi fund, started when decentralised finance was still mostly an experiment.",
  },
  {
    year: "2020",
    name: "Flamingo DAO",
    role: "Helped establish",
    then: "When I heard an NFT DAO was forming, I helped coordinate it and brought in Union Square Ventures, Thrive and Polychain as members.",
  },
  {
    year: "2022",
    name: "Bankless Ventures",
    role: "Backed at inception",
    then: "I knew the Bankless team well and one of the partners from an earlier venture. The podcast gave them a view of new projects few funds could match.",
  },
  {
    year: "2024",
    name: "Pluralis",
    role: "One of the first cheques",
    then: "Alexander Long had a single white paper on training AI models across decentralised networks, and the research pedigree from Amazon to attempt it.",
    now: "Seed round co-led by USV and CoinFund",
  },
];

const passes = [
  {
    name: "FTX, twice",
    note: "I couldn\u2019t get comfortable with how closely it sat alongside Alameda.",
  },
  {
    name: "Anthropic, at $350bn",
    note: "A real miss, and one I think about.",
  },
];

const services = [
  {
    title: "You\u2019re weighing a new manager or a private AI deal",
    description:
      "I dig into the people and the terms, tell you plainly what I\u2019d do, and if you go ahead, stay with it through to signed documents.",
  },
  {
    title: "Something is stuck",
    description:
      "A token that doesn\u2019t line up with the equity, a stranded cap table or an illiquid book. Most recently I scoped a restructuring for a large crypto infrastructure protocol.",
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
            I&rsquo;ve spent a decade
            <br />
            getting in <em>early.</em>
          </h1>
          <p className="hero-intro">
            My first bitcoin came from a stranger online, paid for with cash over a bank counter.
            Since then I&rsquo;ve written early cheques into Polychain, Numerai and Pluralis, among
            others. These days I also help a small number of family offices and funds do the same,
            from the first call to signed documents.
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
        <p className="record-lead">When I committed, and what I saw at the time.</p>
        <ol className="record-list">
          {record.map((r) => (
            <li className="record-row" key={r.name}>
              <span className="record-year">{r.year}</span>
              <div className="record-name">
                <h3>{r.name}</h3>
                <p className="record-role">{r.role}</p>
              </div>
              <p className="record-then">{r.then}</p>
              <p className="record-now">{r.now ?? ""}</p>
            </li>
          ))}
        </ol>
        <p className="record-also">
          Also early in Prime Intellect, Prometheus, Apptronik, Figure, Varda and Aalo Atomics.
        </p>
      </section>

      <section className="home-section content-width" id="passes" aria-labelledby="passes-heading">
        <div className="split">
          <h2 id="passes-heading" className="eyebrow">
            02 / WHAT I PASSED ON
          </h2>
          <div>
            <ul className="pass-list">
              {passes.map((p) => (
                <li key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.note}</p>
                </li>
              ))}
            </ul>
            <p className="pass-footnote">
              I write up the deals I pass on as carefully as the ones I back.{" "}
              <Link className="text-link" href="/writing">
                Read the memos <span aria-hidden="true">↗</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="home-section content-width" id="help" aria-labelledby="help-heading">
        <div className="section-heading">
          <h2 id="help-heading" className="eyebrow">
            03 / HOW I CAN HELP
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
            04 / RECENT WRITING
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
            05 / A LITTLE CONTEXT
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
