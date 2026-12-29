// Presentation metadata keyed by slug: a plain-language topic (used for the
// filter tabs + card chip) and a headline stat rendered on the card/hero media
// panel, standing in for the photography a data-journalism site doesn't have.
// Shared by the home listing (blog-posts.tsx) and the article header
// (posts.$slug.tsx) so both read from one source of truth.
export type PostMeta = {
  topic: string
  stat: string
  statLabel: string
  photo?: string
  /** alt text for the photo in the article header (cards leave it decorative) */
  alt?: string
}

export const POST_META: Record<string, PostMeta> = {
  'hawaii_s_two-tier_public_safety_system': {
    topic: 'Pay Equity',
    stat: '21.55%',
    statLabel: "police's compounded across-the-board raise, 2025 to 2028, vs. about 11.5% in the March 2026 firefighter award and about 14.75% in the settlement terms Honolulu and Kauai approved",
    photo: 'pay-equity.jpg',
    alt: 'A U.S. Navy firefighter in a helmet and air mask holds a radio in front of fire Engine 108',
  },
  recognition_without_compensation_is_just_words: {
    topic: 'Recognition',
    stat: 'Both',
    statLabel: 'firefighters are asking for recognition and a contract',
    photo: 'recognition.jpg',
    alt: 'Coast Guard crew members lean over a ship rail to hand gear down to a rescue boat crew at sea',
  },
  hawaii_firefighter_recruitment_collapse: {
    topic: 'Recruitment',
    stat: '−59%',
    statLabel: 'Maui firefighter applications, 2017 to 2025 (1,041 to 424)',
    photo: 'recruitment-dark.jpg',
    alt: 'On a balcony, a firefighter in a silver suit crouches at the rail as a hose stream hits a burning doorway, while another in dark turnout gear and breathing apparatus stands behind',
  },
  the_family_behind_the_firefighter_badge: {
    topic: 'Recognition',
    stat: '1 in 3',
    statLabel: 'days a firefighter spends away from home',
    photo: 'firefighter-family.jpg',
    alt: 'A smiling firefighter kneels in a fire station to hand a teddy bear to a young girl',
  },
  the_federal_exemption_that_costs_hawaii_firefighters_millions: {
    topic: 'Overtime Law',
    stat: '53 hrs',
    statLabel: 'a week before overtime is owed',
    photo: 'overtime.jpg',
    alt: 'A wildland firefighter in a yellow shirt and hard hat pulls a hose line through burned brush',
  },
  maui_county_paid_for_a_study_that_made_the_case_for_firefighter_raises_then_gave_the_raises_only_to_management:
    {
      topic: 'Governance',
      stat: '1.3×',
      statLabel: "Maui's cost of living vs. the U.S. average, as cited in the county's own pay study for officials",
      photo: 'governance.jpg',
      alt: 'A burned-out two-story building behind a large banyan tree after a wildfire',
    },
  maui_fire_commission_was_told_firefighters_do_fairly_well: {
    topic: 'Governance',
    stat: '<40th',
    statLabel: 'where a union representative told the commission Maui firefighter pay ranks after cost of living (May 2026 testimony)',
    photo: 'commission.jpg',
    alt: 'Coast Guard crew members lean over a ship rail to hand gear down to a rescue boat crew at sea',
  },
  maui_firefighter_vacancies_county_roster: {
    topic: 'Staffing',
    stat: '10',
    statLabel: "line vacancies named on the county's own May 2026 roster",
    photo: 'vacancies.jpg',
    alt: 'Firefighters in air packs advance a hose line up a ramp into a burning structure at night',
  },
  cost_of_living_gap_hawaii_firefighter_pay: {
    topic: 'Cost of Living',
    stat: '~4.4×',
    statLabel: "a post-probation Firefighter I's salary: the income needed to qualify for a loan (principal and interest only) on Maui's median single-family home",
    photo: 'cost-of-living.jpg',
    alt: 'Two firefighters in training walk a charged hose line with a nozzle',
  },
  why_5_person_fire_crews_are_the_standard: {
    topic: 'Staffing',
    stat: '5',
    statLabel: 'firefighters on a crew: where NIST measured water on the fire fastest in a house',
    photo: 'staffing.jpg',
    alt: 'Firefighters in air packs advance a hose line up a ramp into a burning structure at night',
  },
  behind_every_siren: {
    topic: 'Recognition',
    stat: '$47K',
    statLabel: 'where an account clerk (Maui County pay grade SR-13) starts, before Hawaii\'s cost of living',
    photo: 'behind-every-siren.jpg',
    alt: 'A dispatcher in a headset works a bank of screens in a National Park Service emergency dispatch center',
  },
  the_slowest_firefighter_step_ladder_in_the_nation: {
    topic: 'Pay Equity',
    stat: '28 yrs',
    statLabel: 'to reach top pay, the longest of 37 U.S. departments',
    photo: 'slowest-step-ladder.jpg',
    alt: 'A firefighter in silhouette sprays a stream of water into a wall of flame',
  },
  the_third_tier_hawaii_ocean_safety_pay: {
    topic: 'Ocean Safety',
    stat: '33 yrs',
    statLabel: 'for a lifeguard to reach the top of the pay scale',
    photo: 'ocean-safety-tower.jpg',
    alt: 'A Kailua Beach lifeguard tower at dusk with a sign reading No Lifeguard On Duty, Call 911',
  },
  ocean_safety_2026_award_vs_honolulu_inflation: {
    topic: 'Ocean Safety',
    stat: '11.12%',
    statLabel: 'raise across four years, against 5.2% Honolulu inflation in the twelve months to September 2026',
    photo: 'ocean-safety-waikiki.jpg',
    alt: 'A lifeguard watches the water from a tower under palm trees at Waikiki Beach',
  },
  hawaii_deputy_sheriff_docare_contract_unit_14: {
    topic: 'State Law Enforcement',
    stat: '21 mos',
    statLabel: 'at impasse as of Nov. 2026, with no arbitration award on the public record',
    photo: 'state-law-enforcement-patrol.jpg',
    alt: 'A police patrol boat speeds across open ocean',
  },
  haiku_fire_station_east_maui_coverage_gap: {
    topic: 'Staffing',
    stat: '2007',
    statLabel: 'the year the county bought the Haʻikū land; no station built as of Nov. 2026',
    photo: 'haiku-road.jpg',
    alt: 'Aerial view of a winding two-lane road through dense green forest',
  },
  where_the_system_fails: {
    topic: 'Governance',
    stat: '15',
    statLabel: "public bargaining units in Hawaii whose pay is bargained, while officials' pay follows a commissioned study",
    photo: 'capitol.jpg',
    alt: 'The Hawaii State Capitol in Honolulu, framed by palm trees under a cloudy sky',
  },
  hawaii_firefighter_overtime_68_hour_ceiling: {
    topic: 'Overtime Law',
    stat: '68',
    statLabel: 'hours before overtime, the exact federal maximum for a nine-day work period',
    photo: 'dusk-shift.jpg',
    alt: 'Two Marine Corps firefighters in proximity suits, silhouetted against the sky at dusk',
  },
  honolulu_firefighter_recruitment_pipeline: {
    topic: 'Recruitment',
    stat: '3',
    statLabel: 'days the Honolulu recruit application was open in June 2026; about 2,400 applied, per Fire Commission minutes',
    photo: 'honolulu-recruitment.jpg',
    alt: 'On a balcony, a firefighter in a silver suit crouches at the rail as a hose stream hits a burning doorway, while another in dark turnout gear and breathing apparatus stands behind',
  },
  police_and_fire_contracts_line_by_line: {
    topic: 'Pay Equity',
    stat: '$13,836',
    statLabel: 'difference in first-step base pay between a Hawaii police officer and a firefighter, July 2026',
    photo: 'dusk-shift.jpg',
    alt: 'Two Marine Corps firefighters in proximity suits, silhouetted against the sky at dusk',
  },
}

export function getPostMeta(slug: string): PostMeta | undefined {
  return POST_META[slug]
}
