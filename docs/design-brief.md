# Strategic Design Brief: Buildo Homepage Redesign
**Framework:** Premium Web Experience (Path B: Major Redesign)  
**Date:** November 30, 2026  
**Status:** Approved for Implementation

---

## 1. Project and Scope
- **Project Name:** Buildo — AI Website Builder & Visual Atelier
- **Product Summary:** Buildo transforms plain-language prompts into publication-ready, single-page Tailwind HTML websites paired with cohesive design systems, an interactive visual element inspector, and instant vanity URL publishing (`/@username/slug`).
- **Primary Routes in Scope:** Complete homepage (`client/src/pages/Home.tsx` and all homepage-specific sections in `client/src/components/sections/`).
- **Explicitly Out of Scope:** Backend Express APIs, Prisma schema, authentication flows, Cashfree payment processing, project editor workspace routes (`/projects/:id`), user profile routes, and admin portal.
- **Existing Stack & Constraints:** React 19, Vite 8, Tailwind CSS v4, GSAP 3.15, Framer Motion 13.1, Lucide React, Better-Auth client.

---

## 2. Business and Audience
- **Target Audience:** Independent creators, designers, startup founders, freelancers, and small business owners who need distinct, publication-grade web presences without wrestling with complex code or settling for generic cookie-cutter templates.
- **Skepticism Level:** High. Users are exhausted by "AI site generators" that produce purple-gradient generic cards, broken responsive layouts, and black-box code that cannot be customized or edited.
- **Core Friction Eliminated:** The gap between natural language vision and production-grade code. Buildo bridges this through prompt enhancement, automated design system matching, and a live sandboxed studio with a visual element inspector.
- **Unique Mechanism:** 
  1. *Prompt Enhancement:* Natural language converted into a structured section and hierarchy specification.
  2. *Curated Design System Matching:* Automatically selects one of 6 battle-tested typography, color, and spacing systems.
  3. *Single-Page Tailwind HTML Compilation:* Clean, human-readable, unminified semantic code.
  4. *Visual Studio Workspace:* Live inspector, inline text/margin editing, and immutable version snapshots with one-click rollback.
  5. *Vanity URL Publishing:* Direct zero-config publishing to `/@username/slug`.
- **Primary Conversion Action:** Enter a prompt in the hero Command Atelier or click a curated build preset to create a project (`POST /api/user/project`).
- **Secondary Actions:** Explore the Living Proof Studio, inspect design system pairings, review pricing and docs.
- **Trust Anchors (Strict Truth):** Authentic product demonstration of the actual 6 design systems from `server/config/designSystems.ts`, real code snippets from `dummyProjects`, and real studio mechanics. No fabricated customer quotes, logos, or metrics.
- **5-Second Comprehension:**
  - *Category:* AI Website Builder & Visual Atelier Studio.
  - *Mechanism:* Plain prompt -> Enhanced spec -> Curated design system -> Tailwind HTML with visual element inspector.
  - *Outcome:* Publication-grade website ready in seconds with complete visual control.
  - *Action:* Describe your website in the Command Atelier.

---

## 3. Profile Selection
- **Profile:** **A: SaaS / Product (Dominant)**, borrowing high-craft editorial typography and asymmetric ledger compositions from Profile C, and tactile staged interactions from Profile B.
- **Expression Dials (1 to 5):**
  - *Typographic expression:* 3.5 (Rich editorial headline pairing with Playfair Display italic + Plus Jakarta Sans + JetBrains Mono technical metadata).
  - *Layout experimentation:* 3.5 (Asymmetric editorial ledgers, architectural grid lines, warm cream canvas with dark charcoal ink contrast).
  - *Motion intensity:* 3 (Precision Mechanics: crisp bezier entrance sequences, interactive prompt synthesis stepper, interactive live preview switcher with real responsive viewport resizing, interactive visual inspector).
  - *Pointer/cursor presence:* 2 (Magnetic hover on primary CTA, interactive crosshair ruler on the Living Studio inspector).
  - *Scroll choreography:* 3 (Coordinated reveals, clean hairline transitions, native scrolling with zero scroll hijacking).
  - *3D / WebGL:* 0 (Explicitly rejected via 3D Gate; see Section 8).
  - *Information density:* 4 (Detailed breakdown of real pipeline steps, real design systems, and real studio capabilities).
  - *Conversion pressure:* 4 (Clear primary input atelier in hero + persistent conversion anchors).

---

## 4. Art Direction
- **Visual Thesis:** *"The quiet mastery of an architectural design atelier: warm ivory and alabaster paper surfaces grounding dark charcoal typographic precision, accented by restrained burnished gold and blueprint azure."*
- **Interaction Thesis:** *"From loose thought to structural reality: drafting ideas into structured specifications, assembling living components under a tactile inspector, and publishing with deliberate certainty."*
- **Semantic Palette Roles:**
  - `Canvas Base (Cream/Ivory)`: `#FBF9F5` (warm paper ground for main narrative)
  - `Canvas Surface (Crisp White)`: `#FFFFFF` (elevated cards and inspector panels)
  - `Canvas Dark Contrast`: `#0B0C10` (used for the focused Command Atelier in Hero and Closing Portal)
  - `Primary Ink`: `#121316` (deep charcoal, WCAG AAA > 14:1 contrast on cream)
  - `Readable Lead Text`: `#2D3139` (WCAG AAA > 8:1 contrast on cream)
  - `Muted Metadata`: `#5E6472` (WCAG AA > 4.8:1 contrast on cream)
  - `Hairline Border`: `#E4DFD5` on cream; `#22252F` on dark
  - `Signature Accent (Gold)`: `#966E2E` (light backgrounds) / `#ECD08B` (dark backgrounds)
  - `Supporting Accent (Blueprint Azure)`: `#1E5C8A` / `#7EC2F2` (technical tags, system badges)
- **Typography Roles & Hierarchy:**
  - *Display (h1/Statement):* Plus Jakarta Sans (semi-bold/bold) paired with Playfair Display italic for emotional focal words.
  - *Headlines (h2/h3):* Plus Jakarta Sans, tracking -0.02em, tight leading (1.15).
  - *Body Copy:* Plus Jakarta Sans / Geist, 16px (1rem), line-height 1.6, measure 45–65ch.
  - *Technical Metadata / Annotations:* JetBrains Mono, 11–13px, tracking 0.05em, uppercase tags.
- **Anti-Generic Guardrails:**
  - Banned: neon purple blur gradients, floating chrome spheres/toruses, generic 4-card bento grids with abstract icons, fake "Trusted by Google" logos.
  - Chosen Alternative: Warm architectural paper surfaces, crisp 1px hairline structural rules, genuine product code/inspector demonstrations, and asymmetric editorial ledgers.

---

## 5. Project Fingerprint
| Axis | Choice | Why it fits this subject |
|---|---|---|
| Easing family | `--ease-snap` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Snappy start with damped landing; reflects professional desktop software precision |
| Reveal vocabulary | Architectural hairline wipe & masked Y-offset (`y: 20px -> 0`, `opacity: 0 -> 1`) | Echoes blueprint drafting lines coming into alignment |
| Type pairing | Plus Jakarta Sans + Playfair Display Italic + JetBrains Mono | Balances modern tech execution with timeless editorial craft |
| Grid logic | 12-column architectural grid with visible hairline dividers & corner registration marks | Reinforces the "Buildo Atelier" physical blueprint metaphor |
| Signature interaction | The Living Studio Inspector with responsive viewport scaling & DOM node inspection | Demonstrates Buildo's primary competitive advantage: full editable control |
| Color logic | Warm cream/alabaster reading flow bracketed by focused deep charcoal atelier chambers | Creates deliberate focus peaks for active input and conversion |

---

## 6. Narrative and Section Sequence
| Order | Section | Purpose | Visitor Takeaway | Proof / Content Model | Handoff to Next Section |
|---|---|---|---|---|---|
| 01 | **Hero & Command Atelier** | Category, promise, and direct input capability | "Buildo writes publication-ready sites from natural language." | Interactive prompt input with 5 curated build modes, real form submission | Hairline rule & pipeline flow indicator |
| 02 | **The Synthesis Engine** | Demystify how Buildo interprets prompts | "It doesn't just guess; it expands prompts into structured design systems." | Interactive 3-stage transformation stepper: Prompt -> Spec -> Tailwind HTML | Natural transition into the live output |
| 03 | **The Living Proof Studio** *(Signature)* | Operable demonstration of the real product workspace | "I can inspect, test viewports, and customize every single element." | Operable iframe/DOM simulator: Desktop/Tablet/Mobile switcher + Element Inspector + 3 design system outputs | Rest section with calm architectural ledger |
| 04 | **The 6 Curated Design Systems** | Evidence of design quality and diversity | "My site won't look like an AI template; it matches curated aesthetics." | Interactive carousel/grid of the real 6 systems (Minimal, Editorial, Organic, Tech, Vibrant, Luxury) | Direct link to workflow mechanics |
| 05 | **The Visual Studio Inspector** | Explain element-level editing & styling | "I am never trapped in generated code; I can edit text, margins, and classes visually." | Side-by-side diagnostic: generic black-box AI vs Buildo's visual inspector | Timeline bridge |
| 06 | **Immutable Version History** | Address fear of lost work or bad AI revisions | "Every change is a saved snapshot with one-click instant rollback." | Interactive version timeline scrubber showing incremental revisions | Edge delivery indicator |
| 07 | **Vanity URL Publishing & Scale** | Explain distribution & sharing | "One click gives me a live vanity link at /@username/slug." | Live vanity link badge with edge speed and SEO tags | Closing contrast shift |
| 08 | **High-Trust Conversion Portal & Colophon** | Clear, friction-free start | "I can start right now with free credits without entering a credit card." | Direct prompt link, credit breakdown, semantic colophon footer | Page end |

---

## 7. Interaction Strategy Summary
- **Signature Interaction (I-01):** Living Studio Inspector with responsive viewport switcher (1440px / 768px / 390px), interactive node inspection (bounding boxes, class inspection, computed styles), and inline text editing.
- **Supporting Patterns:**
  - *H1/H7:* Animated underline & direction-aware hover on buttons.
  - *H8:* Functional card states on design system selection.
  - *S1:* Reveal-once coordinated GSAP ScrollTrigger batching.
  - *C3:* Subtle magnetic pull on primary Command Atelier CTA.
- **Cursor Policy:** Enhance-only. Contextual crosshair ruler and node inspection badge on the Living Studio canvas (`pointer: fine` only). Standard system cursor everywhere else.
- **Scroll Policy:** Native scrolling throughout. 0 scroll hijacking. 0 pinned sections.
- **Mobile/Touch Translation:**
  - Viewport switcher on mobile displays stacked previews with prominent segmented tabs.
  - Touch targets strictly >= 44px.
  - Inspector tool provides touch-to-select node inspection with bottom sheet readout.
- **Reduced-Motion Translation:**
  - All GSAP scroll triggers and CSS transitions instantly resolve to end-states.
  - Continuous typewriter effect pauses and displays full prompt text.

---

## 8. Visual Technology and 3D Decision
- **Is 3D needed?** **NO. Explicitly rejected.**
- **3D Gate Evaluation:**
  1. *Communicative Purpose:* Buildo is a software platform that outputs 2D responsive websites with Tailwind CSS. A 3D object does not explain prompt enhancement, Tailwind compilation, or live DOM editing.
  2. *Subject & Placement Justification:* Any floating 3D shape (sphere, torus, laptop mockup) would be arbitrary decoration.
  3. *2D Alternative & Cost Justification:* An operable HTML/SVG Living Proof Studio demonstrates the actual product with 100x greater fidelity and communicative value, 0 draw calls, and 0 WebGL crash risk.
  4. *Device & Power Budget:* 3D would add 500kB+ bundle weight and drain mobile batteries.
  5. *Conclusion:* 2D HTML/SVG/CSS is decisively superior for Buildo.

---

## 9. Motion and Technology Ownership
- **Motion Thesis:** *"Precision Mechanics — snappy, damped, exact movements mirroring an architect's drafting tools."*
- **Motion Tokens:**
  - `--ease-snap`: `cubic-bezier(0.16, 1, 0.3, 1)`
  - `--dur-fast`: `180ms` (buttons, tabs, focus)
  - `--dur-base`: `300ms` (card reveals, viewport switches)
  - `--dur-slow`: `500ms` (section entrances)
- **Scroll Owner:** Native browser scroll.
- **Animation Ownership:**
  - Layout & UI transitions: CSS hardware-accelerated transitions & Tailwind.
  - Scroll-linked reveals: Scoped `gsap.context()` with `ScrollTrigger`.
  - Inspector and viewport resizing: React component state + CSS transitions.
- **Zero New Heavy Dependencies:** Uses existing `gsap` (3.15.0) and `framer-motion` (13.1.1). No additional packages required.
