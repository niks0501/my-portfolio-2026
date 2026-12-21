# Nikko’s portfolio

Nikko’s software engineering portfolio presents seven projects, technical skills, education and certifications. The site separates selected work from project experience, education, skills and certifications.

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
npm run build
```

Use the combined CI command before pushing:

```bash
npm run ci
```

## Content

Each Markdown file in `src/content/projects/` creates an index entry and a `/projects/{slug}/` page. Copy an existing entry and edit its frontmatter: `order` sets both the index and next-project sequence, and the first gallery image doubles as the preview. Include three screenshots, each with a `shortLabel` and a `caption`. Check them for personal details before publishing. The carousel opens first. Add compact marks in `src/lib/technologies.ts` or the stack appears as text. Each project slug has one stroke drawing in `src/lib/strokes.ts`, drawn by `ProjectMark.astro` beside the name; a slug without a drawing shows the name alone. The index shows three projects per page, with the first preview open.

Check `src/lib/profile.ts` against `public/resume.pdf` when updating the profile. Keep the résumé extract selective, and separate additional tools and training from résumé entries. Match the homepage title and description in `src/lib/constants.ts` and `public/manifest.webmanifest`. Use a selectable, single-column PDF with labeled contact links and first-name-only text and properties. The full name appears only on the navigation home link; existing contact destinations and the domain still identify the owner.

### Portrait

`public/images/silver-print.webp` is the first print and `silver-color.webp` is the developed portrait. They are lossless 1000 × 826 images. Both keep the original 504 × 588 photo, background included, at x=248, y=119; only the surrounding silver folds are added, so keep them the same size and alignment. Both are transparent outside the folds.

### Project screen sources

Pig-Sikap, Dirty2Data and LumbanganSystem use original home screens and detail crops. CaneGuard combines a web dashboard with mobile checks and reporting. PorSca POS shows the team's mobile checkout, not the individual API contributor's UI work. Enrollment Management System shows the team's JavaFX layouts rendered offline, without controllers or student records. The whisper-transcriber screens show real CLI prompts and help, not a transcription run.

## Deployment

The GitHub Actions workflow in `.github/workflows/ci.yml` runs format, Astro type checks, and a production build on pull requests and pushes to `main`.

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
- `images/` — monochrome portraits and original-color project screens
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
