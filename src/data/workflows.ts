export interface Workflow {
  number: string;
  name: string;
  description: string;
  href: string;
}

export const workflows: Workflow[] = [
  {
    number: '01',
    name: 'Meta Ads',
    description: 'Campaign planning, account setup, tracking, creative production, testing, optimization, and reporting.',
    href: '/my-workflow/meta-ads/',
  },
  {
    number: '02',
    name: 'Google Ads',
    description: 'Search campaign structure, keyword planning, conversion tracking, ad copy testing, and budget optimization.',
    href: '/my-workflow/google-ads/',
  },
  {
    number: '03',
    name: 'SEO & Local SEO',
    description: 'Technical checks, keyword research, on-page optimization, local listings, and content planning.',
    href: '/my-workflow/seo-local-seo/',
  },
  {
    number: '04',
    name: 'Website & WordPress',
    description: 'Website setup, WordPress maintenance, performance checks, publishing, and ongoing improvements.',
    href: '/my-workflow/website-wordpress/',
  },
  {
    number: '05',
    name: 'Content Marketing',
    description: 'Editorial planning, audience-focused content, publishing consistency, and content performance review.',
    href: '/my-workflow/content-marketing/',
  },
  {
    number: '06',
    name: 'GEO & AEO',
    description: 'Content structure, answer-focused optimization, topical authority, and visibility across AI-powered search.',
    href: '/my-workflow/geo-aeo/',
  },
  {
    number: '07',
    name: 'Social Media Marketing',
    description: 'Content planning, channel management, creative direction, publishing schedules, and engagement review.',
    href: '/my-workflow/social-media-marketing/',
  },
  {
    number: '08',
    name: 'Analytics & Reporting',
    description: 'Tracking setup, performance dashboards, campaign measurement, and clear reporting for decision-making.',
    href: '/my-workflow/analytics-reporting/',
  },
];
