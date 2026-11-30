# Face-Meta AI: Design Document

**Product:** Face-Meta, AI skin analysis and skincare companion (responsive web app / PWA) **Companion doc:** Face-Meta AI Product Requirements Document **Version:** 1.1 (Draft) **Visual direction:** Modern and Natural: forest green, sage, ivory and charcoal.

> **Note on scope:** the palette comes from your reference: Forest Green #234B3A, Sage #A3B18A, Ivory #F5F1EB and Charcoal #252525. I could see only the palette and one sample site, so layouts and components are my proposals, built from the PRD. Version 1.1 replaces the earlier pink and blue-gray palette and the pill-shaped styling.

## 1. Design Vision

Face-Meta should feel like a calm, credible skincare studio: editorial, precise and personal. The palette supports this. Ivory and charcoal give a neutral, warm base that flatters every skin tone, deep green signals trust and care, and sage adds softness without noise.

### 1.1 Design Principles

1. **Restraint over decoration.** Four colors, flat surfaces, hairline borders. No glows, blobs or floating shapes.
2. **Honest, not alarming.** Present results with confidence levels and supportive wording. Never use alarm red for skin concerns.
3. **Explain everything.** Every score and recommendation links to a short why.
4. **Privacy is visible.** Consent, image storage and deletion are first-class UI, not buried in settings.
5. **Inclusive by default.** Imagery, avatars and examples represent a range of skin tones, ages and genders.
6. **The product is the hero.** The scan frame, face map and score carry the personality, not stock illustration.
7. **Mobile-first.** The camera flow is the heart of the product, and most users will start on a phone.

### 1.2 Brand Personality

Calm, knowledgeable, precise, warm. Voice: a thoughtful skincare expert who explains clearly, not a doctor and not a salesperson.

## 2. Color System

### 2.1 Core Palette (from your reference)

| Token | Hex | Role |
| --- | --- | --- |
| `forest-700` | #234B3A | Primary: buttons, links, key actions, dark sections |
| `sage-400` | #A3B18A | Secondary fill: hero band, selected states, chart fills. Never for text |
| `ivory-100` | #F5F1EB | Page background |
| `charcoal-900` | #252525 | Headings and body text |

### 2.2 Extended Tokens (my additions)

The four core colors have no state colors, and a skin-analysis app needs a severity scale, so these are added.

| Token | Hex | Use |
| --- | --- | --- |
| `white` | #FFFFFF | Card and input surface |
| `sage-100` | #E4E9DA | Soft sections, hover and selected backgrounds |
| `hairline` | #DDD7CC | 1px borders and dividers |
| `forest-800` | #1B3A2D | Hover and pressed state of primary |
| `ink-600` | #5B5B55 | Secondary text on ivory and white (about 6:1 on ivory) |
| `amber-500` | #C9973F | Moderate severity (fill, with charcoal text) |
| `terracotta-600` | #B5543C | High severity and errors, a warm rose-brown instead of alarm red |
| `success-600` | #4F7A56 | Improved, healthy status, kept distinct from the brand green |

### 2.3 Color Usage Rules

- **Balance:** about 70% ivory and white, 20% forest and sage, 10% charcoal and accents.
- **Forest is the action color:** one primary button per screen. It is also the brand color, so it never means a good result.
- **Sage is a surface, not a text color:** use it for bands, chips and fills, with charcoal or forest text on top.
- **Severity scale:** sage-100 (none), amber-500 (moderate), terracotta-600 (high). Always pair color with a label or icon.
- **No pure black, no pure red, no neon.**

### 2.4 Contrast Guidance (WCAG 2.1 AA)

Approximate ratios, to be verified in tooling before build:

| Foreground | Background | Approx. ratio | Verdict |
| --- | --- | --- | --- |
| `charcoal-900` | `ivory-100` | 13.6:1 | Passes, use for all body text |
| `forest-700` | `ivory-100` | 8.7:1 | Passes |
| `ivory-100` | `forest-700` | 8.7:1 | Passes, button text |
| White | `forest-700` | 9.8:1 | Passes |
| `charcoal-900` | `sage-400` | 6.7:1 | Passes |
| `forest-700` | `sage-400` | 4.3:1 | Large text and icons only |
| `sage-400` | `ivory-100` | 2.0:1 | Fails. Never use sage as text or as a thin border |
| `amber-500` | `ivory-100` | 2.3:1 | Fails as text. Use as a fill with charcoal text (5.8:1) |
| `terracotta-600` | White | 4.9:1 | Passes for text on white |

**Rule:** text on sage and amber fills is always `charcoal-900`. Sage and amber never carry text on their own.

### 2.5 Backgrounds and Surfaces

The reference uses flat surfaces with a subtle paper-like ivory. Follow it:

- **App background:** flat `ivory-100`. A very faint grid or grain is optional on marketing pages only.
- **Hero band:** solid `sage-400` with charcoal and forest content, as in the reference site.
- **Cards:** white with a 1px `hairline` border.
- **Dark sections:** solid `forest-700` with ivory text, used sparingly for the privacy promise and footer.
- **No gradients** in the product UI. If one is ever needed, use a very soft `ivory-100` to `sage-100` blend.

### 2.6 Dark Mode

| Role | Value |
| --- | --- |
| Background | #161A17 |
| Surface | #1F2621 |
| Border | #2F3A33 |
| Primary text | `ivory-100` |
| Accent and primary button | `sage-400` (with charcoal text) |

Dark mode is a later-phase item, but all tokens should be defined as CSS variables now so it can ship without rework.

## 3. Shape, Depth and Motion

### 3.1 Shape Language: Flat and Precise

Small radii and hairlines give a crafted, editorial feel and avoid the generic soft-bubble look.

| Element | Radius |
| --- | --- |
| Buttons, inputs, tabs | 8px |
| Chips and tags | 6px |
| Cards and panels | 12px |
| Bottom sheets | 16px top corners |
| Photos and previews | 8px |
| Face-scan frame | Oval guide (functional, not decorative) |

### 3.2 Depth and Elevation

Depth comes mainly from borders and spacing. Shadows are small, low-contrast and warm-gray, never black.

| Level | Use | Style |
| --- | --- | --- |
| 0 | Page, cards | No shadow, 1px `hairline` border |
| 1 | Sticky bars, popovers | `0 2px 8px rgba(37,37,37,0.06)` plus hairline |
| 2 | Modals, camera overlays | `0 12px 32px rgba(37,37,37,0.12)` |

### 3.3 Motion

- Durations: 150 ms (micro), 220 ms (standard), 350 ms (sheet or page).
- Easing: ease-out for entering, ease-in for exiting.
- Analysis loading: a thin horizontal scan line moving across the oval, never a flashing bar.
- Result reveal: the score counts up once and the concern rows fade in one by one.
- Respect `prefers-reduced-motion`: replace movement with simple fades.

## 4. Typography

The reference pairs a refined serif headline with small, tracked uppercase labels and a clean sans for body text.

| Role | Font | Fallback |
| --- | --- | --- |
| Headlines | **Fraunces** (or Cormorant Garamond), regular to semi-bold | Georgia, serif |
| UI and body | **Inter** (or DM Sans) | system-ui, -apple-system, Segoe UI, sans-serif |
| Labels | Inter, 11-12px, uppercase, 0.08em tracking | Same as UI |

### Type Scale (mobile / desktop)

| Style | Mobile | Desktop | Font and weight |
| --- | --- | --- | --- |
| Display | 36/42 | 64/68 | Serif 500 |
| H1 | 30/38 | 44/52 | Serif 500 |
| H2 | 24/32 | 32/40 | Serif 500 |
| H3 | 18/26 | 22/30 | Sans 600 |
| Body | 16/24 | 16/26 | Sans 400 |
| Small | 14/20 | 14/20 | Sans 400 |
| Label | 11/16 | 12/16 | Sans 500, uppercase |
| Button | 15/20 | 15/20 | Sans 600 |

Body text is never below 16px on mobile for primary content. Use sentence case for headlines and uppercase only for small labels.

## 5. Layout and Spacing

- **Base unit:** 4 px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Breakpoints:** Mobile 360-599, Tablet 600-1023, Desktop 1024+.
- **Grid:** 4 columns on mobile (16 px margins), 8 on tablet, 12 on desktop (max content width 1200 px).
- **Whitespace:** generous section spacing (64-96 px on desktop). Left-align text and keep line length under 70 characters.
- **Tap targets:** at least 44x44 px.
- **Navigation:** bottom tab bar on mobile (Home, Scan, Routine, Progress, Profile) with Scan as a raised forest-green button in the center. On desktop, a slim top nav with small uppercase links, as in the reference.

## 6. Core Components

### 6.1 Buttons

| Type | Style |
| --- | --- |
| Primary | `forest-700` fill, `ivory-100` text, 8px radius, no shadow. Hover `forest-800` |
| Secondary | Transparent, 1px `forest-700` border, `forest-700` text |
| Tertiary | Text only in `forest-700`, underline on hover and focus |
| Destructive | 1px `terracotta-600` border and text (delete data, account) |
| Disabled | `hairline` fill, `ink-600` text |

Focus state: 2px `forest-700` outline with a 2px ivory gap, visible on every surface. Press state: fill moves to `forest-800` with no scaling.

### 6.2 Inputs

White fill, 1px `hairline` border, 8px radius. Focus: 1px `forest-700` border plus the focus ring. Label above, helper text in `ink-600` below, error text in `terracotta-600` with an icon.

### 6.3 Cards

White surface, 1px `hairline` border, 12px radius, 16-24 px padding, no shadow. Variants: result card, recommendation card, product card, reminder card, scan-history card.

### 6.4 Chips and Tags

6px radius. Concern chips show an icon, a label and a severity word (for example Redness: Mild). Severity fills use `sage-100`, `amber-500` at 25% and `terracotta-600` at 20%, always with `charcoal-900` text.

### 6.5 Score Display and Charts

- Overall skin score shown as a large serif number with a thin ring in `forest-700` on a `sage-100` track.
- Trend charts: lines in `forest-700`, area fills in `sage-400` at 35%, highlight points in `amber-500`.
- Always include labels and values, not color alone.

### 6.6 Face Map Overlay

Semi-transparent region highlights (forehead, cheeks, nose, chin) in severity tints, with a toggle to hide them. Regions get labels on tap. The base photo is never altered or filtered.

### 6.7 Camera Frame

Oval guide with a 2px `sage-400` stroke that turns `forest-700` when the face is well positioned and `amber-500` when adjustments are needed. Live hints appear in a small rectangular label at the top (Move closer, More light, Hold still). Large central shutter button; gallery upload at the left.

### 6.8 Progress Slider (Before/After)

Draggable 1px divider with a small circular handle, date labels on each side, and an option to blur the images for privacy.

### 6.9 Navigation, Sheets and Toasts

- Bottom sheets for details (concern explanations, ingredient info).
- Toasts: rectangular, 8px radius, top center, charcoal fill with ivory text, auto-dismiss in 4 seconds, with an Undo action where relevant.

### 6.10 Empty, Loading and Error States

A simple line icon, one sentence and one action. Skeleton screens in `sage-100` with a slow, subtle shimmer. Errors never blame the user (We couldn't read that photo. Try brighter light?).

## 7. Key Screens and Layouts

### 7.1 Landing Page (Web)

1. **Header:** small wordmark at left, uppercase nav links (Scan, How it works, Privacy, Journal), one primary button.
2. **Hero:** full-width `sage-400` band, serif headline, one-sentence promise, primary button Start your skin scan, and a phone mockup of the results screen.
3. **How it works:** three numbered steps (Scan, Understand, Routine) with hairline dividers.
4. **Features:** analysis, routine, progress, reminders, avatar, style studio as a clean grid of cards.
5. **Privacy promise:** a `forest-700` section with ivory text and short plain-language commitments.
6. **Not a medical tool:** a clear disclaimer strip.
7. **FAQ and footer.**

### 7.2 Onboarding and Consent

Three short cards: welcome, what we analyze, how your data is handled. The consent screen has separate toggles (store images, help improve models, marketing), none pre-selected, and a Continue without saving images path with equal visual weight.

### 7.3 Scan Flow

1. Tips screen (lighting, no filters, remove glasses).
2. Camera or upload with live guidance.
3. Quality check feedback and retake option.
4. Analyzing state: scan line over the oval, step labels (Checking image quality, Analyzing skin).

### 7.4 Results Screen

- Top: large serif score, skin type and a one-line summary.
- Middle: concern rows with severity chips and an expandable face map.
- Below: confidence note and a Does this look right? feedback pair.
- Bottom: See my routine primary button and the disclaimer.

### 7.5 Routine and Recommendations

Segmented control (Morning / Evening). Each step is a card with the step name, product category, key ingredients and a Why this? link that opens a bottom sheet. Daily check-off toggles.

### 7.6 Dashboard and Progress

Greeting, latest score, today's routine progress, upcoming reminders and the avatar preview. The progress tab has trend charts, the before/after slider and a scan timeline.

### 7.7 AI Avatar

A stylized line-art avatar on a `sage-100` background. Skin radiance and small visual details reflect progress. Milestone badges are small rectangular tags below. Avatars are never photorealistic and never depict concerns negatively.

### 7.8 Product Shelf and QR Scanner

Grid or list of owned products with an expiry tag on each (sage, amber or terracotta tint plus a text label such as Expires in 12 days). The scanner uses the same frame style as the camera, with a compatibility result card (Fits your profile, Check: contains fragrance).

### 7.9 Reminders

A list grouped by today, this week and later. Each reminder has quick actions: Mark finished, Snooze, Add to refill list.

### 7.10 Style Studio (Phase 3)

Top: user photo preview. Bottom: horizontally scrolling category tabs (Hair, Beard, Nails) and a carousel of styles. Compare up to 3 looks. All previews carry an AI-generated preview label.

### 7.11 Privacy and Settings Center

Consent history, image storage toggle, delete my images, download my data and delete my account as clearly labelled actions. Deletion confirmations use plain language and explain what will be removed.

## 8. Content and Tone

| Instead of | Say |
| --- | --- |
| Severe acne detected | We noticed a lot of breakouts. A dermatologist can help if this is bothering you. |
| You have oily skin | Your skin looks on the oily side right now |
| Diagnosis | Analysis or insight |
| Failed | Let's try that again |

- Always show a disclaimer near results: Face-Meta offers general skincare guidance and is not a medical diagnosis.
- Avoid appearance-shaming language, flaws or problem skin.
- Use plain language and explain terms (for example, ceramides help your skin hold moisture).

## 9. Accessibility

- Meets WCAG 2.1 AA for contrast, focus visibility and target size.
- All icons have text labels or accessible names; chart data is available as a table.
- The camera flow offers audio and haptic hints for users who cannot see on-screen guidance, plus an upload alternative.
- Supports screen readers (VoiceOver, TalkBack), keyboard navigation and 200% text zoom without layout breaking.
- Honors reduced-motion and high-contrast preferences.
- Never use sage or amber as text. See contrast rules in section 2.4.

## 10. Responsive Behavior

| Area | Mobile | Desktop |
| --- | --- | --- |
| Navigation | Bottom tab bar | Slim top nav |
| Scan | Full-screen camera | Centered camera panel with upload drag-and-drop, plus a prompt to continue on mobile |
| Results | Single column | Two columns: face map left, scores and chips right |
| Dashboard | Stacked cards | 3-column card grid |
| Modals | Bottom sheets | Centered dialogs |

## 11. Design Tokens (CSS Variables)

```css
:root {
  /* Core palette */
  --color-forest-700: #234B3A;
  --color-sage-400:   #A3B18A;
  --color-ivory-100:  #F5F1EB;
  --color-charcoal-900: #252525;

  /* Extended */
  --color-white:      #FFFFFF;
  --color-sage-100:   #E4E9DA;
  --color-hairline:   #DDD7CC;
  --color-forest-800: #1B3A2D;
  --color-ink-600:    #5B5B55;
  --color-amber-500:  #C9973F;
  --color-terracotta-600: #B5543C;
  --color-success-600: #4F7A56;

  /* Radius */
  --radius-chip: 6px;
  --radius-control: 8px;
  --radius-card: 12px;
  --radius-sheet: 16px;

  /* Shadows */
  --shadow-1: 0 2px 8px rgba(37,37,37,0.06);
  --shadow-2: 0 12px 32px rgba(37,37,37,0.12);

  /* Spacing */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;

  /* Type */
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
}
```

## 12. Implementation Notes

- **Frontend:** Next.js with Tailwind CSS. Map the tokens above into the Tailwind theme.
- **Component library:** build on accessible primitives (Radix UI or shadcn/ui), restyled to the flat, hairline-border language. Remove the library's default shadows and large radii.
- **Icons:** a thin, 1.5 px stroke icon set (Lucide or Phosphor Light).
- **Fonts:** load Fraunces and Inter through the framework's font optimizer, with fallbacks.
- **Charts:** Recharts or Chart.js themed with the palette.
- **Camera:** browser MediaDevices API with on-device face-position hints.
- **Assets:** SVG for icons and avatar parts, WebP for imagery, lazy loading below the fold.

## 13. Deliverables and Next Steps

1. Confirm the palette and extended tokens, then run a contrast check in a tool such as Stark or a Figma contrast plugin.
2. Build a Figma library: color styles, type styles, components, and the three key flows (scan, results, routine).
3. Prototype the scan-to-results flow and test with 5-8 users across skin tones.
4. Review all result and disclaimer copy with a dermatologist advisor.
5. Implement the design system in code, then the MVP screens.

## 14. Open Questions

1. Do you prefer a high-contrast serif (Fraunces) or a quieter one (Cormorant Garamond) for headlines?
2. Should dark mode be part of v1 or a later phase?
3. Is a brand name or logo already in place, or should I propose logo and wordmark directions?
4. Which screens from your references matter most to match: landing page, scan flow, or the mobile dashboard?
