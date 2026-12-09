export const PLATFORM_CAPABILITIES = [
  'Consistent Homeowner Jobs',
  'Full Marketing & Local Visibility',
  'Arc CRM & Instant Roof Quotes',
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
    title: 'Consistent Retail, Insurance & Storm Jobs',
    subtitle: 'We run your entire marketing',
    bullets: [
      'Full marketing & local visibility across every service area',
      'Exclusive homeowner inspections — one roofer per area',
    ],
  },
  {
    title: 'Arc CRM',
    subtitle: 'Your day-to-day command hub',
    bullets: [
      'Pipeline, instant text-back, satellite quotes & roof reports',
      'Proposals, material ordering & jobsite photo records',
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
    'Run your entire marketing to bring retail, insurance & storm jobs',
    'Instant homeowner text-back & estimator calendar booking',
    'Run Arc CRM across every lead, quote, roof report & active job',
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
    category: 'Marketing & Growth',
    title: 'Marketing & Local Visibility',
    desc: 'We run your entire marketing to bring in retail, insurance, and storm homeowners—boosting your local visibility across every service area you serve.',
    bullets: [
      'Exclusive homeowner inspections booked under your company name',
      'One roofer per service area so you never split leads',
    ],
  },
  {
    category: 'Operating System',
    title: 'Arc CRM',
    desc: 'Your single workspace to check leads, instant satellite quotes, roof measurement reports, proposals, and job profit without digging through spreadsheets.',
    bullets: [
      'Every homeowner, estimate, and photo record in one place',
      'Instant text-back and live calendar booking built in',
    ],
  },
  {
    category: 'Insurance Ops',
    title: 'Xactimate & Carrier Submittals',
    desc: 'We prepare clean scopes and insurance paperwork for your team so field adjusters and supplements move without back-office bottlenecks.',
    bullets: [
      'Line-item Xactimate scopes and photo documentation',
      'Supplement tracking and carrier follow-ups handled',
    ],
  },
  {
    category: 'Finance & Compliance',
    title: 'Bookkeeping & Accounting',
    desc: 'Every material invoice, crew payout, and roof margin stays reconciled—keeping your books clean and your accounting compliance audit-ready.',
    bullets: [
      'Job-by-job profit and loss tracked automatically',
      'Clean monthly books without hiring an in-house controller',
    ],
  },
  {
    category: 'Cashflow & Checkout',
    title: 'Payments & Consumer Financing',
    desc: 'Homeowners can pay deposits by card or ACH—or apply for monthly financing right from your proposal—so retail deals close on the spot.',
    bullets: [
      'Digital invoices and automated payment reminders',
      'Built-in homeowner financing options at the kitchen table',
    ],
  },
  {
    category: 'Supply Chain',
    title: 'Materials Procurement',
    desc: 'Purchase orders and shingle/accessory drops coordinated directly with your preferred supplier—matched to the exact job budget.',
    bullets: [
      'Material lists tied straight to your roof measurement report',
      'Order tracking synced with your supplier and install date',
    ],
  },
  {
    category: 'City & HOA',
    title: 'Permitting & HOA Packets',
    desc: 'We pull city permits and submit HOA approval packets before your crew arrives, so jobs never sit idle waiting on paperwork.',
    bullets: [
      'Municipal permit applications and fee coordination',
      'HOA shingle-spec packets submitted on your behalf',
    ],
  },
  {
    category: 'Jobsite Logistics',
    title: 'Waste Roll-Off Dumpsters',
    desc: 'Roll-off dumpsters scheduled to drop before tear-off and haul away right after final QC, keeping homeowner driveways clean.',
    bullets: [
      'Dumpster drop and pickup synced to your install calendar',
      'Fewer missed pickups and zero driveway headaches',
    ],
  },
  {
    category: 'Risk & Coverage',
    title: 'Commercial Insurance & Sub COIs',
    desc: 'Active subcontractor certificates of insurance and commercial policy records tracked automatically before any crew climbs a roof.',
    bullets: [
      'Automatic COI expiration tracking for every install crew',
      'Audit-ready commercial coverage files for every job',
    ],
  },
]

export const ARC_WORKFLOW_STEPS = [
  {
    pill: 'Arc CRM',
    label: 'Arc CRM',
    eyebrow: 'Pipeline & Margin',
    image: '/media/arc-lead.webp',
    title: 'Manage every job from one board.',
    desc: 'Every retail, insurance, and storm inquiry lands in Arc with square footage, roof pitch, and projected margin—track jobs from New Lead to Paid without spreadsheets.',
    callouts: [
      {
        num: 1,
        x: 28,
        y: 35,
        label: 'Roof Specs & Margin Tag',
        detail: 'Square footage, pitch, and projected margin % attach to every lead card automatically.',
      },
      {
        num: 2,
        x: 58,
        y: 26,
        label: 'Stage-by-Stage Pipeline',
        detail: 'Follow every job from New to Inspected, Proposal Sent, and Negotiating in one board.',
      },
      {
        num: 3,
        x: 78,
        y: 52,
        label: 'Low-Margin Guardrail',
        detail: 'Flags quotes dipping below your 30% margin floor before they go out the door.',
      },
    ],
  },
  {
    pill: 'Instant Follow-Up',
    label: 'Instant Follow-Up',
    eyebrow: 'Homeowner Inbox',
    image: '/media/arc-sms.webp',
    title: 'Answer every homeowner in seconds.',
    desc: 'Arc texts and emails every new homeowner right away with your estimator’s live booking link—keeping two-way SMS, calls, and recovered leads in one thread.',
    callouts: [
      {
        num: 1,
        x: 28,
        y: 28,
        label: 'Unified Lead Inbox',
        detail: 'Two-way homeowner SMS, call transcripts, and recovered leads stay in one clean queue.',
      },
      {
        num: 2,
        x: 74,
        y: 32,
        label: 'Instant Booking Link',
        detail: 'Sends your estimator’s live inspection slot link within seconds of the first inquiry.',
      },
      {
        num: 3,
        x: 91,
        y: 13,
        label: 'One-Click Job Record',
        detail: 'Jump straight from any conversation into the full property file and estimate history.',
      },
    ],
  },
  {
    pill: 'Satellite Quotes',
    label: 'Satellite Quotes',
    eyebrow: 'Instant Estimator',
    uiPreview: 'satellite',
    title: 'Instant roof quotes from satellite.',
    desc: 'Homeowners enter their address and get an instant satellite-backed roof estimate based on your custom pricing—delivering pre-qualified job details straight into Arc.',
    callouts: [
      {
        num: 1,
        label: 'Address & Satellite Outline',
        detail: 'Pulls rooftop geometry from satellite imagery in seconds with zero manual measuring.',
      },
      {
        num: 2,
        label: 'Custom Pricing & Pitch Rules',
        detail: 'Calculates Good / Better / Best price ranges using your real shingle and labor rates.',
      },
      {
        num: 3,
        label: 'Instant Inspection Booking',
        detail: 'Lets qualified homeowners book an on-roof inspection right after seeing their estimate.',
      },
    ],
  },
  {
    pill: 'Roof Reports',
    label: 'Roof Reports',
    eyebrow: 'Facet & Pitch Measurements',
    uiPreview: 'report',
    title: 'Accurate roof reports built for you.',
    desc: 'We build your roof measurement reports with exact squares, facet breakdowns, pitch, ridges, hips, valleys, and waste factor—ready for scopes and material orders.',
    callouts: [
      {
        num: 1,
        label: 'Complete Facet & Pitch Map',
        detail: 'Every roof plane, ridge, hip, valley, eave, and rake measured accurately.',
      },
      {
        num: 2,
        label: 'Material & Waste Calculations',
        detail: 'Pre-calculated bundle counts and waste percentages ready to send to your supplier.',
      },
      {
        num: 3,
        label: 'Shareable PDF & Job Record',
        detail: 'Saved straight to the homeowner job file for adjusters, reps, and install crews.',
      },
    ],
  },
  {
    pill: 'Proposals',
    label: 'Proposals',
    eyebrow: 'Digital Sign-Off & Financing',
    uiPreview: 'proposals',
    title: 'Clean proposals that close on the spot.',
    desc: 'Present branded Good / Better / Best roofing options with interactive upgrades, digital e-signature, and homeowner financing built right into the page.',
    callouts: [
      {
        num: 1,
        label: 'Good / Better / Best Tiers',
        detail: 'Let homeowners compare shingle systems and warranties clearly from a tablet or phone.',
      },
      {
        num: 2,
        label: 'Built-In Consumer Financing',
        detail: 'Monthly payment options sit directly alongside cash totals to boost retail close rates.',
      },
      {
        num: 3,
        label: 'One-Tap E-Signature & Deposit',
        detail: 'Signed proposals automatically trigger invoicing, permits, and material prep.',
      },
    ],
  },
  {
    pill: 'On-Site Recording',
    label: 'On-Site Recording',
    eyebrow: 'Field Walkthroughs & Photos',
    uiPreview: 'recording',
    title: 'Walk the roof. Arc structures the job.',
    desc: 'Record walkthrough videos and jobsite photos right from the roof—Arc automatically organizes every clip by address, tags damage, and structures the scope for your crew and adjuster.',
    callouts: [
      {
        num: 1,
        label: 'Address-Tagged Photo & Video Feed',
        detail: 'Every inspection photo and roof walkthrough clip stays pinned to the homeowner property record.',
      },
      {
        num: 2,
        label: 'AI Damage & Scope Structuring',
        detail: 'Turns field voice notes and roof walk footage into organized slope-by-slope repair checklists.',
      },
      {
        num: 3,
        label: 'Instant Adjuster & Crew Packets',
        detail: 'Share clean before, during, and final QC documentation with homeowners, carriers, and crews.',
      },
    ],
  },
  {
    pill: 'Calendar & Paxton',
    label: 'Calendar & Paxton',
    eyebrow: 'Dispatch & Paxton AI',
    image: '/media/arc-calendar.webp',
    title: 'Paxton AI keeps crews ahead of weather.',
    desc: 'Inspections, material drops, tear-offs, and QC live on one shared calendar—while Paxton AI monitors storm cells and recommends Rain-Guard shifts before crews roll.',
    callouts: [
      {
        num: 1,
        x: 34,
        y: 27,
        label: 'Paxton AI Rain-Guard',
        detail: 'Watches 70% rain-risk cells and recommends shifting installs before crews roll out.',
      },
      {
        num: 2,
        x: 76,
        y: 19,
        label: 'Crew Margin Snapshot',
        detail: 'Shows each crew’s live average margin and weekly slot capacity right above the board.',
      },
      {
        num: 3,
        x: 61,
        y: 47,
        label: 'Color-Coded Dispatch',
        detail: 'Inspections, material drops, tear-offs, and final QC coordinated in one schedule.',
      },
    ],
  },
  {
    pill: 'Materials & Costing',
    label: 'Materials & Costing',
    eyebrow: 'Orders, Payments & Margin',
    image: '/media/arc-margin.webp',
    title: 'Order materials and see what every roof made.',
    desc: 'Send supplier purchase orders, collect card/ACH payments, and compare contract value against live material POs and crew labor—tied straight to your bookkeeping.',
    callouts: [
      {
        num: 1,
        x: 28,
        y: 29,
        label: '30.0% Margin Guardrail',
        detail: 'Tracks portfolio margin against your minimum target floor across every audited job.',
      },
      {
        num: 2,
        x: 41,
        y: 38,
        label: 'Auto-Fix Margin Alert',
        detail: 'Surfaces exact sell-price adjustments whenever materials or labor push a job under floor.',
      },
      {
        num: 3,
        x: 58,
        y: 60,
        label: 'Supplier POs & Crew Labor',
        detail: 'Live material POs, invoices, and crew payouts side-by-side against contract value.',
      },
    ],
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
