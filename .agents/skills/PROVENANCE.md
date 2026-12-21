# Installed design skills: provenance

Both skills are project-local copies. Nothing here installs a global link, a hook or a runtime payload.

## impeccable

- Source: https://github.com/pbakaus/impeccable
- Revision: `ba1ff6f68a9f5ac8b0ef3275214765a0ec41a83f`
- Copied: `.agents/skills/impeccable`, from the upstream project-ready subtree. The upstream `LICENSE` (Apache-2.0) and `NOTICE.md` are copied into that folder.
- Version: skill 4.13.16, engine pin 0.1.51 (`scripts/VERSION`).
- Not copied: `.agents/hooks.json` and the Cursor and Gemini hook files at the repository root, which are outside the skill subtree. The skill's `hook` subcommands install nothing unless someone runs them.
- Review: `scripts/impeccable` is a POSIX launcher. It runs a platform engine from `bin/<os>-<arch>/`, which is not in this copy. When that binary is missing and the launcher is run, it downloads the engine pinned in `scripts/engine-checksums.txt` from the upstream GitHub release and refuses any file that does not match. Running the launcher is the only way the engine is fetched, and install does not run it. `scripts/live-browser*.js` serve only on localhost when live mode is started.

## design-taste-frontend (Taste Skill)

- Source: https://github.com/Leonxlnx/taste-skill
- Revision: `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb`, the skill `skills/taste-skill`, named `design-taste-frontend`.
- Packaging: the upstream `tools/pack.mjs` at that revision was run in an isolated scratch clone (Node v24.22.0). It produced `design-taste-frontend-2.6.0.zip` (164 files). Its contents were extracted into `.agents/skills/design-taste-frontend` unchanged.
- The packager removes the upstream `Stop` hook block from `SKILL.md`. The upstream `install.sh` and its symlinks into home-directory skill folders were not run.
- License: MIT, copyright 2026 Leonxlnx (`LICENSE`). Font and lettering assets carry their own OFL notices beside them.
- Review: the scripts are local Node tools. Repository scans found no remote fetch. `scripts/lib/proc.mjs` and `scripts/look.mjs` start local processes (Node and a local Chrome or Edge for layout checks) only when invoked. `look.mjs` serves files on 127.0.0.1.

## Verification

- Every relative link and file reference in both `SKILL.md` files and their reference files resolves inside its skill folder.
- `.prettierignore` excludes both vendored folders so the vendored files stay byte-identical to their upstream revisions.
