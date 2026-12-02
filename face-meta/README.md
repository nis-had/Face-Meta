# Face-Meta

A web app that estimates visible skin traits from a photo in the browser, then builds a morning and evening skincare routine with a plain-language reason for each step.

Face-Meta gives general cosmetic skincare insights. It is **not a medical device** and does not diagnose anything.

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Configuration](#configuration)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Privacy](#privacy)
- [Known limitations](#known-limitations)
- [Design documents](#design-documents)

## Features

- Consent screen before any camera access, with all options off by default
- Scan from the camera or an uploaded JPG, PNG or WebP photo
- Image quality checks before analysis
- Estimates for oiliness, dryness, redness, uneven tone and acne across five face regions
- Morning and evening routine that respects declared sensitivities
- No accounts and no image database

**Tech:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, MediaPipe Face Landmarker, Zustand, Zod, Radix UI, Framer Motion, Vitest.

## Getting started

**Requirements**

- Node.js 18.17 or newer (last verified on 25.4)
- npm
- An internet connection when scanning, because the face model is downloaded at run time
- A camera, or a photo to upload

**Install and run** from this folder:

```bash
npm install
npm run dev -- -H 127.0.0.1
```

Open <http://localhost:3000>. The `-H 127.0.0.1` option keeps the server reachable only from your own computer (see [Known limitations](#known-limitations)).

`npm install` prints deprecation and vulnerability warnings. These do not stop the install.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build and type-check |
| `npm start` | Serve the production build (run `build` first) |
| `npm test` | Run the routine-rule tests |

`npm run lint` is listed in `package.json`, but ESLint is not set up in this project.

## Configuration

No configuration is needed to run the app. To change the defaults, create `.env.local` in this folder:

```ini
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_SERVER_VISION=false
VISION_API_KEY=
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://face-meta.vercel.app` | Base URL for page metadata and the sitemap |
| `NEXT_PUBLIC_ENABLE_SERVER_VISION` | off | Sends the captured image to `/api/analyze` instead of analysing it in the browser |
| `VISION_API_KEY` | empty | Required by `/api/analyze` when server mode is on |

> **Server mode is a placeholder.** `/api/analyze` does not call any vision service. It returns the same fixed result for every image, so leave this off.

Restart the dev server (or rebuild) after changing these values.

## How it works

1. **Consent** (`/scan`): you choose what, if anything, is kept for the session.
2. **Capture:** take a photo or upload one.
3. **Face detection:** MediaPipe finds facial landmarks in the browser.
4. **Quality check:** `lib/quality.ts` rejects unsuitable images and says why.
5. **Analysis:** `lib/analyzer.ts` measures shine, colour and texture from pixels in each face region. These are rule-based estimates, not a trained skin model.
6. **Results** (`/results`): `data/rules.ts` turns the findings and your preferences into a routine.

## Project structure

```text
app/
  page.tsx            Landing page
  scan/               Consent and camera / upload
  results/            Scores, face map and routine
  faq/  privacy/      Information pages
  api/analyze/        Optional server analysis (placeholder)
components/
  landing/  layout/  motion/  results/  scan/  ui/
lib/
  analyzer.ts         Skin trait estimation
  quality.ts          Image quality checks
data/
  content.ts          Page copy
  rules.ts            Routine generation
  rules.test.ts       Tests for the routine rules
store/
  useScanStore.ts     Session state (Zustand)
types/
  skin.ts             Shared types and Zod schemas
public/               Static assets
```

> `setup.mjs` appears to regenerate project files from embedded copies. Do not run it on an existing checkout, as it would likely overwrite your changes.

## Privacy

- By default, images are analysed in the browser and are not uploaded or saved.
- Scan results are held in memory only and are lost when the page is reloaded.
- The MediaPipe runtime and face model are downloaded from jsDelivr and Google Cloud Storage. Your image is not sent to them by this app's code.
- If server mode is turned on, the captured image is sent to this app's own `/api/analyze` endpoint.

## Known limitations

- **Security:** `npm audit` reports unresolved vulnerabilities, including critical ones in Next.js 14 such as remote code execution on Windows-hosted servers. Upgrade to a patched major version before putting the app online.
- Do not run `npm audit fix --force` without a plan to test: it installs breaking major versions.
- Results are cosmetic estimates and vary with lighting and camera quality.
- Automated tests cover only the routine rules, not scanning or analysis.

## Design documents

The product plans are in [`../Readme file/`](../Readme%20file/):

- [Product requirements](../Readme%20file/Face-Meta%20AI%20Product%20Requirements%20Document.md)
- [Design document](../Readme%20file/Face-Meta%20AI%20Design%20Document.md)
- [Recommended tech stack](../Readme%20file/Face-Meta%20AI%20Recommended%20Tech%20Stack.md)

They describe the intended product, which goes further than what is built here (for example, a Python backend and database).
