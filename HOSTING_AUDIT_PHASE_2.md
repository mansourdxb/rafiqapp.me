# Rafiq Al Muslim — Hosting Audit Phase 2

Date: 2026-11-20. Analysis only: no application file, package, DNS, hosting setting, deployment or commit was changed. This report is the only file added.

## 0. Corrections to the Phase 1 figures

Three numbers I gave earlier were wrong or imprecise. The corrected values are used throughout.

| Earlier statement | Correct |
| --- | --- |
| "41 locale folders" | **32 locale folders.** `out/` has 42 top-level directories; I counted directories, not locales. The other 10 are not languages (section 2). |
| "Built November 18" | **Built 2026-11-12 23:22.** Only `.DS_Store` is dated Nov 18. The build predates the four `feat(auth)` commits of Nov 14, so production should hold 3 more files (`/auth/apple.html`, `email-link.html`, `huawei.html`). |
| "2,053 MB" / "2.0 GB" / "2.2 GB" | One quantity in three units (below). |

Everything here is measured on the local `out/`. Nothing was read from Vercel; production should differ by the 3 auth files and the local-only `.DS_Store`.

## 1. Exact deployment measurements

**Total: 70,224 files, 2,152,453,085 bytes.**

| Unit | Value |
| --- | --- |
| MiB (1,048,576 bytes) — the "2,053 MB" figure | 2,052.7 |
| GiB — the "2.0 GB" figure | 2.00 |
| GB decimal | 2.15 |
| Allocated on disk — the `du` "2.2G" figure | 2,207.7 MiB |

The 2,053 vs 2.2 GB gap is filesystem block rounding: `du` reports allocated blocks, and each of 70,224 files rounds up to a whole block (about 155 MiB of slack in total). A host counts the 2,052.7 MiB of real content.

### By extension

| Extension | Files | MiB |
| --- | ---: | ---: |
| html | 11,783 | 970.05 |
| txt | 47,108 | 895.33 |
| json | 10,710 | 127.72 |
| xml | 34 | 37.75 |
| webp | 418 | 13.63 |
| js | 44 | 3.53 |
| woff2 | 58 | 2.22 |
| png, ttf, otf, css, svg, ico and others | 69 | 2.5 |

### By top-level directory

| Directory | Files | MiB |
| --- | ---: | ---: |
| 32 locale folders (1,840 files each) | 58,880 | 1,865 (55.1 to 66.2 each) |
| `data/` | 10,734 | 128.55 |
| root files | 47 | 38.44 |
| `screens/` | 256 | 10.72 |
| `_next/` | 105 | 5.95 |
| `images/`, `devices/`, `flags/`, `fonts/` | 196 | 3.83 |
| `_not-found/`, `404/`, `App/` | 6 | 0.02 |

### Per locale (identical counts in all 32)

| | Count |
| --- | ---: |
| HTML pages | 368 |
| TXT files | 1,472 (4 per page) |
| JSON | 0 (all JSON is shared, in `/data/`) |
| XML | 0 (the 34 sitemaps sit at the root: 32 per-language, `sitemap-pages.xml`, `sitemap.xml`) |

The 368 pages per locale: athkar 134, articles 110, names 100, hadith 11, quran 3, and 10 single pages (home, calendar, faq, imsakiya, live, login, prayer-times, profile, qibla, tasbeeh).

HTML total: 32 x 368 = 11,776, plus 7 outside the locales (`index.html`, `404.html`, `404/index.html`, `_not-found/index.html`, `App/index.html`, `privacy.html`, the Google verification file) = 11,783.

### Largest files and fullest directories

- Largest file: `data/hadith/bukhari/search-ar.json`, 4.80 MiB. The top 14 are all hadith search indexes (1.2 to 4.8 MiB); then the per-language sitemaps at 1.18 MiB each. Nothing approaches the 25 MiB per-file limit on Cloudflare.
- Fullest directory: 604 files, in each of the 17 `data/quran/<translation>/` folders. No directory comes near Netlify's 54,000-per-directory limit.

### Duplicates

146 groups of identical files, 11,606 redundant copies:

- **11,360 copies, 150.8 MiB: `__next.$d$lang.txt`.** This is the layout segment payload. It is written next to every page but has only about 13 distinct versions per locale (one per site section).
- About 245 copies, 8.4 MiB: app screenshots and watch images that are the same picture across several locales under `screens/` and `devices/`.
- `404.html`, `404/index.html` and `_not-found/index.html` are the same page three times.

### Unnecessary files

Small, and none of them matter for hosting limits: `.DS_Store` (local only), `CNAME` and `.nojekyll` (left from GitHub Pages; harmless), `_not-found/` (4 files), `404/index.html`.

### Are all 11,783 HTML pages useful?

Yes. I found no duplicate or throwaway pages among the 11,776 locale pages. 64 are deliberately `noindex` (login and profile in each language); the sitemaps list the other 11,712 plus the root and `privacy.html` (11,714 URLs). No page should be removed.

## 2. The "41 locale folders"

There is no discrepancy. `src/i18n/config.ts` declares exactly 32 locales and `out/` contains exactly those 32:

`ar en ur fa ru ms tr id hi bn ha fr zh ps pa pnb uz uz-Cyrl so sw ku-Arab ku-Latn ml de es az-Latn om am kk-Cyrl ta gu my`

The other 10 top-level directories are not languages: `_next` (JS, CSS, fonts), `data` (Quran, hadith, athkar JSON), `screens`, `devices`, `images`, `flags`, `fonts`, `App` (one redirect page), `404` and `_not-found`.

There are no legacy locales, aliases or obsolete language folders. Nothing here is a candidate for removal.

## 3. The 47,108 TXT files

### What they are

One is `robots.txt`. The other 47,107 are React Server Component (RSC) payloads that Next.js 16 writes for App Router pages in `output: "export"` mode. Every page gets four:

| File | Count | MiB | Role |
| --- | ---: | ---: | --- |
| `index.txt` | 11,777 | 446.31 | Full page payload. Fetched when a navigation was not prefetched. |
| `__next._tree.txt` | 11,777 | 14.44 | Route tree. First request of every link prefetch. |
| `__next.$d$lang.txt` | 11,776 | 156.33 | Layout segment. Prefetch. |
| `__next.<route>.__PAGE__.txt` | 11,777 | 278.25 | Page segment. Prefetch. |

A fifth file, `__next._full.txt`, is already deleted after each build by `scripts/trim-out.mjs`. I checked the Next 16.4.5 client code in `node_modules`: nothing requests `_full`, so that existing trim is correct.

### Do they duplicate the HTML?

Yes. In the English pages, 52.9% of each HTML file is the same payload inlined as `self.__next_f.push(...)` scripts so the page can hydrate. Each page's content therefore exists about four times: HTML markup, inline payload, `index.txt`, and the segment files. This is how App Router static export works; it is not a misconfiguration.

### Are they required? Tested, not assumed

I served two copies of the build (English and Arabic plus all shared assets) from a local static server and drove headless Chrome through 8 link clicks and one Back.

| | Copy A: all files | Copy B: the three `__next.*.txt` segment files deleted, `index.txt` kept |
| --- | --- | --- |
| All 9 navigations stayed client-side (same document, correct title and h1) | Yes | Yes |
| Console errors | 0 | 294 |
| Prefetch requests | 194 `HEAD` + 195 `_tree` + 136 segment | 285 `HEAD` + 294 `_tree`, every `_tree` a 404 |
| `index.txt` fetches | 1 | 7 |

Conclusions:

- **`index.txt` is required.** It is the fallback for every navigation that was not prefetched, and for `router.replace` in the login form.
- **The segment files are needed only for prefetching.** Without them navigation still works, but each click waits for one `index.txt` download, and the browser keeps probing for the missing files and logging 404s.
- **Deleting the segment files is only clean if link prefetching is also switched off** (`prefetch={false}` on the links, which are used in 27 source files). That needs a code change and a rebuild. **I have not tested it**, so it is not a recommendation yet.
- Not tested: mobile viewport, the audio player continuing across navigation, login and profile flows, and the other 30 locales.

### A finding that matters for request-capped hosts

With everything in place, 9 page views produced 525 prefetch requests, about 58 per page view (the test window was tall, so many links were visible; real phones will produce fewer). On a host that counts requests this multiplies usage far beyond page views.

### Compression and alternative serialization

- gzip level 6 shrinks the HTML to 16 to 17% and the TXT to 21 to 22% of original size, so the bytes actually transferred are roughly 400 MiB for the whole site. Hosts compress on delivery, but their file-count and size limits apply to the uncompressed files, so compression does not help with limits.
- There is no supported setting in Next 16.4.5 to change the payload format or to merge the per-page files in export mode.
- The 11,360 duplicate layout files could be collapsed with host rewrite rules. It ties the hosting to Next internals and still leaves 58,864 files, so I do not recommend it.

## 4. Hosting-provider compatibility

Limits were read from the official pages on 2026-11-20. Items marked *unverified* could not be confirmed on an official page.

| Provider (free tier) | File limit | Size limit | Traffic limit | Takes 70,224 files / 2.05 GiB unchanged? |
| --- | --- | --- | --- | --- |
| Cloudflare Pages | 20,000 per site | 25 MiB per file, no total stated | Static requests free and unlimited | **No** |
| Cloudflare Workers static assets | 20,000 per Worker version (100,000 on Paid, $5/month) | 25 MiB per file, no total stated | Static asset requests free and unlimited | **No** in one Worker |
| Netlify | None per deploy; 54,000 per directory (our maximum is 604) | None published | 300 credits/month: 15 per production deploy, 20 per GB, 2 per 10,000 requests. Site paused when credits run out | Yes structurally; traffic-fragile |
| GitHub Pages | None documented | 1 GB published site | 100 GB/month soft | **No** (2x over) |
| Firebase Hosting Spark | None documented | 10 GB storage including retained releases | 10 GB transfer/month, then site disabled until next month | **Yes** |
| Vercel Hobby | No output-file limit | None stated | 1,000,000 requests and 100 GB per month; "personal or non-commercial use" only | Yes technically; request cap and terms are the problem |
| GitLab Pages | — | 1 GB | — | No |
| Azure Static Web Apps | 15,000 | 250 MB | 100 GB | No |
| Render static | Not documented | Not documented | 5 GB/month | Too little transfer |
| Sevalla (Kinsta) static | — | 1 GB | 100 GB | No |
| Surge | 10,100 | 450 MB | — | No |
| AWS Amplify / S3 + CloudFront | Fits | Fits | Free tier is time-limited or 1M requests/month | Not a durable $0 |

Notes per the specific questions:

- **Cloudflare Pages / Workers, one project.** Cannot be reached by a safe optimization. HTML plus `index.txt` alone is 23,560 files, already over 20,000, and both are required for the pages and for client-side navigation.
- **OpenNext on Cloudflare.** Does not help. For pre-rendered pages its documented options are to keep them as static assets (same file count) or move them to R2, in which case every page view invokes the Worker and counts against 100,000 requests/day. At roughly 58 prefetch requests per page view that cap is reached quickly.
- **Object storage (R2, B2, S3).** Storage fits free tiers (R2: 10 GB, free egress), but a bucket is not a website host: directory URLs do not resolve to `index.html`, there is no real 404 status with a custom page, and no redirects. Fixing that needs a Worker in front, which brings back the 100,000 requests/day cap. Enabling R2 may also require a payment card on file (*unverified*).
- **Netlify.** The per-directory limit is not an issue. The credit budget is: at most 15 GB/month with zero deploys, and requests are charged too. Accounts created before 2025-09-04 may be on a more generous legacy plan (*unverified*).
- **GitHub Pages.** Ruled out by size. Even with the segment files removed the site is 1.6 GiB, and the HTML alone is 0.95 GiB.
- **Commercial-use wording.** Cloudflare's free terms have no commercial-use ban. GitHub Pages forbids running a business or e-commerce site but allows donation links. Vercel Hobby is limited to personal or non-commercial use; whether a free religious app's site qualifies is your call and I could not confirm Vercel's definition.

## 5. Architectural options

File counts are computed from the measured inventory. "Verified" means I tested it locally.

| Option | Files | Size (MiB) | Functionality | SEO | Effort | Verified? |
| --- | ---: | ---: | --- | --- | --- | --- |
| **A0. Current build, unchanged** | 70,224 | 2,053 | Unchanged | Unchanged | None | Yes (it is production) |
| **A1. Delete segment files, keep `index.txt`, turn link prefetch off** | 34,894 | 1,604 | Client navigation kept; clicks wait for one fetch instead of being instant | HTML untouched | Small: one build-script line plus `prefetch={false}` on links | Navigation: yes. Prefetch-off: no |
| **A2. A1 plus merging the 17 x 604 Quran page JSON files into chunks** | about 25,100 | about 1,604 | Quran reader loading code must change | HTML untouched | Medium | No |
| **B/C. Drop all RSC payloads, plain links** | 23,117 | 1,157 | **Breaks client-side navigation and the persistent audio player** | HTML untouched | Medium | Rejected: violates the requirements |
| **D. HTML on CDN, payloads via serverless (R2 + Worker)** | under 20,000 static | 2,053 total | Unchanged if it works | Unchanged | High; custom Worker | No; capped at 100,000 Worker requests/day |
| **E. Different framework (for example Astro)** | about 12,000 HTML + data | roughly 600 (estimate) | Full rewrite of 24 routes and all client components | Must reproduce every URL, tag and JSON-LD block | Very high | No; not justified |

No option gets a single deployment under 20,000 files while keeping client-side navigation: A1 is 34,894 and A2 about 25,100. Reducing files therefore does not, by itself, unlock Cloudflare's free tier.

## 6. Recommended architecture

**Keep Next.js and the build exactly as they are. Change only where the files are uploaded: Cloudflare Workers static assets, with `out/` split across four Workers by URL path.**

| Worker | Content | Files |
| --- | --- | ---: |
| 1 | 10 locales | 18,400 |
| 2 | 10 locales | 18,400 |
| 3 | 10 locales | 18,400 |
| 4 (catch-all) | 2 locales, `data/`, `_next/`, root files, images | 15,024 |

Each Worker is attached to path routes on the zone (for example `rafiqalmuslim.org/ar/*`), with Worker 4 on `rafiqalmuslim.org/*`.

Why this one:

- No application change, so pages, hreflang, canonical tags, JSON-LD, sitemaps, search, prefetching and navigation stay byte-for-byte what they are now.
- Static asset requests are free and unlimited on Cloudflare, so the heavy prefetch traffic costs nothing. That is the weakness of every other free option.
- `rafiqalmuslim.org` DNS and the `rafiqapp.me` 301 rule are already on Cloudflare (per `docs/`), so that redirect is unaffected.

What is **not** yet proven, and must be before any DNS change:

1. That path routes can send different URL prefixes to different asset-only Workers on the Free plan. I am confident routes exist; I have not confirmed this exact use in the documentation or by test.
2. That file names containing `$` (`__next.$d$lang.txt`) are served correctly and as `text/plain`, which the Next client requires.
3. That each Worker returns the site's 404 page with a real 404 status.
4. Cloudflare canonicalises `/en` to `/en/` with a 307; Vercel uses 308. Minor, but worth knowing.
5. Splitting a site to stay inside a per-Worker limit is a workaround. Cloudflare's terms do not forbid it, but free services can be withdrawn at their discretion.
6. Growth: each new article adds 160 files across the 32 locales. Workers 1 to 3 have 1,600 files of headroom each and gain 50 files per new page, so the split would need re-balancing (a fifth Worker) after about 32 new pages.

**If the proof of concept fails,** in order:

- **Workers Paid, $5/month:** one Worker, all 70,224 files, no split, no caps on static requests. Not free, but it removes every caveat above.
- **Firebase Hosting Spark, $0:** takes the build unchanged in one deployment, and the project already uses Firebase. Hard cap of 10 GB transfer per month, after which the site goes offline until the next month. Usable only if current monthly transfer is comfortably below that.

**One number I need from you:** the monthly requests and data transfer shown in the Vercel usage dashboard. It decides whether Firebase (10 GB) or Vercel Hobby (1,000,000 requests) are realistic at all. I had no access to it.

Also note `docs/DOMAIN-MIGRATION.md` refers to an admin site on Vercel. If that project relies on the Pro plan, moving this site alone may not end the $20 charge.

## 7. Estimated monthly cost

Rate: 1 USD = 3.6725 AED.

| Option | USD/month | AED/month | Per year (AED) |
| --- | ---: | ---: | ---: |
| Vercel Pro (today) | 20.00 | 73.45 | 881.40 |
| Cloudflare Workers Free, four Workers | 0 | 0 | 0 |
| Firebase Hosting Spark | 0 | 0 | 0 |
| Netlify Free | 0 (paused when credits run out) | 0 | 0 |
| Vercel Hobby | 0 (paused past 1M requests) | 0 | 0 |
| Cloudflare Workers Paid, one Worker | 5.00 | 18.36 | 220.35 |

## 8. Risks and testing requirements

Before cutover, on a test hostname (not the production domain):

- Every URL in all 33 sitemaps returns 200 with the same canonical, hreflang and JSON-LD as production (scripted comparison of the 11,714 URLs).
- `/robots.txt`, `/sitemap.xml`, `/privacy.html`, `/privacy`, `/privacy/`, `/App/`, `/auth/*.html` and the Google verification file respond as they do today.
- The four `vercel.json` redirects and the rewrite behave the same (`/index.html`, `/<path>/index.html`, `/privacy`, `/privacy/`).
- Unknown URLs return status 404 with the site's 404 page, in every Worker's path range.
- Client-side navigation and prefetch produce no 404s in the browser console, on desktop and on a phone.
- Quran reader, Quran audio across navigation, hadith search, prayer times, qibla, login and profile work.
- `.txt` payloads are served as `text/plain` and compressed.
- Social preview images and metadata load from the test hostname.

Risks: the unproven routing (item 1 above), the growth re-balancing, a longer and more manual deploy (four uploads instead of one Git push), and loss of Vercel's per-pull-request previews.

## 9. Decision

1. **Can we host the current deployment unchanged for free?** Not in a single project on Cloudflare, GitHub Pages, GitLab or Azure. It is accepted as-is by Firebase Spark, Netlify Free and Vercel Hobby, but each has a traffic cap that takes the site offline when exceeded. On Cloudflare it can be free and uncapped only by splitting it across four Workers, which still needs a proof of concept.
2. **Smallest safe change?** None to the application. A deployment-only change: upload the same `out/` to four Cloudflare Workers split by URL path.
3. **Can we retain Next.js?** Yes. Nothing found justifies leaving it.
4. **Can we reduce the 70,224 files without affecting SEO or functionality?** Partly. Removing the segment files gives 34,894 and navigation still works in my test, but instant prefetch is lost and the required prefetch-off change is untested. It cannot go below 23,560 without breaking client-side navigation, so it never fits one free Cloudflare project. I do not recommend it for now.
5. **Best realistic $0 option?** Cloudflare Workers static assets with the four-Worker split, conditional on the proof of concept. If it fails: Firebase Spark when monthly transfer is under 10 GB, otherwise Workers Paid at $5 (18.36 AED).
6. **Safest migration sequence?**
   1. Read current monthly requests and transfer from the Vercel dashboard.
   2. Proof of concept on a test subdomain with two Workers and two locales: routing, `$` file names, 404 status, content types.
   3. Full four-Worker deployment to the test subdomain; run the section 8 checks.
   4. Lower the DNS TTL; keep the Vercel deployment live.
   5. Point `rafiqalmuslim.org` at Cloudflare; re-run the checks on the live domain; confirm the `rafiqapp.me` 301 still works.
   6. Watch Search Console and Cloudflare analytics for two weeks.
   7. Only then downgrade or cancel Vercel Pro, after checking the admin site does not depend on it.

Nothing will be implemented without your explicit approval.
