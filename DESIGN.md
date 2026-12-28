---
name: Nikko’s portfolio
description: Paper and Ink typography, an engraved frame and full-color evidence.
colors:
  paper: '#fff'
  ink: '#181818'
  rule: '#aaa'
  mat: '#e8e8e8'
  wash: '#f4f4f4'
  dark-paper: '#171717'
  dark-ink: '#f8f8f8'
  dark-rule: '#777'
  dark-mat: '#303030'
  dark-wash: '#272727'
typography:
  headline:
    fontFamily: 'Newsreader, PressFallback, Georgia, serif'
    fontSize: 'min(9vw, 6rem)'
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: '-0.055em'
  label:
    fontFamily: 'Newsreader, PressFallback, Georgia, serif'
    fontSize: 'clamp(1.75rem, min(4vw, 5.2svh), 3.1rem)'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.042em'
  display:
    fontFamily: 'Newsreader, PressFallback, Georgia, serif'
    fontSize: 'clamp(1.5rem, 4.9vw, 2.8rem)'
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: '-0.04em'
  body:
    fontFamily: 'Arial, sans-serif'
    fontSize: 'clamp(1rem, 2.2vw, 1.0625rem)'
    fontWeight: 400
    lineHeight: 1.53
  control:
    fontFamily: 'Arial, sans-serif'
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.3
  micro:
    fontFamily: "'Courier New', monospace"
    fontSize: '0.8125rem'
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: '0.045em'
rounded:
  sheet: '9px'
  mount: '10px'
  graph: '22px'
  dialog: '24px'
  pill: '3rem'
  round: '50%'
spacing:
  row: '0.75rem'
  chapter: 'clamp(1.75rem, 3.8svh, 3.25rem)'
  gutter: 'max(1rem, 5.5vw, (100vw - 90rem)/2)'
components:
  solid:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    typography: '{typography.control}'
    rounded: '{rounded.pill}'
    padding: '0.75rem 1.1rem'
  solid-dark:
    backgroundColor: '{colors.dark-ink}'
    textColor: '{colors.dark-paper}'
  round:
    width: '44px'
    height: '44px'
    rounded: '{rounded.round}'
  round-hover:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
  graph:
    rounded: '{rounded.graph}'
    padding: 'clamp(0.75rem, 1.8vw, 1.35rem)'
  badge-dialog:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.dialog}'
    width: 'min(44rem, calc(100vw - 2rem))'
  sections-dialog:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.dialog}'
    width: 'min(26rem, calc(100vw - 2rem))'
  sheet:
    backgroundColor: '{colors.paper}'
    textColor: '#111'
    rounded: '{rounded.sheet}'
    padding: 'clamp(1rem, 3vw, 2rem)'
---

# Design System: Nikko’s portfolio

## Overview

**Creative North Star: "Paper and Ink"**

Treat the portfolio as a developer’s illustrated print edition. A reader can identify Nikko, inspect a contribution and email him without waiting for an introduction. The engraving rewards curiosity: open its source and change the drawing beside the code.

This is the design authority for the [homepage](src/pages/index.astro), case studies and missing page. The frontmatter records the shipped defaults. [Global CSS](src/styles/global.css) and scoped component styles own the runtime values. The [Impeccable panel](.impeccable/design.json) illustrates them offline; never import either reference into the site.

**Key Characteristics:**

- Newsreader headlines, typeset metadata and thin double rules.
- Monochrome controls around full-color evidence.
- One project at a time, with continuous looping tool and badge strips.

## Colors

**The Evidence Rule.** Keep the interface black and white. Color belongs to original media and the GitHub calendar. No gradients, brand-colored controls, theme tints or grayscale filters.

### Neutral

Read each pair as a role, not a fixed brightness. Paper is the default. Ink adds `.dark` to the root. The [layout](src/layouts/BaseLayout.astro) restores a saved dark theme before paint; [navigation](src/components/Navbar.astro) updates `theme`, the browser theme color and the pressed state. Storage failure must not block switching. Switching themes reveals the new theme in a circle that grows from the toggle's centre to the farthest corner over 560ms on `--ease` via the View Transitions API ([theme reveal](src/lib/themeReveal.ts)); reduced motion or a browser without view transitions switches instantly.

| CSS property | Paper token | Ink token    | Use                                       |
| ------------ | ----------- | ------------ | ----------------------------------------- |
| `--paper`    | `paper`     | `dark-paper` | Page, menu and dialog surface             |
| `--ink`      | `ink`       | `dark-ink`   | Text, engraving, focus and filled actions |
| `--rule`     | `rule`      | `dark-rule`  | Hairlines and borders, never body copy    |
| `--mat`      | `mat`       | `dark-mat`   | Space around contained screens            |
| `--wash`     | `wash`      | `dark-wash`  | Recessed projections and date control     |

Root text contrast is 17.76:1 on Paper and 16.88:1 on Ink. Preserve at least 4.5:1 for normal text and 3:1 for large text and meaningful control indicators. Decorative rules are not selection cues on their own.

- **Contact** uses `.noct` in both themes: white text, `#181818` ground (`#111` in Ink), `#888` rule and `#292929` wash. **Selected work** keeps `.noct` geometry and Ink colors, but overrides its Paper colors to white (`#fff`) with `#181818` ink, `#aaa` rule, `#f4f4f4` wash and `#555` inactive thumbnail labels. The mat still inherits. Filled actions reverse the local pair.
- **Document surfaces** stay light. The résumé sheet keeps `#111` on white, the certificate image sits on white and compact gallery mounts use `#f6f6f6`. Never invert their contents.
- **Media** stays in original color, including the initial portrait, tools, transparent badges, redacted certificates, stack marks, thumbnails, all 27 project images and role, skill and service examples. Only an explicit portrait switch shows a print.

### GitHub activity

[ContributionGraph](src/components/ContributionGraph.astro) scopes these five levels to `.graph`. Use the supplied level, not a count threshold. The first swatch means zero; unavailable data is not zero.

| Theme | `--l0`    | `--l1`    | `--l2`    | `--l3`    | `--l4`    |
| ----- | --------- | --------- | --------- | --------- | --------- |
| Paper | `#ebedf0` | `#9be9a8` | `#40c463` | `#30a14e` | `#216e39` |
| Ink   | `#2c2f32` | `#0e4429` | `#006d32` | `#26a641` | `#39d353` |

## Typography

Use `--display` for Newsreader 500, [roman](public/fonts/newsreader-latin-500-normal.woff2) and [italic](public/fonts/newsreader-latin-500-italic.woff2). Retain the Newsreader Project Authors’ [SIL Open Font License 1.1](public/fonts/OFL.txt) with both files. `font-display: optional` allows a cold load to use PressFallback, a locally adjusted Times New Roman or Liberation Serif face, then Georgia and serif. Arial and Courier New are system requests, not bundled fonts or covered by the Newsreader license.

| Role                 | Selector and use                                                                                                                                                                                                                          |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening name         | `#hero h1` uses `min(16.7vw, 11.25rem, max(5rem, 32svh - 5rem))`, line height 0.91 and tracking −0.065em. Keep the italic period.                                                                                                         |
| `headline` / `label` | `.headline` names a page; `.label` opens a chapter. Its span is uppercase Courier New at 0.78rem/1.6 with 0.055em tracking.                                                                                                               |
| `display`            | `.display` names an example; `.question` sets its question in italic. Selected work scales long titles separately rather than truncating.                                                                                                 |
| `body` / `control`   | `body` explains the contribution. `a` and `button` use short verbs in Arial.                                                                                                                                                              |
| `micro`              | `.micro` sets uppercase location, stack and position. At ≤37rem the global styles use 0.75rem and 0.025em tracking; action text becomes 0.875rem. The opening overrides metadata to 0.71rem and the name to `min(19vw, 10svh)` at ≤40rem. |

## Layout

Follow the [section order](src/pages/index.astro). `spacing.gutter` maps to `body`’s `--gutter`, keeping the reading area within 90rem. Use negative gutters only to carry full-width bands past aligned content. `spacing.chapter` is `.chapter` block padding and `spacing.row` is the wrapping `.row` gap. `.actions` starts at the leading edge with 0.5rem between lines and `clamp(1rem, 3vw, 2rem)` between actions.

- **Opening:** 47% text and 53% portrait. Lead with location, name, field, introduction, stack, work and email. At ≤40rem the portrait follows the text. Fit both at ordinary sizes; allow vertical scrolling at zoom.
- **Navigation and work:** at ≤47rem put the four direct links on a second row, increase scroll padding from 5rem to 6.8rem and stack project facts above the gallery. Wider slides use 37% facts, 3% gap and 60% media.
- **Closing:** résumé highlights become three columns at 58rem. Contact uses 55% invitation, 2% gap and 43% engraving, stacking at ≤42rem. Keep horizontal scrolling local to rails and the calendar, never the page.

## Elevation & Depth

Give depth to objects the reader can inspect. Leave ordinary sections flat.

- [Gallery](src/components/Gallery.astro): use 950px perspective. Behind the flat active mount, two decorative screens recede by 80px and 174px and turn 24° and 42°. They have empty alt text and ignore pointers. The [59 vertical flutes](src/components/Flutes.astro) behind them are separate from the portrait lines.
- [Role fan](src/components/Showcase.astro): stagger rear screens by −10% vertically and −6° per layer. Use `0 8px 16px #0002` for separation.
- [Badge dialog](src/components/BadgeRow.astro): a solid surface above a 60% black backdrop. Shadow: `0 24px 64px -16px rgb(0 0 0 / 0.35), 0 2px 8px rgb(0 0 0 / 0.12)`.
- All sections modal: same `dialog` radius (24px), paper surface and badge shadow, above a 40% black scrim; in Ink a 1px rule outline separates it from the scrim.
- [Résumé](src/components/ResumeSection.astro): alternating paper and ink offsets at `(3, −4)`, `(4, −5)`, `(8, −9)` and `(9, −10)` px suggest stacked sheets without blur.

## Shapes

Use a 3px double rule at the masthead, opening and résumé, and 1px lines within groups. Reserve circles for stepping and closing, pills for actions and selected states. Match `rounded.mount` to gallery frames, `sheet` to résumé paper, `graph` to activity and `dialog` to the badge surface. Keep screenshots and illustrations whole with `object-fit: contain` inside a 16:9 area; size images before loading and defer offscreen art.

## Components

### Navigation and actions

Keep the full-name home link at left, Work, About, Résumé and Contact in the middle, then the four-dot All sections button and destination theme. Mark the current link with `aria-current`. The All sections button opens a centered modal (`#sections`) over a soft 40% black scrim, holding the same 12 section links in two columns under an `All sections` micro title with the badge dialog's circular close. Escape, the close button, a click outside or choosing a link closes it; focus stays inside while it is open and returns to the button, and page scroll is locked while it is open. Without JavaScript the original disclosure drops below the masthead instead. Keep the skip link first and visible on focus.

Default links and buttons have a 1px underline 4px below the text, thickening to 2px on hover. `.solid` adds an underline on hover; `.round` inverts. Use a 44px minimum height for actions and summaries, 44px square for stepping. The default `:focus-visible` outline is 2px solid ink with a 4px offset; inset it on clipped thumbnail rails. Disabled buttons lose the underline and mix 67% ink into paper. Do not rely on hover to expose a destination.

### Portrait and Frame source

[Hero](src/components/Hero.astro) starts with the complete 504 × 588 color photo and **Show print** (`aria-pressed=false`). Activating the lens or button reveals the matching monochrome image and **Show color** (`true`). Keep both images stationary and preserve the background. Only the SVG frame scales to 1.015 and tilts 3°.

[Engraving](src/components/Engraving.astro) renders **28** closed contours in a 1000-unit square, no fill, `currentColor` stroke width 2, hidden from assistive technology. The [generator](src/lib/engraving.ts) samples 240 angles per contour. It interpolates between a rounded rectangular inner edge (open lobed center elsewhere) and a shared wavy outer edge. The readable excerpt is:

```js
const u = line / (lines - 1);
const spacing = u + 0.66 * u * (1 - u) * Math.sin(3 * theta + 4 * u);
```

The endpoints stay fixed because the modulation vanishes at 0 and 1. **Frame source** opens a native disclosure. Fewer and More step by two, disable at 12 and 48 respectively and update the output, frame, sample and Contact together. Without scripting the drawing and code remain. No site-wide tuning panel.

### Tools and credentials

[Built with](src/components/TechnologyStrip.astro) previews one of 22 tools on hover or focus. Press to pin its example and related link; leave or Escape restores the pin. Seven captioned badges travel continuously in the opposite direction: tools move left and badges move right at 26 px/s when in view. Each outer slot eases down 4 px, scales to 91% and fades to zero with smoothstep over a 4% edge mask while keeping the center sharp. One 30 px ink circle inside a 44 px target toggles between white rounded pause bars and a play triangle for both rows; manual pause persists over every temporary hold. Hover, touch contact or keyboard focus freezes only that row immediately and eases back over 360 ms on release. Opening the badge dialog, leaving the viewport or hiding the tab holds both rows without catch-up. Horizontal touch swipes shift the row without triggering a click or blocking vertical scroll. Under reduced motion the toggle hides and both rows use native scrolling with no autoplay, easing or lift.

Open a centered native dialog with issuer, category, dates, summary, announced position, previous/next and a circular close. Keep Tab inside and restore the opener on dismissal. Match the four redacted WebPs by [credential key](src/lib/badges.ts), never list position. Keep program, subject, exact date and expiry wording, alt text and redaction note. One arrow moves one selector, including with reduced motion. Return to the corresponding badge. A failed image leaves the facts and an error message; never substitute the original PDF.

### Selected work and cases

[Selected work](src/components/ProjectsSection.astro) has **one carousel, always**. Start with Pig-Sikap unless following a deep link or returning from a case. Follow [project order](src/lib/projects.ts). Show year, role, title, question, stack examples, Read case and Source beside the screen.

- Arrows and left/right keys wrap through nine projects. Swipe uses native horizontal snap. Nine linked thumbnails choose directly. Bold ink text and an ink top rule mark hover/current in Paper (white in Ink); announce the position and make inactive slides inert when enhanced.
- Three named `aria-pressed` buttons choose screens within the current project. Invert the active button. Synchronize the caption, alt text, status and full-size link. Keep all 27 originals reachable. Label Arboveil’s generated cover and diagrams as illustrations, and identify Talaris’s interviews as samples. Without JavaScript the same snap rail has anchors and each slide has three labeled image links.
- Each [case](src/pages/projects/%5Bslug%5D.astro) keeps its URL, question, decision, contribution, team credit, process, limits, captioned gallery, implementation disclosure, sources, next and back links. `iris-work` stores slug, per-project shots and section offset in history with session storage as fallback. Restore the Read case focus without scrolling it out of place. Never restore a view, expansion or page number.

### About, skills and services

[About](src/components/AboutSection.astro) connects undo to Dirty2Data. Selecting one of four roles brings its screen forward. Keep education distinct. [Skills](src/components/SkillsReference.astro) groups six families plus Also used. Match [evidence](src/lib/skillEvidence.ts) to a case or leave the skill plain. [Services](src/components/ServicesSection.astro) switches between three concrete examples. Expose the selected button with `aria-pressed`; without scripting keep examples and links in reading order. The credentials disclosure separates five certifications from three training entries. PhilNITS remains text only.

### GitHub activity

After Skills, place the profile link at upper right. Pair the annual total with a Less–More legend, month and weekday labels and Sunday-first weeks. [Calendar interaction](src/components/GitHubSection.astro) starts at the latest day with the newest week visible. Hover previews, leave restores, tap pins. The centered control and left/right arrows step one day; up/down step seven. Show a stroke and the exact date and count, not color alone. Keep the expandable monthly table. The small 11-unit cells on a 13-unit pitch have equivalent day buttons; do not require pinpoint input.

Use [GitHub contributions](src/lib/contributions.ts), never sample commits. The [deferred response](src/components/GitHubActivity.astro) caches success for an hour with a day of stale revalidation. A failed refresh returns an uncached 503 and leaves the build snapshot intact. If neither exists, show unavailability and the profile link.

### Résumé, Contact and missing page

Link résumé highlights to supporting sections and the capstone case. Keep Download PDF separate. [Contact](src/components/ContactFooter.astro) pairs the open engraving with a selectable address, mail link, social links, training availability and Back to top. Announce copy success; on failure select the address and offer email. Below the invitation and engraving and above the footer double rule, the enhanced-only visitor poke row pairs an italic Newsreader greeting with a white paper-boat **Poke Nikko** pill, tabular Newsreader total and Courier `POKE`/`POKES` label, backed by the same-origin `/api/pokes/` route and atomic Upstash Redis storage. A confirmed poke floats one `+1` up and right ahead of a carry-staggered digit jump and brief boat tip, with no cooldown, timed reset or automatic repeat; reduced motion skips all transitions immediately, and disabled scripting omits only the poke row. The [404](src/pages/404.astro) uses the same open drawing with Back home and Selected work.

### Homepage chapter scale

Homepage chapters use viewport-height-aware scaling (`svh`) so **Selected work**, **Skills**, **GitHub activity**, **Services**, **Résumé** and **Contact** fit a single 1280 × 720 viewport below the sticky masthead while **About** stays one chapter with tighter spacing (fitting 1440 × 900 and up). **Hero**, **Built with**, the badge row, the Contact poke row (`.poke-band`) and case-page typography keep their existing scale.

- `.chapter` uses `padding-block: clamp(1.75rem, 3.8svh, 3.25rem)` and `.label` uses `clamp(1.75rem, min(4vw, 5.2svh), 3.1rem)` with `margin-bottom: clamp(0.75rem, 2svh, 1.5rem)`.
- **Selected work** caps `.compact .projection` at `min(100%, calc(46svh * 1.62))` with `padding-block: clamp(1rem, 2.6svh, 2rem)` and scaled `.display`, `.long`, `.question` and thumbnail rails.
- **About**, **Skills** and **Services** cap `.fan .deck` at `max-height: clamp(14rem, 38svh, 22rem); width: min(100%, calc(38svh * 1.38))` and `.sample` at `max-width: min(100%, calc(42svh * 1.78))`.
- **GitHub activity**, **Résumé** and **Contact** trim vertical padding, heading scale, engraving width (`min(100%, 42svh)`), copy-status height and footer bottom padding without changing layout or order.

### Case page scale and motion

Case pages keep the full `--gutter` width edge-to-edge with no narrow article column and no 68ch caps. Body is `clamp(0.9375rem, 1.1vw, 1rem)/1.5`, the title `clamp(1.85rem, 4.1vw, 3.35rem)`, the question `clamp(1.25rem, 2.3vw, 1.85rem)/1.18` and the Next display `clamp(1.3rem, 2.3vw, 1.85rem)`. The case gallery projection spans the full width while its 16:9 mount is `min(100%, 46rem)`, so the Flutes frame both sides; the three gallery controls fit one 44 px row at 390 px with 0.78rem text. Layout, order, content and URLs match the earlier case pages.

Cases arrive in three beats at 0, 70 and 140 ms (nav, path, title and meta; story; process and limits), each a fade with an 8 px rise over `--turn` with `--ease`. Blocks that start below 92% of the first screen (gallery, details, stack, actions, Next) reveal once through an `IntersectionObserver`: the gallery rises 10 px from 98.8% scale, the others rise 8 px. The Implementation disclosure uses the 160 ms disclose, a changed shot reveals its screen and caption over 180 ms, shot pills ease over 160 ms and directional arrows nudge 3 px. Reduced motion shows the final state with no animation, and without JavaScript every block is visible.

### Motion and fallbacks

Use `--turn: 420ms` and `--ease: cubic-bezier(0.2, 0.73, 0.19, 1)` for frame, gallery planes and fan transforms. Portrait opacity uses the same duration with CSS default ease. The tool and badge rows run on a 26 px/s `requestAnimationFrame` loop with a 360 ms quadratic ease-out ramp after temporary holds and a position-based smoothstep edge recession (91% scale, 4 px drop, 0% opacity). Clamp elapsed frame time so hidden tabs and dialogs never catch up. Do not queue input or time native scrolling.

| Feedback                                     | Duration and easing                                                                                            |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Ink / Paper theme switch                     | 560ms circular reveal from the toggle, `--ease`; instant under reduced motion                                  |
| Copy success                                 | 140ms, `--ease`                                                                                                |
| Disclosure entrance and stack mark transform | 160ms, `--ease`                                                                                                |
| Loaded screen / certificate change           | 180ms, `--ease` / `ease` respectively                                                                          |
| Live calendar with a new total or last date  | 200ms, `ease-out`                                                                                              |
| All sections modal open / close              | 340ms scale 0.96→1 and fade, `--ease` / 180ms fade to 0.98, ease-in; reduced motion fades only (160ms / 120ms) |

[Sheet motion](src/lib/sheet.ts) owns the All sections modal values. Reduced motion sets `--turn` to 0ms. [Motion preference](src/lib/motion.ts) also gates scripted effects; changing the CSS variable alone cannot stop those. Show final states immediately without losing focus or announcements. With JavaScript disabled, hide enhanced controls and preserve native links, disclosures, badge and certificate facts, case galleries, résumé, email and the activity fallback.

## Do's and Don'ts

### Do:

- **Do** show the team’s PorSca checkout in color and identify the individual API contribution.
- **Do** keep a selected CaneGuard screen when a reader returns from its case.
- **Do** let someone read the spacing formula without running the experiment.

### Don't:

- **Don't** present CLI help as a completed transcription or offline layouts as live student records.
- **Don't** add an Index, view switcher, pagination, collapse control or autoplay to Selected work.
- **Don't** make Ink desaturate the portrait or use contribution greens for calls to action.

### Change checklist

1. Change the owning CSS, component or data first. Update the matching frontmatter, mappings, examples and panel together. Keep panel ramps illustrative and out of runtime CSS. Check the [asset notes](README.md#assets) before replacing media.
2. Compare Paper and Ink at 320, 390, 768, 1280 and 1600px and 200% zoom. Check opening fit, overflow, contrast, targets, cold fonts and uncropped screens.
3. Exercise keyboard and touch, rapid reversals, focus containment and return, announced changes, reduced motion and disabled JavaScript. Check all nine cases, links, certificate failure, copy fallback and cached, missing and refreshed activity.
4. Validate links and token references and run `npm run ci`. Do not change the site to match an obsolete illustration.
