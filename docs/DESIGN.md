---
id: popmaker
name: POPMaker (팝메이커)
country: KR
category: enterprise-tool
homepage: ""
primary_color: "#ff7e36"
logo:
  type: none
verified: "2026-06-12"
omd: "0.1"
ds:
  name: POPMaker Design System
  url: ""
  type: system
  description: POPMaker's in-house design system for store-side POP creation, built on a Seed Design visual foundation (4px grid, palette → semantic → component tokens).
runtime_deps:
  icons: "@phosphor-icons/react"
  fonts: [Pretendard]
tokens:
  source: prose-derived
  extracted: "2026-06-09"
  colors:
    primary: "#ff6600"
    primary-hover: "#e14d00"
    brand: "#ff6600"
    canvas: "#ffffff"
    foreground: "#1a1c20"
    muted: "#868b94"
    on-primary: "#ffffff"
    surface: "#f7f8f9"
    surface-fill: "#f3f4f5"
    hairline: "#dcdee3"
    body: "#555d6d"
    placeholder: "#b0b3ba"
    brand-tint: "#fff2ec"
    error: "#fa342c"
    info: "#217cf9"
    success: "#079171"
    warning: "#9b7821"
    focus: "#5e98fe"
  typography:
    family: { sans: "Pretendard Variable", mono: "SF Mono" }
    display-xl:     { size: 26, weight: 700, lineHeight: 35, tracking: "0em", use: "Hero headlines, splash screens" }
    display-large:  { size: 24, weight: 700, lineHeight: 32, tracking: "0em", use: "Section headers" }
    heading-large:  { size: 20, weight: 700, lineHeight: 27, tracking: "0em", use: "Card headings, sub-sections" }
    heading:        { size: 18, weight: 700, lineHeight: 24, tracking: "0em", use: "List section headers" }
    title:          { size: 16, weight: 500, lineHeight: 22, tracking: "0em", use: "Navigation, standard titles" }
    body:           { size: 14, weight: 400, lineHeight: 19, tracking: "0em", use: "Standard reading text, listings" }
    body-small:     { size: 13, weight: 400, lineHeight: 18, tracking: "0em", use: "Secondary text, metadata" }
    caption:        { size: 12, weight: 400, lineHeight: 16, tracking: "0em", use: "Timestamps, small labels" }
    caption-small:  { size: 11, weight: 400, lineHeight: 15, tracking: "0em", use: "Fine print, badges" }
  spacing: { xs: 2, sm: 4, md: 8, base: 16, lg: 20, xl: 24, xxl: 32, section: 64 }
  rounded: { sm: 8, md: 12, lg: 16, full: 9999 }
  shadow:
    s1: "0px 1px 4px rgba(0,0,0,0.08)"
    s2: "0px 2px 10px rgba(0,0,0,0.10)"
    s3: "0px 4px 16px rgba(0,0,0,0.12)"
  components_harvested: true
  components:
    button-primary: { type: button, bg: "#ff6600", fg: "#ffffff", radius: "12px", height: "52px", font: "16px / 700", states: "pressed #e14d00", disabled: "bg #f3f4f5 fg #d1d3d8", use: "Primary CTA POP 만들기 / 다운로드" }
    button-neutral: { type: button, bg: "#f3f4f5", fg: "#1a1c20", radius: "8px", states: "pressed #eeeff1", use: "Tertiary actions, filters" }
    button-outline: { type: button, bg: "transparent", fg: "#1a1c20", border: "1px solid #dcdee3", radius: "8px", states: "pressed #f7f8f9", use: "Cancel, dismiss, low-emphasis" }
    button-critical: { type: button, bg: "#fa342c", fg: "#ffffff", radius: "8px", use: "Destructive 삭제 / 초기화" }
    card: { type: card, bg: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", radius: "8px", shadow: "0px 2px 10px rgba(0,0,0,0.10)", use: "Standard template / POP card" }
    chip: { type: badge, bg: "#f3f4f5", fg: "#1a1c20", radius: "9999px", height: "32px", padding: "0 12px", font: "13px / 500", active: "bg #1a1c20 fg #ffffff", use: "Filter chips, tags" }
    input: { type: input, bg: "#f7f8f9", fg: "#1a1c20", border: "1px solid #dcdee3", radius: "8px", focus: "2px solid #5e98fe", states: "error border #fa342c", use: "Text input, placeholder #b0b3ba" }
    tab-bottom: { type: tab, bg: "#ffffff", fg: "#868b94", border: "subtle top border", active: "POP Orange icon + label", use: "Bottom tab bar nav" }
---

## 1. Visual Theme & Atmosphere

POPMaker's interface is a calm, reassuring workspace where a store employee who knows nothing about design can make brand-safe POP. The page opens on a clean white canvas (`#ffffff`) with warm near-black headings (`#1a1c20`) and a single warm orange accent (`#ff6600`) that marks the one thing to act on -- "여기서 만들 수 있어요". This isn't the corporate orange of enterprise dashboards, nor the alarm orange of warnings; it's a warm, approachable accent that reassures rather than pressures -- the steady assistant standing beside you.

The system runs on a proven 4px grid with a three-tier token architecture (palette → semantic → component, a Seed Design visual foundation) so every measurement is intentional. Typography standardizes on Pretendard rather than a decorative display face, so the brand template and the store's own product imagery read as the hero and the UI recedes behind them. The overall aesthetic is warm neutral: soft grays, generous whitespace, and that singular orange accent. Shadows are pure function -- minimal, neutral, and warm -- so the accent stays the sole source of warmth.

**Key Characteristics:**
- POP Orange (`#ff6600`) as the singular brand accent -- warm, reassuring, marks the actionable spot
- Pretendard font stack -- the template and product imagery take center stage, the UI recedes
- 4px base grid with precise spacing from 2px (x0.5) to 64px (x16)
- Three-tier token system: palette → semantic → component for systematic theming
- Full dark mode via semantic token remapping (not simple inversion)
- 11-step gray scale (gray-00 through gray-1000) for nuanced depth
- Three-level shadow system with separate light/dark mode intensities
- Desktop-first creation canvas with `clamp()`-based accessibility font scaling

## 2. Color Palette & Roles

### Primary
- **POP Orange** (`#ff6600`): `$color.palette.accent-600`. Primary CTA, active states, brand solid backgrounds. The single warm accent that marks where to act.
- **Deep Orange** (`#e14d00`): `$color.palette.accent-700`. Pressed/hover state for brand elements, dark mode brand solid.
- **Near Black** (`#1a1c20`): `$color.palette.gray-1000`, `fg-neutral`. Primary heading and text color. Warm near-black that avoids harshness.
- **Pure White** (`#ffffff`): `$color.palette.gray-00`, `bg-layer-default`. Page background, card surfaces.

### Brand Tints
- **Orange Tint** (`#fff2ec`): `$color.palette.accent-100`. Brand weak background, subtle orange-tinted surfaces.
- **Orange Light** (`#ffb999`): `$color.palette.accent-400`. Medium brand tint, progress indicators.
- **Orange Deep** (`#b93901`): `$color.palette.accent-800`. Deep orange for emphasis in dark contexts.

### Semantic
- **Critical Red** (`#fa342c`): `fg-critical`. Error foreground, destructive action labels.
- **Informative Blue** (`#217cf9`): `fg-informative`. Links, informational highlights.
- **Positive Green** (`#079171`): `fg-positive`. Success states, confirmation indicators.
- **Warning Yellow** (`#9b7821`): `fg-warning`. Caution labels, attention-needed states.
- **Focus Blue** (`#5e98fe`): `stroke-focus-ring`. Keyboard focus ring on interactive elements.

### Neutral Scale
- **Gray 100** (`#f7f8f9`): `bg-layer-fill`. Subtle background fill.
- **Gray 200** (`#f3f4f5`): `bg-layer-basement`, `bg-disabled`. Secondary surfaces.
- **Gray 400** (`#dcdee3`): `stroke-neutral-weak`. Standard borders, dividers.
- **Gray 600** (`#b0b3ba`): `fg-placeholder`. Placeholder text, muted icons.
- **Gray 700** (`#868b94`): `fg-neutral-subtle`. Captions, tertiary text.
- **Gray 800** (`#555d6d`): `fg-neutral-muted`. Secondary body text.

### Surface & Borders
- **Border Subtle** (`rgba(0,0,0,0.08)`): `stroke-neutral-subtle`. Soft card borders, barely-there separation.
- **Border Muted** (`rgba(0,0,0,0.12)`): `stroke-neutral-muted`. Moderate borders for definition.
- **Overlay** (`rgba(0,0,0,0.7)`): `bg-overlay`. Modal/sheet backdrop.
- **Overlay Muted** (`rgba(0,0,0,0.5)`): `bg-overlay-muted`. Bottom sheet scrims.

## 3. Typography Rules

### Font Family
- **Primary**: `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", Roboto, "Noto Sans KR", sans-serif`
- **Monospace**: `"SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`
- **Design Principle**: No decorative display typeface. POPMaker standardizes on Pretendard so the brand template and the store's product imagery feel like the hero, not the UI chrome.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display XL | System | 26px (t10) | 700 | 35px | 0em | Hero headlines, splash screens |
| Display Large | System | 24px (t9) | 700 | 32px | 0em | Section headers |
| Heading Large | System | 20px (t7) | 700 | 27px | 0em | Card headings, sub-sections |
| Heading | System | 18px (t6) | 700 | 24px | 0em | List section headers |
| Title | System | 16px (t5) | 500 | 22px | 0em | Navigation, standard titles |
| Body | System | 14px (t4) | 400 | 19px | 0em | Standard reading text, listings |
| Body Small | System | 13px (t3) | 400 | 18px | 0em | Secondary text, metadata |
| Caption | System | 12px (t2) | 400 | 16px | 0em | Timestamps, small labels |
| Caption Small | System | 11px (t1) | 400 | 15px | 0em | Fine print, badges |

### Principles
- **Three weights only**: Regular (400), Medium (500), Bold (700). No light or extra-bold -- the system is intentionally constrained.
- **Platform-aware tracking**: iOS uses 0em throughout; Android uses tighter tracking (-0.02em to -0.04em) for system font metrics.
- **Compact type scale**: 11px to 26px in 10 steps with no display sizes above 26px -- mobile-first, content-density over typographic drama.
- **Accessibility scaling**: All sizes use `clamp()` with `--seed-font-size-multiplier`, supporting 80% to 150% of base size.

## 4. Component Stylings

### Buttons

**Brand Solid (Primary CTA)**
- Background: `#ff6600` (accent-600)
- Text: `#ffffff`
- Radius: 12px (large), 8px (medium/small), 9999px (xsmall pill)
- Min-height: 52px (large), 40px (medium), 36px (small), 32px (xsmall)
- Font: 16px weight 700 (large), 14px weight 700 (medium/small)
- Pressed: `#e14d00` (accent-700)
- Disabled: `#f3f4f5` background, `#d1d3d8` text
- Use: Primary actions ("POP 만들기", "다운로드")

**Neutral Weak**
- Background: `#f3f4f5` (gray-200)
- Text: `#1a1c20` (gray-1000)
- Pressed: `#eeeff1` (gray-300)
- Use: Tertiary actions, filters

**Neutral Outline**
- Background: transparent
- Text: `#1a1c20` (gray-1000)
- Border: 1px solid `#dcdee3` (gray-400)
- Pressed: `#f7f8f9` background
- Use: Cancel, dismiss, low-emphasis

**Critical Solid**
- Background: `#fa342c` (red-700)
- Text: `#ffffff`
- Use: Destructive actions ("삭제", "초기화")

### Cards & Containers
- Background: `#ffffff` (bg-layer-default)
- Border: 1px solid `rgba(0,0,0,0.08)` (stroke-neutral-subtle) or no border with shadow
- Radius: 8px (standard), 12px (featured), 16px (large cards)
- Shadow: `0px 2px 10px rgba(0,0,0,0.1)` (s2) for standard cards

### Chips & Tags
- Background: `#f3f4f5` (gray-200), Selected: `#1a1c20` (gray-1000) with white text
- Radius: 9999px (pill)
- Height: 32px, Padding: 0 12px, Font: 13px weight 500

### Inputs & Forms
- Background: `#f7f8f9` (gray-100)
- Border: 1px solid `#dcdee3` (gray-400)
- Radius: 8px
- Focus: 2px solid `#5e98fe` (blue-600) focus ring
- Text: `#1a1c20`, Placeholder: `#b0b3ba` (gray-600)
- Error border: `#fa342c` (red-700)

### Navigation
- Bottom tab bar: white background, subtle top border
- Active tab: POP Orange icon + label, Inactive: `#868b94` (gray-700)
- App bar: white, centered title (16px weight 700), optional back arrow

## 5. Layout Principles

### Spacing System
- Base unit: 4px
- Scale: 2px (x0.5), 4px (x1), 6px (x1.5), 8px (x2), 12px (x3), 16px (x4), 20px (x5), 24px (x6), 32px (x8), 40px (x10), 56px (x14), 64px (x16)
- Global gutter: 16px (x4) on each side
- Component default vertical: 12px (x3)

### Grid & Container
- Mobile: full-width with 16px horizontal gutter
- Content max-width: 640px for web
- Template / POP cards: full-width with 16px horizontal padding
- Card grid: 2-column on tablet, single column on mobile

### Whitespace Philosophy
- **Focused, chrome-light**: POPMaker is a creation canvas, not a feed. Spacing breathes so the POP being made stays the focus; chrome stays minimal so it never competes with the template.
- **Consistent gutter**: The 16px global gutter is sacred -- every screen edge, every card inset returns to this rhythm.
- **Grouped by proximity**: Related items use 4-8px gaps; distinct sections use 16-24px gaps.

### Border Radius Scale
- Micro (2px): Progress bars, inline indicators
- Standard (8px): Buttons, inputs, standard cards
- Comfortable (12px): Large buttons, featured cards
- Large (16px): Image frames, prominent cards
- Sheet (20px): Bottom sheet top corners
- Dialog (24px): Modal dialogs
- Pill (9999px): Chips, avatars, xsmall buttons

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (Level 0) | No shadow | Page background, inline elements |
| Subtle (s1) | `0px 1px 4px rgba(0,0,0,0.08)` | Slight lift, list item hover |
| Standard (s2) | `0px 2px 10px rgba(0,0,0,0.10)` | Cards, dropdowns, popovers |
| Prominent (s3) | `0px 4px 16px rgba(0,0,0,0.12)` | Floating action button, bottom sheets, modals |

**Shadow Philosophy**: Only three levels -- enough for clear layering without visual clutter. Shadows use pure black with varying opacity (no brand-tinted shadows), keeping the system neutral so the orange accent remains the sole source of warmth. In dark mode, opacities increase dramatically (s1: 0.50, s2: 0.68, s3: 0.80) to remain perceptible on dark surfaces.

## 7. Do's and Don'ts

### Do
- Use POP Orange (`#ff6600`) as the singular brand accent -- it should feel special, not overwhelming
- Stick to the 4px spacing grid -- every measurement should be a multiple of 4px
- Use semantic tokens (`fg-neutral`, `bg-layer-default`) over raw palette values in component code
- Keep border-radius between 8px-12px for standard elements, pills (9999px) only for chips/avatars
- Use the Pretendard font stack -- don't swap in a decorative display face
- Apply dark mode via semantic token remapping, not opacity tricks
- Maintain the 16px global gutter on all screen edges

### Don't
- Don't overuse orange -- it's for primary CTAs and brand moments only, not backgrounds or borders
- Don't use shadows heavier than s3 -- the system intentionally avoids dramatic elevation
- Don't introduce additional brand colors -- POPMaker is a one-accent-color system
- Don't exceed 26px for text sizes -- this is a mobile-first system with a compact type scale
- Don't use pure black (`#000000`) for text -- use gray-1000 (`#1a1c20`) for warmth
- Don't mix palette tokens and semantic tokens in the same component
- Don't skip the `clamp()` wrapper on font sizes -- accessibility scaling is non-negotiable

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Desktop (Web) | >768px | **Primary target** -- multi-panel creation layout (gallery · editor · preview); reading/list panels cap at 640px for legibility |
| Tablet | 480-768px | Condensed two-panel layout, 2-column card grid |
| Mobile | <480px | Single column, stacked; quick-review fallback, 16px gutter |

### Touch Targets
- Buttons: 52px (large), 40px (medium), 36px (small), 32px (xsmall)
- Tab bar items: 48px height with centered icon + label
- List items: minimum 56px row height
- Chips: 32px height minimum

### Collapsing Strategy
- Card grid: multi-column → single column below 480px
- Primary navigation persists across all sizes (sidebar on desktop, collapses to a top bar on mobile)
- Primary CTA: inline in the editor toolbar on desktop; sticky full-width + safe-area padding on mobile
- Preview / asset thumbnails: horizontal scroll with page indicators

### Image Behavior
- Template / POP thumbnails: 1:1 aspect ratio, 8px radius
- Profile avatars: circular (9999px), 36-48px diameter
- Full-width hero / preview images: edge-to-edge, no radius

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: POP Orange (`#ff6600`)
- CTA Pressed: Deep Orange (`#e14d00`)
- Background: Pure White (`#ffffff`)
- Heading text: Near Black (`#1a1c20`)
- Body text: Dark Gray (`#555d6d`)
- Caption text: Medium Gray (`#868b94`)
- Placeholder: Light Gray (`#b0b3ba`)
- Border: Soft Gray (`#dcdee3`)
- Disabled bg: Light Fill (`#f3f4f5`)
- Error: Red (`#fa342c`)
- Success: Green (`#079171`)
- Info: Blue (`#217cf9`)
- Focus ring: Blue (`#5e98fe`)

### Example Component Prompts
- "Create a template card: white background, 1px solid rgba(0,0,0,0.08) border, 8px radius. Horizontal layout with 1:1 thumbnail (8px radius) left. Label 16px weight 400, #1a1c20. Template name 16px weight 700, #1a1c20. Category + updated 13px weight 400, #868b94."
- "Build a primary CTA button: #ff6600 background, white text, 16px weight 700, min-height 52px, 12px radius, full-width. Pressed: #e14d00. Disabled: #f3f4f5 bg, #d1d3d8 text."
- "Design a filter chip bar: horizontal scroll, 8px gap. Each chip: #f3f4f5 bg, #1a1c20 text, 13px weight 500, 32px height, 9999px radius, 12px h-padding. Selected: #1a1c20 bg, #ffffff text."
- "Create a bottom sheet: white bg, 20px top-left/right radius, shadow 0px 4px 16px rgba(0,0,0,0.12). Handle: 36px wide, 4px height, #dcdee3, centered. Content: 16px h-padding."
- "Design a navigation bar: white bg, sticky top, 1px bottom border rgba(0,0,0,0.08). Centered title 16px weight 700, #1a1c20. Left: back arrow icon #1a1c20. Right: optional action icon. Height 56px."

### Iteration Guide
1. Primary color is `#ff6600` only -- no secondary brand hue exists
2. All spacing snaps to 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64
3. Border-radius defaults: 8px buttons/inputs, 12px cards, 9999px chips/avatars
4. Gray-1000 (`#1a1c20`) for headings, gray-800 (`#555d6d`) for body, gray-700 (`#868b94`) for captions
5. Shadows are minimal: s1 for hover, s2 for cards, s3 for floating elements only
6. Mobile-first: design at 375px width, 16px gutter, then scale up
7. Pretendard font stack -- never swap in a decorative display face

---

## 10. Voice & Tone

POPMaker speaks like **a steady assistant who quietly handles the design for you**. Beside the store it says `같이 만들어요` to take the blank-canvas dread off your shoulders; at the finish it hands the credit back with `직접 만드셨네요`; and to HQ it reassures, calmly and factually, that `틀은 그대로예요`. It never pushes, never sells with numbers, never grabs the credit. Plain but warm. Korean stays in the softer `~해요` endings, not the stiff `~합니다`.

| Context | Tone |
|---|---|
| CTAs | Short, proposal-style Korean (`골라서 바꾸면 돼요`, `같이 만들어볼까요?`, `POP 만들기`, `다운로드`). Never barking imperatives, never sales urgency. |
| Onboarding / first screen | Friendlier, peer-level (Casual↑); remove the blank-canvas fear first (`오늘 행사, 같이 만들어볼까요? 고르기만 하면 돼요.`). One screen, one idea, one action. |
| Empty states | Calm, one next step, no nudging (`아직 만든 게 없어요. 마음에 드는 템플릿부터 골라볼까요?`). Never `데이터가 없습니다`. |
| Success / completion | Warmth at its highest, credit returned to the user (`완성됐어요. 직접 만든 첫 POP예요.`). Quiet pride, not a fanfare. |
| Error messages | Reassuring (든든함↑), never scolding -- lead with the next action (`이미지가 안 올라갔어요. 다시 한 번 끌어다 놓아볼까요?`). |
| HQ management / deploy | Calm, trust-building (Serious↑); state the structure as fact (`배포됐어요. 이제 점포는 이 틀 안에서만 만들 수 있어요.`). |
| Guardrail / locked regions | Plain and matter-of-fact, no alarm (`이 칸은 잠겨 있어요`, `브랜드는 그대로예요`). |
| Push notifications | Minimal, never nagging -- only genuinely useful info (`지난주 만든 여름 행사 POP, 복제해서 바로 쓸 수 있어요.`). |
| Landing / intro | Plain confidence, no exaggeration or efficiency numbers (`디자인 몰라도, 브랜드 안 깨지게. 점포가 5분이면 POP를 만들어요.`). |

**Forbidden phrases.** Sales / efficiency boasting: `외주비 절약`, `비용 37% 절감`, `시간 70% 단축`. Pushy-coach urgency: `지금 안 하면 늦어요`, `놓치지 마세요`, `이 기세로 다음 행사 것도`. Hype: `놀라운`, `혁신적인`, `폭발`, `최강`, `AI가 멋지게 만들어드립니다`. Stiff system / officialese: `~하였습니다`, `처리 완료`, `생성되었습니다`, `필히`, `반드시`, `유의하시기 바랍니다`. Credit-grabbing: `제가 다 해놨어요`, `알아서 다 했으니`. Cold errors: `에러 발생`, `실패하였습니다`, and raw English tokens (`fail` / `error` / `export`) shown to store staff. Over-formal address: `고객님`, `회원님` (this is an internal tool -- peer tone). Emoji are permitted *sparingly* -- at most one per string, only at season / completion / celebration moments -- and never in error messages, never in guardrail or HQ-deploy copy. No `!!!` runs; at most one `!` per string.

**Voice samples.** <!-- unverified planning copy: POPMaker is a new, not-yet-shipped service, so these are intended brand voice, not observed live copy -->

- `디자인 몰라도 괜찮아요. 골라서 바꾸면 돼요.` — first entry, removing the blank-canvas fear.
- `오늘 행사, 같이 만들어볼까요? 고르기만 하면 돼요.` — store onboarding, peer-level.
- `아직 만든 게 없어요. 마음에 드는 템플릿부터 골라볼까요?` — empty state, one calm next step.
- `완성됐어요. 직접 만든 첫 POP예요.` — completion, credit returned to the user.
- `이미지가 안 올라갔어요. 다시 한 번 끌어다 놓아볼까요?` — error, next action first.
- `배포됐어요. 이제 점포는 이 틀 안에서만 만들 수 있어요.` — HQ deploy, structure stated as fact.
- `디자인 몰라도, 브랜드 안 깨지게. 점포가 5분이면 POP를 만들어요.` — landing, plain confidence without efficiency numbers.

## 11. Principles

1. **Orange is scarce, on purpose.** `#ff6600` appears only on the primary action, active states, and a small set of brand moments. It never decorates, never fills a hero background, never tints a shadow. The accent's whole job is to point at the one thing to do next; two oranges on a screen dilute that signal. *UI implication:* at most one orange element per viewport in the primary flow; if two orange CTAs compete on one screen, one must demote to neutral-weak.
2. **Pretendard, because the template is the hero.** No decorative display typeface. The brand template and the store's own product imagery *are* the product; the UI's job is to recede behind them. *UI implication:* never embed a decorative webfont on POPMaker surfaces. If a heading needs weight, use weight 700, not a display face.
3. **The editable frame is always legible.** What you can change (the 칸) and what's held by the brand frame (locked) is never hidden or left to guesswork. POPMaker exists to let a non-designer edit safely, so the boundary between "yours to change" and "kept by the brand" is surfaced, not buried. *UI implication:* every editable region reads as editable, and locked regions say so plainly (`이 칸은 잠겨 있어요`) -- the store user should never wonder what will break the brand.
4. **Trust comes from calm, not from alarm.** No red "BRAND VIOLATION" banners on first paint, no scolding, no padlock theater. Trust is communicated by the brand frame staying intact and the assistant staying steady. *UI implication:* guardrail copy lives in body-weight neutral text (`브랜드는 그대로예요`); reserve red and warning-iconography for actual errors, not ambient advisories.
5. **Everything on the 4px grid.** The system snaps all measurements to multiples of 4px. Off-grid values accrete into visual noise. *UI implication:* any padding, gap, or component height not in `{4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64}` must be justified in a comment or corrected.
6. **One accent. One system. One rhythm.** No secondary brand hue exists. No second brand color for utility, no success-branded promo hue. Semantic colors (`fg-critical`, `fg-informative`, `fg-positive`) exist — but they are utility, not brand. *UI implication:* if a design introduces a second brand-scale color, it has drifted off-system; reject or re-scope to semantic.
7. **Dark mode is a remap, not an inversion.** Semantic tokens point to different palette entries in dark mode; brand solid, critical, and informative are intentionally re-tuned rather than auto-computed. *UI implication:* never rely on `filter: invert()` or runtime HSL math. Every component reads from semantic tokens that already account for theme.
8. **Focused, chrome-light.** POPMaker is a creation canvas, not a feed -- the POP being made is the one thing that matters on screen. *UI implication:* the POP preview stays the largest, highest-contrast element in the editor; chrome (borders, shadows, decorative space) must never compete with it.

## 12. States

| State | Treatment |
|---|---|
| **Empty (no POP made yet)** | Warm one-line explanation (`아직 만든 게 없어요. 마음에 드는 템플릿부터 골라볼까요?`) + one secondary CTA in neutral-weak (`템플릿 갤러리 열기`). Never an illustration-only blank. Never `데이터가 없습니다`. |
| **Empty (filter cleared)** | Single line of `gray-700` caption (`조건에 맞는 템플릿이 없어요`). No button — user resets the filter themselves. |
| **Empty (new user, first paint)** | Single welcoming sentence + a primary CTA `골라서 시작하기` in POP Orange. No onboarding carousel. |
| **Loading (first paint)** | Skeleton blocks at `gray-200` matching the final template-card layout — 1:1 thumbnail box, two text lines, one metadata line. Shimmer at 1.2s with 8% white highlight. |
| **Loading (AI mood render)** | Inline spinner in POP Orange, 24px diameter, over the preview area only. No full-screen overlay; the editor stays usable. One reassuring line (`분위기를 바꾸고 있어요. 금방 돼요.`). |
| **Loading (refresh)** | A simple progress indicator in POP Orange; never an abrupt spinner swap on the canvas. |
| **Error (inline field)** | Input border becomes `#fa342c` (red-700) 2px, helper text below in red-700 13px. One actionable sentence (`이미지가 안 올라갔어요. 다시 한 번 끌어다 놓아볼까요?`). |
| **Error (toast)** | `#1a1c20` (gray-1000) background, white 14px weight 400 text, 3s auto-dismiss. Bottom of screen with 16px inset. One sentence. No icon. |
| **Error (network / server-blocking)** | Full-screen centered message in `gray-1000` 16px weight 600, `gray-800` 14px weight 400 subline, retry button in POP Orange. No illustration. (`잠깐 끊겼어요. 다시 한 번 해볼까요?`) |
| **Success (inline flash)** | Brief 300ms flash of `#fff2ec` (accent-100) behind the updated element, fading back to default. For routine confirmations (saved, asset added). |
| **Success (POP complete / export)** | Dedicated confirmation screen — not a toast. `#079171` (positive green) check icon top-center, one-line sentence returning the credit to the user (`완성됐어요. 직접 만든 첫 POP예요.`), and a single primary button `다운로드`. Emoji optional here, at most one. |
| **Success (HQ deploy)** | Calm confirmation in neutral tone (Serious↑), structure stated as fact (`배포됐어요. 이제 점포는 이 틀 안에서만 만들 수 있어요.`). No celebratory motion, no emoji. |
| **Skeleton** | `gray-200` blocks at exact final dimensions matching the template-card layout (1:1 thumbnail, two text lines, one metadata line). Shimmer 1.2s with 8% white highlight. The locked / brand-frame slot stays blank until resolved, so the UI never implies an editable region that isn't. |
| **Disabled** | Button background drops to `gray-200`, text to `gray-500`. No color inversion. Geometry stays identical so re-enable is frame-stable. |

## 13. Motion & Easing

**Durations** (named, not raw milliseconds):

| Token | Value | Use |
|---|---|---|
| `motion-instant` | 0ms | Toggle flips, checkbox state changes |
| `motion-fast` | 150ms | Hover, focus, button press overlays, inline flash success |
| `motion-standard` | 250ms | The default — card taps, tab switches, bottom-sheet reveals |
| `motion-slow` | 350ms | Emphasized transitions — full-sheet presentations, success screens |
| `motion-page` | 300ms | Native-style push/pop between routes |

**Easings:**

| Token | Curve | Use |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.0, 0.0, 0.2, 1)` | Sheets, toasts, screen pushes appearing |
| `ease-exit` | `cubic-bezier(0.4, 0.0, 1, 1)` | Dismissals, pops, toast auto-close |
| `ease-standard` | `cubic-bezier(0.4, 0.0, 0.2, 1)` | Two-way transitions — expandable cards, tab content |

**Spring stance.** **Spring and overshoot easings are forbidden across POPMaker surfaces.** The product is a calm assistant reassuring a non-designer; playful bounce undermines that steadiness. A button that wobbles on press reads as toy-like, and a completion card that springs in reads as celebratory in a way POPMaker keeps gentle — the warmth lives in the words (`직접 만든 첫 POP예요`), not in bouncy motion. The one exception is the native pull-to-refresh on the mobile fallback surface, which inherits the OS's default spring because overriding it would feel *more* jarring than accepting it. Every other motion uses `ease-enter`, `ease-exit`, or `ease-standard`.

**Signature motions.**

1. **Template-card tap.** Card compresses to 98% scale on press (`motion-fast / ease-standard`), releases on tap-up before navigation begins. Feedback is immediate; the route transition follows on `motion-page / ease-enter`.
2. **Preview / picker sheet.** Sheets rise from `y+40px` with `motion-standard / ease-enter` and a synchronized backdrop fade from `rgba(0,0,0,0)` to `rgba(0,0,0,0.5)` (`bg-overlay-muted`). Dismissal uses `motion-fast / ease-exit` — leaving is lighter than entering.
3. **Mood / template swap.** When the user changes the AI mood (여름·크리스마스 등) or switches the template, the preview cross-fades over `motion-slow` rather than sliding — sliding would imply a sequence or direction that doesn't exist between moods.
4. **Reduce motion.** Under `prefers-reduced-motion: reduce`, all `motion-*` tokens collapse to `motion-instant`. No exceptions. Cross-fades replace slides. The app stays fully usable; just less kinetic.

<!--
Conversion note — POPMaker brand-fit (2026-06-12)

RETAINED from the reference visual foundation (Seed Design / Karrot): all color
values (#ff6600 accent, gray scale, semantic colors), the 4px spacing grid, the
full typography scale (sizes · weights · line-heights), radius scale, shadow
definitions, breakpoint and touch-target numbers, and motion duration/easing
token values — carried over unchanged as a verified visual base.

REWRITTEN for POPMaker per docs/brandvoice.md: frontmatter meta + runtime_deps,
the §1 atmosphere rationale, color names and token names (carrot-* → accent-*,
"Karrot Orange" → "POP Orange"), Do/Don't and Principles rationale, Voice & Tone
(§10, fully replaced), §12 state copy, and the §13 signature-motion / spring
rationale. The responsive narrative was re-oriented mobile-first → desktop-first
(idea.md: 데스크톱 우선); breakpoint and touch-target numbers were kept.

REMOVED: the reference Brand Narrative and Personas sections (Karrot founding
story, funding, metrics, and fictional Karrot user archetypes) — redundant with
brandvoice/PRD; the mood is carried by §1.

Color: per user request the reference orange #ff6600 is retained as the single
accent; only its name/story was de-branded. To re-base the accent on a Lotte GRS
brand color, change the color values in a separate pass.

Icons: Phosphor (@phosphor-icons/react), regular outline weight to honor the
1.5–2px outline spec; rounded joins fit POPMaker's warm, friendly tone. Font:
Pretendard retained from the reference (Korean coverage + OFL) — no substitution.

Voice samples (§10) are UNVERIFIED planning copy — POPMaker is a new,
not-yet-shipped service, so the Korean strings are intended brand voice, not
observed live copy.
-->

---

**Verified:** 2026-06-12 (POPMaker brand-fit pass)
**Visual base:** Seed Design foundation (Karrot / 당근) — color values, 4px grid, type scale, shadows, and motion tokens retained unchanged.
**Voice base:** docs/brandvoice.md — 든든한 조수 톤 (Reassuring · Easy · Concise · Trustworthy). Voice samples are unverified planning copy (new service).
**Color:** reference orange `#ff6600` retained as the single accent by request; names de-branded (`accent-*`). Re-base on a Lotte GRS brand color in a separate pass if desired.
**Runtime deps:** icons `@phosphor-icons/react` (regular outline weight) · font `Pretendard` (OFL).



---

## Included Components

The following components are part of this design system:

- Button
- Input
- Table
- Card
- Badge
- Tabs
- Dialog


---

## Iconography & SVG Guidelines

### Icon Library

POPMaker uses **Phosphor** (`@phosphor-icons/react`) everywhere — one library, no mixing. Use the **`regular` (outline) weight** as the default to honor the 1.5–2px outline spec below; its rounded joins fit POPMaker's warm, friendly tone. Reach for the `fill` weight only for active / selected states (e.g. an active nav item), never as decoration.

- **Phosphor** (`@phosphor-icons/react`): 6 weights (thin → fill, plus duotone), rounded joins, 1,500+ icons, tree-shakeable.
- Default weight: `regular`. Active / selected: `fill`. Do not introduce a second icon library.

### SVG Usage Rules

- All icons must be inline SVG components (not `<img>` tags) for color and size control.
- Icon size follows the type scale: 16px (inline), 20px (buttons), 24px (standalone).
- Icon color inherits from `currentColor` -- never hard-code fill/stroke colors.
- For custom/brand icons, export as SVG components with `currentColor` fills.
- Stroke width: 1.5px-2px for outline icons. Keep consistent across the project.

### Icon Sizing Scale

| Context | Size | Usage |
|---------|------|-------|
| Inline text | 16px (1rem) | Badges, labels, breadcrumbs |
| Button icon | 18px (1.125rem) | Icon buttons, CTA icons |
| Standalone | 24px (1.5rem) | Navigation, card icons |
| Feature | 32-48px | Hero sections, empty states |

### SVG Optimization

- Run all custom SVGs through SVGO before committing.
- Remove unnecessary attributes: `xmlns`, `xml:space`, editor metadata.
- Use `viewBox` instead of fixed `width`/`height` for scalability.


---

## Document Policies

### Emoji Policy

Emoji are used **sparingly** — at most one per string, and only at season / completion / celebration moments (e.g. a finished POP). Default screens stay text-only. Emoji never appear in error messages, in guardrail or HQ-deploy copy, or in financial / operational confirmations. For everything structural — status, navigation, section markers — use Phosphor icon components, not emoji, since emoji render inconsistently across platforms.

- Status indicators: use colored dots or icon components, not emoji.
- Section markers: use text prefixes ("DO:" / "DON'T:") or icons, not checkmark/cross emojis.
- Navigation: use icon components, not emoji.
- Celebration moments: at most one emoji, optional, never required.

### Format Compliance

This document follows the Google Stitch DESIGN.md 9-section format:
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules
4. Component Stylings
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

Extended with:
- Iconography & SVG Guidelines
- Document Policies

Total target length: 250-400 lines. Keep sections concise and actionable.
