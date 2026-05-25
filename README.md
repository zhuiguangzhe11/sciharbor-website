# SciHarbor

Production-ready multilingual website foundation for **SciHarbor** — a scientific infrastructure startup.

## Tech Stack

- **Next.js 15+** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **next-intl** (i18n)

## Supported Languages

| Locale | URL prefix |
|--------|------------|
| English (default) | `/en` |
| Chinese | `/zh` |
| French | `/fr` |
| Spanish | `/es` |

## Project Structure

```
├── messages/          # Translation JSON files (en, zh, fr, es)
├── public/            # Static assets
├── src/
│   ├── app/
│   │   ├── [locale]/  # Locale-scoped pages
│   │   └── globals.css
│   ├── components/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── layout/    # Navbar, Footer, LanguageSwitcher
│   │   └── ui/        # Button, Card, Section, PageHeader
│   ├── i18n/          # next-intl routing & request config
│   ├── lib/           # SEO metadata helpers
│   └── middleware.ts  # Locale detection & redirects
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18+ (20+ recommended)
- npm, yarn, or pnpm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to your preferred locale (e.g. `/en`).

### Production build

```bash
npm run build
npm start
```

## Deploy to Vercel (GitHub → Global)

Production build verified locally. Connect GitHub for automatic deploys on every push.

### 1. Import on Vercel

1. Open [vercel.com/new](https://vercel.com/new)
2. Sign in with **GitHub**
3. Import **`zhuiguangzhe11/sciharbor-website`**
4. Vercel auto-detects **Next.js** — keep defaults:
   - Build Command: `npm run build`
   - Output: Next.js default
5. Add environment variables:

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SITE_URL` | `https://sciharbor.tech` (or your Vercel URL until the domain is live) |
   | `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Your Formspree form ID from `https://formspree.io/f/mvzybwny` |

6. Click **Deploy**

Your site will be live at `https://sciharbor-website.vercel.app` (or similar) within ~2 minutes.

### 2. Custom domain (`sciharbor.tech`)

1. Vercel project → **Settings** → **Domains**
2. Add `sciharbor.tech` and `www.sciharbor.tech`
3. At your DNS provider, add the records Vercel shows (usually `A` + `CNAME`)
4. Update `NEXT_PUBLIC_SITE_URL` to `https://sciharbor.tech` and redeploy

### 3. Continuous deployment

Every `git push` to `main` on GitHub triggers a new Vercel production deployment automatically.

```
Cursor → git push → GitHub → Vercel build → Global CDN
```

## Environment Variables

Create `.env.local` for local development or mirror the same values in Vercel:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_FORMSPREE_FORM_ID=mvzybwny
```

Used for canonical URLs, Open Graph links, hreflang alternates, and the contact form submission endpoint.

## Features

- **Multilingual routing** with always-prefixed locales (`/en`, `/zh`, etc.)
- **Persistent language** via `NEXT_LOCALE` cookie (1-year expiry)
- **SEO-ready** metadata with hreflang alternates per page
- **Responsive** navbar with mobile drawer
- **Framer Motion** animations on hero and cards
- **Deep-tech design** — white + navy palette, rounded cards, premium spacing

## Pages

| Route | Description |
|-------|-------------|
| `/[locale]` | Home |
| `/[locale]/services` | Services |
| `/[locale]/about` | About |
| `/[locale]/projects` | Projects |
| `/[locale]/contact` | Contact |

## License

Private — SciHarbor © 2026
