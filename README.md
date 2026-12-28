# Nikko’s portfolio

Nikko’s software engineering portfolio presents nine projects, technical skills, education and certifications. The site separates selected work from project experience, education, skills and certifications.

[DESIGN.md](DESIGN.md) is the design source of truth for Paper and Ink, component behavior, accessibility and visual review.

## Stack

- Astro 6
- Tailwind CSS 4
- Astro Content Collections for project case studies
- Vercel Analytics and Speed Insights
- Vercel deployment

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run format:check
npm run check
npm test
npm run build
```

Use the combined CI command before pushing:

```bash
npm run ci
```

## Content

Each Markdown file in `src/content/projects/` creates a carousel slide and a `/projects/{slug}/` page. Copy an existing entry and edit its frontmatter: `order` sets both the carousel and next-project sequence, and the first gallery image doubles as the preview. Include three full-color WebP images (27 across nine projects), each with a `shortLabel` and a `caption`. Check them for personal details before publishing. Add compact marks in `src/lib/technologies.ts` or the stack appears as text.

Check `src/lib/profile.ts` against `public/resume.pdf` when updating the profile. Keep the résumé extract selective, and separate additional tools and training from résumé entries. Match the homepage title and description in `src/lib/constants.ts` and `public/manifest.webmanifest`. Use a selectable, single-column PDF with labeled contact links and first-name-only text and properties. The full name appears only on the navigation home link; existing contact destinations and the domain still identify the owner.

### Portrait

`public/images/portrait-color.webp` is a lossless extraction of the color photo from `silver-color.webp` at (248, 119). `print.webp` is the matching black-and-white print. Keep both 504 × 588 originals intact, including the background. `src/lib/engraving.ts` draws the surrounding lines separately. The earlier silver masters remain unchanged.

Built with lists 22 tools. Pair each new example in `src/lib/technologies.ts` with its case in `src/components/TechnologyStrip.astro`.

### Project screen sources

Arboveil uses a generated cover and two workflow diagrams, not screenshots. Label these as illustrations in the gallery. Talaris uses the [review help browser captures](https://github.com/niks0501/talaris/pull/52) with fictional interviews and a stand-in desktop bridge. The theme detail shows only the first row. Keep these images free of identifying details and metadata.

Pig-Sikap, Dirty2Data and LumbanganSystem use original home screens and detail crops. CaneGuard combines a web dashboard with mobile checks and reporting. PorSca POS shows the team's mobile checkout, not the individual API contributor's UI work. Enrollment Management System shows the team's JavaFX layouts rendered offline, without controllers or student records. The whisper-transcriber screens show real CLI prompts and help, not a transcription run.

## Deployment

The GitHub Actions workflow in `.github/workflows/ci.yml` runs format, Astro type checks, unit tests and a production build on pull requests and pushes to `main`.

Production deployment uses the Vercel CLI after CI passes. Add these repository secrets in GitHub:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

`vercel.json` turns off Vercel's own Git deployments for `main`, so production only changes through this workflow. Other branches and pull requests still get Vercel preview deployments.

### GitHub activity

The GitHub activity chapter is a server island (`server:defer`) served by the `@astrojs/vercel` function. It asks GitHub's GraphQL API for the contribution calendar and the CDN keeps the answer for an hour (`s-maxage=3600`, then `stale-while-revalidate`). No rebuild or schedule is involved. Each production build also bakes in the same graph as the placeholder shown while the island loads, and as the fallback if GitHub fails. Pages stay prerendered with `export const prerender = true`; `output` is `'server'` only because the Vercel adapter ships no function otherwise.

1. Create a fine-grained personal access token with **Public repositories (read-only)** and no other permission.
2. Add it in Vercel as `GITHUB_CONTRIBUTIONS_TOKEN` for Production and Preview (Settings, Environment Variables). `vercel pull` brings it to the Actions build.
3. In GitHub, turn on Profile, Contributions, **Include private contributions on my profile** so private activity counts (as numbers only; no repository names are requested).

Without the token the site still builds and shows a profile link instead of a graph, so CI needs no secret.

The current canonical site URL is set to `https://www.nikkocausapin.dev` in `astro.config.mjs`.

## Assets

Publication assets live in `public/`:

- `fonts/` — local Newsreader faces and SIL Open Font License
- `images/` — color and print portraits and original-color project screens
- `images/certificates/` — four flat 1650×1275 WebP printouts of the real certificates, named by credential key. Each hides its verification code and the recipient's middle name behind a charcoal bar, carries no EXIF, XMP or text layer, and was exported from the original PDFs, which are not kept in the repository
- `og-image.png`
- `apple-touch-icon.png`
- `manifest.webmanifest`
- `robots.txt`
- `resume.pdf`

## Scripts

- `npm run dev` — start Astro dev server
- `npm run build` — build production site
- `npm run preview` — preview production build locally
- `npm run check` — run Astro checks
- `npm run format` — format files with Prettier
- `npm run format:check` — verify formatting
- `npm run ci` — run format check, Astro check, and production build
