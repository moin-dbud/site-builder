# Motion and Animation Map: Buildo Homepage Redesign

---

## 1. Motion Architecture
- **Motion Thesis:** *"Precision Mechanics — snappy, damped, exact movements mirroring an architect's drafting tools."*
- **Easing Family & Tokens:**
  - `--ease-snap`: `cubic-bezier(0.16, 1, 0.3, 1)` (snappy start, damped precision landing)
  - `--ease-out`: `cubic-bezier(0.22, 1, 0.36, 1)` (smooth deceleration)
  - `--ease-inout`: `cubic-bezier(0.65, 0, 0.35, 1)` (layout morphs & width resizing)
- **Duration Tokens & Stagger Rule:**
  - `--dur-instant`: `100ms` (press, focus, active states)
  - `--dur-fast`: `180ms` (hover, tabs, toggles)
  - `--dur-base`: `300ms` (viewport width transitions, cards)
  - `--dur-slow`: `500ms` (section entrances, modal drawers)
  - `--stagger`: `60ms` per child element (capped at 360ms total)
- **Direction Rule & Transform Origins:**
  - Entrance reveals enter from bottom along the Y-axis (`translateY(16px) -> translateY(0)`).
  - Underline reveals originate from the left (`transform-origin: left center`).
  - Viewport morphing originates from the center (`transform-origin: center top`).
- **Scroll Behavior:** Native browser scroll. 0 scroll hijacking.
- **Animation Owners:**
  - Scroll reveals: Scoped `gsap.context()` with `ScrollTrigger`.
  - Responsive workspace morphing & tabs: React component state + CSS `transition: width 350ms cubic-bezier(0.16, 1, 0.3, 1)`.
  - Micro-interactions & hover: Hardware-accelerated CSS properties (`transform`, `opacity`).
- **Elements That Must Remain Still:**
  - Body text and long reading copy.
  - Primary navigation position (no jumping or size jitter).
  - Background grids under reading copy (no drifting particles or pulsing colors).

---

## 2. Schedule

| Element / Target | Level | Trigger | Functional Role | Properties Animated | Duration + Easing | Reduced-Motion Fallback | Teardown / Cleanup | Owner |
|---|---|---|---|---|---|---|---|---|
| Hero Entrance Sequence | Section | Page load / mount | Orient visitor with crisp typographic reveal | `opacity`, `transform: translateY` | `500ms`, `--ease-snap`, stagger `60ms` | Set `opacity: 1, transform: none` immediately | `ctx.revert()` in `useEffect` cleanup | GSAP |
| Living Studio Viewport Switcher | **Signature** | Click Desktop / Tablet / Mobile | Demonstrate true responsive layout capabilities | `max-width`, `border-color` | `350ms`, `--ease-snap` | Instant width resize (`0ms`) | React state change only | React + CSS |
| Studio Element Inspector Highlight | Component | Hover DOM node in preview | Emphasize granular editability of every HTML node | `box-shadow`, `border`, `opacity` | `150ms`, `--ease-out` | Display static outline without transition | Clear hovered state on `mouseleave` | React + CSS |
| Synthesis Pipeline Stepper | Section | Click step 01, 02, or 03 | Explain progressive transformation from prompt to code | `opacity`, `transform` | `250ms`, `--ease-snap` | Instant content swap | React state cleanup | React + CSS |
| Design System Detail Expansion | Component | Click design system card | Reveal typography and color system tokens | `grid-template-rows`, `opacity` | `280ms`, `--ease-inout` | Instant display | React state cleanup | React + CSS |
| Version Scrubber Snapshot Diff | Component | Click version snapshot | Reveal rollback safety and immutable history | `opacity`, `transform` | `200ms`, `--ease-snap` | Instant snapshot update | React state cleanup | React + CSS |
| Section Reveals (all sections) | Section | Scroll to top 80% of viewport | Coordinated page pacing | `opacity`, `transform: translateY(16px)` | `450ms`, `--ease-out`, stagger `60ms` | Render at final state immediately | `ScrollTrigger.kill()`, `ctx.revert()` | GSAP |
| Command Atelier Preset Pills | Micro | Click or focus preset | Instant visual feedback for template selection | `background-color`, `border-color`, `color` | `150ms`, `--ease-snap` | Instant state change | Standard button state | CSS |
| Links & Action Underlines | Micro | Hover / focus-visible | Convey interactive affordance | `transform: scaleX` | `200ms`, `--ease-snap` | Visible static line on `:focus-visible` | CSS transition | CSS |

---

## 3. Governance Checklist
- [x] Hierarchy counts within profile budget: 1 signature moment, 0 pinned, 0 horizontal.
- [x] Not all reveals share one animation; variation follows a stated rule (staggered cards vs hairline dividers).
- [x] No two libraries animate the same node; one scroll owner (native).
- [x] No continuous motion near reading text; ambient typewriter pauses on focus, disabled under reduced motion.
- [x] Only `transform`/`opacity` for continuous motion.
- [x] No transition blocks user progress; all are interruptible.
- [x] Every GSAP timeline, trigger, listener, and observer has teardown (`ctx.revert()`).
- [x] Reduced-motion branch implemented in JS (`window.matchMedia`) and CSS.
