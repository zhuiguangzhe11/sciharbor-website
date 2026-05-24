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

## Environment Variables

Create `.env.local` for production:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Used for canonical URLs, Open Graph links, and hreflang alternates.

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
