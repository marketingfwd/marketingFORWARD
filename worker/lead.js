// Validates a contact form post and shapes it into flat keys that are easy to map in the CRM.
const LIMITS = {
  company_name: 200, website: 300, first_name: 100, last_name: 100,
  email: 254, phone: 40, message: 5000,
};
const REQUIRED = ['company_name', 'website', 'first_name', 'last_name', 'email', 'phone'];
const ATTRIBUTION = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'gclid', 'fbclid', 'msclkid', 'referrer', 'landing_page',
];

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export function parseLead(data, now = new Date()) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { errors: ['form'] };
  if (text(data.fax_number, 200)) return { spam: true };

  const lead = {};
  for (const [key, max] of Object.entries(LIMITS)) lead[key] = text(data[key], max);

  const errors = REQUIRED.filter((key) => !lead[key]);
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push('email');
  if (lead.phone && lead.phone.replace(/\D/g, '').length < 10) errors.push('phone');
  if (errors.length) return { errors };

  const attribution = data.attribution && typeof data.attribution === 'object' ? data.attribution : {};
  for (const key of ATTRIBUTION) lead[key] = text(attribution[key], 500);

  return {
    lead: {
      ...lead,
      name: `${lead.first_name} ${lead.last_name}`,
      sms_consent: data.sms_consent === true ? 'yes' : 'no',
      source: 'marketingfwd.com contact form',
      page: text(data.page, 300),
      submitted_at: now.toISOString(),
    },
  };
}
