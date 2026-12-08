export const HERO_OUTCOMES = [
  { title: 'More Inspections', sub: 'Booked straight onto your calendar' },
  { title: 'Less Office Chaos', sub: 'We handle the day-to-day follow-up' },
  { title: 'Clearer Profits', sub: 'Know which jobs actually make money' },
  { title: 'Built for Roofers', sub: 'Made for residential roofing teams' },
]

export const ALL_IN_ONE_FEATURES = [
  {
    num: '01 / ACQUISITION',
    title: 'Leads & Instant Follow-Up',
    replaces: 'Captures & books homeowners',
    bullets: [
      'Local homeowner search capture',
      'Instant text & email back',
      'Inspections booked on your calendar',
    ],
  },
  {
    num: '02 / CRM & PIPELINE',
    title: 'Roofing CRM & Pipeline',
    replaces: 'Replaces AccuLynx & JobNimbus',
    bullets: [
      'Every lead, quote & job in one board',
      'Automatic estimate follow-ups',
      'Estimator & crew scheduling',
    ],
  },
  {
    num: '03 / FIELD RECORDS',
    title: 'Jobsite Photos & Records',
    replaces: 'Replaces CompanyCam',
    bullets: [
      'Photos organized by property address',
      'Inspection & crew checklists',
      'Project & warranty documents',
    ],
  },
  {
    num: '04 / PROPOSALS',
    title: 'Fast Quotes & Proposals',
    replaces: 'Replaces Roofr quoting',
    bullets: [
      'Clean roof estimates & proposals',
      'Digital homeowner sign-off',
      'Open-quote follow-up reminders',
    ],
  },
  {
    num: '05 / PROFITABILITY',
    title: 'Job Costing & Margin %',
    replaces: 'Replaces messy spreadsheets',
    bullets: [
      'Bid vs. actual material & crew costs',
      'Per-job profit & margin %',
      'Bookkeeping sync (as validated)',
    ],
  },
  {
    num: '06 / TERRITORY',
    title: 'Territory & Storm Readiness',
    replaces: 'Built for local market coverage',
    bullets: [
      'Service-area ZIP routing',
      'Local search & map visibility',
      'Storm prospecting (as validated)',
    ],
  },
]

export const ARC_WORKFLOW_STEPS = [
  {
    step: 'STEP 01',
    label: 'New Homeowner Reaches Out',
    eyebrow: '01 / New Lead',
    title: 'Homeowner Asks for a Roof Quote',
    desc: 'A homeowner searches for a roofer in your area. Their details land straight in Arc with their address and service area—no manual typing.',
    type: 'table',
    headers: ['PROPERTY', 'JOB TYPE', 'AREA', 'STATUS'],
    row: ['412 Oak Ridge Dr · Tyler, TX', 'Full Roof Replacement', 'East Texas', 'New Lead'],
  },
  {
    step: 'STEP 02',
    label: 'Instant Text Back',
    eyebrow: '02 / Instant Text Back',
    title: 'Homeowner Gets Texted Back Right Away',
    desc: 'Arc texts and emails the homeowner immediately with a link to pick an inspection time—before they call another roofer.',
    type: 'sms',
    outgoing: 'Thanks for reaching out about your roof on Oak Ridge Dr. Pick an inspection time here.',
    incoming: 'Booked Thursday at 10:00 AM. Thank you!',
  },
  {
    step: 'STEP 03',
    label: 'Inspection on Your Calendar',
    eyebrow: '03 / On Your Calendar',
    title: 'Inspection Booked on Estimator Calendar',
    desc: 'The appointment is locked in with roof details and automatic reminders so your estimator just shows up.',
    type: 'table',
    headers: ['TIME', 'PROPERTY', 'ROOF DETAILS', 'REMINDERS'],
    row: ['Thu · 10:00 AM CT', '412 Oak Ridge Dr', 'Architectural Shingle', 'Armed'],
  },
  {
    step: 'STEP 04',
    label: 'See What the Job Made',
    eyebrow: '04 / Job Numbers · Example Job',
    title: 'See What the Job Actually Made',
    desc: 'Compare your bid against real material and crew costs in one simple view (bookkeeping connected once ready).',
    type: 'margin',
    bid: '$18,400',
    costs: '$11,220',
    profit: '$7,180',
    marginPct: 39,
  },
]

export const ROOFER_DAY_DATA = {
  with: [
    { time: '7:30 AM · Material Drop', title: 'New calls answered', desc: 'While you check shingles with your crew, homeowners get texted back right away.' },
    { time: '11:30 AM · On a Steep Roof', title: 'Inspections booked', desc: 'Homeowners pick a time on your estimator calendar without you climbing down.' },
    { time: '3:30 PM · Quotes & Photos', title: 'Everything in Arc', desc: 'Open estimates get followed up automatically and job photos stay organized.' },
    { time: '6:30 PM · Off the Ladder', title: 'Home for dinner', desc: 'No late-night spreadsheet catch-up or returning missed voicemails from the truck.' },
  ],
  alone: [
    { time: '7:30 AM · Material Drop', title: 'Missed calls pile up', desc: 'Voicemails sit while you are with your crew, and homeowners call the next roofer.' },
    { time: '11:30 AM · On a Steep Roof', title: 'Phone tag on the ridge', desc: 'Trying to answer leads mid-inspection or losing the job altogether.' },
    { time: '3:30 PM · Quotes & Photos', title: 'Scattered in your truck', desc: 'Estimates sit in your inbox and job photos are buried in text threads.' },
    { time: '6:30 PM · Off the Ladder', title: 'Office work at night', desc: 'Returning calls and catching up on paperwork after everyone else is done.' },
  ],
}

export const HOMEPAGE_FAQS = [
  {
    q: 'What does Reboot Partners do?',
    a: 'Reboot Partners runs the behind-the-scenes office work for residential roofing companies—bringing in local homeowners, following up right away, organizing jobs in Arc, and showing what every roof actually makes.',
  },
  {
    q: 'What do I still handle?',
    a: 'You handle everything physical on the roof: inspections, closing homeowners, crews, materials, answering your phone, and running your team.',
  },
  {
    q: 'How is this different from AccuLynx, JobNimbus, or a marketing agency?',
    a: 'Software tools give you a blank dashboard to manage yourself, and agencies just send raw leads. Reboot pairs the all-in-one roofing system with a real team running the office side for you.',
  },
]
