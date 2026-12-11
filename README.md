# Sumit Kumar — Portfolio

Updated existing React + Vite portfolio. Original design, assets, theme switch and experience entries are retained. Personal data is centralized in `src/data/profile.js`.

## Local verification (PowerShell)

Use a supported recent Node.js release (Node 22.12+ or 24 LTS recommended).

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production bundle:

```powershell
npm run build
npm run preview
```

## Deploy on Vercel

1. Push the extracted folder to your own GitHub portfolio repository (do not upload node_modules or private environment files).
2. Sign in at https://vercel.com/new and import that repository.
3. Use the Vite preset, project root `.`, install command `npm ci`, build command `npm run build`, and output directory `dist`. These are also set in `vercel.json`.
4. Choose a supported Node runtime (22.x or 24.x). Deploy and check the resulting URL on desktop and mobile.
5. Configure Web3Forms as described below, then redeploy. No real message has been sent during this update.

## Remaining content

- All 11 project descriptions are included; individual `github` and `demo` values remain empty until real URLs are supplied. The existing View All on GitHub button links to the supplied account. Do not invent repository paths.
- Place genuine project screenshots in `src/assets/projects/`, matching each `imageFile` in `src/data/profile.js`.
- The latest available ABAP resume is included; replace it in `src/assets/cv/` if you prefer another resume. This resume contains personal contact details.
- Existing hero illustration and background are retained. Add `src/assets/profile/photo.webp` (or jpg/png) to replace the illustration with an approved profile photo.
- The displayed phone and WhatsApp link use the public number requested; remove or hide them if desired. The WhatsApp account itself has not been verified.
- Existing internship entries lack some dates and details; confirm these and the existing achievements before publishing.

## Verification performed

Source syntax and configuration checks only; dependency installation could not complete in the editing environment because npm registry DNS/network access failed. The Vite production build, browser rendering, form delivery and live deployment must still be verified. No repository push or Vercel deployment was performed.

## Contact form activation

1. Open https://web3forms.com/ and create a form access key for `sumitkumark776@gmail.com`. Verify the recipient email as requested by the service.
2. For local testing, copy `.env.example` to `.env.local` and set `VITE_WEB3FORMS_ACCESS_KEY` to your actual public form access key. Restart Vite.
3. For Vercel, add the same variable in project Settings → Environment Variables, select Production (and Preview if needed), save and redeploy. Vite reads it at build time.
4. Submit a test with your own email address and check Inbox and Spam. Reply should go to the visitor's email. No live delivery is confirmed until you receive this test.
5. If needed, enable provider-side anti-spam features; the local honeypot is only a basic deterrent. The key is public by design and is visible in the Vite bundle. Never put Gmail passwords or private API keys in `VITE_` variables.

The form no longer falls back silently to another form service. A missing key or failed request shows an error and preserves the visitor's message with a manual email fallback.


### Project images
Six supplied WebP images are included in `src/assets/projects/`. Cards use a 16:9 frame and preserve the full image. The SalonEase demo points to `https://salonease7.vercel.app/`. Other supplied dashboards/storefront previews are labeled illustrative because their provenance as actual application screenshots was not verified. Replace them with real screenshots and remove `imageCaption` in `src/data/profile.js` when confirmed. Existing `.env.local` files are not bundled; restore your existing Web3Forms key locally if applicable.
