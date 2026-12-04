<div align="center">
  <a href="https://ayushcmd.github.io/badge-quest/">
    <img src="assets/mascot.png" alt="Badge Quest mascot" width="144">
  </a>

  <h1>Badge Quest</h1>
  <p><strong>Track. Discover. Complete.</strong></p>
  <p>Explore GitHub achievements, track public badge progress, and learn open-source workflows through interactive quests.</p>

  <p>
    <a href="https://ayushcmd.github.io/badge-quest/"><strong>Live tracker</strong></a> ·
    <a href="https://ayushcmd.github.io/badge-quest/docs/"><strong>Learning game</strong></a> ·
    <a href="guides/00-overview.md">Achievement guide</a> ·
    <a href="https://github.com/ayushcmd/badge-quest/issues">Issues</a>
  </p>

  <img src="assets/readme/tech-stack.svg" alt="HTML5 · CSS3 · JavaScript · GitHub Pages · Cloudflare Workers" width="660">

  <p><sub>Open source · Apache-2.0 licensed · No GitHub sign-in required</sub></p>
</div>

---

## Preview

<a href="https://ayushcmd.github.io/badge-quest/">
  <img src="assets/readme/homepage.webp" alt="Badge Quest homepage with a dark lime-green theme, cat mascot, orbiting achievement artwork and GitHub username analyzer" width="100%">
</a>

<sub>Badge Quest's achievement tracker. Select the preview to open the live website.</sub>

## Overview

Badge Quest is an independent learning and tracking platform for GitHub achievements. Search a public GitHub username to inspect available badge evidence, explore milestone tiers, and discover what comes next. The separate learning game explains achievement criteria through interactive levels and quizzes.

| 7 public earning targets | 15 catalogue entries | 5 profile and program highlights |
| :---: | :---: | :---: |
| Current public completion target | Includes restricted and historical badges | Informational; not counted toward completion |

## Features

| Feature | What it does |
| --- | --- |
| **Public profile analysis** | Inspect public repository counts, followers, following, and available achievement evidence. |
| **Achievement catalogue** | Browse all 15 tracked badges, filter by status, and view actual badge artwork. |
| **Tier and milestone tracking** | Explore Default, Bronze, Silver, and Gold thresholds, progress and remaining activity where data permits. |
| **Next Up** | Discover the next public earning or tier target. |
| **Search leaderboard** | Automatically rank successfully analyzed profiles in the current browser; refresh or clear saved entries. |
| **Learning game** | Work through quests, quizzes, a badge shelf and a tier planner. |
| **Responsive interface** | Dark tracker, separate educational game design, local SVG UI icons and mascot-based browser icons. |

## Quick start

1. Open the [live tracker](https://ayushcmd.github.io/badge-quest/).
2. Enter any public GitHub username and select **Analyze**.
3. Explore the overview, badge details, evidence and tier milestones.
4. Open **Leaderboard** to compare profiles analyzed on your browser, or [play the learning game](https://ayushcmd.github.io/badge-quest/docs/) to understand achievement rules.

No GitHub account, personal access token, or frontend build step is required to use the hosted site.

## Achievement reference

Badge Quest uses the following public earning targets and community-documented thresholds. They describe the app's catalogue, not a guarantee that GitHub will award a badge. Consult the linked guides for details and exceptions.

| Badge | Qualifying activity | Default | Bronze | Silver | Gold |
| --- | --- | ---: | ---: | ---: | ---: |
| <img src="assets/badges/PullShark.png" width="38" alt=""> [Pull Shark](guides/03-pull-shark.md) | Pull requests you opened that are merged | 2 | 16 | 128 | 1,024 |
| <img src="assets/badges/Starstruck.png" width="38" alt=""> [Starstruck](guides/06-starstruck.md) | Stars on one qualifying repository | 16 | 128 | 512 | 4,096 |
| <img src="assets/badges/PairExtraordinaire.png" width="38" alt=""> [Pair Extraordinaire](guides/05-pair-extraordinaire.md) | Merged pull requests with co-authored commits | 1 | 10 | 24 | 48 |
| <img src="assets/badges/GalaxyBrain.png" width="38" alt=""> [Galaxy Brain](guides/07-galaxy-brain.md) | Accepted answers in Discussions | 2 | 8 | 16 | 32 |
| <img src="assets/badges/Quickdraw.png" width="38" alt=""> [Quickdraw](guides/02-quickdraw.md) | Close an issue or pull request within five minutes | 1 | — | — | — |
| <img src="assets/badges/Yolo.png" width="38" alt=""> [YOLO](guides/04-yolo.md) | Merge a qualifying pull request without review | 1 | — | — | — |
| <img src="assets/badges/PublicSponsor.png" width="38" alt=""> [Public Sponsor](guides/08-public-sponsor.md) | Public GitHub sponsorship | 1 | — | — | — |

**—** means no additional tier. For YOLO and Quickdraw, follow repository rules and do not manufacture activity just to earn a badge.

### Other catalogue entries

| Category | Count | Badges |
| --- | ---: | --- |
| Restricted availability | 1 | <img src="assets/badges/FinishingTouch.png" width="24" alt=""> Finishing Touch — public eligibility unconfirmed |
| Retired events | 2 | Arctic Code Vault Contributor, Mars 2020 Contributor |
| Disabled / experimental | 2 | Heart On Your Sleeve, Open Sourcerer |
| Internal | 3 | Proxima Pioneer, Proxima Staffshipper, Proxima Staffuser |

These entries remain visible for reference but are excluded from the seven-badge public completion target. Historical badges may still be observed on a profile. The separate informational cards for Developer Program Member, GitHub Pro, Security Bug Bounty Hunter, Campus Expert and Security Advisory Credit are not collectible achievements.

See [retired and restricted badges](guides/10-retired-and-unreleased.md) and [research sources](guides/sources.md).

## How Badge Quest works

```mermaid
flowchart LR
    U[Browser] --> F[GitHub Pages frontend]
    F --> R[GitHub REST API]
    F --> W[Cloudflare Worker]
    W --> P[Public GitHub achievement pages]
    W --> R
    R --> F
    P --> W
    W --> F
    F --> S[Browser cache and local leaderboard]
```

The static frontend fetches public profile and repository metadata from the official GitHub REST API. The optional Cloudflare Worker retrieves and normalizes publicly visible achievement pages and milestone details; it is not an official GitHub achievements API. A browser-only fallback is available when the Worker is unreachable.

### Data accuracy and privacy

- Observed badges and estimated activity counts are different types of evidence. Some achievements cannot be reliably detected from public data.
- Private or hidden activity, upstream changes, request limits and incomplete repository listings can affect results. Unavailable evidence is not proof that a badge was never earned.
- Profile snapshots are cached in browser session storage for 15 minutes. The Worker also caches public responses for up to 15 minutes. Refresh bypasses the browser profile cache, not necessarily the Worker cache.
- Searched usernames are sent to GitHub and the Worker. The leaderboard stores up to 100 recent unique analyzed usernames and scores locally; learning progress is also stored in the browser.
- Leaderboard ranking uses observed public badges earned, then tier points (Default 1, Bronze 2, Silver 3, Gold 4; single-tier 1). Equal scores share a rank. It is not a global ranking or a measure of developer ability.

For detailed endpoints and implementation, see [API documentation](API.md) and the [Worker guide](cloudflare-worker/README.md).

## Local development

The frontend uses plain HTML, CSS and JavaScript with no frontend package installation or compilation. Serve the repository root over HTTP:

```bash
git clone https://github.com/ayushcmd/badge-quest.git
cd badge-quest
python3 -m http.server 8000
```

| Page | Local URL |
| --- | --- |
| Tracker | http://localhost:8000/ |
| Learning game | http://localhost:8000/docs/ |

### Optional Worker

To run the Worker locally, install a supported Node.js version and use Wrangler:

```bash
cd cloudflare-worker
npx wrangler dev
```

The tracker uses the local Worker on localhost and can fall back when it is unavailable. See [Worker configuration and deployment](cloudflare-worker/README.md). Deploy only to your own Cloudflare account and configure allowed origins for your deployment.

### Tests

Run the existing Node test files from the repository root (Node.js 20+ recommended):

```bash
node --test cloudflare-worker/tests/*.test.js
```

These cover public achievement eligibility and leaderboard behavior. For UI changes, additionally check the tracker and learning game in a real browser, including narrow screens, keyboard navigation, empty and partial data, and Worker failures. These commands are provided for local verification; no passing CI status is asserted here.

## Repository structure

```text
badge-quest/
├── .github/              Community policies and issue forms
├── assets/
│   ├── badges/           Achievement artwork and tiers
│   ├── icons/            Mascot icons and SVG UI symbols
│   ├── readme/           Documentation preview and technology graphic
│   └── mascot.png        Original project mascot
├── cloudflare-worker/
│   ├── src/              Public achievement detection and caching
│   ├── tests/            Regression tests
│   └── wrangler.toml     Worker configuration
├── css/                  Tracker styling
├── docs/                 Learning game and SEO documentation
├── guides/               Achievement guides and references
├── js/                   Tracker, GitHub API and leaderboard
├── index.html            Tracker entry point
├── manifest.webmanifest  Browser shortcut metadata
├── sitemap.xml           Search discovery
├── API.md                API reference
├── ATTRIBUTION.md        Third-party credits
├── LICENSES/             Historical MIT license and notices
├── NOTICE                Copyright and attribution notices
└── LICENSE               Apache License 2.0
```

## Learn and contribute

| Documentation | Description |
| --- | --- |
| [Achievement overview](guides/00-overview.md) | Badge types, tiers and getting started |
| [Profile visibility](guides/01-profile-and-visibility.md) | Settings and badge visibility |
| [Achievement guides](guides/) | Individual badge walkthroughs |
| [Troubleshooting](guides/09-troubleshooting.md) | Missing badges and progress questions |
| [Fair play](guides/11-fair-play.md) | Responsible open-source contribution |
| [Research sources](guides/sources.md) | References and known uncertainty |
| [API reference](API.md) | Tracker API architecture and behavior |
| [Cloudflare Worker](cloudflare-worker/README.md) | Backend endpoints and deployment |
| [SEO guide](docs/SEO.md) | Canonical pages and crawler configuration |

Contributions that improve accuracy, accessibility, documentation and usability are welcome. Read the [contributing guide](.github/CONTRIBUTING.md) and [code of conduct](.github/CODE_OF_CONDUCT.md) before opening a pull request.

| Community | Link |
| --- | --- |
| Report bugs or inaccurate badge data | [Issue chooser](https://github.com/ayushcmd/badge-quest/issues/new/choose) |
| Help with setup | [Support](.github/SUPPORT.md) |
| Report vulnerabilities privately | [Security policy](.github/SECURITY.md) |
| Accessibility guidance | [Accessibility](.github/ACCESSIBILITY.md) |

## License and attribution

Badge Quest is distributed under the [Apache License, Version 2.0](LICENSE). New project contributions are licensed under Apache-2.0 unless explicitly agreed otherwise. Earlier MIT-licensed material retains its original permissions and copyright notice; see [historical MIT license](LICENSES/MIT-previous.txt) and [NOTICE](NOTICE).

Third-party badge artwork and trademarks remain subject to their respective owners' rights; see [Attribution](ATTRIBUTION.md) for acknowledgments and research credits.

Badge Quest is an independent community project, not affiliated with or endorsed by GitHub, Inc.

---

<div align="center">
  <img src="assets/mascot.png" width="54" alt="">
  <p>Maintained by <a href="https://github.com/ayushcmd">ayushcmd</a> · Built for curious developers and genuine open-source collaboration.</p>
  <p><a href="https://ayushcmd.github.io/badge-quest/">Open Badge Quest</a> · <a href="https://github.com/ayushcmd/badge-quest">Star the repository</a></p>
</div>
