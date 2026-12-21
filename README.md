# Mudra Website

Public marketing website for **MUDRA — CRM + Analytics + Innovation**.

## Stack
- Next.js 16 App Router + TypeScript
- Tailwind CSS v4
- Cloudflare Workers via OpenNext

## Local development

```bash
npm install
npm run dev
```

## Cloudflare Workers Builds

Connect this repository to Cloudflare Workers Builds.
- Production branch: `main`
- Build command: `npx @opennextjs/cloudflare build`
- Deploy command: `npx @opennextjs/cloudflare deploy`

For local preview and deploy:

```bash
npm run preview
npm run deploy
```

## Notes
- Homepage is based on the supplied Stitch export and design-system reference.
- Official Mudra logo and supplied leadership portraits are stored in `public/images`.
- Team: Sanskar Awasthi — Founder; Shambhavi Srivastava — CEO; Arya Agarwal — CTO.
- The demo form currently provides front-end acknowledgement only. Enquiries are **not persisted** yet. Connect a protected server endpoint and isolated marketing database before public lead capture.
- Never expose Supabase service-role credentials in browser code.
- Production deployment and DNS are intentionally not configured by this repository commit.
