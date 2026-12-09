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
    image: '/media/arc-lead.webp',
    title: 'Homeowner Asks for a Roof Quote',
    desc: 'A homeowner searches for a roofer in your area. Their details land straight in Arc with their address, roof specs, and margin target—no manual typing.',
    callouts: [
      {
        num: 1,
        x: 28,
        y: 35,
        align: 'right',
        label: 'Roof Specs & Margin Tag',
        detail: 'Square footage, pitch, and projected margin % attach to every lead card automatically.',
      },
      {
        num: 2,
        x: 58,
        y: 26,
        align: 'left',
        label: 'Stage-by-Stage Pipeline',
        detail: 'Follow every job from New to Inspected, Proposal Sent, and Negotiating in one board.',
      },
      {
        num: 3,
        x: 78,
        y: 52,
        align: 'left',
        label: 'Low-Margin Guardrail',
        detail: 'Flags quotes dipping below your 30% margin floor before they go out the door.',
      },
    ],
    type: 'table',
    headers: ['PROPERTY', 'JOB TYPE', 'AREA', 'STATUS'],
    row: ['412 Oak Ridge Dr · Tyler, TX', 'Full Roof Replacement', 'East Texas', 'New Lead'],
  },
  {
    label: 'Instant Text Back',
    eyebrow: 'Instant Text Back',
    image: '/media/arc-sms.webp',
    title: 'Homeowner Gets Texted Back Right Away',
    desc: 'Arc texts and emails the homeowner immediately with a link to pick an inspection time—before they call another roofer.',
    callouts: [
      {
        num: 1,
        x: 28,
        y: 28,
        align: 'right',
        label: 'Unified Lead Inbox',
        detail: 'Two-way homeowner SMS, call transcripts, and recovered leads stay in one clean queue.',
      },
      {
        num: 2,
        x: 74,
        y: 32,
        align: 'left',
        label: 'Instant Booking Link',
        detail: 'Sends your estimator’s live inspection slot link within seconds of the first inquiry.',
      },
      {
        num: 3,
        x: 91,
        y: 13,
        align: 'left',
        label: 'One-Click Job Record',
        detail: 'Jump straight from any conversation into the full property file and estimate history.',
      },
    ],
    type: 'sms',
    outgoing: 'Thanks for reaching out about your roof on Oak Ridge Dr. Pick an inspection time here.',
    incoming: 'Booked Thursday at 10:00 AM. Thank you!',
  },
  {
    label: 'Inspection on Your Calendar',
    eyebrow: 'On Your Calendar',
    image: '/media/arc-calendar.webp',
    title: 'Inspection Booked on Estimator Calendar',
    desc: 'The appointment is locked in with roof details, weather alerts, and automatic reminders so your estimator just shows up.',
    callouts: [
      {
        num: 1,
        x: 34,
        y: 27,
        align: 'right',
        label: 'Paxton Rain-Guard',
        detail: 'Monitors storm cells and flags 70% rain-risk installs before crews roll out.',
      },
      {
        num: 2,
        x: 76,
        y: 19,
        align: 'left',
        label: 'Crew Margin Snapshot',
        detail: 'Shows each crew’s live average margin and slot capacity right above the board.',
      },
      {
        num: 3,
        x: 61,
        y: 47,
        align: 'left',
        label: 'Color-Coded Dispatch',
        detail: 'Inspections, material drops, tear-offs, and final QC coordinated in one schedule.',
      },
    ],
    type: 'table',
    headers: ['TIME', 'PROPERTY', 'ROOF DETAILS', 'REMINDERS'],
    row: ['Thu · 10:00 AM CT', '412 Oak Ridge Dr', 'Architectural Shingle', 'Armed'],
  },
  {
    label: 'See What the Job Made',
    eyebrow: 'Example Job Numbers',
    image: '/media/arc-margin.webp',
    title: 'See What the Job Actually Made',
    desc: 'Compare your bid against real material and crew costs in one simple view (bookkeeping connected once ready).',
    callouts: [
      {
        num: 1,
        x: 28,
        y: 29,
        align: 'right',
        label: '30.0% Margin Guardrail',
        detail: 'Tracks portfolio margin against your minimum target floor across every audited job.',
      },
      {
        num: 2,
        x: 41,
        y: 38,
        align: 'right',
        label: 'Auto-Fix Margin Alert',
        detail: 'Surfaces exact sell-price adjustments whenever materials or labor push a job under floor.',
      },
      {
        num: 3,
        x: 58,
        y: 60,
        align: 'left',
        label: 'Bid vs. Actual Breakdown',
        detail: 'Live material POs and crew labor side-by-side against contract value for every roof.',
      },
    ],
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
