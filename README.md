# Moteki Storefront

A modern, high-performance e-commerce frontend built with **Next.js 16**, **Tailwind CSS v4**, **Shadcn UI**, and **TypeScript**. Powered by the [Moteki Storefront API](https://docs.moteki.co/fr/storefront/introduction).

## Features

- **Home page** — Hero section, featured collections, product grid
- **Product listing** — Filterable by category, sortable by price/name, paginated
- **Product detail** — Image gallery, description, FAQs, related products
- **Shopping cart** — Slide-out drawer with quantity controls, persisted in localStorage
- **Search** — Full-text search via the Moteki API
- **Collections** — Browse by category
- **Mobile responsive** — Works on all devices
- **SEO optimized** — Server-side rendering, metadata, Open Graph

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your Moteki API key
# Get your key from Plus > Developer in the Moteki dashboard

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the storefront.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MOTEKI_API_URL` | Moteki Storefront API base URL | `https://api.moteki.co/api/v1/storefront` |
| `MOTEKI_API_KEY` | Your Moteki API Bearer token | — |

### Build

```bash
npm run build
npm start
```

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router, Server Components
- [Tailwind CSS v4](https://tailwindcss.com)
- [Shadcn UI](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)
- [TypeScript](https://typescriptlang.org)

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Home page
│   ├── products/         # Product listing & detail pages
│   ├── collections/      # Collection pages
│   └── search/           # Search results
├── components/
│   ├── ui/               # Shadcn UI components
│   ├── layout/           # Navbar, Footer
│   ├── product/          # Product card, grid, filters, gallery
│   ├── cart/             # Cart drawer
│   └── search/           # Search dialog
├── hooks/                # React hooks (cart context)
├── lib/                  # API client, utilities
└── types/                # TypeScript types
```
