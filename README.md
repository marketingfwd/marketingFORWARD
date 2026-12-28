# marketingfwd.com

The marketingFORWARD website. Astro builds static pages, and a small Cloudflare Worker serves them and forwards contact form posts to the CRM.

## Work on it

```sh
npm install
npm run dev        # pages only
npm run preview    # full build with the Worker, including the contact form
npm test           # contact form tests
```

## Where things live

| To change | Edit |
| --- | --- |
| Phone, hours, booking calendar, client websites, home page questions | `src/data/site.ts` |
| Service pages | `src/data/services.ts` |
| Client screenshots | `src/assets/clients/<slug>.jpg` |
| Redirects from old addresses | `public/_redirects` |
| Contact form fields sent to the CRM | `worker/lead.js` |

## Settings

| Name | Where | What it does |
| --- | --- | --- |
| `CONTACT_WEBHOOK_URL` | Worker secret: `npx wrangler secret put CONTACT_WEBHOOK_URL` | Receives contact form leads as JSON. Without it the form tells visitors to call. |
| `PUBLIC_GTM_ID` | Build variable | Optional Google Tag Manager container. |

For local form testing, put `CONTACT_WEBHOOK_URL=...` in `.dev.vars`, which is not committed.

## Publish

```sh
npm run deploy
```
