# Face-Meta AI: Product Requirements Document

**Product:** Face-Meta, an AI-Based Personalized Skin Analysis and Skincare Recommendation System **Platform:** Responsive web app (mobile-first, installable as a PWA) **Version:** 1.0 (Draft) **Status:** For review

## 1. Overview

Face-Meta is a web platform that uses computer vision and machine learning to analyze a user's facial image, identify visible skin concerns (acne, dryness, oiliness, redness, uneven skin tone), and build a personalized digital skin profile. A recommendation engine then suggests skincare guidance and product categories matched to that profile.

Beyond analysis, Face-Meta acts as a digital personal-care companion: it tracks skincare progress over time, provides product information via QR-code scanning, sends expiry and refill reminders, offers AI-powered hairstyle, beard and nail-style visualization, and generates an AI Avatar that visually represents the user's skincare journey.

Face-Meta is a **wellness and awareness tool, not a medical device**. It does not diagnose disease and does not replace a dermatologist.

## 2. Problem Statement

Many people struggle to identify their skin type and choose suitable products because of:

- Lack of personalized guidance and limited skincare knowledge
- Generic, one-size-fits-all product recommendations and marketing-driven advice
- No easy way to track whether a routine is actually working
- Forgotten product expiry dates and refills
- Uncertainty about how a new hairstyle or beard would look before committing
- Concerns about privacy when sharing face images with apps

## 3. Goals and Non-Goals

### 3.1 Goals

1. Deliver a fast, understandable skin analysis from a single photo or live camera capture.
2. Build a persistent skin profile that improves recommendations over time.
3. Provide safe, non-prescriptive routine and product-category guidance.
4. Let users track progress visually and quantitatively.
5. Offer engaging companion features (avatar, styling visualization, reminders).
6. Make privacy, consent and fairness across skin tones core product principles.

### 3.2 Non-Goals (v1)

- Medical diagnosis, prescription, or detection of conditions such as skin cancer
- Direct e-commerce checkout or payment processing
- Native iOS/Android apps (PWA only in v1)
- Video consultations with dermatologists (considered for a later phase)
- Recommending specific prescription drugs or treatments

## 4. Target Users and Personas

| Persona | Description | Key Needs |
| --- | --- | --- |
| **Aarav, 22, student** | Acne-prone, budget-conscious, overwhelmed by online advice | Simple routine, affordable product categories, progress proof |
| **Meera, 29, working professional** | Mixed skin, limited time, buys many products | Routine optimization, refill/expiry reminders, ingredient clarity |
| **Rohan, 34, grooming-focused** | Wants skin and beard/hair guidance | Beard and hairstyle visualization, simple skincare basics |
| **Sana, 40, wellness-conscious** | Concerned about redness, uneven tone, ageing | Trend tracking, ingredient awareness, privacy assurance |

## 5. Scope and Release Phases

| Phase | Scope |
| --- | --- |
| **MVP (P0)** | Sign-up and consent, image capture/upload, skin analysis, skin profile, basic recommendations, dashboard, privacy controls |
| **Phase 2 (P1)** | Progress tracking, product shelf with QR scanning, expiry/refill reminders, AI Avatar |
| **Phase 3 (P2)** | Hairstyle, beard and nail-style visualization, ingredient compatibility checker, dermatologist referral, admin analytics |

## 6. User Journey

1. **Onboard:** User signs up, reads privacy notice, gives explicit consent for image processing.
2. **Capture:** User uploads a photo or uses the live camera with real-time guidance (lighting, angle, distance).
3. **Analyze:** System validates image quality, runs analysis, and shows results with confidence levels.
4. **Profile:** A skin profile (skin type, concerns, severity) is created and saved.
5. **Recommend:** User receives a routine (cleanse, treat, moisturize, protect) and product categories with ingredient guidance.
6. **Track:** User re-scans periodically; the dashboard shows trends and an updated avatar.
7. **Maintain:** User adds products to a shelf, scans QR codes, and receives expiry and refill reminders.
8. **Explore:** User tries hairstyle, beard and nail-style visualizations.

## 7. Functional Requirements

Priority key: **P0** = must have for MVP, **P1** = next phase, **P2** = later.

### 7.1 Authentication and Account Management (P0)

- FR-1.1: Sign up and log in via email and password, with Google sign-in as an option.
- FR-1.2: Email verification and password reset.
- FR-1.3: Users can view and edit profile details (name, age range, gender (optional), skin goals, known allergies or sensitivities).
- FR-1.4: Users can delete their account and all associated data, including images (see Section 10).
- FR-1.5: Minimum age gate (18+ recommended; users under 18 require parental consent where legally required).

### 7.2 Consent and Privacy Onboarding (P0)

- FR-2.1: Plain-language consent screen before any image is captured, stating what is collected, why, how long it is kept, and who can access it.
- FR-2.2: Separate, optional consents for (a) storing images, (b) using anonymized data to improve models, and (c) marketing communications. None are pre-ticked.
- FR-2.3: Consent can be withdrawn at any time from Settings; withdrawal takes effect immediately for future processing.
- FR-2.4: Visible disclaimer that Face-Meta is not a substitute for professional dermatological diagnosis.

### 7.3 Image Capture and Upload (P0)

- FR-3.1: Upload JPG/PNG/WebP images (max 10 MB) or capture via device camera using the browser camera API.
- FR-3.2: Live capture guidance: face detected, centered, adequate lighting, no heavy filters, no sunglasses, neutral expression.
- FR-3.3: Automated quality checks (blur, brightness, face coverage, occlusion). If checks fail, the user gets specific retake advice.
- FR-3.4: Reject images with no face or multiple faces; do not process images that appear to be of someone else where reasonably detectable (e.g. liveness check for live capture).
- FR-3.5: Optional multi-angle capture (front, left, right) for improved accuracy (P1).

### 7.4 AI Skin Analysis Engine (P0)

- FR-4.1: Detect and score the following visible characteristics: acne (including count/severity bands), dryness, oiliness, redness, uneven skin tone, and other common characteristics (e.g. visible pores, dark spots, fine lines in later phases).
- FR-4.2: Classify overall skin type: dry, oily, combination, normal, sensitive-leaning.
- FR-4.3: Output per-concern severity (e.g. none, mild, moderate, high) with a confidence score.
- FR-4.4: Show an annotated face map highlighting regions of concern (forehead, cheeks, nose, chin) with a toggle to hide overlays.
- FR-4.5: When confidence is low or results look unusual, show a "result uncertain" message and suggest retaking the photo or consulting a professional.
- FR-4.6: Include a standard safety message when severe or unusual patterns are detected (e.g. widespread severe acne, suspicious-looking lesions), advising professional consultation. The system must not name serious diseases or offer a diagnosis.
- FR-4.7: Target analysis response time under 10 seconds for 95% of requests.

### 7.5 Personalized Digital Skin Profile (P0)

- FR-5.1: Create and store a profile containing skin type, concerns, severity, scan history, user-declared allergies, climate/lifestyle inputs (optional questionnaire), and goals.
- FR-5.2: Profile updates automatically after each new scan; users can view a version history.
- FR-5.3: Users can correct the profile (e.g. "this isn't acne") and the feedback is stored for quality improvement (if consented).
- FR-5.4: Allow users to export their profile as PDF.

### 7.6 Recommendation Engine (P0)

- FR-6.1: Generate a personalized routine (morning and evening) covering cleanser, treatment, moisturizer, sunscreen, and optional extras.
- FR-6.2: Recommend **product categories and key ingredients** (e.g. "gel cleanser with salicylic acid", "ceramide moisturizer") rather than pushing specific brands in v1. Brand-level suggestions are optional and must be clearly labelled when sponsored or affiliated (P2).
- FR-6.3: Filter recommendations using declared allergies and sensitivities and flag known ingredient conflicts (e.g. combining strong actives).
- FR-6.4: Explain *why* each recommendation was made, linking it to the detected concern ("Because we detected moderate oiliness on your T-zone...").
- FR-6.5: Include lifestyle tips (hydration, sleep, sun protection, diet) written in non-medical language.
- FR-6.6: Allow users to give thumbs up/down feedback on recommendations to improve future suggestions.
- FR-6.7: Recommendations are rule-based and knowledge-driven in MVP (curated dermatology-informed ruleset reviewed by an expert), with ML-based ranking introduced as data grows.

### 7.7 Dashboard and Progress Tracking (P1)

- FR-7.1: Dashboard shows the latest skin score, key concerns, today's routine checklist, and upcoming reminders.
- FR-7.2: Timeline of scans with before/after image comparison slider (images stored only if the user consented).
- FR-7.3: Trend charts per concern (e.g. redness over 8 weeks) and an overall skin health index.
- FR-7.4: Weekly or bi-weekly scan prompts with configurable frequency.
- FR-7.5: Routine adherence tracking (daily check-in) and correlation insights (e.g. "scans improved on weeks you used sunscreen 6+ days").

### 7.8 AI Avatar (P1)

- FR-8.1: Generate a stylized avatar of the user that visually reflects their skincare journey (e.g. glow/clarity changes as the skin score improves).
- FR-8.2: The avatar must be a stylized illustration, not a photorealistic deepfake, to limit misuse and unrealistic-expectation concerns.
- FR-8.3: Avatar is private by default; users can download or share it explicitly.
- FR-8.4: Milestone badges and streaks (e.g. 30-day routine streak) shown with the avatar.
- FR-8.5: Avatar must never display exaggerated or shaming depictions of skin concerns.

### 7.9 Product Shelf, QR Scanning and Information (P1)

- FR-9.1: Users can add products by scanning a QR code or barcode using the camera, or by searching manually.
- FR-9.2: Show product information: name, brand, category, ingredient list, usage instructions, and a compatibility indicator against the user's profile and allergies.
- FR-9.3: Ingredient decoding: plain-language explanations of key ingredients and flagged potential irritants.
- FR-9.4: Handle unknown products gracefully by allowing manual entry and flagging it for catalogue review.
- FR-9.5: Product catalogue is sourced from licensed or open datasets (e.g. Open Beauty Facts) plus manually curated entries.

### 7.10 Expiry and Refill Reminders (P1)

- FR-10.1: Users record purchase date, opening date, and Period-After-Opening (PAO) or expiry date for each product.
- FR-10.2: System calculates the expected expiry and estimated run-out date from usage frequency.
- FR-10.3: Notifications via email and web push at configurable intervals (e.g. 30, 7, 1 day before expiry).
- FR-10.4: One-tap "mark as finished" and "add to wishlist/refill list".
- FR-10.5: Weekly digest summarizing expiring products.

### 7.11 Hairstyle, Beard and Nail-Style Visualization (P2)

- FR-11.1: Users choose from a library of hairstyles, beard styles and nail designs and see them rendered on their own photo.
- FR-11.2: Suggestions informed by face shape, hair type and preferences, labelled as style suggestions rather than absolute rules.
- FR-11.3: Side-by-side comparison of up to 3 looks, with save and share options.
- FR-11.4: Hand-image capture flow for nail visualization with its own guidance and consent.
- FR-11.5: Generated images carry a subtle "AI-generated preview" label and are never used for model training without explicit consent.

### 7.12 Notifications and Settings (P1)

- FR-12.1: Granular notification preferences per channel (email, push) and category (reminders, scan prompts, tips).
- FR-12.2: Language and units settings (English at launch; Hindi and other Indian languages planned).
- FR-12.3: Data and privacy center: download my data, delete my images, delete my account, view consent history.

### 7.13 Admin and Content Panel (P2)

- FR-13.1: Role-based admin console for managing the product catalogue, ingredient database, recommendation rules, and tips content.
- FR-13.2: Review queue for user-reported incorrect results and unknown products.
- FR-13.3: Aggregate, anonymized analytics (usage, model performance by segment), with no access to raw user images by default.
- FR-13.4: Audit logs for all admin actions and any access to user data.

## 8. AI/ML Requirements

### 8.1 Model Approach

- **Face detection and landmarking:** pre-trained detector (e.g. MediaPipe Face Mesh or similar) to locate face regions and normalize pose.
- **Skin concern classification/segmentation:** convolutional or vision-transformer models fine-tuned on dermatology-informed datasets, producing per-region scores.
- **Skin type estimation:** combination of image features (specular highlights, texture) and self-reported questionnaire inputs.
- **Recommendation logic:** rule engine in MVP; hybrid rules plus learning-to-rank (using feedback) in later phases.
- **Visualization features:** generative or image-editing models for hairstyle, beard and nail previews, with face-preserving constraints.
- **Explainability:** every output includes human-readable reasoning and a confidence level.

### 8.2 Data and Fairness

- Training and evaluation datasets must be diverse across skin tones (e.g. evaluated across the Fitzpatrick I-VI or Monk skin tone scales), ages, genders, lighting conditions and camera quality.
- Report model performance per skin-tone group; the release gate requires no significant accuracy gap (target: within 5 percentage points of the overall metric).
- Handle varying lighting with preprocessing (white-balance normalization) and quality checks.
- Maintain model cards documenting data sources, limitations, and known failure modes.
- Dataset licensing and consent must be verified before use.

### 8.3 Performance Targets (initial)

| Metric | Target |
| --- | --- |
| Face detection success on valid images | ≥ 98% |
| Concern detection F1 (acne, redness, oiliness, dryness) | ≥ 0.80 on held-out test set |
| Skin type classification accuracy | ≥ 80% (vs. expert labels) |
| Cross-skin-tone performance gap | ≤ 5 percentage points |
| Analysis latency (p95) | ≤ 10 seconds |
| User-rated result accuracy ("This looks right") | ≥ 75% |

### 8.4 Safety Guardrails

- No diagnostic claims; all copy reviewed by a qualified dermatologist before launch.
- Low-confidence outputs are withheld or clearly qualified.
- Content filters block misuse of the visualization feature (e.g. uploading someone else's photo for harassment; sexualized or deceptive edits).
- Human review loop for flagged results, using anonymized data only.
- Periodic bias and drift audits (at least quarterly).

## 9. User Experience Requirements

- Mobile-first, responsive design; works on current versions of Chrome, Safari, Edge, Firefox.
- Clean, calm, inclusive visual design with representation of diverse skin tones in all imagery.
- First scan completed within 3 minutes of landing on the app.
- Clear progress states during analysis ("Checking image quality... Analyzing skin...").
- Accessibility: WCAG 2.1 AA, screen-reader support, adequate contrast, keyboard navigation, no reliance on colour alone.
- Tone: supportive and non-judgmental; avoid words that shame appearance.
- Empty states and onboarding tips explain what each feature does.

### Key Screens

1. Landing page and value proposition
2. Sign-up, login and consent
3. Camera/upload with live guidance
4. Analysis loading and results (with face map)
5. Skin profile
6. Routine and recommendations
7. Dashboard and progress timeline
8. Avatar studio
9. Product shelf, scanner and product detail
10. Reminders center
11. Style studio (hair, beard, nails)
12. Privacy and settings

## 10. Privacy, Security and Compliance

Facial images are sensitive personal data. Privacy by design is a launch requirement, not an add-on.

### 10.1 Privacy

- Explicit, granular, revocable consent (see 7.2); consent logged with timestamp and version.
- Data minimization: collect only what is needed. Do not collect precise location or contacts.
- Option for **no image storage**: process the image, store only derived scores, then delete the image immediately.
- Default image retention of 90 days or until the user deletes them, whichever is sooner (configurable policy).
- Raw images are never sold or shared with advertisers or third parties. Product partners, if any, receive no personal data without separate opt-in.
- Users can access, correct, export and delete their data ("right to erasure") with deletion completed within 30 days, and images within 7 days.
- Anonymization or pseudonymization before any model-improvement use, and only with opt-in consent.
- Do not infer or store sensitive traits (ethnicity, health conditions) beyond what is necessary for skin analysis, and never expose them to third parties.

### 10.2 Security

- TLS 1.2+ in transit; AES-256 encryption at rest for images and database.
- Images stored in private object storage with short-lived signed URLs; no public links.
- Strong authentication, rate limiting, bot protection, and optional two-factor authentication.
- Role-based access control and least privilege; audit logging for all internal access to user data.
- Regular vulnerability scanning, dependency updates, and annual third-party penetration testing.
- Incident response plan with breach notification within regulatory timelines.

### 10.3 Regulatory Considerations (to be validated by legal counsel)

- **India:** Digital Personal Data Protection Act, 2023 (consent, notice, data principal rights, children's data rules).
- **EU/UK (if applicable):** GDPR; facial images used for analysis may be treated as special-category data requiring explicit consent.
- **US (if applicable):** CCPA/CPRA; state biometric laws such as Illinois BIPA.
- **Positioning:** wellness/cosmetic guidance. Marketing claims must avoid medical or treatment claims to stay outside medical-device regulation. Review again before adding any health-related features.
- Third-party model/API providers must be bound by data processing agreements, with no training on user data.

## 11. Non-Functional Requirements

| Category | Requirement |
| --- | --- |
| Performance | Page load under 3 seconds on 4G; analysis p95 ≤ 10 s |
| Availability | 99.5% monthly uptime for MVP |
| Scalability | Support 10,000 monthly active users in the first year, with horizontal scaling for inference workers |
| Reliability | Retry and queue handling for failed analyses; graceful degradation if the model service is down |
| Compatibility | Last 2 versions of major browsers; camera access across iOS Safari and Android Chrome |
| Observability | Centralized logging, metrics, tracing, and error alerting |
| Maintainability | CI/CD, automated tests, versioned models and APIs |
| Localization | i18n-ready architecture from day one |

## 12. Suggested Technical Architecture

### 12.1 Proposed Stack

| Layer | Suggestion |
| --- | --- |
| Frontend | React or Next.js, TypeScript, Tailwind CSS, PWA support |
| Camera and scanning | Browser MediaDevices API, a JS barcode/QR library (e.g. ZXing) |
| Backend API | Node.js (NestJS/Express) or Python (FastAPI) |
| ML inference service | Python (PyTorch/ONNX), served via FastAPI or a managed inference endpoint with GPU support |
| Database | PostgreSQL (relational data), Redis (cache, queues) |
| Object storage | S3-compatible private bucket with encryption |
| Queue/workers | Celery, BullMQ, or cloud queue for async analysis and reminders |
| Notifications | Email provider (e.g. SendGrid/SES) and Web Push |
| Auth | OAuth 2.0/OIDC provider or managed auth (e.g. Auth0, Firebase Auth) |
| Hosting | Cloud (AWS/GCP/Azure), region choice aligned with data-residency needs (e.g. India region) |
| Monitoring | Sentry, Prometheus/Grafana or a cloud equivalent |

### 12.2 High-Level Flow

1. Browser captures image and sends it over HTTPS to the API.
2. API validates the request and stores the image temporarily in private storage.
3. A job is queued for the ML service, which runs quality checks, detection and scoring.
4. Results are saved to the database, and the image is retained or deleted per the user's consent.
5. The recommendation engine builds or updates the routine.
6. The frontend polls or receives updates and renders results.

### 12.3 Core Data Entities

- **User:** id, email, auth details, age range, preferences
- **Consent:** user\_id, type, version, granted\_at, revoked\_at
- **Scan:** id, user\_id, created\_at, image\_ref (nullable), quality\_score, model\_version
- **ScanResult:** scan\_id, skin\_type, concern, severity, confidence, region
- **SkinProfile:** user\_id, current\_type, goals, allergies, updated\_at
- **Routine / RoutineStep:** user\_id, time\_of\_day, step type, recommended category, ingredients, rationale
- **Product / ProductIngredient:** catalogue data, barcode/QR, ingredients
- **UserProduct:** user\_id, product\_id, opened\_at, expiry\_date, status
- **Reminder:** user\_product\_id, type, trigger\_date, channel, status
- **Avatar:** user\_id, style, version, milestone data
- **StyleRender:** user\_id, type (hair/beard/nails), source image ref, output ref
- **Feedback:** user\_id, target (result/recommendation), rating, comment

### 12.4 Key API Endpoints (illustrative)

- `POST /auth/register`, `POST /auth/login`
- `POST /consents`, `DELETE /consents/{type}`
- `POST /scans` (upload/capture), `GET /scans/{id}`, `GET /scans`
- `GET /profile`, `PATCH /profile`
- `GET /recommendations`, `POST /recommendations/{id}/feedback`
- `GET /progress`
- `POST /products/scan`, `GET /products/{id}`, `POST /shelf`
- `GET /reminders`, `PATCH /reminders/{id}`
- `POST /avatar/generate`
- `POST /style/render`
- `POST /account/export`, `DELETE /account`

## 13. Analytics and Success Metrics

### 13.1 Product Metrics

| Area | Metric | Target (6 months post-launch) |
| --- | --- | --- |
| Activation | Users completing first scan after sign-up | ≥ 60% |
| Engagement | Users with 2+ scans within 30 days | ≥ 35% |
| Retention | 30-day retention | ≥ 25% |
| Value | Users rating recommendations as helpful | ≥ 70% |
| Trust | Users opting into image storage | tracked, not targeted (privacy-neutral) |
| Quality | Scan retake rate due to failed quality checks | ≤ 20% |
| Reminders | Reminder click-through rate | ≥ 15% |
| Support | Privacy-related complaints | 0 unresolved beyond SLA |

### 13.2 Instrumentation Principles

- Track events without including image content or sensitive personal data.
- Use privacy-friendly analytics and honour opt-outs.
- Review fairness metrics (accuracy by skin tone) as part of the regular dashboard.

## 14. Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Biased accuracy across skin tones or lighting | High | Diverse datasets, per-group evaluation, release gates, user feedback loop |
| Perceived as medical diagnosis | High | Clear disclaimers, expert-reviewed copy, no diagnostic language, safety escalation messages |
| Privacy breach or misuse of facial images | High | Encryption, minimal retention, strict access control, no-storage mode, audits |
| Regulatory non-compliance | High | Legal review, consent management, DPA with vendors, regional data hosting |
| Low accuracy from poor photos | Medium | Capture guidance, quality gating, multi-angle capture |
| Harmful use of visualization features (deepfake-style misuse) | Medium | Stylized outputs, watermarking, content moderation, abuse reporting |
| Negative body-image impact | Medium | Supportive tone, no shaming visuals, positive framing, optional hide-scores mode |
| High inference costs | Medium | Efficient/quantized models, queueing, caching, usage limits on free tier |
| Product data gaps | Medium | Open datasets, community/manual entry, admin review queue |
| Low retention after the novelty fades | Medium | Reminders, progress insights, streaks, avatar milestones |

## 15. Monetization (Exploratory)

- **Freemium:** limited scans per month and a basic routine for free.
- **Premium subscription:** unlimited scans, advanced progress analytics, style studio, multi-profile support.
- **Partnerships:** clearly labelled affiliate or sponsored suggestions that never override personalized safety filtering.
- **B2B (later):** white-label tools for salons, clinics and skincare brands (with strict data separation).

## 16. Roadmap (Indicative)

| Timeline | Milestone |
| --- | --- |
| Weeks 1-3 | Discovery, UX research, dermatologist advisory setup, dataset audit, legal review |
| Weeks 4-6 | Design system, wireframes, prototype testing, model baseline |
| Weeks 7-14 | MVP build: auth, consent, capture, analysis, profile, recommendations, dashboard |
| Weeks 15-16 | QA, fairness evaluation, security testing, closed beta |
| Week 17 | MVP public launch |
| Weeks 18-26 | Phase 2: progress tracking, shelf, QR scanning, reminders, AI Avatar |
| Weeks 27-38 | Phase 3: style visualization, ingredient checker, admin console, localization |

## 17. Dependencies and Assumptions

- Access to a licensed or properly consented, diverse skin-image dataset for training and evaluation.
- Availability of a dermatologist or skincare expert as an advisor and content reviewer.
- Availability of a product and ingredient dataset (open or licensed).
- Users have a device with a working camera and a modern browser.
- Cloud GPU budget is available for model training and inference.

## 18. Open Questions

1. Which regions will launch first, and should data be hosted in-region (e.g. India)?
2. Will the MVP include only face analysis, or also hair and scalp concerns?
3. Should the app support multiple profiles (e.g. family members) in v1?
4. Will brand-specific product recommendations be allowed, and under what disclosure model?
5. Build vs. buy: develop proprietary models or use a licensed skin-analysis SDK/API in MVP?
6. What minimum age will be supported, and how will age be verified?
7. Is a dermatologist referral or teleconsultation partnership planned?
8. Should image storage be opt-in by default for all users or only for progress tracking?

## 19. Acceptance Criteria Summary (MVP)

- A new user can register, consent, upload or capture a photo, and receive a skin analysis within 10 seconds (p95).
- The results screen shows skin type, per-concern severity with confidence, and an annotated face map.
- A saved skin profile and a rule-based routine with explanations are generated after the first scan.
- Allergy/sensitivity inputs filter recommendations correctly in all test cases.
- Users can delete images and their account, and deletion is verified end-to-end.
- The disclaimer appears on the results and recommendation screens and on the marketing site.
- Fairness evaluation report shows performance within the defined skin-tone gap threshold.
- No images are accessible via public URLs; security checklist signed off.
- Accessibility audit passes WCAG 2.1 AA on core flows.

## 20. Glossary

- **PAO:** Period After Opening, the number of months a product stays safe after being opened.
- **PWA:** Progressive Web App, a web app that can be installed and used like a native app.
- **Fitzpatrick / Monk scale:** Skin-tone classification scales used to evaluate model fairness.
- **Skin profile:** The stored digital representation of a user's skin type, concerns, history and goals.
- **AI Avatar:** A stylized visual representation of the user's skincare journey.

## Appendix A: Student-Friendly Tech Stack and Build Plan

This appendix replaces the broader suggestions in Section 12 for a **solo student building a web app for the first time**. The goal is the shortest path to a working, demo-ready Face-Meta MVP, using free tiers and tools with good tutorials, while still handling face images responsibly.

### A.1 Guiding Rules for a First-Time Builder

1. **Build the smallest thing that works end to end first:** sign up, upload a photo, get a result, see a routine. Everything else comes later.
2. **Use managed services instead of building infrastructure:** auth, database and file storage should come from one platform, not from code you write yourself.
3. **Do not train a model from scratch.** Use pre-trained models or a hosted API, and fine-tune only if time allows.
4. **Fewer languages, fewer tools.** Two languages (TypeScript and Python) is the maximum for the MVP.
5. **Free tiers first.** Target roughly zero monthly cost until you have real users. Always check the current free-tier limits before relying on them.
6. **Privacy from day one:** private storage, delete images after analysis by default, and a clear consent screen. These are cheap to do early and painful to retrofit.

### A.2 Recommended Stack (Student MVP)

| Layer | Choice | Why it suits a beginner |
| --- | --- | --- |
| Frontend framework | **Next.js (React) with TypeScript** | Huge number of tutorials, one codebase for landing page and app, easy deployment |
| Styling and components | **Tailwind CSS + shadcn/ui** | Fast to build clean screens, and your palette and pill shapes map directly onto Tailwind theme settings |
| Backend, auth, database, storage | **Supabase** (Postgres, Auth, Storage, Row Level Security) | One dashboard replaces four separate services. Email login, Google login, private image buckets and a real SQL database on a free tier |
| ML / analysis service | **Python + FastAPI** | The standard language for ML, and FastAPI is simple and has automatic API docs |
| Face detection | **MediaPipe** (in the browser for live guidance, in Python for analysis) | Free, pre-trained, and works on modest hardware |
| Skin analysis | **Pre-trained model or hosted API** (see A.4) | Avoids months of data collection and training |
| Recommendations | **Rule-based JSON/TypeScript file** | Easy to write, test and explain in a viewing or viva |
| Charts | **Recharts** | Simple React charts for progress tracking |
| QR / barcode scanning | **ZXing (JS library)** and the **Open Beauty Facts API** | Free product data without building a catalogue |
| Email reminders | **Resend** (free tier) with **Supabase scheduled functions** or a cron job | No queue or worker system needed for the MVP |
| Frontend hosting | **Vercel** (free hobby tier) | Connects to GitHub, deploys on every push |
| ML service hosting | **Hugging Face Spaces, Render or Railway** | Beginner-friendly Python hosting with free or low-cost tiers. Expect a slow first request when the service wakes up |
| Code and collaboration | **Git and GitHub** | Version history, free CI with GitHub Actions |
| Tools | **VS Code, Figma, Postman, Chrome DevTools** | Standard and free |

### A.3 Architecture for the MVP

Browser (Next.js) talks to Supabase for login, database and image storage. For analysis, the browser sends the image to the FastAPI service, which runs the checks, returns scores, and the app saves the results to Supabase.

1. User signs up with Supabase Auth and accepts the consent screen (saved in a consents table).
2. User uploads or captures a photo. MediaPipe in the browser checks that a face is present and well lit before sending.
3. The image goes to the FastAPI service over HTTPS, along with a short-lived token that proves the user is logged in.
4. FastAPI runs quality checks and the skin analysis, then returns skin type, concern scores and confidence levels.
5. The app stores the scores in Postgres. The image is deleted straight away unless the user opted in to storing it.
6. The rules file turns the profile into a morning and evening routine with a short "why" for each step.
7. The dashboard shows results, a routine checklist and a simple progress chart.

This removes Redis, Celery, Docker orchestration and a separate auth system from your workload. If analysis takes a few seconds, show a loading state and keep the request open. Add a job queue only if you later need it.

### A.4 How to Handle the AI Part as a Student

The skin analysis is the hardest and riskiest piece, so choose one of these paths in order of difficulty:

| Path | What you do | Effort | Good for |
| --- | --- | --- | --- |
| **A. Hosted skin-analysis API or SDK** | Send the image to a licensed skin-analysis service and map its response to your screens | Low | Fastest working demo. Check pricing, terms and privacy terms first, since this sends face images to a third party |
| **B. Pre-trained model fine-tuned on public data** | Fine-tune a small image model (for example a MobileNet or EfficientNet from Hugging Face) on a public acne or skin dataset | Medium | Shows real ML work for your project report. Check each dataset's licence and note its limits on skin-tone diversity |
| **C. Simple computer-vision heuristics** | Use face landmarks to find regions, then estimate redness, brightness (oiliness) and texture with OpenCV | Medium-low | Transparent and explainable, but less accurate. Label results as estimates |

**Suggested approach:** start with Path C or A so the whole app works end to end, then upgrade the analysis with Path B once everything else is stable. Whatever you pick, keep the confidence scores, the "result uncertain" message and the not-a-diagnosis disclaimer from Section 7.4.

**Fairness check on a student budget:** test your analysis on photos from people with a range of skin tones and lighting (with their permission), record the results in a simple table, and report the limitations honestly in your project documentation.

### A.5 Features: Build Now vs. Later

| Build now (MVP) | Build later | Skip for now |
| --- | --- | --- |
| Sign up and login | Progress tracking with before/after slider | Hairstyle, beard and nail visualization |
| Consent screen | QR scanning and product shelf | Admin console |
| Photo upload plus live camera | Expiry and refill reminders | Dermatologist referral |
| Skin analysis results with face map | AI Avatar (start with a simple illustrated avatar, not generative AI) | Multi-language support |
| Skin profile saved to the database | Dark mode | Subscription payments |
| Rule-based routine with explanations | Export profile to PDF | Native mobile apps |
| Delete my data and account |  |  |

The hairstyle, beard and nail visualization is the most expensive and risky feature, because it needs generative image models and strong misuse protections. Keep it as a future phase, or show it as a clearly labelled design mockup in your demo.

### A.6 Suggested Project Structure

```text
face-meta/
  web/                  # Next.js app (TypeScript)
    app/                # pages: landing, login, scan, results, routine, profile
    components/         # buttons, cards, score ring, camera frame
    lib/                # supabase client, helpers
    data/rules.ts       # recommendation rules
  ml-service/           # FastAPI app (Python)
    main.py             # /analyze endpoint
    analysis/           # quality checks, region detection, scoring
    requirements.txt
  docs/                 # PRD, design doc, test notes
  README.md
```

### A.7 Core Database Tables (Supabase / Postgres)

- **profiles:** user id, display name, age range, allergies, goals
- **consents:** user id, consent type, granted at, withdrawn at
- **scans:** id, user id, created at, quality score, image path (empty if not stored)
- **scan\_results:** scan id, skin type, concern, severity, confidence, region
- **routines:** user id, time of day, step order, category, key ingredients, reason
- **user\_products** (later): user id, product barcode, opened date, expiry date

**Security basics to turn on:** enable Row Level Security on every table so users can only read their own rows, keep the image bucket private, never put secret keys in frontend code, and store keys in environment variables.

### A.8 Learning Path (Study Only What You Need)

| Week | Learn | Build |
| --- | --- | --- |
| 1 | HTML, CSS, basic JavaScript, Git | Static landing page in Next.js with your palette |
| 2 | React and TypeScript basics, Tailwind | Reusable components: buttons, cards, chips |
| 3 | Supabase Auth and database basics | Sign up, login, consent screen, profile page |
| 4 | Browser camera API, file upload, Supabase Storage | Photo capture and upload with face check |
| 5-6 | Python and FastAPI basics, OpenCV, MediaPipe | The /analyze endpoint returning scores |
| 7 | Connecting frontend to the ML service | Results screen with face map and score ring |
| 8 | Writing rules, simple data modelling | Routine and recommendation screens |
| 9 | Charts, scheduling, email | Progress chart and reminders |
| 10 | Testing, privacy review, deployment | Public demo, test report, final documentation |

Adjust the pace to your deadline. If time is short, finish weeks 1-8 first. That already gives you a complete, working MVP.

### A.9 Estimated Costs (Student MVP)

| Item | Expected cost |
| --- | --- |
| Vercel, Supabase, Resend, GitHub | Free tiers, usually enough for development and a demo |
| ML service hosting | Free to low cost, but free tiers sleep and are slower |
| Domain name (optional) | Roughly a few dollars to low tens of dollars per year |
| Third-party skin API (Path A only) | Varies by provider, so check before committing |

Free tiers and limits change, so verify them on each provider's pricing page before you start.

### A.10 Testing and Quality for a Solo Builder

- Test the full flow on a real phone, since camera behaviour differs between iPhone Safari and Android Chrome.
- Try bad photos on purpose: dark, blurry, two faces, sunglasses, no face. Confirm the app gives helpful retake advice.
- Use Playwright or Cypress for one or two end-to-end tests (sign up, scan, view results), and Jest or Vitest for the rules logic.
- Run Lighthouse in Chrome DevTools for performance and accessibility scores.
- Ask 5 to 8 friends to try it, and note where they get stuck.

### A.11 Common Beginner Mistakes to Avoid

1. Starting with all 12 features. Finish the scan-to-routine flow first.
2. Storing face images in a public bucket or committing API keys to GitHub.
3. Training a model before the rest of the app exists.
4. Using medical wording such as "diagnosis" or "you have acne". Use "analysis" and "we noticed".
5. Testing only on one skin tone, one phone and good lighting.
6. Skipping the README and documentation. They matter for presentations and assessments.

### A.12 Upgrade Path After the Student Version

If the project grows beyond a demo: move heavy analysis to a job queue (Celery or a cloud queue), host the ML model on GPU-backed inference, add monitoring (Sentry), add dark mode and multi-language support, and pursue the full architecture in Section 12. The Supabase and Next.js foundation carries over without a rewrite.

## Appendix B: 1-Week Deadline Plan (Demo-Ready Core)

With a one-week deadline, the 10-week roadmap in Appendix A does not fit. This appendix cuts the project down to a **demo-ready core**: photo in, analysis out, routine shown, honest disclaimers. The aim is a working demo, not a full product. A matching tracker is available as the spreadsheet *FaceMeta\_1-Week\_Plan.xlsx*.

### B.1 Scope for One Week

**Keep**

- Landing page
- Photo upload and live camera capture
- Skin analysis results
- Rule-based routine (morning and evening)
- Consent notice and not-a-diagnosis disclaimer

**Drop for now (list as "future work" in the report)**

- Login and accounts
- Database and scan history
- Progress tracking
- QR scanning and product shelf
- Expiry and refill reminders
- AI Avatar
- Hairstyle, beard and nail visualization
- Dark mode

**Do not store anything.** Process each image in memory and show the result. This removes the need for a database and file storage, and gives a simple privacy statement: images are never saved.

### B.2 Simplified Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| App | One Next.js + Tailwind app on Vercel | No separate Python service |
| Face check | MediaPipe in the browser | Shows "no face found" or "too dark" before analysis |
| Analysis, option 1 | Vision AI API called from a Next.js server route | Fastest and most impressive. Returns structured JSON for redness, oiliness and dryness. Sends the photo to a third party and costs a little per call, so state this on the consent screen |
| Analysis, option 2 | Pixel-based estimate in JavaScript (canvas) | Free and needs no external service, but less accurate. Label results as estimates |
| Routine | Plain TypeScript rules file | Maps concerns to routine steps with a one-line "why" for each |
| Tools | GitHub, VS Code, Figma, an AI coding assistant | Push to GitHub daily. Read generated code before pasting it |

### B.3 Day-by-Day Plan

| Day | Goal | Done when |
| --- | --- | --- |
| 1 | Set up Next.js, Tailwind, GitHub and Vercel. Add the palette as theme colors. Build the landing page. | Live URL with the pink and teal design |
| 2 | Consent screen, photo upload and camera capture. | You can take or choose a photo and see a preview |
| 3 | Face check with MediaPipe, plus retake tips for bad photos. | "No face" and "too dark" messages work |
| 4 | Analysis: build the API route and the JSON result format. | A photo returns skin type and concern scores |
| 5 | Results screen: score ring, concern chips, confidence note, disclaimer. | Results look good on your phone |
| 6 | Rules file and routine screen (morning and evening). Test with 5 to 8 photos covering different lighting and skin tones. | Routine changes sensibly with the results |
| 7 | Fix bugs, write the README, record a demo video, finish the report and slides, rehearse. | Deployed, documented, rehearsed |

### B.4 Tips to Finish on Time

1. Use an AI coding assistant plus the Next.js and Tailwind docs to generate boilerplate, and read the code before pasting it.
2. Build one screen at a time and push to GitHub every day, so you always have a working version to demo.
3. If Day 4 goes wrong, switch to the other analysis option instead of debugging for hours.
4. Keep the wording non-medical ("we noticed", never "diagnosis") and show the disclaimer on the results page.
5. Test on a real phone, since camera behavior differs between iPhone Safari and Android Chrome.
6. Try bad photos on purpose (dark, blurry, two faces, sunglasses, no face) and confirm the app gives helpful retake advice.
7. Keep a fallback demo ready, such as a short video or screenshots, in case the camera or Wi-Fi fails on presentation day.

### B.5 Report Notes

- Describe the dropped features as planned future phases, and point to Section 5 (release phases) of this PRD.
- State the limitations honestly: results are estimates, testing covered only a small set of photos, and the tool is not a medical diagnosis.
- If using a third-party vision API, document what is sent, why, and how it is disclosed to users.
