import { createFileRoute } from '@tanstack/react-router'

import { allPosts } from 'content-collections'

import BlogPosts, { type FaqItem } from '@/components/blog-posts'
import { ORGANIZATION_SCHEMA, SITE_NAME, SITE_URL } from '@/lib/site'

const FAQ: FaqItem[] = [
  {
    q: 'How much do Hawaii firefighters make?',
    a: "Hawaii firefighters are paid under the BU-11 bargaining unit on a step schedule that is one of the longest in the country, taking far more years to reach top pay than most mainland departments. On the state's July 1, 2026 BU-11 salary schedule, the recruit range (SR-15) pays $67,752 a year and the first step of SR-17, the range this site's pay articles use for a base-rank firefighter, pays $73,272. Recent contract outcomes added smaller across-the-board raises than police received. The March 2026 arbitration award, which Honolulu approved in May 2026, has no step line in its cost items. Kauai adopted a settlement in October 2026 that continues step movement through June 30, 2029. Maui County's Council approved a settlement of the labor board cases in August 2026, and its terms are not stated in the minutes we read. Honolulu's Council approved the award's 3, 3, 2.5 and 2.5 percent on May 13, 2026 (Resolution 26-83 CD1), and the Honolulu Fire Commission's August 19, 2026 minutes record the department describing 3, 3, 4 and 4 percent with step increases; as of November 12, 2026 we found no Council approval of those higher figures, and no record of a settlement for Hawaii County or the State. The articles on this site break down the figures from official records.",
  },
  {
    q: 'Why are Maui firefighters considered underpaid?',
    a: "In 2025 Maui County's consultant, MGT, delivered a compensation study for county directors and deputy directors. It cited Maui's high cost of living and the need to recruit and retain staff, and the county's Salary Commission raised officials' pay using it. Firefighters were not part of that study. Their pay is set separately, through the BU-11 contract and arbitration. The same cost-of-living arguments apply to them, which is the gap this site's articles examine.",
  },
  {
    q: 'What is the FLSA Section 7(k) exemption for firefighters?',
    a: 'Section 7(k) of the federal Fair Labor Standards Act lets public employers use a work period of 7 to 28 days when calculating firefighter overtime. In practice an employer can require up to 212 hours in a 28-day cycle, about 53 hours per week, before any overtime is owed, with the threshold scaled down for shorter periods. The Hawaii firefighter agreement for 2021 to 2025 uses a nine-day work period with overtime after 68 hours, the federal maximum for nine days. The exemption is optional: the employer chooses to apply it. For Hawaii firefighters this means many hours of work that would be overtime in almost any other job are paid at straight time.',
  },
  {
    q: 'How does Hawaii firefighter pay compare to police?',
    a: "Both firefighters and police are sworn public safety employees of the same Hawaii county and state governments, working under the same state labor law. In recent bargaining, police won 5 percent across-the-board raises each year from 2025 to 2028, about 21.6 percent compounded, plus step increases, which Hawaii Public Radio called the largest police raises in nearly two decades. The firefighter arbitration award was 3, 3, 2.5 and 2.5 percent, about 11.5 percent compounded, with no step line in its cost items; Honolulu approved it in May 2026. Kauai's adopted settlement (October 2026) adds 1.5 percent in 2027 and 2028, for 3, 3, 4 and 4 percent, about 14.75 percent compounded, and continues steps through June 30, 2029. Each is below the police raise.",
  },
  {
    q: 'What is HFFA Local 1463?',
    a: 'HFFA Local 1463 is the Hawaii Fire Fighters Association, the union that represents Hawaii firefighters, as Local 1463 of the International Association of Fire Fighters (IAFF). It has local divisions, such as the Maui Division. This site is an independent community education project and is not operated by, funded by, or speaking on behalf of HFFA, IAFF, or any government employer.',
  },
  {
    q: 'How many firefighters are on a fire crew, and why does it matter?',
    a: 'NFPA 1710 (2020 edition), a national consensus standard rather than a law, sets four on-duty firefighters as the minimum for an engine or ladder company, and five or six in higher-risk areas. In federal experiments (NIST, 2010), four-person crews finished fireground tasks faster than two- or three-person crews, and five-person crews got water on the fire faster still, which affects how quickly residents can be rescued. NFPA has since combined 1710 into a consolidated standard, NFPA 1750 (2026), and we have not compared 1750\u2019s staffing text. Our crew-size article lays out the studies, including the older injury studies NIST reviews, and the numbers behind them.',
  },
]

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        title:
          'Hawaii Firefighter Pay Facts | Independent Community Education',
      },
      {
        name: 'description',
        content:
          'Independent fact-based reporting on Hawaii firefighter pay, overtime, and labor rights. Plain-language data drawn from official public records.',
      },
      {
        name: 'keywords',
        content:
          'Hawaii firefighters, Hawaii firefighter pay, public safety Hawaii, firefighter overtime Hawaii, HFFA, Maui firefighters, Hawaii labor',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/` },
      {
        property: 'og:title',
        content: `${SITE_NAME} | Firefighter Pay & Labor Facts`,
      },
      {
        property: 'og:description',
        content:
          'Independent community education on Hawaii firefighter pay, overtime, and labor rights. Plain-language facts drawn from official public records.',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: `${SITE_NAME} | Firefighter Pay & Labor Facts`,
      },
      {
        name: 'twitter:description',
        content:
          'Independent community education on Hawaii firefighter pay, overtime, and labor rights. Plain-language facts drawn from official public records.',
      },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: SITE_NAME,
              // Fallbacks for Google's site-name picker. The run-together
              // SITE_NAME appears nowhere in the <title>, which is one of the
              // on-page sources it cross-checks, so give it the spaced form and
              // the bare domain (lowercase, as Google's docs specify).
              alternateName: ['Public Safety Facts Hawaii', 'publicsafetyfactshawaii.org'],
              description:
                'Independent community education on Hawaii firefighter pay, labor rights, and public safety.',
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
            ORGANIZATION_SCHEMA,
          ],
        },
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  }),
  component: App,
})

function App() {
  return (
    <BlogPosts
      title="PublicSafetyFactsHawaii"
      posts={allPosts}
      showFeatured
      faq={FAQ}
    />
  )
}
