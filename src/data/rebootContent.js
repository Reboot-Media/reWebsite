export const PLATFORM_CAPABILITIES = [
  'Homeowner Leads',
  'Instant Follow-Up',
  'Job Pipeline',
  'Field Photos',
  'Fast Estimates',
  'Job Costing',
]

export const BID_VS_COST_LEDGER = {
  statCallout: '39%',
  statLabel: 'EXAMPLE JOB MARGIN',
  rows: [
    { value: '$18,400', label: 'HOMEOWNER BID' },
    { value: '$11,220', label: 'MATERIALS & CREW COST' },
    { value: '$7,180 · 39% Margin', label: 'NET JOB PROFIT (BOOKKEEPING SYNC AS VALIDATED)' },
    { value: 'Booked straight onto your estimator calendar', label: 'WHAT CHANGES ON DAY ONE' },
  ],
}

export const ALL_IN_ONE_FEATURES = [
  {
    title: 'Leads & Instant Follow-Up',
    subtitle: 'Captures & books homeowners',
    bullets: [
      'Local homeowner search capture',
      'Instant text back & calendar booking',
    ],
  },
  {
    title: 'Roofing CRM & Pipeline',
    subtitle: 'Every job tracked start to finish',
    bullets: [
      'Every lead, quote & job in one board',
      'Automatic estimate follow-ups',
    ],
  },
  {
    title: 'Jobsite Photos & Records',
    subtitle: 'Field documentation by address',
    bullets: [
      'Photos organized by property address',
      'Inspection & crew checklists',
    ],
  },
  {
    title: 'Fast Quotes & Proposals',
    subtitle: 'Clear homeowner estimates',
    bullets: [
      'Clean roof estimates & digital sign-off',
      'Open-quote follow-up reminders',
    ],
  },
  {
    title: 'Job Costing & Margin %',
    subtitle: 'Bid vs. actual job profit',
    bullets: [
      'Bid vs. actual material & crew costs',
      'Bookkeeping sync (as validated)',
    ],
  },
  {
    title: 'Territory & Storm Readiness',
    subtitle: 'Built for local market coverage',
    bullets: [
      'Service-area ZIP routing & local search',
      'Storm prospecting (as validated)',
    ],
  },
]

export const ARC_WORKFLOW_STEPS = [
  {
    label: 'New Homeowner Reaches Out',
    eyebrow: 'New Lead',
    video: '/media/arc-lead.mp4',
    image: '/media/arc-lead.webp',
    title: 'Homeowner Asks for a Roof Quote',
    desc: 'A homeowner searches for a roofer in your area. Their details land straight in Arc with their address and service area—no manual typing.',
    type: 'table',
    headers: ['PROPERTY', 'JOB TYPE', 'AREA', 'STATUS'],
    row: ['412 Oak Ridge Dr · Tyler, TX', 'Full Roof Replacement', 'East Texas', 'New Lead'],
  },
  {
    label: 'Instant Text Back',
    eyebrow: 'Instant Text Back',
    video: '/media/arc-sms.mp4',
    image: '/media/arc-sms.webp',
    title: 'Homeowner Gets Texted Back Right Away',
    desc: 'Arc texts and emails the homeowner immediately with a link to pick an inspection time—before they call another roofer.',
    type: 'sms',
    outgoing: 'Thanks for reaching out about your roof on Oak Ridge Dr. Pick an inspection time here.',
    incoming: 'Booked Thursday at 10:00 AM. Thank you!',
  },
  {
    label: 'Inspection on Your Calendar',
    eyebrow: 'On Your Calendar',
    video: '/media/arc-calendar.mp4',
    image: '/media/arc-calendar.webp',
    title: 'Inspection Booked on Estimator Calendar',
    desc: 'The appointment is locked in with roof details and automatic reminders so your estimator just shows up.',
    type: 'table',
    headers: ['TIME', 'PROPERTY', 'ROOF DETAILS', 'REMINDERS'],
    row: ['Thu · 10:00 AM CT', '412 Oak Ridge Dr', 'Architectural Shingle', 'Armed'],
  },
  {
    label: 'See What the Job Made',
    eyebrow: 'Example Job Numbers',
    video: '/media/arc-margin.mp4',
    image: '/media/arc-margin.webp',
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
    q: 'How is this different from roofing software or a marketing agency?',
    a: 'Software tools give you a blank dashboard to manage yourself, and agencies just send raw leads. Reboot pairs the all-in-one roofing system with a real team running the office side for you.',
  },
]
