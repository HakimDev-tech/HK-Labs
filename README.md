# HK Labs

Official website for HK Labs, an independent digital studio focused on thoughtful websites and digital experiences for service businesses.

## Stack
- Next.js App Router / React
- TypeScript (strict)
- Tailwind CSS v4
- Motion-ready architecture (subtle CSS transitions; no animation dependency required yet)
- Lucide icons

## Local development
```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Contact form
The contact form currently validates input in the browser and prepares a local enquiry summary for copying. It **does not send or store submissions**. This is intentional: no recipient or delivery provider has been configured, and the interface must not imply that a message was sent.

To activate delivery, choose a provider (for example Resend), implement a server-side route/action with server-side schema validation and rate limiting, and configure server-only environment variables such as:
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Do not expose provider credentials with a `NEXT_PUBLIC_` prefix. Add origin checks, rate limiting, spam protection and clear success/error states before enabling live delivery.

## Deployment on Vercel
1. Import `HakimDev-tech/HK-Labs` into Vercel.
2. Keep the framework preset as Next.js and the root directory as `./`.
3. Deploy. No environment variables are required for the current static/contact-fallback version.
4. Add a verified contact delivery provider before accepting live submissions.
5. Add the production domain to the project when ready.

The configured canonical origin is `https://hk-labs.vercel.app`; update metadata and sitemap if the production domain changes.

## Portfolio integrity
All five portfolio businesses are fictional concept projects. Their business context and outcomes are hypothetical. No client engagement, testimonial, certification or measured result is claimed.
