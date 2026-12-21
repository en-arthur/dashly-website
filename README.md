# Dashly — Next.js Website

Responsive, mobile-first production website for **Dashly**, a same-day and express motorcycle delivery service operating in Sekondi-Takoradi, Ghana.

## Stack

- **Next.js 14** (App Router, static export)
- **React 18**
- **Framer Motion** — subtle scroll and UI transitions
- **CSS Modules** — zero external CSS library
- **Inter** via Google Fonts (`next/font/google`)

## Project structure

```
dashly/
├── app/
│   ├── layout.js          # Root layout + metadata + viewport
│   ├── page.js            # Home page (all sections composed)
│   ├── not-found.js       # Custom 404 page
│   ├── about/page.js      # About Us page
│   ├── terms/page.js      # Terms of Service page
│   ├── privacy/page.js    # Privacy Policy page
│   └── globals.css        # Design tokens + global utilities
├── components/
│   ├── Navbar/            # Sticky nav with mobile drawer
│   ├── Hero/              # Headline + delivery CTAs + phone mockup
│   ├── BenefitsStrip/     # 4-benefit grid bar
│   ├── HowItWorks/        # 3-step process
│   ├── FeaturesGrid/      # 6-feature card grid
│   ├── ElectricFleet/     # Dark motorcycle fleet section
│   ├── ForBusinesses/     # Business use-cases
│   ├── Developers/        # Dispatch REST API & webhooks showcase
│   ├── Coverage/          # City coverage map + active zones
│   ├── FAQ/               # Accordion FAQ
│   ├── FinalCTA/          # Dark booking & contact CTA
│   ├── Footer/            # Footer with links + contact
│   ├── BookingModal/      # Accessible delivery & business/API modal
│   ├── EditorialPage/     # Shared shell for About, Terms, Privacy
│   ├── Motion/            # Reduced-motion-aware Framer Motion helpers
│   └── PhoneMockup/       # SVG phone illustration
└── public/
    ├── manifest.webmanifest
    ├── robots.txt
    └── sitemap.xml
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build (static export)

```bash
npm run build
```

Output is in `out/`.

## Notes

- Colour tokens and typography live in `app/globals.css` as CSS custom properties — change once, applies everywhere.
- All sections are accessible: AA contrast, focus rings, `aria-*` labels, and reduced-motion support.
