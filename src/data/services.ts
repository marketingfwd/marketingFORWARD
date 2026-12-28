import type { Faq } from './site';

export type Service = {
  slug: string; name: string; short: string; title: string; description: string;
  h1: string; answer: string; includes: [string, string][]; fit: string[]; faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'seo',
    name: 'SEO and AI search',
    short: 'Get found in Google, in maps and in AI answers when someone nearby needs what you sell.',
    title: 'SEO and AI Search Services for Multi-Location Businesses',
    description: 'Keyword research, technical SEO, local pages and content that help customers find you in Google, Maps and AI assistants. Based near Raleigh, NC.',
    h1: 'Be the answer when customers search',
    answer: 'Search engine optimization is the work of making your website easy to find, understand and trust. We handle the research, the technical fixes, the pages and the links, so that Google and AI assistants have clear, accurate information to show about your business.',
    includes: [
      ['Keyword and competitor research', 'What your customers actually type or ask, who shows up today, and where you can realistically win.'],
      ['Technical optimization', 'Crawling, indexing, speed, mobile layout, redirects and structured data.'],
      ['Local and location pages', 'Useful pages for the places you serve, matched to your Google Business Profiles.'],
      ['Content that answers questions', 'Pages that give a straight answer first, then the detail a buyer needs to decide.'],
      ['Link building', 'Mentions and links from sites that make sense for your industry and region.'],
      ['Reporting', 'Rankings and traffic, tied to the calls and forms they produce.'],
    ],
    fit: ['You rely on referrals and want a second steady source of leads.', 'Competitors outrank you in towns you already serve.', 'You are about to rebuild a website and cannot afford to lose its rankings.'],
    faqs: [
      { q: 'How long does SEO take to work?', a: 'Technical fixes can show up within weeks. New rankings in competitive markets usually take several months, and they depend on your starting point, your competitors and how much good content you publish.' },
      { q: 'How do you optimize for AI search?', a: 'Mostly by doing SEO well. AI assistants draw on pages they can crawl and trust, so we focus on clear answers, accurate business details, first-hand expertise and a technically sound site.' },
    ],
  },
  {
    slug: 'paid-media',
    name: 'Paid media',
    short: 'Search, social, display, video and streaming ads, managed around cost per lead and return.',
    title: 'Paid Media Management: PPC, Social, Display and CTV',
    description: 'PPC, paid social, display, video, direct mail and connected TV campaigns managed to improve return on ad spend. Talk to marketingFORWARD.',
    h1: 'Put your ad budget where the leads are',
    answer: 'Paid media management is planning, buying and improving ads so that each dollar brings in more business. We run search, social, display, video, direct mail and connected TV campaigns, and we move budget toward what is producing customers.',
    includes: [
      ['Search ads', 'Campaigns on Google and Bing for people already looking for your service.'],
      ['Paid social', 'Targeted campaigns on the platforms your customers use.'],
      ['Display and video', 'Ads that build awareness and bring past visitors back.'],
      ['Connected TV and direct mail', 'Reach by household and neighborhood when local coverage matters.'],
      ['Landing pages', 'Pages built for one offer and one next step.'],
      ['Conversion tracking', 'Calls, forms and bookings tied to the campaign that produced them.'],
    ],
    fit: ['You need leads sooner than SEO can deliver them.', 'You are spending on ads and cannot tell what is working.', 'You are opening a location or launching a new service.'],
    faqs: [
      { q: 'What is ROAS?', a: 'ROAS stands for return on ad spend. It is the revenue your ads bring in divided by what you spent on them. A ROAS of 4 means four dollars of revenue for every dollar of advertising.' },
      { q: 'Which ad channel should I start with?', a: 'If people already search for what you sell, search ads are usually the best first test because the intent is there. If they do not know to look for you yet, social and video tend to do more.' },
    ],
  },
  {
    slug: 'websites',
    name: 'Website design and development',
    short: 'Fast, clear websites that show your work and make it easy to get in touch.',
    title: 'Website Design and Development for Growing Businesses',
    description: 'Fast, mobile-friendly websites designed to turn visitors into leads. See recent work for contractors, manufacturers, HVAC companies and caterers.',
    h1: 'A website that earns its keep',
    answer: 'We design and build websites that load quickly, read clearly on a phone and give visitors an obvious next step. Every site is planned around how your customers choose, and it ships with SEO and tracking already in place.',
    includes: [
      ['Planning and copy', 'The pages you need, what each one has to say, and the words themselves.'],
      ['Custom design', 'A look that belongs to your company, not a template with your logo on it.'],
      ['Development', 'Lightweight, responsive code that scores well on speed and accessibility.'],
      ['Search setup', 'Titles, structured data, sitemaps and redirects from your old addresses.'],
      ['Forms and booking', 'Leads go straight into your CRM, with the source attached.'],
      ['Conversion improvements', 'Changes after launch based on what visitors actually do.'],
    ],
    fit: ['Your site is slow, dated or hard to use on a phone.', 'You get traffic but few calls or forms.', 'Your business has outgrown what the site says about it.'],
    faqs: [
      { q: 'Will a redesign hurt my Google rankings?', a: 'It can if old addresses disappear. We map every existing page to its new home and set up permanent redirects, so that search engines carry your history over.' },
      { q: 'Can my website connect to my CRM?', a: 'Yes. Forms and bookings can go directly into your CRM, along with the campaign or search that brought the visitor in.' },
    ],
  },
  {
    slug: 'crm-automation',
    name: 'CRM and marketing automation',
    short: 'Every lead answered, followed up and tracked, without someone remembering to do it.',
    title: 'CRM Setup and Marketing Automation Services',
    description: 'CRM setup, integration and automated email and text follow-up, so no lead goes unanswered. marketingFORWARD, near Raleigh, NC.',
    h1: 'Follow up with every lead, every time',
    answer: 'Marketing automation uses your CRM to reply to leads, send reminders and keep customers informed without manual work. We set up the system, connect it to your website and ads, and write the messages that go out.',
    includes: [
      ['CRM setup and integration', 'One record for each customer, connected to your forms, calls and calendar.'],
      ['Lead management', 'A pipeline that shows where every opportunity stands and who owns it.'],
      ['Automated follow-up', 'Email and text sequences that start as soon as a lead comes in.'],
      ['Customer journeys', 'Messages that change with what the customer has done.'],
      ['Appointment reminders', 'Fewer missed visits and less time on the phone.'],
      ['Campaign measurement', 'Results in real time, from first click to signed job.'],
    ],
    fit: ['Leads wait hours for a reply, or never get one.', 'Customer details live in inboxes and spreadsheets.', 'You own a CRM that nobody uses.'],
    faqs: [
      { q: 'What is the difference between a CRM and marketing automation?', a: 'A CRM stores who your customers are and where each deal stands. Marketing automation acts on that information by sending the right message or assigning the next task. They work best when they are connected.' },
      { q: 'Can you work with the CRM we already have?', a: 'Usually, yes. We start by looking at what you use today and what it can do before suggesting a change.' },
    ],
  },
  {
    slug: 'content-email-social',
    name: 'Content, email and social',
    short: 'A steady plan for what you publish, where it goes and what it is meant to do.',
    title: 'Content Marketing, Email and Social Media Services',
    description: 'Content calendars, blog posts, video, email campaigns and social media managed as one plan. marketingFORWARD, near Raleigh, NC.',
    h1: 'Say something worth reading, regularly',
    answer: 'Content marketing earns attention by being useful before anyone is ready to buy. We plan the topics, produce the pieces and send them out through your website, email list and social channels on a calendar you can see.',
    includes: [
      ['Content calendar', 'What is going out, when, and which goal it supports.'],
      ['Articles, video and graphics', 'Pieces that use what your team knows from doing the work.'],
      ['Email campaigns', 'Newsletters, offers and automated sequences for each part of your list.'],
      ['List segmentation', 'Messages matched to customers, past customers and new leads.'],
      ['Social media', 'A plan for each platform, regular posting and replies.'],
      ['Performance tracking', 'What people read, click and act on, used to plan the next month.'],
    ],
    fit: ['Your blog and social pages have gone quiet.', 'You have a customer list and rarely write to it.', 'Your team has the knowledge but no time to publish it.'],
    faqs: [
      { q: 'Is email marketing still worth it?', a: 'Yes, particularly for businesses with repeat or seasonal customers. You own your list, so reaching it does not depend on an ad auction or a social media algorithm.' },
      { q: 'Do you write the content for us?', a: 'Yes. We draw the expertise out of your team in short conversations, write the piece, and you approve it before it is published.' },
    ],
  },
];
