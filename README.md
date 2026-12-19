# Elite Doggy Spaw Homebase

A boutique, multi-page, mobile-responsive React website for **Elite Doggy Spaw Homebase** in **Smithfield, NC** — a calm, cage-free 1-on-1 pet grooming studio.

Built with **React 19**, **Vite**, **Tailwind CSS**, **React Router**, **Framer Motion**, and **Lucide Icons**, and preconfigured for seamless **GitHub** push and **Vercel** deployment.

## Features

- **Boutique Pet Spa Landing Page (`/`)** — Editorial hero, cage-free 1-on-1 care pillars, featured packages preview, before/after showcase, 3-step intake workflow, client reviews, and clear calls to action.
- **Breed Size Pricing & Packages (`/services`)** — Interactive dog size selector (Small, Medium, Large, XL) with real-time pricing for Signature Spa Bath, Full Groom & Style, Puppy's First Spaw, Senior Comfort Groom, and à la carte add-ons.
- **Online Appointment Booking Calendar (`/book`)** — Multi-step interactive calendar picker, live time-slot selection, owner & pup intake form, optional inline rabies record upload, confirmation summary with reference code, and `localStorage` persistence for upcoming demo bookings.
- **Rabies Vaccination Record Upload Portal (`/vaccines`)** — Drag-and-drop PDF/JPG/PNG/HEIC upload with live image preview, expiration-date compliance validator (`Compliant`, `Expiring Soon`, `Expired`), and saved records tracker.
- **Client Pup Transformation Gallery (`/gallery`)** — Interactive drag/touch/keyboard Before & After comparison slider, category filters, and lightbox detail modals linking directly to booking.
- **Contact & FAQ (`/contact`)** — Studio story, hours, direct call/text links `(757) 812-1113`, Smithfield NC details, FAQ accordion, and callback request form.
- **Custom Logo Emblem** — Bespoke botanical dog spa mark stored in `src/assets/logo.jpg` plus crisp vector favicon at `public/favicon.svg`.

> **Demo Persistence Notice:** Appointment bookings and uploaded vaccination records are stored locally in the visitor's browser (`localStorage`) so the full intake flow works cleanly without requiring a backend database. To store records centrally in production, connect `/book` and `/vaccines` to a backend such as Vercel Blob + Postgres or Supabase.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Push to GitHub

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Vercel auto-detects **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

`vercel.json` is already included with SPA route rewrites so deep links and page refreshes on `/services`, `/book`, `/vaccines`, `/gallery`, and `/contact` resolve cleanly.

## Business Details

- **Business:** Elite Doggy Spaw Homebase
- **Location:** Smithfield, NC
- **Phone / Text:** (757) 812-1113
