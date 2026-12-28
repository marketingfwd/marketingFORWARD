import { services } from '../data/services';
import { clients, homeFaqs, site } from '../data/site';

// A plain-text summary for AI assistants, built from the same data as the pages (see llmstxt.org).
const link = (name: string, path: string, note: string) => `- [${name}](${site.url}${path}): ${note}`;

const body = `# ${site.name}

> ${site.description}

- Location: ${site.city}, ${site.region} ${site.postalCode}. Serves businesses across the United States.
- Phone: ${site.phone}
- Hours: ${site.hours}
- Founder: Michael Saad, fractional CMO

## Services

${link('All marketing services', '/marketing-services', 'Overview of everything we do.')}
${services.map((s) => link(s.name, `/services/${s.slug}`, s.description)).join('\n')}
${link('AI for home services', '/ai-home-services', 'AI phone, chat and follow-up for home services companies.')}
${link('Fractional CMO', '/michael-saad', 'Part-time chief marketing officer leadership from Michael Saad.')}

## Company

${link('About', '/about-us', 'Who we are and how we work.')}
${link('Book a meeting', '/book-a-meeting', 'Pick a time for a free 30-minute meeting.')}
${link('Contact', '/contact', 'Send a message or call.')}

## Client websites

${clients.map((c) => `- [${c.name}](${c.href}): ${c.industry}, ${c.place}`).join('\n')}

## Common questions

${homeFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;

export const GET = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
