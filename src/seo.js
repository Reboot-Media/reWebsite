// What search engines and AI crawlers see for each route. The build writes
// these into each page's static HTML (scripts/prerender.mjs), so crawlers that
// don't run JavaScript still get the title, description, canonical and content.
import { POSTS } from './posts.js';

export const SITE_URL = 'https://rebootmedia.us';

const DEFAULT_DESCRIPTION =
  'We help roofing companies bring in more homeowners, keep every job organized, and see what every roof actually makes—without hiring more office staff.';

export const ROUTES = {
  '/': {
    title: 'Reboot Partners | Back Office & Growth Partner for Roofing Companies',
    description: DEFAULT_DESCRIPTION,
    index: true,
  },
  '/platform': {
    title: 'All-In-One Roofing Platform & Arc | Reboot Partners',
    description:
      'Leads, instant follow-up, roofing CRM, jobsite photos, fast quotes, and job costing in one system.',
    index: true,
  },
  '/how-it-works': {
    title: 'How It Works | A Roofer’s Real Day | Reboot Partners',
    description:
      'You handle the roofs, crews, and closing. Reboot handles the office side behind the scenes.',
    index: true,
  },
  '/about': {
    title: 'About Reboot Partners | Austin, Texas',
    description:
      'Built by people who know both systems and roofing. Back office and growth partner for residential roofing companies.',
    index: true,
  },
  '/visibility-check': {
    title: 'Free Visibility Check for Roofing Companies | Reboot Media',
    description:
      'See which roofers homeowners in your city find first, where your company shows up, and the 3 fixes that would get you more calls. Free, within one business day.',
    index: true,
  },
  '/roofing-marketing-companies': {
    title: 'Roofing Marketing Companies Compared (2026) | Reboot Media',
    description:
      'How 8 roofing marketing companies differ, based on what each says on its own website, plus 5 questions to ask before you sign with any of them.',
    index: true,
  },
  '/roofing-marketing-agency': {
    title: 'Roofing Marketing Agency for Signed Jobs | Reboot Media',
    description:
      'We build and run ads for roofing companies across the U.S., so homeowners who need a roofer book onto your calendar. One roofer per service area.',
    index: true,
  },
  '/texas-roofing-marketing': {
    title: 'Roofing Marketing in Texas | Reboot Media, Austin',
    description:
      'Austin-based roofing marketing for Texas roofing companies. Ads in your name, homeowners booked onto your calendar, one roofer per service area.',
    index: true,
  },
  '/roofing-marketing-questions': {
    title: 'What Roofers Ask Before Hiring a Marketing Company | Reboot Media',
    description:
      'Straight answers to the questions roofing company owners ask us: shared leads, cost, contracts, who owns the ad account, and what makes us different.',
    index: true,
  },
  '/dallas-fort-worth-roofing-marketing': {
    title: 'Roofing Marketing in Dallas-Fort Worth | Reboot Media',
    description:
      'Roofing marketing for DFW roofing companies. Ads in your company’s name, homeowners booked onto your calendar all year, one roofer per service area.',
    index: true,
  },
  '/houston-roofing-marketing': {
    title: 'Roofing Marketing in Houston | Reboot Media',
    description:
      'Roofing marketing for Houston roofing companies. Ads in your company’s name, homeowners booked onto your calendar every month, one roofer per service area.',
    index: true,
  },
  '/austin-roofing-marketing': {
    title: 'Roofing Marketing in Austin | Reboot Media, Austin, TX',
    description:
      'Austin-based roofing marketing for Austin roofing companies. Ads in your company’s name, homeowners booked onto your calendar, one roofer per service area.',
    index: true,
  },
  '/blog': {
    title: 'Answers for Roofing Company Owners | Reboot Media',
    description: 'Straight answers to the questions roofing company owners ask about getting more signed jobs.',
    index: true,
  },
  ...Object.fromEntries(
    POSTS.map((p) => [`/blog/${p.slug}`, { title: `${p.title} | Reboot Media`, description: p.description, index: true }]),
  ),
  // Post-booking page and cold email pages: not for search.
  '/before-your-call': { title: 'Before Your Call | Reboot Partners', description: DEFAULT_DESCRIPTION, index: false },
  '/grow': { title: 'Reboot Media | More signed jobs for roofing companies', description: DEFAULT_DESCRIPTION, index: false },
  '/scale': { title: 'Reboot Media | Signed jobs in every market you grow into', description: DEFAULT_DESCRIPTION, index: false },
  // Instagram link-in-bio page for the Field Notes series.
  '/field-notes': {
    title: 'Field Notes: The Winter Pipeline Checklist | Reboot Partners',
    description: 'The checklist roofing companies use to stay busy through winter: leads, repairs, estimates, calendar and numbers, plus 3 texts you can copy today.',
    index: false,
  },
  '/commercial': { title: 'Reboot Media | More commercial roofing bids', description: DEFAULT_DESCRIPTION, index: false },
};

export const routeFor = (path) => ROUTES[path.replace(/\/+$/, '') || '/'] || ROUTES['/'];
