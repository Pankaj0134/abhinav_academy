# Build notes — Abhinav Academy website

## Run it
npm install
npm run dev      # local dev server
npm run build    # production build to dist/

## What's real vs placeholder
Everything in `src/data/content.js` marked `TODO` is a placeholder and must
be replaced before launch:
- Phone number, WhatsApp number, email (currently fake/zeroed)
- Office hours (currently vague — needs real timings)

No topper scores, student counts, years-of-operation, or other stats are
included anywhere in the site. That was a deliberate choice: fabricated
numbers are worse than no numbers. Add a stats/achievements section once
you have real figures — it's a real credibility gap right now and worth
prioritizing.

## What's NOT wired up
- The admissions form (`AdmissionForm.jsx`) does not submit anywhere yet.
  It validates and shows a success state, but no data is sent or stored.
  You need a form backend (e.g. a simple POST endpoint, Formspree, or an
  email service) before this collects real enquiries. The on-screen copy
  reflects this honestly — update it once a backend exists.
- Google Maps embed uses a text address query, not a verified Place ID.
  Confirm it resolves to the correct pin before launch.
- Google Fonts (Fraunces, Inter) load from fonts.googleapis.com. If your
  hosting/network setup blocks that domain, the site falls back to system
  fonts silently — check this in your actual deployment.

## Scope
Built: Home, About, Admissions, Contact — matching the agreed brief.
Not built (intentionally out of scope per our discussion): Careers,
Gallery, Faculty directory, Online Admissions multi-step portal, video
hero, 3D/Three.js elements. These were cut for load performance and
because they need real content (photos, staff bios, job listings) that
doesn't exist yet. Easy to add as new routes later using the same
component patterns.

## Stack
React + Vite + Tailwind + Framer Motion (light use) + React Router +
React Icons. No Three.js, GSAP, or Lenis — cut deliberately for mobile
performance given the "fast, mobile-first" priority you set.
