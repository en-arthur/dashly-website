# Dashly — Next.js Landing Page

Responsive, mobile-first waitlist landing page for **Dashly**, a delivery service launching in Sekondi-Takoradi, Ghana.

## Stack

- **Next.js 14** (App Router, static export)
- **React 18**
- **CSS Modules** — zero external CSS library
- **Lucide-style SVG icons** inlined as components
- **Inter** via Google Fonts (`next/font/google`)

## Project structure

```
dashly/
├── app/
│   ├── layout.js          # Root layout + metadata
│   ├── page.js            # Home page (all sections composed)
│   └── globals.css        # Design tokens + global utilities
├── components/
│   ├── Navbar/            # Sticky nav with mobile drawer
│   ├── Hero/              # Headline + waitlist form + phone mockup
│   ├── BenefitsStrip/     # 4-benefit grid bar
│   ├── HowItWorks/        # 3-step process
│   ├── FeaturesGrid/      # 6-feature card grid
│   ├── ElectricFleet/     # Dark feature section
│   ├── ForBusinesses/     # Business use-cases
│   ├── Coverage/          # City coverage map + list
│   ├── FAQ/               # Accordion FAQ
│   ├── FinalCTA/          # Dark waitlist CTA
│   ├── Footer/            # Footer with links + socials
│   ├── WaitlistForm/      # Reusable phone waitlist form
│   ├── WaitlistModal/     # Accessible modal wrapping WaitlistForm
│   └── PhoneMockup/       # SVG phone illustration
└── public/
    └── robots.txt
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

- Waitlist form submissions are simulated with a 800ms delay. Connect to your API or a form service (e.g. Formspree, Loops, Mailchimp) in `WaitlistForm.js`.
- Pricing, delivery time, and coverage claims are intentionally left as placeholders (`[X]`) where real data is not available.
- Colour tokens and typography live in `app/globals.css` as CSS custom properties — change once, applies everywhere.
- All sections are accessible: AA contrast, focus rings, `aria-*` labels, screen-reader-only text where needed.
