# TAP Werbeagentur – Website

Production website of **TAP Werbeagentur** (Barsinghausen / Wolfsburg, Germany): **https://tap-werbeagentur.com**

![Home](docs/home.png)

![Werbetechnik](docs/werbetechnik.png)

## Stack
- Next.js 16 (App Router, static export), React 19, TypeScript
- Tailwind CSS 4, GSAP and Framer Motion for animation
- PHP 8 admin dashboard (content and images, without a database)
- Tap-Link: client link pages with QR codes, backed by Firebase Realtime Database
- Hosted on Hostinger

## Highlights
- Rotating arc gallery in the hero section
- Custom design system ("press proof sheet", see `DESIGN.md`)
- Password-protected dashboard for editing the static site
- Multi-page, responsive, German-language content

## Run
```bash
npm install
npm run dev      # development
npm run build    # static export to out/
```

## Not included
Client photos and videos (`public/media`), passwords and the production database address are deliberately left out.
To use the dashboard set your own password hash in `public/admin/lib/auth.php`; for Tap-Link set your own `FIREBASE_URL`.

All brand assets and texts belong to TAP Werbeagentur.
