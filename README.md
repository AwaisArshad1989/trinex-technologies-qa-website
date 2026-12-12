# Trinex Technologies Website

QA-only marketing website for Trinex Technologies.

## Development

Requirements:
- Node.js 22.13 or newer
- npm

```powershell
npm install
npm run dev
```

The application is available at `http://localhost:3000`.

## Checks

```powershell
npm run lint
npm run typecheck
npm run build
```

## Environment

Copy `.env.example` to `.env.local` and replace placeholder values only in a private local or deployment environment.

The contact form is configured for Resend:
- `RESEND_API_KEY`: private API key; never expose in frontend code.
- `RESEND_FROM_EMAIL`: a sender on a verified domain.
- `RESEND_TO_EMAIL`: the approved Trinex enquiry recipient.
- `NEXT_PUBLIC_SITE_URL`: the canonical public website URL.

The in-memory contact rate limit protects the MVP route, but it is reset by serverless instance restarts. Move it to durable storage or a provider edge rate limiter if abuse requires stronger protection.

Do not commit credentials or private client information.

## Deployment handover

The project is ready for a Vercel deployment once the following are supplied:

1. GitHub repository access
2. Purchased domain and DNS access
3. Approved production `NEXT_PUBLIC_SITE_URL`
4. Verified Resend sender domain
5. Resend API key
6. Approved enquiry recipient

### Vercel configuration

- Import the GitHub repository into Vercel.
- Use the Next.js framework preset.
- Set `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `RESEND_TO_EMAIL` in preview and production environments.
- Configure only verified production values in production; use placeholders or separate test values in preview.
- Add the purchased domain only after owner DNS access is available.
- Smoke-test `/`, `/services`, `/projects`, `/contact`, `/privacy`, `/sitemap.xml`, `/robots.txt`, and `/api/contact`.
- Verify email delivery using an approved test recipient before announcing production launch.

### GitHub configuration

The included CI workflow runs lint, strict type-checking and a production build for pushes and pull requests.
