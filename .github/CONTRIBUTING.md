# Contributing to Badge Quest

Thank you for helping keep Badge Quest accurate, accessible and useful. This independent project teaches GitHub achievements and tracks publicly visible progress.

Read the [Code of Conduct](CODE_OF_CONDUCT.md), [Fair Play guide](../guides/11-fair-play.md), [Security policy](SECURITY.md) and [Attribution](../ATTRIBUTION.md) before contributing.

## What helps most

- Corrections to achievement criteria, tiers, availability and settings.
- Improvements to guides, quizzes, accessibility, responsive layouts and public achievement detection.
- Clear explanations of uncertain, estimated or unavailable data.
- Reproducible fixes for the tracker, learning game and optional Worker.

## Local development

Fork the repository and create a focused branch from `main`. Run the static site from the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ for the tracker and http://localhost:8000/docs/ for the educational game. No frontend build step or login is required.

For optional server-side achievement detection, see the [Worker guide](../cloudflare-worker/README.md):

```sh
cd cloudflare-worker
npx wrangler dev
```

The frontend uses the local Worker on localhost by default and falls back when it is unavailable. Never commit credentials or deploy to someone else's Cloudflare account.

## Accuracy and fair play

When changing a badge rule, cite an applicable GitHub source or a clearly identified community observation in [sources.md](../guides/sources.md). Review the matching guide, README cheat sheet, tracker catalogue (`js/achievements-data.js`), educational catalogue (`docs/js/data.js`) and Worker catalogue or parser where relevant. Keep thresholds and classifications consistent across them.

Distinguish an achievement displayed on a public GitHub profile from locally inferred progress. Do not interpret missing or hidden achievements as proof that they were not earned. Explain upstream failures, cache age, limited public data and uncertainty. Do not present unofficial public-page parsing as an official achievements API.

Do not promote fake stars, spam issues or PRs, fabricated co-authorship, duplicate-account schemes or abuse of GitHub workflows. Practice with your own repositories and legitimate collaborators.

## Code and design

Keep frontend dependencies minimal and preserve the current mascot, badge artwork, navigation and visual identity unless a redesign has been agreed. Keep asset paths relative for GitHub Pages project hosting. Use plain language, accessible labels, safe DOM rendering and validated links. Treat upstream HTML and user-provided strings as untrusted. Do not introduce unauthorized third-party assets; preserve attribution for existing artwork.

## Verification

There is no repository-wide test command currently configured. For JavaScript changes, run syntax checks, then test the relevant pages via HTTP. Cover successful profiles, invalid or missing users, hidden achievements, Worker unavailable, rate limits, cache refresh, threshold boundaries and mobile layouts as applicable. Use redacted or synthetic fixtures for parser changes. Do not make unnecessary live requests or deploy during review.

## Pull requests

Search existing issues first. Discuss substantial changes before starting. Keep changes focused, describe expected behavior and actual verification, cite evidence for accuracy corrections and attach screenshots for visual changes. Clearly disclose untested cases.

Contribute only material you have permission to submit under the [Apache License, Version 2.0](../LICENSE). Unless explicitly agreed otherwise, contributions intentionally submitted for inclusion are provided under Apache-2.0. Preserve [NOTICE](../NOTICE), [attribution](../ATTRIBUTION.md), the [historical MIT notice](../LICENSES/MIT-previous.txt), and applicable third-party terms.
