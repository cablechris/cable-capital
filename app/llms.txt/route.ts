import { archive } from '../data/archive'
import { posts } from '../data/posts'

const BASE = 'https://cable.capital'

const absoluteHref = (href: string) =>
  href.startsWith('http://') || href.startsWith('https://') ? href : `${BASE}${href}`

const clean = (value: string) =>
  value
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const archiveLine = (entry: (typeof archive)[number]) =>
  `- [${entry.title}](${absoluteHref(entry.href)}): ${entry.type}; ${entry.displayDate}. ${clean(entry.deck)}`

export async function GET() {
  const orderedArchive = [...archive].sort((a, b) => b.date.localeCompare(a.date))
  const thesesAndMemos = orderedArchive
    .filter((entry) => entry.type === 'Thesis' || entry.type === 'Memo')
    .map(archiveLine)
    .join('\n')
  const research = orderedArchive
    .filter((entry) => entry.type === 'Research')
    .map(archiveLine)
    .join('\n')
  const essays = [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(
      (post) =>
        `- [${post.title}](${BASE}/blog/${post.slug}): ${post.date}. ${clean(post.content[0])}`
    )
    .join('\n')

  const markdown = `# Cable Capital

> Cable Capital is the private investing and independent advisory practice of Chris Cable, based in Sydney. Chris has invested his own capital across digital assets and frontier technology since 2013, and works with a small number of family offices, funds and founders on private-market research and special situations.

Cable Capital contains first-person investment theses, decision memos, original research and a dated selection of investments. Memos describe Chris Cable's view at the date shown; nothing on the site is financial product advice. Chris is the author unless a page states otherwise. Advisory services are provided by CPC Consulting LLC.

## Start here

- [Advisory](${BASE}/advisory): Private markets and frontier tech (emerging manager reviews, deal and SPV terms, ongoing frontier coverage) and special situations and restructuring.
- [About Chris Cable](${BASE}/about): Background, investment approach and canonical identity page.
- [Investments](${BASE}/investments): Funds and DAOs Chris backed early, and private company positions.
- [Writing](${BASE}/writing): Investment memos, theses, original research and essays.

## Investment theses and memos

${thesesAndMemos}

## Original research

${research}

## Essays

${essays}

## Contact and updates

- [Email Chris](mailto:chris@cable.capital): Include what you are trying to decide, why it matters now and why Chris may be useful.
- [RSS feed](${BASE}/feed.xml): Updates to the public reasoning archive.

## Optional

- [The barbell philosophy](${BASE}/barbell): Chris's approach to combining a strong foundation with room for considered asymmetric risks.
- [Chris Cable on X](https://x.com/cablechris): Public profile and shorter-form observations.
`

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
