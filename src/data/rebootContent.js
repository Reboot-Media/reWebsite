export const PLATFORM_CAPABILITIES = [
  'Consistent Homeowner Jobs',
  'Ads & Local Search',
  'Arc CRM & Paxton AI',
  'Xactimate & Insurance Submittals',
  'Bookkeeping & Accounting',
  'Materials Procurement',
  'Payment Processing & Financing',
  'Permitting & HOAs',
  'Roll-Off Dumpsters',
  'Sub COIs & Compliance',
]

export const BID_VS_COST_LEDGER = {
  statCallout: '39%',
  statLabel: 'EXAMPLE JOB MARGIN',
  rows: [
    { value: '$18,400', label: 'HOMEOWNER BID' },
    { value: '$11,220', label: 'MATERIALS & CREW COST' },
    { value: '$7,180 · 39% Margin', label: 'NET JOB PROFIT (BOOKKEEPING & JOB COSTING)' },
    { value: 'Consistent jobs + full back office', label: 'WHAT CHANGES ON DAY ONE' },
  ],
}

export const ALL_IN_ONE_FEATURES = [
  {
    title: 'Consistent Retail & Insurance Jobs',
    subtitle: 'We bring you the work',
    bullets: [
      'Google Ads, LSA, local search & storm capture',
      'Exclusive homeowner inspections on your calendar',
    ],
  },
  {
    title: 'Arc CRM + Paxton AI',
    subtitle: 'Your day-to-day command hub',
    bullets: [
      'Instant text-back, pipeline, & Rain-Guard dispatch',
      'Address-organized jobsite photos & records',
    ],
  },
  {
    title: 'Xactimate & Insurance Submittals',
    subtitle: 'Carrier paperwork handled',
    bullets: [
      'Clean Xactimate scopes & supplement packets',
      'Adjuster documentation & carrier follow-ups',
    ],
  },
  {
    title: 'Bookkeeping, Accounting & Financing',
    subtitle: 'Numbers & cashflow managed',
    bullets: [
      'Bookkeeping, job-level P&L & accounting compliance',
      'Payment processing & homeowner consumer financing',
    ],
  },
  {
    title: 'Materials, Permits & Roll-Offs',
    subtitle: 'Production logistics coordinated',
    bullets: [
      'Materials procurement tied directly to your vendor',
      'Permitting, HOA packets & waste roll-off dumpsters',
    ],
  },
  {
    title: 'Commercial Insurance & Sub COIs',
    subtitle: 'Compliance without headaches',
    bullets: [
      'Subcontractor COI tracking & expiration alerts',
      'Audit-ready commercial insurance & job files',
    ],
  },
]

export const DIVISION_OF_LABOR = {
  youRun: [
    'Climb roofs and inspect damage',
    'Walk roofs with field adjusters',
    'Meet homeowners and close jobs',
    'Manage sales reps in the field',
    'Hire, supervise, and pay install crews',
    'Oversee physical material drops & municipal walkthroughs',
    'Own fleet, OSHA compliance, and workmanship warranties',
  ],
  weRun: [
    'Bring consistent retail & insurance jobs (ads + local search)',
    'Instant homeowner text-back & estimator calendar booking',
    'Run Arc CRM + Paxton AI across every lead and active job',
    'Prepare Xactimate scopes & insurance submittals',
    'Handle bookkeeping, job costing & accounting compliance',
    'Run payment processing & homeowner consumer financing',
    'Coordinate materials procurement (tied to your vendor)',
    'Manage permitting, HOA approvals & waste roll-off dumpsters',
    'Track commercial insurance & subcontractor COIs',
  ],
}

export const VENDOR_STACK_MODULES = [
  {
    category: 'Growth & Acquisition',
    title: 'Paid Ads & Local Search',
    desc: 'We fund and run your Google Ads, Local Services Ads, and local visibility so retail and storm homeowners book straight onto your calendar.',
  },
  {
    category: 'Operating System',
    title: 'Arc CRM & Paxton AI',
    desc: 'Your single workspace for pipeline tracking, instant SMS follow-up, weather-guarded dispatch, and job-by-job profit guardrails.',
  },
  {
    category: 'Insurance Ops',
    title: 'Xactimate & Carrier Submittals',
    desc: 'Accurate scopes, photo packets, and carrier submittals prepared for your team so field adjusters and supplements move faster.',
  },
  {
    category: 'Finance & Compliance',
    title: 'Bookkeeping & Accounting',
    desc: 'Every material PO, crew draw, and job margin reconciled cleanly—keeping your books and accounting compliance audit-ready.',
  },
  {
    category: 'Cashflow & Checkout',
    title: 'Payments & Consumer Financing',
    desc: 'Card/ACH payment processing and homeowner financing options built right into your proposals so retail jobs close on the spot.',
  },
  {
    category: 'Supply Chain',
    title: 'Materials Procurement',
    desc: 'Purchase orders and material deliveries coordinated directly with your preferred supplier—tied straight to each job budget.',
  },
  {
    category: 'City & HOA',
    title: 'Permitting & HOA Packets',
    desc: 'We pull permits, submit HOA architectural packets, and keep municipal approvals on track before your crew steps on site.',
  },
  {
    category: 'Jobsite Logistics',
    title: 'Waste Roll-Off Dumpsters',
    desc: 'Scheduled roll-off delivery and haul-away timed to your install calendar so driveways stay clear and jobs finish on time.',
  },
  {
    category: 'Risk & Coverage',
    title: 'Commercial Insurance & Sub COIs',
    desc: 'Active subcontractor certificates of insurance and commercial policy records tracked before any crew climbs a roof.',
  },
]

export const ARC_WORKFLOW_STEPS = [
  {
    pill: 'Arc CRM & Pipeline',
    label: 'New Homeowner Reaches Out',
    eyebrow: 'Pipeline & Margin',
    image: '/media/arc-lead.webp',
    title: 'Manage every job from one board.',
    desc: 'Every retail and insurance homeowner inquiry lands straight in Arc with square footage, roof pitch, and projected margin—no manual spreadsheets.',
    secondary: 'Track every deal from New Lead through Inspected, Proposal Sent, and Negotiating while Paxton flags quotes dipping below your 30% margin floor.',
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
    pill: 'Instant Follow-Up',
    label: 'Instant Text Back',
    eyebrow: 'Homeowner Inbox',
    image: '/media/arc-sms.webp',
    title: 'Answer every homeowner in seconds.',
    desc: 'Arc texts and emails every new homeowner right away with your estimator’s live booking link—before they call another roofer down the street.',
    secondary: 'Two-way SMS, call transcripts, and recovered leads live inside one thread linked directly to the property file.',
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
    pill: 'Calendar & Rain-Guard',
    label: 'Inspection on Your Calendar',
    eyebrow: 'Dispatch & Weather',
    image: '/media/arc-calendar.webp',
    title: 'Keep crews and inspections on schedule.',
    desc: 'Inspections, material drops, tear-offs, and final QC sit on one shared board—with Paxton Rain-Guard watching storm cells automatically.',
    secondary: 'When 70% rain risk threatens a scheduled install, Paxton flags the conflict and recommends shifting before your crew rolls out.',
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
    pill: 'Job Costing & Margin',
    label: 'See What the Job Made',
    eyebrow: 'Money & Reports',
    image: '/media/arc-margin.webp',
    title: 'See what every roof actually made.',
    desc: 'Compare contract value against live ABC Supply material POs and crew labor in plain numbers—tied directly to your bookkeeping.',
    secondary: 'Spot jobs dipping below your 30% net margin floor and see exact crew profitability across every completed roof.',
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
