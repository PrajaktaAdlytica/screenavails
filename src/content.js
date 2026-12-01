export const company = {
  address: ['ul. Julianowska 72J', '05-500 Julianów', 'POLAND'],
  email: 'hello@screenavails.com',
  quoteCurrency: 'PLN',
  quoteCurrencyName: 'Polish złoty',
};

export const funding = {
  path: '/news/screenavails-gama-vc-funding',
  amount: 'US$775,000',
  investor: 'GAMA VC',
  investorUrl: 'https://gamavc.com/',
  date: '2026-01-18',
  dateLabel: '18 January 2026',
};

export const modules = [
  {
    slug: 'rights-intake',
    name: 'Rights Intake',
    headline: 'Turn an agreement archive into a reviewable rights record.',
    summary: 'Extract territory, platform, language, dates and exclusivity from executed agreements. Bring each proposed term back to its source for review.',
    icon: 'folders',
    theme: 'paper',
    action: ['Discuss a catalog migration', '/pilot?module=rights-intake'],
    points: [
      ['Build the agreement set', 'Group executed grants and linked amendments by title, date and version. Keep the source reference attached to each record.'],
      ['Verify the extracted terms', 'Check the proposed fields against the signed clause. Release approved records into the next availability check.'],
      ['Route document gaps', 'Assign missing schedules and uncertain amendment links to an operator before the record moves forward.'],
    ],
    example: [['Original grant', 'NR-GR-014'], ['Later amendment', 'NR-AM-002'], ['Review target', 'Language reservation']],
  },
  {
    slug: 'rights-availability',
    name: 'Rights Availability',
    headline: 'Know which rights your team can offer.',
    summary: 'Check a title by territory, platform, language and date. Inspect the governing clauses and record the exact scope your rights specialist approves.',
    icon: 'film-strip',
    theme: 'rose',
    action: ['Try the availability case', '/demo/workbench'],
    points: [
      ['Start with the exact offer', 'Use the title, territory, platform, language and time window your sales desk would enter.'],
      ['Compare the signed terms', 'Open the original grant and the later amendment. Follow how a French-language reservation changes the Canadian streaming offer.'],
      ['Record the released scope', 'The reviewer can approve the English-only scope or leave the case open with an evidence gap and next action.'],
    ],
    example: [['Territory', 'Canada'], ['Platform', 'SVOD'], ['Offer scope', 'English may proceed']],
  },
  {
    slug: 'rights-conflicts',
    name: 'Rights Conflicts',
    headline: 'Put a potential overlap in front of the right reviewer.',
    summary: 'Compare a proposed offer with earlier deals and reservations. Inspect the scope of the overlap and document what needs a decision.',
    icon: 'intersect',
    theme: 'ink',
    action: ['Inspect the conflict example', '/demo/workbench?source=amendment'],
    points: [
      ['Spot the affected scope', 'Identify shared dates, rights, territories and languages across the proposed offer and recorded terms.'],
      ['Open the competing sources', 'Show each related clause with its signed date and version so the reviewer can decide which term governs.'],
      ['Keep unclear cases open', 'Assign missing evidence or ambiguous precedence to the appropriate reviewer or counsel.'],
    ],
    example: [['Request', 'Canada · English and French'], ['Overlapping restriction', 'French-language SVOD'], ['Disposition', 'Reviewer confirmation']],
  },
  {
    slug: 'renewal-planner',
    name: 'Renewal Planner',
    headline: 'See which rights packages need a renewal decision.',
    summary: 'Prepare source-linked expiry and option reviews. See which packages are ready for a conversation and which still need evidence.',
    icon: 'calendar',
    theme: 'rose',
    action: ['Discuss renewal scope', '/pilot?module=renewal-planner'],
    points: [
      ['Set the review period', 'Filter upcoming expiries, territories and platforms for the packages your team owns.'],
      ['Check the governing dates', 'Inspect the original window, effective amendments and option or notice terms before handing off the package.'],
      ['Agree the next action', 'Give the rights sales lead a source-linked list of packages to review and open questions to resolve.'],
    ],
    example: [['Agreement window', 'Original term'], ['Option evidence', 'Source review required'], ['Next action', 'Confirm renewal owner']],
  },
];

export const solutions = [
  {
    slug: 'deal-desk', name: 'Deal desk', icon: 'film-strip', image: 'north-relay.webp',
    headline: 'Check what you can quote before you price it.',
    summary: 'Put the incoming request beside the current rights and the amendment that changes them.',
    detail: 'Start with a title, territory, platform, language and date range. Review the proposed scope and bring the signed clauses to the rights specialist. Return a decision that the sales desk can trace back to the documents.',
    prep: 'Bring a prior offer that changed after an amendment review. Note where the evidence lived and who confirmed the final result.',
    action: ['Try the availability case', '/demo/workbench'],
  },
  {
    slug: 'catalog-migration', name: 'Catalog migration', icon: 'folders', image: 'reel.webp',
    headline: 'Move records with their source history intact.',
    summary: 'Build a title-level agreement set from executed grants and amendments. Record what is missing before a rights record moves forward.',
    detail: 'Confirm title IDs and source versions, map terms with the rights team, assign open records and route the reviewed agreement set into availability.',
    prep: 'List the agreement types, source identifiers and documents you can authorize for a representative sample.',
    action: ['Explore Rights Intake', '/products/rights-intake'],
  },
  {
    slug: 'renewal-review', name: 'Renewal review', icon: 'calendar', image: 'strip.webp',
    headline: 'Prepare the next window with the last agreement in view.',
    summary: 'Review expiry dates, extensions and exceptions alongside the source record.',
    detail: 'Build the upcoming review period, confirm option dates and notice terms, then assign each package to the decision owner. Keep unclear dates open for follow-up.',
    prep: 'Outline the review period, the source of your expiry dates and the person who approves renewal outreach.',
    action: ['Explore Renewal Planner', '/products/renewal-planner'],
  },
];

export const story = [
  ['Offer', 'Start with the request.', 'North Relay · Canada · SVOD · English and French · 2027'],
  ['Original grant', 'Read the original grant.', 'The signed grant covers English and French SVOD sublicensing.'],
  ['Later amendment', 'Find what changed.', 'The later amendment reserves French-language SVOD in Canada for the requested period.'],
  ['Review', 'Confirm the released scope.', 'A rights specialist can approve English only after reviewing both sources.'],
  ['Handoff', 'Keep the source trail.', 'Export the approved scope or unresolved decision with both source references.'],
];

export const faq = [
  ['Can we try a case without sharing agreements?', 'Yes. The walkthrough uses fictional agreements, reviewer actions and export records. It opens without an account.'],
  ['What does the AI decide?', 'It proposes source-linked findings and flags possible overlaps or gaps. An authorized rights specialist decides which scope can be released. Ambiguous precedence stays open.'],
  ['What do you need for a paid evaluation?', 'An authorized title set, executed grants and amendments, past decisions, an agreed baseline and a named reviewer. Your team confirms the signer and decision owner.'],
  ['Can we compare with our existing rights platform?', 'Yes. The proposed comparison uses your current platform, deal grid and review steps. File formats, mappings and any integration work are scoped during discovery.'],
  ['How is pricing scoped?', `The paid Rights Availability evaluation and annual subscription are quoted separately in ${company.quoteCurrency}. Annual pricing depends on the active title catalog and licensed team.`],
];

export const scorecard = [
  ['Agreement with the rights desk', 'Review how often a proposed result matches an adjudicated offer decision.'],
  ['Unsupported term matches', 'Record proposed terms a reviewer cannot trace to the cited evidence.'],
  ['Quote review time', 'Measure end-to-end time under both workflows using the same start and stop rules.'],
  ['Missed amendment conflicts', 'Count relevant reservations or overlaps that the proposed workflow failed to surface.'],
];

export const pilotSteps = [
  ['Confirm buyer and access', 'Name the buyer, signer, operator, data owner and reviewer. Confirm the organization can authorize the records.'],
  ['Set the baseline', 'Agree which records qualify, which completed decisions are the comparator and how to score them.'],
  ['Run the comparison', 'Replay decisions on the authorized title set, record disagreements and assign unclear cases.'],
  ['Decide what comes next', 'Review the results together and confirm who owns the decision to continue or renew.'],
];

export const sources = [
  ['Molten Cloud · Molten Rights', 'Availability search, timelines, conflict checks and agreement extraction in the existing market.', 'https://moltencloud.com/rights'],
  ['Molten Cloud · Contract extraction', 'A vendor account of extraction, human review and exceptions such as missing amendments.', 'https://moltencloud.com/blog-article/ai-rights-management-contract-pdfs-to-structured-deal-data'],
  ['Rightsline · Avails and Conflict Engine', 'A comparison point for rights dimensions, overlaps and deal workflows.', 'https://www.rightsline.com/features/avails-and-conflict-engine/'],
  ['FilmTrack · Contracts and Availabilities', 'A comparison point for catalog contracts, exclusivity and expiry.', 'https://www.filmtrack.com/contracts-and-availabilities-manager'],
  ['World GeoJSON · Territory outlines', 'Geographic outlines used on the Canada and United Kingdom request maps.', 'https://github.com/johan/world.geo.json'],
  ['MovieLabs · EMA Avails', 'Industry terminology and reference material for availability exchange formats.', 'https://movielabs.com/md/avails/'],
];
