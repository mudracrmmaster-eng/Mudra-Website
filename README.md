# Mudra Website

Public marketing website for **MUDRA — CRM + Analytics + Innovation**.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Cloudflare Workers via OpenNext

## Local development

```bash
npm install
npm run dev
```

## Cloudflare preview and deployment

```bash
npm run preview
npm run deploy
```

Connect this repository to Cloudflare Workers Builds using production branch `main`.
- Build command: `npm run build:cf`
- Deploy command: `npx opennextjs-cloudflare deploy`

## Notes
- Homepage is based on the supplied Stitch export and its design-system document.
- Official Mudra logo and supplied leadership portraits are in `public/images`.
- The demo form is currently a front-end prototype. It does not persist submissions. Connect a protected server endpoint and isolated marketing database before launching lead capture publicly.
- Never expose Supabase service-role credentials in browser code.
- Production DNS and deployment are not configured by this commit.
