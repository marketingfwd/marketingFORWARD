import { site, type Faq } from './site';

const org = `${site.url}/#organization`;
const person = `${site.url}/michael-saad#person`;

export const organization = (image: string) => ({
  '@type': 'ProfessionalService',
  '@id': org,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/favicon-192.png`,
  image,
  description: site.description,
  telephone: '+1-919-296-0300',
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, postalCode: site.postalCode, addressCountry: 'US' },
  areaServed: { '@type': 'Country', name: 'United States' },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
  founder: { '@id': person },
  sameAs: site.social.map((s) => s.href),
});

export const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': org } };

export const michael = (image: string) => ({
  '@type': 'Person',
  '@id': person,
  name: 'Michael Saad',
  jobTitle: 'Founder and Fractional CMO',
  url: `${site.url}/michael-saad`,
  image,
  worksFor: { '@id': org },
  knowsAbout: ['Growth marketing', 'Performance marketing', 'Demand generation', 'Fractional CMO leadership', 'SEO', 'Paid media'],
});

export const faqPage = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const service = (name: string, description: string, path: string) => ({
  '@type': 'Service', name, serviceType: name, description, url: site.url + path,
  provider: { '@id': org }, areaServed: { '@type': 'Country', name: 'United States' },
});

export const breadcrumbs = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + (path === '/' ? '' : path) })),
});
