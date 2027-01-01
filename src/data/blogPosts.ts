export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'local-service-pages',
    title: 'How to Structure Local Service Pages That Actually Rank',
    description: 'A practical breakdown of search intent, Google Business Profile alignment, and internal linking for regional service businesses.',
    category: 'SEO & Local SEO',
    date: 'Nov 28, 2026',
    isoDate: '2026-11-28',
    readTime: '6 min read',
    sections: [
      {
        heading: 'What is a local service page?',
        paragraphs: ['A local service page is a dedicated URL that targets one service in one specific location, such as "local SEO services in Lamongan". It answers both what you offer and where you offer it, so search engines can match it to location-based queries.'],
      },
      {
        heading: 'Match the page to search intent',
        paragraphs: ['Start with the query a customer would actually type. Someone searching for a service in a city usually wants to know whether you operate there, what is included, and how to contact you.'],
        points: [
          'Put the service and location in the H1 and page title.',
          'State the service area clearly in the first paragraph.',
          'Describe the service itself, not only the city.',
          'Add a clear next step such as a contact link or phone number.',
        ],
      },
      {
        heading: 'Align with Google Business Profile',
        paragraphs: ['Use the same business name, address, phone number, and service names on your website and Google Business Profile. Consistent details help Google connect your page with your listing. Link the service page from your profile and cite real service areas only.'],
      },
      {
        heading: 'Build internal links that pass context',
        paragraphs: ['Link from your homepage, main services page, and related blog posts to the local page using descriptive anchor text. In return, link back to broader service and contact pages. Avoid creating near-identical pages for every neighborhood, because thin duplicate pages compete with each other instead of ranking.'],
      },
      {
        heading: 'Check performance after publishing',
        paragraphs: ['Track impressions, clicks, and conversions in Google Search Console and GA4 by page and query. If a page gets impressions but few clicks, improve the title and description. If it gets clicks but no inquiries, clarify the offer and contact path.'],
      },
    ],
  },
  {
    slug: 'geo-aeo-guide',
    title: 'Preparing Your Website Content for AI Search & Answer Engines',
    description: 'How clear entity framing, structured FAQ blocks, and direct answers help AI tools cite your brand accurately.',
    category: 'GEO & AEO',
    date: 'Nov 19, 2026',
    isoDate: '2026-11-19',
    readTime: '5 min read',
    sections: [
      {
        heading: 'What are GEO and AEO?',
        paragraphs: ['GEO (Generative Engine Optimization) helps AI systems such as ChatGPT, Perplexity, and Google AI Overviews understand and cite your content. AEO (Answer Engine Optimization) focuses on earning direct answers, featured snippets, and voice responses. Both reward clear, self-contained, verifiable statements.'],
      },
      {
        heading: 'Lead with a direct answer',
        paragraphs: ['Answer the question in the first sentence of a section, then elaborate. A 40–55 word answer is long enough to be useful and short enough to extract as a snippet. Keep each section understandable on its own, because answer engines often quote a single paragraph without surrounding context.'],
      },
      {
        heading: 'Define your entities clearly',
        paragraphs: ['State who you are, what you do, and where you operate in plain language. Use the same business name across your website and external profiles, and connect them with consistent links. This reduces confusion between similarly named businesses.'],
      },
      {
        heading: 'Use structure that parsers can read',
        paragraphs: ['Clean HTML headings, short paragraphs, lists, tables, and FAQPage JSON-LD make facts easy to extract. Ensure structured data matches visible text exactly; schema-only claims do not help and can create trust issues.'],
        points: [
          'Use one descriptive H1 and sequential H2/H3 headings.',
          'Put each FAQ question in a heading followed by a concise answer.',
          'Add FAQPage or HowTo schema only where matching content is visible.',
          'Keep important facts in HTML, not only inside images or scripts.',
        ],
      },
      {
        heading: 'Be specific rather than vague',
        paragraphs: ['Replace vague claims like "fast" or "reliable" with concrete details such as the exact services offered, response process, or measurable examples with clear context. Specific, checkable information is more likely to be quoted than general marketing language.'],
      },
    ],
  },
  {
    slug: 'lean-editorial-calendar',
    title: 'Building a Lean Editorial Calendar Without Agency Overhead',
    description: 'A repeatable workflow for turning customer questions into high-intent blog posts and repurposable social updates.',
    category: 'Content Marketing',
    date: 'Nov 11, 2026',
    isoDate: '2026-11-11',
    readTime: '7 min read',
    sections: [
      {
        heading: 'What is a lean editorial calendar?',
        paragraphs: ['A lean editorial calendar is a simple schedule that maps a small number of high-intent topics to publishing dates and channels. The goal is consistency and usefulness, not volume.'],
      },
      {
        heading: 'Collect questions from real customers',
        paragraphs: ['Start with the questions prospects ask in emails, calls, comments, and search. Group them by topic and by stage of the customer journey: awareness, evaluation, and decision. Questions asked repeatedly are strong candidates for articles because they reflect real demand.'],
      },
      {
        heading: 'Plan one primary piece per week',
        paragraphs: ['Choose one topic per week and define the single question it answers. Write a clear outline with a direct answer first, supporting points, and one next step. A realistic cadence you can maintain beats an ambitious schedule that stops after a month.'],
        points: [
          'Column 1: customer question or target query.',
          'Column 2: primary format (article, page update, or short post).',
          'Column 3: publish date and channel.',
          'Column 4: status (research, draft, review, published).',
          'Column 5: internal links to add.',
        ],
      },
      {
        heading: 'Repurpose each article into smaller updates',
        paragraphs: ['Turn the direct answer into a short social post, pull three practical points into a checklist, and link back to the full article. One well-researched piece can support several channels without requiring new research each time.'],
      },
      {
        heading: 'Review what actually helps',
        paragraphs: ['Once a month, check which pages bring relevant traffic or inquiries and which topics stall. Update useful articles with clearer answers and current examples instead of constantly publishing new ones.'],
      },
    ],
  },
  {
    slug: 'wordpress-maintenance-habits',
    title: '5 WordPress Maintenance Habits That Prevent Traffic Drops',
    description: 'From plugin hygiene and broken redirects to Core Web Vitals checks that keep your landing pages fast and reliable.',
    category: 'Website & WordPress',
    date: 'Nov 02, 2026',
    isoDate: '2026-11-02',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Why does WordPress maintenance matter for traffic?',
        paragraphs: ['Traffic drops often come from fixable site issues: broken pages, slow loading, outdated software, or accidental noindex settings. A short recurring checklist catches these problems before they cost rankings or leads.'],
      },
      {
        heading: '1. Keep core, themes, and plugins updated',
        paragraphs: ['Apply updates on a schedule after confirming a recent backup. Remove plugins you no longer use, because every active plugin adds code, maintenance work, and potential security risk.'],
      },
      {
        heading: '2. Check backups and uptime',
        paragraphs: ['Verify that backups complete and can be restored, not just that a backup plugin is installed. Check that key pages return HTTP 200 and that SSL certificates are valid.'],
      },
      {
        heading: '3. Audit links and redirects',
        paragraphs: ['Scan internal links for 404s and 500s, and add 301 redirects when a URL changes. Broken links waste crawl budget and frustrate visitors who are ready to contact you.'],
      },
      {
        heading: '4. Monitor Core Web Vitals',
        paragraphs: ['Core Web Vitals measure loading speed, interactivity, and visual stability. Compress large images, remove unused scripts, and test important landing pages on mobile after any theme or plugin change.'],
      },
      {
        heading: '5. Verify indexing settings',
        paragraphs: ['Confirm that important pages are indexable in Search Console and that the sitemap lists current canonical URLs. A stray noindex setting or staging leftover can remove a page from search results quickly.'],
      },
    ],
  },
  {
    slug: 'paid-ads-budget-alignment',
    title: 'Why Most Small Business Ad Campaigns Waste Budget Early',
    description: 'How to align ad copy, negative keywords, and landing page clarity before scaling your Google or Meta Ads spend.',
    category: 'Performance Marketing',
    date: 'Oct 24, 2026',
    isoDate: '2026-10-24',
    readTime: '6 min read',
    sections: [
      {
        heading: 'Why do small budgets get wasted early?',
        paragraphs: ['Most early waste comes from sending traffic to unclear offers, tracking the wrong events, or running too many small campaigns at once. Platforms need clean conversion signals and enough data to learn; fragmented budgets slow that down.'],
      },
      {
        heading: 'Fix measurement before increasing spend',
        paragraphs: ['Install and validate conversion tracking first. Confirm that a purchase, lead, or inquiry is recorded once, not twice, and that the event matches a real business outcome. Optimizing toward the wrong event teaches the platform to find the wrong people.'],
      },
      {
        heading: 'Match the ad to the landing page',
        paragraphs: ['If an ad promises a specific service or offer, the landing page headline and call to action should repeat that same message. Message mismatch lowers conversion rate and raises cost per acquisition.'],
        points: [
          'Make the headline and CTA reflect the ad promise.',
          'Keep the page fast and readable on mobile.',
          'Show the price, scope, or next step clearly.',
          'Remove distractions that pull visitors away from the main action.',
        ],
      },
      {
        heading: 'Use negative keywords and clean targeting',
        paragraphs: ['On Google Search, add negative keywords so you do not pay for irrelevant queries. On Meta Ads, review placements and audiences, and consolidate overlapping ad sets so each campaign gathers useful conversion data.'],
      },
      {
        heading: 'Judge campaigns by business metrics',
        paragraphs: ['Clicks and impressions describe activity, not profit. Review CPA (cost per acquisition), lead quality, revenue, and customer value before scaling. Increase budget gradually on campaigns that meet a clear target, and test new creative instead of relying on one ad forever.'],
      },
    ],
  },
  {
    slug: 'short-form-video-hooks',
    title: 'Writing Short-Form Video Hooks & Captions That Hold Attention',
    description: 'Practical copywriting frameworks for turning complex B2B and service topics into clear, engaging social posts.',
    category: 'Social Media Marketing',
    date: 'Oct 15, 2026',
    isoDate: '2026-10-15',
    readTime: '4 min read',
    sections: [
      {
        heading: 'What is a hook in short-form video?',
        paragraphs: ['A hook is the first one to three seconds of a video, or the opening line of a caption, that gives viewers a reason to keep watching. It names a specific problem, outcome, or curiosity gap rather than starting with a generic introduction.'],
      },
      {
        heading: 'Start with the viewer’s problem',
        paragraphs: ['Lead with a situation the audience recognizes. For example: "Your ads are getting clicks but no inquiries" speaks directly to a business owner, while "Welcome to my channel" delays the point.'],
        points: [
          'Name the problem in one sentence.',
          'Promise a specific, realistic takeaway.',
          'Use plain language instead of jargon.',
          'Avoid exaggeration that the content cannot support.',
        ],
      },
      {
        heading: 'Structure the body as Hook, Body, CTA',
        paragraphs: ['After the hook, deliver one idea per short segment: explain the cause, show the fix, and give one concrete example. Close with a single call to action, such as asking a question, saving the post, or visiting a linked guide.'],
      },
      {
        heading: 'Test variations before judging the format',
        paragraphs: ['Create two or three hook variations for the same topic and compare watch time, saves, and replies. Performance differences often come from the opening line rather than the topic itself, so small copy tests are cheaper than producing entirely new videos.'],
      },
    ],
  },
];
