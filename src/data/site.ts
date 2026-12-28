export const site = {
  name: 'marketingFORWARD',
  legalName: 'marketingFORWARD, LLC',
  url: 'https://marketingfwd.com',
  phone: '(919) 296-0300',
  phoneHref: 'tel:+19192960300',
  city: 'Holly Springs',
  region: 'NC',
  postalCode: '27540',
  hours: 'Monday to Friday, 8:00 am to 5:00 pm ET',
  bookingWidget: 'https://api.leadconnectorhq.com/widget/booking/DCthsvRQW9k9PgceEVk1',
  gtmId: 'GTM-TGJV9B6Z',
  description:
    'marketingFORWARD is a growth marketing agency near Raleigh, NC. We plan, build and run marketing for small and mid-sized, multi-location businesses.',
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/marketingforward' },
    { name: 'Facebook', href: 'https://www.facebook.com/mktg.forward' },
    { name: 'Instagram', href: 'https://www.instagram.com/mktgforward/' },
  ],
};

// Client websites shown on the home page. Screenshots are src/assets/clients/<slug>.jpg.
export const clients = [
  { slug: 'longleaf-deck-co', name: 'Longleaf Deck Co.', industry: 'Decks and outdoor living', place: 'Raleigh, NC', href: 'https://longleafdeckco.com/', wide: true },
  { slug: 'alternative-hvac', name: 'Alternative HVAC Solutions', industry: 'Heating and cooling', place: 'San Carlos, CA', href: 'https://alternativehvacs.com/' },
  { slug: 'relayaire', name: 'RelayAire', industry: 'Home comfort and air quality', place: 'United States', href: 'https://relayaire.com/' },
  { slug: 'michaels-catering', name: 'Michaels’ Catering', industry: 'Catering and events', place: 'Champaign-Urbana, IL', href: 'https://michaelscateringevents.com/' },
  { slug: 'skyline-builders', name: 'Skyline Builders', industry: 'Steel and post-frame buildings', place: 'Hesston, KS', href: 'https://skylinebuilders-llc.com/' },
  { slug: 'dec-metals', name: 'DEC Metals', industry: 'Metal fabrication', place: 'Lakeland, FL', href: 'https://decmetals.com/' },
  { slug: 'odyssey-contracting', name: 'Odyssey Contracting', industry: 'Remodeling and roofing', place: 'Garner, NC', href: 'https://odysseycontracting.com/', wide: true },
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  { q: 'What does marketingFORWARD do?', a: 'marketingFORWARD plans, builds and runs marketing for small and mid-sized, multi-location businesses. That covers strategy, SEO, paid media, content, websites, email, CRM and marketing automation, and part-time CMO leadership.' },
  { q: 'What kinds of businesses do you work with?', a: 'Our clients include home services, construction, HVAC, manufacturing and catering businesses. Our founder has also led marketing in automotive, retail, healthcare, sports, education and technology.' },
  { q: 'Do you work on retainer or by the project?', a: 'Both. A retainer gives you ongoing strategy, campaign management and reporting. A project covers one defined job, such as a new website, a CRM setup or an SEO overhaul.' },
  { q: 'What is a fractional CMO?', a: 'A fractional CMO is an experienced chief marketing officer who works for your company part time. You get senior direction on budget, priorities and team without the cost of a full-time executive.' },
  { q: 'How much does it cost?', a: 'It depends on scope, so we do not publish a price list. Bring your goals and your current budget to a 30-minute meeting and we will talk through what makes sense.' },
  { q: 'Where are you located?', a: 'We are in Holly Springs, North Carolina, just outside Raleigh. We work with clients across the United States.' },
];
