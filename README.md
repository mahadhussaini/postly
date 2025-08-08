# Postly

AI-powered Content Calendar & Collaboration SaaS. Plan, create, and publish social media content across Instagram, X (Twitter), LinkedIn, and Facebook — with AI assistance.

## Features
- Auth & Workspaces: Email/Google login, roles (Admin/Editor/Viewer), organizations & teams
- Content Calendar: Monthly drag-and-drop scheduling, filters (platform/campaign/assignee), color-coded status
- AI Assistance: Post ideas, caption/hashtag suggestions, image idea prompts (OpenAI)
- Collaboration: Commenting, version history, activity logs per post
- Billing: Stripe checkout/portal, plan limits (Free/Basic/Premium)
- Roadmap: Multi-platform publishing, analytics, exportable reports (PDF/CSV)

## Tech Stack
- Frontend: Next.js (App Router, TypeScript), Tailwind CSS
- Auth: NextAuth.js v5 (Prisma adapter)
- Backend: Next.js Route Handlers (API), Prisma ORM
- Database: PostgreSQL
- Real-time: (Planned) Socket.io/WebSockets
- Storage: (Planned) S3/Cloudinary
- AI: OpenAI SDK
- Payments: Stripe (Checkout, Billing Portal, Webhooks)

## Quick Start
1) Prerequisites
- Node.js 18+
- PostgreSQL 13+

2) Configure environment
- Copy `.env.example` to `.env.local` and fill values:
  - Core: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`
  - Google OAuth: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
  - Email (optional): `EMAIL_SERVER_HOST`, `EMAIL_SERVER_PORT`, `EMAIL_SERVER_USER`, `EMAIL_SERVER_PASSWORD`, `EMAIL_FROM`
  - OpenAI: `OPENAI_API_KEY`
  - Stripe: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PRICE_BASIC`, `NEXT_PUBLIC_STRIPE_PRICE_PREMIUM`

3) Install & setup
```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
```

4) Run
```bash
npm run dev
# open http://localhost:3000
```

## Directory Highlights
- `src/app` — App Router pages and API route handlers
  - `api/ai/*` — AI ideas, captions, hashtags, image prompts
  - `api/calendar` — Calendar data (posts within a date range + filters)
  - `api/posts` — Create/update posts, comments, versions
  - `api/billing/*` — Stripe checkout, portal, webhook
  - `calendar/` — Calendar UI
  - `ai/` — AI tools UI
  - `billing/` — Pricing/Billing UI
- `src/components` — UI components
  - `calendar/*` — Calendar grid & filters
  - `posts/*` — Post editor, comments, versions
  - `marketing/*` — Landing page sections (logos, stats, tabs, testimonials, FAQ)
  - `layout/*` — Site header/footer, theme toggle
- `src/lib` — Integrations/utilities (`auth`, `prisma`, `stripe`, `openai`, `org`)
- `prisma/schema.prisma` — Database schema

## Authentication
- NextAuth v5 with Prisma adapter
- Providers: Google OAuth, Email
- Protected routes: `/dashboard`, `/calendar`, `/ai`, `/posts/*`, `/billing`

## Billing (Stripe)
- Start checkout: `POST /api/billing/checkout` with `{ priceId }`
- Billing portal: `POST /api/billing/portal`
- Webhook: `POST /api/billing/webhook` (set endpoint in Stripe; uses `STRIPE_WEBHOOK_SECRET`)
- Plan limits enforced in `POST /api/posts` by monthly post count (Free 30 · Basic 200 · Premium 1000)

## AI Endpoints
- Ideas: `GET /api/ai/ideas?platform&industry&campaignName&tone&numIdeas`
- Captions: `POST /api/ai/caption` { prompt, platform, tone, length, includeEmojis, link? }
- Hashtags: `POST /api/ai/hashtags` { topic, platform, numTags }
- Image ideas: `POST /api/ai/image-ideas` { topic, style, platform, numIdeas }

## Development Scripts
- `npm run dev` — start dev server
- `npm run build` — build
- `npm run start` — start production build
- `npm run lint` — lint

## Notes
- Dark mode supported; toggle in the header. Preference is saved in localStorage.
- Default org is created for a user on first use; memberships/roles supported.
- Some roadmap items (publishing, analytics, exports) are stubs or planned.

## Troubleshooting
- If Prisma types are missing: `npx prisma generate`
- If DB schema is out of date: `npx prisma migrate dev`
- Stripe webhooks locally: use Stripe CLI to forward events to `/api/billing/webhook`.