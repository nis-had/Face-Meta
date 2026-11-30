# Face-Meta AI: Recommended Tech Stack

**Product:** Face-Meta, AI skin analysis and skincare companion (web app / PWA) **Companion docs:** Face-Meta AI Product Requirements Document, Face-Meta AI Design Document **Version:** 1.0 (Draft)

## 1. Summary

For an MVP built by a small team, keep the stack lean and split it into a **web app** and a separate **Python ML service**. Python is where nearly all the machine-learning tooling lives, so the ML work belongs there, while the web app uses modern JavaScript tooling.

## 2. Frontend

| Area | Recommendation | Why |
| --- | --- | --- |
| Framework | **Next.js (React) with TypeScript** | Fast landing page with good SEO, plus the app itself, in one codebase |
| Styling and components | **Tailwind CSS with shadcn/ui (Radix)** | Easy to map the Face-Meta palette and pill-shaped design tokens, and accessible by default |
| App type | **PWA** (installable, web push) | Reminders and an app-like feel without native apps |
| Camera capture | Browser **MediaDevices API** | Live camera with no extra install |
| Live face guidance | **MediaPipe Face Landmarker** (in the browser) | "Move closer" and "more light" hints without sending video to a server |
| QR and barcode scanning | **ZXing** | Product shelf and ingredient lookup |
| Charts | **Recharts** | Progress and trend charts themed with the palette |
| State and data | **TanStack Query + Zustand**, **Zod** for validation | Simple, well-documented data handling |

## 3. Backend

| Area | Recommendation | Why |
| --- | --- | --- |
| API | **FastAPI (Python)** as the single API for the MVP | One language for API and ML code avoids duplicated models and a second service. NestJS is a fine alternative if the team is stronger in JavaScript, but Python would still be needed for inference |
| Database | **PostgreSQL** | Users, consents, scans, profiles, routines and products |
| Cache and queue broker | **Redis** | Caching and job queue |
| Workers | **Celery or Dramatiq** | Run analysis jobs and reminder scheduling so a scan never blocks a web request |
| Authentication | **Managed provider** (Clerk, Auth0 or Firebase Auth) | Handling facial images makes it worth not owning password security |

## 4. AI and Machine Learning

| Area | Recommendation | Notes |
| --- | --- | --- |
| Face detection and landmarks | **MediaPipe** | Free, pre-trained |
| Skin concern models | **PyTorch** for training, exported to **ONNX** for inference | Faster and cheaper CPU or GPU inference |
| Recommendations | **Rules engine in MVP** | Curated ingredient and concern ruleset reviewed by a dermatologist. Move to learning-to-rank as feedback data grows |
| Style visualization and avatar (later phases) | Hosted image-editing or generation API at first | Use a data-processing agreement that rules out training on user images. Self-host only once volume justifies it |

**Build vs. buy:** for the MVP, consider licensing a skin-analysis SDK or API while you collect consented, diverse data. Training your own models well takes months of data work, and fairness across skin tones is hard to get right.

## 5. Storage, Infrastructure and Operations

| Area | Recommendation | Notes |
| --- | --- | --- |
| Object storage | **S3-compatible**, private buckets | Encryption at rest, short-lived signed URLs, lifecycle rules that auto-delete images |
| Cloud hosting | **AWS, GCP or Azure**, India region | Helps with data-residency expectations under the DPDP Act. Start with containers (ECS, Cloud Run or similar) rather than Kubernetes |
| Frontend hosting | **Vercel** | Easiest for Next.js, though it can be hosted on your cloud too if you want everything in one region |
| CI/CD | **GitHub Actions + Docker** | For both frontend and backend services |
| Monitoring | **Sentry** plus Grafana/Prometheus or your cloud's built-in metrics | Error tracking and performance |
| Notifications | **Resend, SendGrid or SES** for email, **Web Push** (e.g. OneSignal) for reminders | Expiry, refill and scan reminders |
| Analytics | **PostHog or Plausible** | Configure so image data is never captured |

## 6. Why This Shape

- Python and PyTorch is where almost all the ML tooling lives.
- Async queues keep analysis under the 10-second target and let you scale inference workers independently.
- Managed auth, managed Postgres and private object storage reduce your security surface, which matters most for face data.
- The frontend can later be wrapped in React Native or Capacitor for native apps without rewriting the backend.

## 7. What to Skip at the Start

- Microservices
- Kubernetes
- GraphQL
- Self-hosted generative models

These add cost and complexity before you have users.

## 8. High-Level Architecture

1. The browser (Next.js PWA) captures or uploads the image, with MediaPipe giving live guidance.
2. The FastAPI backend validates the request and stores the image temporarily in private storage.
3. A job is queued for the ML service, which runs quality checks, detection and scoring.
4. Results are saved to PostgreSQL, and the image is kept or deleted according to the user's consent.
5. The recommendation engine builds or updates the routine.
6. The frontend receives the update and renders results.

## 9. Related Documents

- **PRD, Appendix A:** a simplified stack and build plan for a first-time student builder.
- **PRD, Appendix B:** a 1-week deadline plan with a demo-ready core.
- **Spreadsheet:** FaceMeta\_1-Week\_Plan.xlsx, a tracker for the 1-week plan.
