# Kairo Tours Website

Static Next.js (App Router) website for **Kairo Tours** (**Kairo Expedition**), Trivandrum, Kerala, backed by **Firebase Firestore** and **Firebase Hosting** (Spark free tier).

## Stack & Architecture

- **Framework:** Next.js 15 App Router with static export (`output: "export"` -> `out/`).
- **Styling:** Tailwind CSS 3.4+ extending `kairo-ui-kit/tokens/tailwind.config.js`, paired with `src/tokens/colors.css`, `typography.css`, `spacing.css`, and `motion.css`.
- **Fonts:** Archivo (200–800) + Roboto Condensed (300, 400, 700) loaded via Google Fonts with `display=swap`.
- **Backend:** Firebase Firestore (`enquiries` and `newsletter_subscribers` collections), append-only with strict field allowlists in `firestore.rules` (unexpected fields such as passport or ID uploads are rejected).
- **Single sources of truth:**
  - `src/config/site.ts` — all business facts, phone/WhatsApp/email, address, registration, analytics IDs, and Firebase config.
  - `src/content/data.ts` — destinations (`Kerala`, `Tamil Nadu`), six services, approved About copy, trips schema, offers schema, and stats.
  - `src/content/credits.ts` — image attribution, source URLs, licence URLs, and verification dates.

## Logo Asset Record

- **Supplied file:** `WhatsApp Image 2026-12-09 at 14.59.51.jpeg` (`1280x1280` JPEG, `#012c18` dark green on `#fef9f3` warm off-white).
- **Wordmark note:** The supplied logo reads **KAIRO EXPEDITION**, while site copy uses **Kairo Tours** (and footer legal uses **Kairo Expedition**).
- **Generated assets:** Transparent alpha-matted cutouts in `public/images/logo/` (`h18`, `h20`, `h22` at 1x/2x/3x; `w180` at 1x/2x), plus `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, and `public/og-image.png`.
- **Fallback applied:** Because no white or vector variant was supplied, the header uses `data-hero="false"` (solid white surface) and the footer places the logo on a white plate with `12px` padding. See `OPEN_ITEMS.md` (`O01`).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values as they become available:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g. `https://<project>.web.app` for preview, or the `.com` domain for launch).
- `STRICT_PRODUCTION_CONFIG` — Set to `true` only for final live production validation (`npm run check:prod-config`).
- `NEXT_PUBLIC_PHONE_DISPLAY`, `NEXT_PUBLIC_PHONE_TEL`, `NEXT_PUBLIC_WHATSAPP_NUMBER` — Ashkar Muhammad's phone and WhatsApp numbers.
- `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_OPENING_HOURS`, `NEXT_PUBLIC_INSTAGRAM_URL` — Optional until confirmed.
- `NEXT_PUBLIC_FIREBASE_*` — Firebase Web App config (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` — Optional analytics & Ads conversion tracking.

## Local Commands

```bash
npm install
npm run dev          # Local development server
npm run check:tokens # Verify zero hex, ms, or cubic-bezier outside src/tokens/
npm run build        # Static build to out/
npm run check:copy   # Verify built HTML has no banned or unfinished words
```

## Firebase Hosting & Firestore Setup (Free Spark Tier)

1. Sign in to the Firebase CLI with the hosting Google account (`jeswinjoy3695@gmail.com`):
   ```bash
   firebase login:add jeswinjoy3695@gmail.com
   firebase login:use jeswinjoy3695@gmail.com
   ```
2. Select or create a Firebase project on the Spark (no-cost) plan, enable **Firestore Database** in production mode, and register a **Web App** to copy its `NEXT_PUBLIC_FIREBASE_*` keys into `.env.local`.
3. Update `.firebaserc` with the chosen project ID.
4. Build and deploy:
   ```bash
   npm run build
   firebase deploy --only firestore:rules,hosting
   ```

## Monthly Reporting Routine (Replaces Admin Dashboard)

1. **Enquiries:** Open Firebase Console -> Firestore Database -> `enquiries` collection to review and count enquiries submitted for the month (`created_at`, `form_name`, `page_path`, `utm_source`).
2. **Traffic:** Open Google Analytics 4 (once `NEXT_PUBLIC_GA_MEASUREMENT_ID` is configured) for monthly sessions and `generate_lead` / `whatsapp_click` counts.

## Post-Launch Steps Owned by Client (Non-Code)

- Create and verify **Google Business Profile** for `Kairo Expedition, Karyavattom, Kazhakkoottam 695581, Trivandrum`.
- Verify the final `.com` domain in **Google Search Console** and submit `/sitemap.xml`.
- Configure a permanent `301` redirect from `.in` to `.com` if both domains are registered.
