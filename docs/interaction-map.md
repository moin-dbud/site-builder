# Interaction Map: Buildo Homepage Redesign

---

## 1. Strategy Header
- **Profile:** A: SaaS / Product (Dominant), borrowing editorial typography from C and staged proof from B.
- **Interaction Thesis:** *"From loose thought to structural reality: drafting ideas into structured specifications, assembling living components under a tactile inspector, and publishing with deliberate certainty."*
- **Signature Interaction:** The Living Studio Inspector (I-01): Operable interactive canvas with responsive viewport switching (Desktop/Tablet/Mobile), live DOM element inspection with bounding rulers, and inline live text editing.
- **Cursor Policy:** Enhance-only. Contextual crosshair ruler and node inspection badge on the Living Studio canvas (`pointer: fine` only). Standard system cursor everywhere else.
- **Hover Language:** Primary motif: `--ease-snap` subtle border highlight + elevated shadow (180ms). Secondary motif: Animated underline on text links.
- **Scroll Policy and Counts:**
  - Reveal-once: 8 sections (budget: 8, within standard)
  - Scrubbed: 0
  - Pinned: 0 (budget: 0 to 1, chosen 0 to protect native scrolling)
  - Horizontal: 0 (budget: 0)
- **3D Policy:** None (rejected via reference 04 gate; communicative purpose met superiorly via HTML/SVG living studio).
- **Scroll Owner / Animation Owners:**
  - Scroll Owner: Native browser window scroll.
  - Section Reveals: GSAP `ScrollTrigger` batch within scoped `gsap.context()`.
  - Component States & Modals: React state + CSS transitions.

---

## 2. Interaction Rows

| ID | Element | Location | Level | Primitive | Trigger | Visual Change (default → active → exit) | What the user should understand | Implementation | Mobile / Touch Behavior | Reduced-Motion Behavior | Quality Score (0-2 x 10) | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **I-01** | Living Studio Inspector & Viewport Switcher | Section 3 | **Signature** | Living Proof Canvas (Pattern A) / H8 | Click device toggle or hover/click elements on preview canvas | Container width morphs (100% -> 768px -> 390px); hovered node shows blueprint outline + class badge; clicking enables inline content editing | Buildo produces real responsive websites and gives you complete element-level visual control, not locked-in templates | React state + CSS transition on width + scoped contentEditable / overlay | Stacked container with prominent segmented controls; tap node to inspect | Transitions instant (0ms); full static preview visible | 20/20 | Implemented but not verified |
| **I-02** | Command Atelier Prompt Input & Presets | Section 1 (Hero) | Component | H8 / Form | Type prompt or click preset mode tag | Selected preset populates prompt with gold border highlight; submit button scales slightly and triggers loading state | You can start with your own vision or jumpstart from industry-curated prompts | Controlled textarea + React state + `/api/user/project` navigation | Full-width touch targets >= 48px | Typewriter loop disabled; shows static full placeholder | 19/20 | Implemented but not verified |
| **I-03** | Synthesis Pipeline Step Selector | Section 2 | Section | S1 / Guided Detail | Click stage indicator (01 Describe / 02 Synthesize / 03 Code) | Active card illuminates with blueprint border; detail panel updates with animated crossfade and code preview | Buildo enhances natural language into structured design systems and clean Tailwind HTML | React state + CSS opacity/transform | Touch-friendly tab buttons with active border indicators | Instant state switch without crossfade motion | 18/20 | Implemented but not verified |
| **I-04** | 6 Curated Design Systems Showcase | Section 4 | Section | H8 / Interactive Ledger | Click design system cards (Minimal, Editorial, Organic, Tech, Vibrant, Luxury) | Active system expands to reveal font pairings, color swatches, sample section preview, and matching prompt keywords | Buildo creates varied, art-directed websites suited to specific business industries, not a single repetitive AI look | React state + CSS grid transition | Horizontal swipe / vertical stacked accordion | Instant expansion | 19/20 | Implemented but not verified |
| **I-05** | Diagnostic Studio Contrast | Section 5 | Component | Pattern B Diagnostic Contrast | Hover or focus comparison cards | Left "Black-box AI" displays warning accents; right "Buildo Studio" highlights visual inspector and clean code tabs | Buildo solves the core problem of brittle, uneditable AI-generated websites | CSS transitions + subtle hover lift | Static side-by-side or stacked layout | Instant hover state | 18/20 | Implemented but not verified |
| **I-06** | Immutable Version History Scrubber | Section 6 | Component | S1 / Guided Detail | Click revision timeline pins (v1 Initial -> v2 Palette -> v3 Copy) | Preview window updates to display snapshot diff; rollback CTA activates | You can experiment safely because every single version is saved with instant rollback | React state + diff badge highlight | Tap timeline chips | Instant snapshot switch | 18/20 | Implemented but not verified |
| **I-07** | Vanity URL & Edge Speed Interactive Card | Section 7 | Component | Micro / Affordance | Hover vanity link preview or click copy link | Tooltip "Copied /@username/slug to clipboard" appears with checkmark icon | Your website is instantly live at a clean, professional address | React state + clipboard API | Tap to copy with feedback toast | Instant appearance | 18/20 | Implemented but not verified |
| **I-08** | Global Floating Navigation Pill | Global Header | Component | C3 / H1 | Scroll down > 60px; hover links | Glass pill shifts from subtle transparent to solid dark obsidian with blur; nav link shows active pill indicator | Navigation is always accessible without obscuring content | CSS transitions + scroll listener | Drawer menu with accessible hamburger button and Escape dismissal | Instant transition | 19/20 | Implemented but not verified |
| **I-09** | Section Entrance Reveals | Sections 1-8 | Section | S1 Reveal Once | Scroll into view (top 80% viewport) | Elements rise 16px with opacity fade and staggered children (60ms) | Smooth, authored reading pacing without abrupt layout shifts | GSAP `ScrollTrigger.batch` within `gsap.context()` | Same reveal with shorter travel (10px) | Elements render at final opacity: 1, y: 0 immediately | 18/20 | Implemented but not verified |
| **I-10** | High-Trust CTA Portal Trigger | Section 8 | Component | C3 Magnetic / H7 | Hover CTA button or focus via keyboard | Button glow expands; burnished gold border intensifies; click smoothly focuses hero prompt | Direct low-friction bridge to start creating immediately | CSS transform + smooth scroll to `#prompt-atelier` | Touch active state | Instant focus ring | 19/20 | Implemented but not verified |

---

## 3. Section Handoffs
| From | To | Handoff Mechanism | Rest / Peak |
|---|---|---|---|
| Section 01 (Hero & Atelier) | Section 02 (Synthesis Engine) | 1px hairline rule + centered pipeline arrow icon | Peak (Input) -> Guided (Process) |
| Section 02 (Synthesis Engine) | Section 03 (Living Studio) | Seamless transition into full-width studio workspace | Guided -> Peak (Signature Proof) |
| Section 03 (Living Studio) | Section 04 (6 Design Systems) | Crisp architectural divider line with registration cross | Peak -> Rest / Exploration |
| Section 04 (6 Design Systems) | Section 05 (Studio Inspector Mechanics) | Warm ivory canvas background continuity | Exploration -> Detail |
| Section 05 (Studio Inspector Mechanics) | Section 06 (Version History) | Blueprint timeline connector line | Detail -> Reassurance |
| Section 06 (Version History) | Section 07 (Vanity URL Publishing) | Edge badge and public vanity link preview | Reassurance -> Outcome |
| Section 07 (Vanity URL Publishing) | Section 08 (Closing Conversion Portal) | High-contrast shift to deep charcoal architectural chamber | Outcome -> Peak (Action) |

---

## 4. Budget Check
- **Signature Count:** 1 (The Living Studio Inspector, I-01) / Budget: 1. (Pass)
- **Pinned Sections:** 0 / Budget: 0 to 1. (Pass)
- **Continuous (Atmospheric) Animations:** 0 / Budget: 0. (Pass — typewriter effect pauses on user focus, reduced-motion disables it entirely).
- **Simultaneous Attention-Grabbing Effects:** Max 1 per viewport. (Pass)

---

## 5. Rejected Ideas
| Idea | Reason Rejected |
|---|---|
| Floating 3D WebGL Torus / Cube in Hero | Fails 3D Gate (Question 1 & 2): purely decorative, conveys zero product mechanism, drains mobile battery, bloats bundle by 500kB+. |
| Pinned Horizontal Scroll for Design Systems | Causes scroll trapping on touch devices, confuses keyboard navigation, breaks natural reading flow. Replaced with responsive interactive ledger. |
| Marquee of Fake Customer / Partner Logos | Violates Strict Truth Standards: Buildo does not have signed enterprise partnerships with Google/Apple. Replaced with authentic design system proof and real code evidence. |
| Glowing Neon Blob Background Gradients | Generic AI SaaS trope banned by the skill. Replaced with refined architectural hairline grids and warm paper surfaces. |
