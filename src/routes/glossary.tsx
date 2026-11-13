import { createFileRoute, Link } from '@tanstack/react-router'

import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const TERMS: { term: string; def: string }[] = [
  {
    term: 'BU-11',
    def: 'The bargaining unit for firefighters in Hawaii, represented by the HFFA. When you see a "BU-11 contract," that is the firefighters’ union agreement.',
  },
  {
    term: 'BU-12',
    def: 'The bargaining unit for police officers in Hawaii, represented by SHOPO. It is negotiated separately from the firefighters’ contract.',
  },
  {
    term: 'HFFA',
    def: 'Hawaii Fire Fighters Association, the union representing Hawaii firefighters. It is Local 1463 of the International Association of Fire Fighters (IAFF) and has local divisions, such as the Maui Division.',
  },
  {
    term: 'SHOPO',
    def: 'State of Hawaii Organization of Police Officers, the union that represents police officers (BU-12).',
  },
  {
    term: 'Section 7(k) exemption',
    def: 'A federal rule (Fair Labor Standards Act section 7(k)) that lets a public fire department use a work period of 7 to 28 days and wait until a firefighter\u2019s hours pass a threshold before owing overtime: 212 hours in a 28-day period, about 53 hours a week, scaled down for shorter periods (68 hours for a nine-day period, the length the 2021 to 2025 HFFA agreement uses). It is optional; the employer chooses whether to use it.',
  },
  {
    term: 'ATB (across-the-board) raise',
    def: 'A raise that increases everyone’s base pay by the same percentage. It is separate from step raises.',
  },
  {
    term: 'Step / step advancement',
    def: 'An automatic raise tied to years of service, worth roughly 4 percent per step. A "step freeze" pauses these for a set number of years.',
  },
  {
    term: 'Interest arbitration',
    def: 'When a union and employer cannot agree on a contract, an arbitrator or arbitration panel decides the terms. In Hawaii the decision is final and binding on the issues submitted (HRS 89-11).',
  },
  {
    term: 'Kelly day / Kelly schedule',
    def: 'A Kelly day is an extra scheduled day off that some fire departments add to a rotation of 24-hour shifts to bring average weekly hours down. A "Kelly schedule" is a rotation that includes them. The 2021 to 2025 HFFA agreement does not use the term; it schedules 72 hours per nine-day work period, an average 56-hour week.',
  },
  {
    term: 'Cost item',
    def: 'The parts of a contract that cost money, such as raises. Under Hawaii law (HRS 89-10) they are subject to appropriation: the legislature or county council approves or rejects the cost items as a whole.',
  },
  {
    term: 'Percentile',
    def: 'Where a salary ranks against comparable places. The 50th percentile is the middle of the market; the 75th means paid more than three-quarters of comparable employers.',
  },
  {
    term: 'MGT study',
    def: 'The classification and compensation study the consulting firm MGT delivered to Maui County in 2025 for its directors and deputy directors. The county\u2019s Salary Commission used it to set management raises.',
  },
  {
    term: 'NFPA 1710',
    def: 'A national consensus standard from the National Fire Protection Association (not a law) for career fire departments: response times, how many firefighters arrive, and minimum crew sizes (four on duty per engine or ladder company, five or six in higher-risk areas). Often used as the benchmark for safe crew size. NFPA has since combined 1710 into a consolidated standard, NFPA 1750 (2026); the figures here are from the 2020 edition of 1710, its last stand-alone edition.',
  },
]

export const Route = createFileRoute('/glossary')({
  head: () => ({
    meta: [
      { title: `Plain-Language Glossary | ${SITE_NAME}` },
      {
        name: 'description',
        content:
          'Plain-language definitions of the terms behind Hawaii firefighter pay and staffing: BU-11, the 7(k) exemption, ATB raises, step advancement, and more.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/glossary` },
      { property: 'og:title', content: `Plain-Language Glossary | ${SITE_NAME}` },
      {
        property: 'og:description',
        content:
          'The terms behind firefighter pay and staffing, explained the way you would to a neighbor.',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: `Plain-Language Glossary | ${SITE_NAME}` },
      {
        name: 'twitter:description',
        content:
          'The terms behind firefighter pay and staffing, explained the way you would to a neighbor.',
      },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          name: 'Hawaii Firefighter Pay and Staffing Glossary',
          url: `${SITE_URL}/glossary`,
          hasDefinedTerm: TERMS.map((t) => ({
            '@type': 'DefinedTerm',
            name: t.term,
            description: t.def,
          })),
        },
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/glossary` }],
  }),
  component: GlossaryPage,
})

function GlossaryPage() {
  return (
    <>
      <SiteHeader />

      <nav className="back-nav">
        <Link to="/" className="back-link">
          &larr; Back to Home
        </Link>
      </nav>

      <header className="hero">
        <div className="kicker">Reference · PublicSafetyFactsHawaii</div>
        <h1>Plain-Language Glossary</h1>
        <p className="deck">
          The shorthand of public safety pay, explained the way you would explain
          it to a neighbor. No jargon required to follow along.
        </p>
        <div className="byline">
          PublicSafetyFactsHawaii · publicsafetyfactshawaii.org
        </div>
      </header>

      <div className="article-wrap">
        <div className="article-body">
          <dl className="glossary">
            {TERMS.map((t) => (
              <div className="glossary-item" key={t.term}>
                <dt>{t.term}</dt>
                <dd>{t.def}</dd>
              </div>
            ))}
          </dl>
          <p>
            Want to see these in context? Start with{' '}
            <Link to="/" className="disclaimer-link">
              the facts on the home page
            </Link>
            , or read{' '}
            <Link to="/how-we-source" className="disclaimer-link">
              how we source this
            </Link>
            .
          </p>
        </div>
      </div>

      <SiteFooter />
    </>
  )
}
