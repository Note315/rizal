export interface WorkflowStage {
  title: string;
  body: string;
}

export interface WorkflowCategory {
  number: string;
  name: string;
  description: string;
  href: string;
  skills: string[];
  slug?: string;
  skillNotes?: Record<string, string>;
  approach?: WorkflowStage[];
}

export const workflowCategories: WorkflowCategory[] = [
  {
    number: '01',
    name: 'Performance Marketing',
    description: 'Plan, manage, and improve paid advertising campaigns through Meta Ads and Google Ads.',
    href: '/my-workflow/performance-marketing/',
    skills: ['Meta Ads', 'Google Ads', 'Campaign Strategy', 'Conversion Tracking', 'Campaign Optimization'],
  },
  {
    number: '02',
    name: 'Search Marketing',
    description: 'Improve online visibility through SEO, Local SEO, technical improvements, GEO, and AEO.',
    href: '/my-workflow/search-marketing/',
    skills: ['SEO', 'Local SEO', 'Technical SEO', 'GEO & AEO', 'Search Performance Analysis'],
    slug: 'search-marketing',
    skillNotes: {
      SEO: 'Improve relevance and visibility in organic search results through keyword research and on-page improvements.',
      'Local SEO': 'Strengthen visibility for location-based searches, including business profiles and local listings.',
      'Technical SEO': 'Check crawlability, site structure, indexing, and page performance so search engines can read your site.',
      'GEO & AEO': 'Structure content to be clear, answer-focused, and easier to surface in generative search and answer engines.',
      'Search Performance Analysis': 'Review rankings, traffic, and search console data to decide what to improve next.',
    },
    approach: [
      { title: 'Audit & Research', body: 'Review the current site, search visibility, and target queries to identify practical opportunities.' },
      { title: 'Improve & Publish', body: 'Work on technical fixes, page relevance, and content structure based on the agreed priorities.' },
      { title: 'Measure & Refine', body: 'Track performance changes and adjust the plan as new search data comes in.' },
    ],
  },
  {
    number: '03',
    name: 'Content & Inbound Marketing',
    description: 'Create useful content that attracts potential customers and supports their journey from discovery to conversion.',
    href: '/my-workflow/content-inbound-marketing/',
    skills: ['Content Strategy', 'SEO Content Writing', 'Website Copywriting', 'Content Planning', 'Content Optimization'],
    slug: 'content-inbound-marketing',
    skillNotes: {
      'Content Strategy': 'Decide which topics and formats best serve your audience and business goals.',
      'SEO Content Writing': 'Write articles that answer real search intent and stay readable for people.',
      'Website Copywriting': 'Clarify page messages so visitors understand the offer and the next step.',
      'Content Planning': 'Organize topics, publishing schedules, and priorities into a realistic calendar.',
      'Content Optimization': 'Update existing content to improve clarity, structure, and relevance.',
    },
    approach: [
      { title: 'Understand the Audience', body: 'Identify customer questions, pain points, and the stage of the journey each piece of content supports.' },
      { title: 'Plan & Create', body: 'Build a content plan, then write and structure pages or articles around clear, useful messages.' },
      { title: 'Review & Update', body: 'Check engagement and search performance, then refine content that can work better.' },
    ],
  },
  {
    number: '04',
    name: 'Social Media & Community Marketing',
    description: 'Plan and manage social media content while building stronger connections with audiences.',
    href: '/my-workflow/social-community-marketing/',
    skills: ['Organic Social Media', 'Social Media Strategy', 'Content Management', 'Community Engagement'],
    slug: 'social-community-marketing',
    skillNotes: {
      'Organic Social Media': 'Publish content that builds presence without relying only on paid promotion.',
      'Social Media Strategy': 'Choose channels, themes, and posting rhythms that fit your audience and capacity.',
      'Content Management': 'Organize content calendars, assets, and publishing consistency.',
      'Community Engagement': 'Respond to comments and messages and take part in conversations with your audience.',
    },
    approach: [
      { title: 'Set the Direction', body: 'Define the channels, audience, and content themes that make sense for your business.' },
      { title: 'Manage & Publish', body: 'Plan and maintain a consistent publishing schedule with relevant visuals and messages.' },
      { title: 'Engage & Learn', body: 'Review which topics spark conversation and adjust the content plan based on audience response.' },
    ],
  },
  {
    number: '05',
    name: 'CRM & Lifecycle Marketing',
    description: 'Use email marketing and customer communication to build relationships and encourage repeat engagement.',
    href: '/my-workflow/crm-lifecycle-marketing/',
    skills: ['Email Marketing', 'Newsletter Campaigns', 'Customer Segmentation', 'Lifecycle Campaign Planning'],
    slug: 'crm-lifecycle-marketing',
    skillNotes: {
      'Email Marketing': 'Send relevant messages to people who have chosen to hear from your business.',
      'Newsletter Campaigns': 'Keep your audience informed with a consistent, useful update.',
      'Customer Segmentation': 'Group contacts by interests or behavior so messages stay relevant.',
      'Lifecycle Campaign Planning': 'Map communications for different stages, from new lead to returning customer.',
    },
    approach: [
      { title: 'Review the Audience', body: 'Look at your contact list, consent, and how customers currently interact with your business.' },
      { title: 'Plan & Send', body: 'Organize segments and create clear, useful email campaigns for the right moments.' },
      { title: 'Evaluate & Improve', body: 'Review opens, clicks, and responses to improve timing, content, and targeting.' },
    ],
  },
  {
    number: '06',
    name: 'Website & Marketing Analytics',
    description: 'Manage websites, improve landing pages, track performance, and turn marketing data into useful insights.',
    href: '/my-workflow/website-marketing-analytics/',
    skills: ['WordPress Management', 'Landing Page Optimization', 'GA4', 'Google Tag Manager', 'Looker Studio', 'Performance Reporting'],
    slug: 'website-marketing-analytics',
    skillNotes: {
      'WordPress Management': 'Maintain pages, updates, publishing, and day-to-day website care.',
      'Landing Page Optimization': 'Improve page clarity, layout, and calls to action so visitors are more likely to convert.',
      GA4: 'Set up and read website analytics to understand traffic and user behavior.',
      'Google Tag Manager': 'Manage tracking tags in one place so measurement stays organized.',
      'Looker Studio': 'Build dashboards that bring marketing data together for easier review.',
      'Performance Reporting': 'Summarize what happened, what changed, and what to do next.',
    },
    approach: [
      { title: 'Check Setup & Goals', body: 'Review the website, tracking, and the questions your reports need to answer.' },
      { title: 'Maintain & Improve', body: 'Handle site updates, landing page improvements, and measurement setup.' },
      { title: 'Report & Decide', body: 'Turn data into clear summaries and practical next steps.' },
    ],
  },
];
