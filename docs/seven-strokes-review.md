# Seven strokes plan: design and responsive review guidance

This guide applies the locally installed Impeccable and Taste design skills to the approved Seven strokes plan. Use it when reviewing any part of that plan. Source provenance is in `.agents/skills/PROVENANCE.md`.

## Audience

- Employers, recruiters, clients and OJT coordinators who scan the homepage in under a minute.
- Each visitor should learn, in order: who Nikko is, the seven projects, the skills used in them, and how to get in touch.
- Copy is plain, short and specific. Name the subject and one concrete fact. Avoid slogans.

## Design direction

- Keep the Paper and Ink palette, Newsreader type, the full-name home link and the thin, stable 3D frame.
- The silver portrait treatment is the one abstract signature. Other sections stay quiet, so the portrait and the project work carry the page.
- Every project has one stable stroke shape. A stroke is a visual metaphor, not a measurement.
- Motion moves only the drawing or image involved. Nothing auto-advances and nothing loops.
- Use one accent per view. Use the theme tokens for color in light and dark.

## Responsive review

Check each part at 320, 390, 768, 1280 and 1600 px, in both themes, at 200% zoom, with reduced motion, with keyboard only, with touch, and with JavaScript disabled.

- No horizontal page scroll at any width.
- Nothing outside the changing content moves when a control, tab or screen changes.
- Art never covers text, hides focus or crops a project image.
- Targets are at least 44 px. Tooltips appear on hover or focus, dismiss on Escape and open on tap.
- Phones stack the story and the screen. The carousel keeps its rear previews decorative and out of the tab order.
- Reduced motion gives instant changes and a still tech strip.

## Accepted decisions to carry into the build

- Portrait reveal: the latest submission chose original color (`portrait_finish` set to color). The plan's default of black and white is superseded. Develop crossfades to the color master, and Print returns to the soft print.
- The portrait keeps the original face, glasses, hair, clothing and silver folds. The dark photo background behind Nikko is replaced with white, in Ink too, and the page shows through outside and between the folds. This supersedes the earlier rule that kept the full photo and its background whole. No dark panel, replacement scenery or extra frame.
- The technology strip has one direction, no scrollbar, a 44 px icon-only pause control, and tooltips that read "Pause animation" or "Resume animation".
- The Selected work carousel shows Pig-Sikap flat in front, with CaneGuard and PorSca screens receding behind it. Rotation is about 460 ms and wraps through all seven projects.
- Index keeps three projects per page, the first preview open, independent expansion and Collapse all.
- GitHub activity stays after Skills with its existing cache and fallback. No new sign-in or data source.

The full accepted card, drawings and submissions are saved as text in the task evidence folder. The builders must read that text, not this summary.

## Corrections to the approved plan

- The plan names `public/images/profile.webp` as the color source. That file was removed in commit `43b390b`, which replaced it with the monochrome `public/images/portrait.webp`. The color source is `public/images/profile.webp` at the commit before `43b390b`. Builders must recover it from that commit and must not synthesize colors.
