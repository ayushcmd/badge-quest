# Search discoverability

Badge Quest uses GitHub Pages project-site hosting at [https://ayushcmd.github.io/badge-quest/](https://ayushcmd.github.io/badge-quest/). Technical SEO is added to the tracker and learning game without modifying their visible page bodies, styles, or JavaScript behavior.

## Indexable pages

| Page | Canonical URL |
| --- | --- |
| Achievement tracker | https://ayushcmd.github.io/badge-quest/ |
| Learning game | https://ayushcmd.github.io/badge-quest/docs/ |

The XML sitemap contains only these two existing HTML entry points. Hash-based navigation, individual searched usernames, internal API endpoints, badge artwork and generated results are not separate sitemap pages. The educational game renders its interactive content with JavaScript; metadata alone cannot guarantee that crawlers render or index its content.

## SEO signals

- Unique titles, descriptions, absolute canonical URLs and index/follow metadata in both HTML documents.
- Open Graph and X summary card metadata using the existing 384 × 312 mascot. The existing favicon and touch-icon references are retained.
- WebPage and WebApplication JSON-LD describing actual functionality, with no fabricated ratings or reviews. WebSite context describes the project, but Google site-name eligibility is host-level and a project subdirectory does not receive a separate site name guarantee.
- A direct tracker and learning-game link in README for human and crawler discovery.

## Robots.txt on GitHub Pages

A robots.txt file is only authoritative at the root of the host. A file at `https://ayushcmd.github.io/badge-quest/robots.txt` would not control Google's crawling. Do not add a misleading project-level robots file.

If you control the site served at `https://ayushcmd.github.io/`, inspect its existing robots policy first, retain all existing rules and add this sitemap declaration at the host root:

```text
Sitemap: https://ayushcmd.github.io/badge-quest/sitemap.xml
```

Do not overwrite a shared host's rules or other sitemap entries. This PR does not modify the host-root site or its repository. The project sitemap may alternatively be submitted using Google Search Console, which is optional for normal link-based discovery and indexing.

## Deployment and validation

This setup assumes GitHub Pages publishes the repository root, as documented in README. Verify the actual Pages source and both canonical paths after deployment. If the hosting path or domain changes, update both canonical URLs, JSON-LD identifiers, social metadata, sitemap and README links together.

```sh
curl -I https://ayushcmd.github.io/badge-quest/
curl -I https://ayushcmd.github.io/badge-quest/docs/
curl -I https://ayushcmd.github.io/badge-quest/sitemap.xml
curl -I https://ayushcmd.github.io/badge-quest/assets/mascot.png
curl -I https://ayushcmd.github.io/badge-quest/assets/icons/icon-192.png
curl -i https://ayushcmd.github.io/robots.txt
```

Check for successful HTML and image responses, XML sitemap MIME type, exact canonical URL alignment, crawlable assets, and no unexpected noindex headers. If the host-root robots response is 404, that normally does not prohibit crawling; inspect any other status or rules before drawing conclusions. Validate the JSON-LD with the [Schema Markup Validator](https://validator.schema.org/) and test the social preview. Verify both pages on desktop and mobile.

For local static inspection, run `python3 -m http.server 8000` from the repository root. The canonical URLs deliberately point at production, not localhost. No Search Console registration, new dependency, analytics script, or indexing guarantee is implied.

## References

- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google robots.txt location rules](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)
- [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search)
