# Rafiq Al Muslim — Hosting Cost Elimination and Migration Feasibility Audit

Date: 2026-11-20. Investigation and planning only. This consolidates the findings of `HOSTING_AUDIT_PHASE_2.md`, `_3.md` and `_4.md` (repo root) and adds the architecture and status checks requested here.

**Nothing was implemented for this report.** No source, config, dependency, DNS, Vercel or Cloudflare setting was changed, nothing was deployed, committed or pushed. This file is the only addition, saved in the existing `docs/` folder.

One thing to be aware of: four temporary test Workers from the earlier, separately approved Step A are still live on `workers.dev` (section 14). The approved Step B (route test) has not started and is on hold.

## Answer in brief

**Can the $20/month be eliminated while keeping Next.js, all 32 languages, all functionality and SEO?**

**Very likely yes, but not yet proven.** The site needs no server at all, so no rewrite and no code change is required. The obstacle is purely size: 70,224 files and 2.0 GiB exceed every mainstream free static host's limits in a single deployment. The one free route that fits without traffic caps is Cloudflare Workers static assets with the build split across four Workers. Cloudflare accepted and correctly served all of it in a real test. Two things remain open:

1. **Path routing on a real Cloudflare hostname** has only been imitated by a local proxy (Step B would prove it).
2. **Speed from the UAE.** In one measurement from this machine, the Cloudflare test host answered from London at about 650 ms to first byte; Vercel answered from Mumbai at about 160 ms (section 7).

If either fails, the fallback is one Worker on Cloudflare's paid plan at $5/month (18.36 AED), a 75% saving rather than 100%.

## 1. Verified current architecture

| Item | Finding |
| --- | --- |
| Framework | Next.js 16.4.5, React 19.2.4, TypeScript, Tailwind 4 |
| Router | App Router only (`src/app/[lang]/…`). No Pages Router. |
| Build mode | `output: "export"` in `next.config.ts`: fully static export to `out/` |
| Build command | `next build && node scripts/trim-out.mjs && node scripts/sitemap.mjs` |
| Other config | `trailingSlash: true`, `images: { unoptimized: true }` |
| Routes | 24 page files; 6 dynamic segments, all with `generateStaticParams` and `dynamicParams = false` |
| Output | 11,776 language pages (368 x 32) plus 7 root pages; 70,224 files, 2,052.7 MiB |
| Languages | 32, declared in `src/i18n/config.ts`; one folder each in `out/` |
| Data | `npm run data` (separate, not part of the build) writes `src/generated/` and `public/data/`; both are committed |

## 2. Actual hosting and deployment status

| Item | Finding | How verified |
| --- | --- | --- |
| Production host | **Vercel** is serving `rafiqalmuslim.org` | Live response header `server: Vercel`; A records in Vercel's range |
| DNS | Cloudflare nameservers, records DNS-only (not proxied) pointing at Vercel | `dig`; `docs/VERCEL.md` |
| `www` | CNAME to Vercel; Vercel answers 308 to the apex | Live request |
| Old domain | `rafiqapp.me` and `www.rafiqapp.me` return **301** from Cloudflare to `rafiqalmuslim.org`, path and query preserved | Live requests, both http and https |
| Vercel config | `vercel.json`: framework `null`, output `out`, `trailingSlash: true`, 3 redirects, 1 rewrite | File |
| GitHub Pages | **Not serving, but still switched on in the repo settings**: status "built", custom domain `rafiqalmuslim.org`, source "workflow". The workflow file no longer exists and DNS does not point there. | GitHub API; no `.github/workflows` |
| Repository | `github.com/mansourdxb/rafiqapp.me`, branch `main` at `e7fedbb` | `git` |
| Branches | 38 local branches, including `feat/seo-phase-1` (merged 2026-11-08). Working tree clean except the untracked audit reports. | `git` |
| Local build | `out/` dates from 2026-11-12 and is 4 commits behind production (missing the three `/auth/*.html` pages) | File dates, `git log` |

The leftover GitHub Pages setting is harmless today but is stale configuration; switching it off is your call.

## 3. Server-dependent features: none

| Feature | Present? | Detail |
| --- | --- | --- |
| SSR / dynamic rendering | No | Static export; every route pre-rendered |
| ISR / `revalidate` | No | |
| Server Actions (`"use server"`) | No | 0 files |
| API routes / Route Handlers | No | 0 `route.ts` files |
| Middleware / Proxy | No | None |
| `cookies()` / `headers()` | No | |
| React Server Components | Build time only | Rendered to HTML and `.txt` payload files during the build |
| Image optimization | No | `unoptimized: true`; plain image files |
| Server-side environment variables | No | Only build-script paths (`APP`, `ASSETS`, `NEXT_DIST_DIR`). No `.env` files, no secrets in the repo. |
| Vercel-specific APIs or packages | No | No `@vercel/*`, no `VERCEL_*` |

Everything interactive runs in the browser:

| Area | How it works |
| --- | --- |
| Login and profile | Firebase Auth and Firestore client SDK. The Firebase web config is in the source, which is normal for web apps. `/auth/*.html` are static hand-off pages for the mobile app. |
| Quran reader, listen | One static page per language; the page number comes from the query string (`/quran/read/?p=5`) and data loads from `/data/quran/…json` |
| Hadith reader, search | Static pages plus client-side search over `/data/hadith/<book>/search-*.json` |
| Prayer times, qibla, calendar | Browser calls to third-party services (Open-Meteo, OpenStreetMap/Nominatim, timeapi.io, geojs.io) |
| Quran audio and text | everyayah.com, api.quran.com, quranenc.com, verses.quran.foundation |
| Fonts | `next/font`, emitted as static files |
| Sitemaps, robots.txt | Written as static files by `scripts/sitemap.mjs` and `public/robots.txt` |
| Redirects and rewrites | The only host-level logic: 3 redirects and 1 rewrite in `vercel.json`, plus the trailing-slash redirect |
| Language routing | Folder per language; the root `/` is a static language picker |

**Consequence:** any static file host can run this site unchanged. Server platforms and adapters (OpenNext, Netlify's Next runtime) are not needed.

## 4. Why free hosting is still hard: size

| | Value |
| --- | ---: |
| Files | 70,224 |
| Size | 2,052.7 MiB (2.0 GiB) |
| HTML pages | 11,783 (970 MiB) |
| RSC payload `.txt` files | 47,107 (895 MiB), four per page |
| JSON data | 10,710 (128 MiB) |

The four payload files per page are what Next.js uses for client-side navigation and link prefetching. Tested: removing the three prefetch files keeps navigation working but causes hundreds of 404s unless prefetching is also disabled in code; that change is untested and not recommended now. HTML plus the one essential payload file per page is already 23,560 files.

## 5. Comparison of hosting alternatives

Limits read from official documentation on 2026-11-20 unless marked *unverified*.

| Platform (free tier) | File limit | Size limit | Traffic limit | Takes the site unchanged? | Verdict |
| --- | --- | --- | --- | --- | --- |
| **Cloudflare Workers static assets** | 20,000 per Worker; 100 Workers per account | 25 MiB per file | Static asset requests "free and unlimited" | Only split across 4 Workers | **Best free candidate**; routing unproven |
| Cloudflare Pages | 20,000 per site | 25 MiB per file | Unlimited static | No | Rejected; cannot split by path |
| Cloudflare Workers + OpenNext | Same 20,000 | — | 100,000 Worker requests/day | No | Not applicable (see below) |
| Netlify | None per deploy; 54,000 per directory (ours max 604) | None published | 300 credits/month: 15 per deploy, 20 per GB, 2 per 10,000 requests; site paused at zero | Yes | Fragile |
| GitHub Pages | None documented | **1 GB** | 100 GB/month soft | No (2x over) | Rejected |
| Firebase Hosting (Spark) | None documented | 10 GB storage | **10 GB transfer/month**, then offline until next month | Yes | Viable only for low traffic |
| Vercel Hobby | None for build output | — | 1,000,000 requests and 100 GB per month | Yes | Request cap and terms |
| GitLab Pages / Sevalla | — | 1 GB | — | No | Rejected |
| Azure Static Web Apps | 15,000 | 250 MB | — | No | Rejected |
| Render static | — | — | 5 GB/month | Technically | Too little transfer |
| Surge | 10,100 | 450 MB | — | No | Rejected |
| AWS Amplify / CloudFront | Fits | Fits | Time-limited free tier or 1M requests/month | Technically | Not a durable $0 |
| Object storage (R2, B2, S3) + CDN | Fits | R2: 10 GB free | Needs a Worker in front for index pages, 404s and redirects, which is capped at 100,000 requests/day | No | Rejected |

**Platform notes**

- **Cloudflare Workers + OpenNext.** OpenNext exists to run server-rendered Next.js on Workers. This site has no server rendering, so it adds nothing. For pre-rendered pages it either keeps them as static assets (same file count) or moves them to R2 behind a Worker, where every page view counts against 100,000 requests/day. I did not verify OpenNext's support for Next 16.4.5 because it is not needed. Cloudflare's own Next.js guide now recommends a different tool ("vinext") by default and calls OpenNext a fallback.
- **Netlify.** No Next runtime needed for a static export. Each production deploy costs 15 of the 300 monthly credits, and requests are charged too. The site prefetches heavily (about 58 requests per page view in a desktop test), so credits could run out and pause the site. Accounts created before 2025-09-04 may be on a more generous legacy plan (*unverified*).
- **GitHub Pages.** The site was hosted there when it had 16 languages. It no longer fits: 2.0 GiB against a 1 GB limit, and the HTML alone is 0.95 GiB. It also has no server-side redirects.
- **Firebase Spark.** Accepts the build as is and the project already uses Firebase. The hard 10 GB/month transfer cap is the risk. Its redirect, trailing-slash and custom-domain features were not verified in this audit.
- **Vercel Hobby.** Zero migration, but 1,000,000 requests/month is roughly 17,000 desktop page views at the measured prefetch rate, and the terms limit it to "personal or non-commercial use".

## 6. Free-tier limits and commercial-use restrictions

| Platform | Commercial-use wording | What happens at the limit |
| --- | --- | --- |
| Cloudflare (Free) | No commercial-use ban in the self-serve terms. Free services can be withdrawn at Cloudflare's discretion. | Static assets: no documented limit. Script requests: errors after 100,000/day. |
| Netlify | *Unverified* | All projects paused until next month |
| GitHub Pages | Not for running a business or e-commerce; donation links allowed | Soft limits, support contact, possible 429 |
| Firebase Spark | Not restricted (*unverified*) | Site disabled until next month |
| Vercel Hobby | "personal or non-commercial use" only | Wait up to 30 days |

Whether a free religious app's website counts as non-commercial under Vercel's terms is a judgement for you; I could not confirm Vercel's definition.

## 7. Performance and reliability

**Measured** (from this machine, six requests each, new connection every time, same page):

| Host | Served from | Average time to first byte |
| --- | --- | ---: |
| Vercel (production) | Mumbai (`bom1`) | **157 ms** |
| Cloudflare test Worker (`workers.dev`, Free plan) | London (`LHR`) | **652 ms** |

- This is one location, one network, one page, six samples. It is a warning sign, not a conclusion.
- Cloudflare has data centres in the UAE, but on the Free plan traffic is not guaranteed to use the nearest one. Results vary by visitor's internet provider.
- It should be re-measured on the real test hostname, from several UAE and regional networks, before any decision. Client-side navigation after the first load is less affected, because payloads are prefetched.

**Documented or observed**

| Aspect | Vercel Pro (today) | Cloudflare four Workers (Free) |
| --- | --- | --- |
| CDN | Global | Global |
| HTTPS, custom domain | Yes | Yes (zone already on Cloudflare) |
| Compression | Brotli | Brotli (verified on all text files) |
| Cache header | `max-age=0, must-revalidate` | Same |
| Deploy | One atomic Git push | Four uploads, about 8 minutes first time; not atomic |
| Rollback | One click | Per-Worker version rollback, four times |
| PR previews | Yes | No |
| Traffic limit | Plan quota | None documented for static assets |
| Surprise bills | Possible on Pro overages | None on Free: no payment method involved |

Practical capacity estimates (not documented limits): Cloudflare static assets, no stated ceiling; Firebase Spark, 10 GB/month is very roughly 100,000 page views, assuming about 14 KB of compressed HTML plus 50 to 90 KB of prefetched payloads per view; Vercel Hobby, roughly 17,000 to 50,000 page views/month depending on device; Netlify, less than that if several deploys are made.

## 8. SEO migration risk assessment

Tested on real Cloudflare (four `workers.dev` hosts) and compared with production:

| Requirement | Result |
| --- | --- |
| All 32 languages, all 11,776 pages | Served, byte-identical to the build (70,227 of 70,227 files) |
| Canonical URLs | Self-referencing on all 11,776 pages; unchanged |
| hreflang and `x-default` | 33 links on every page; unchanged |
| Titles, descriptions, Open Graph, JSON-LD | Unchanged; identical to production on six sampled pages |
| Sitemap index, 33 sitemaps, `robots.txt` | 200, correct types |
| Trailing-slash URLs | 200 |
| Quran and Hadith reader URLs with query strings | 200; query preserved through redirects |
| Real 404 status | Yes, with the site's 404 page |
| `rafiqapp.me` → `rafiqalmuslim.org` 301 | Independent of the web host (Cloudflare rule); unaffected |
| Search Console file verification | File stays at 200 on its exact URL |

Differences that carry some SEO risk:

| Difference | Risk |
| --- | --- |
| URLs without a trailing slash below the language root (`/en/quran`) get a **307** instead of Vercel's 308. Language roots (`/en`) get 308. | Low. All internal links, canonicals, hreflang and sitemap entries already use the slash form. |
| `Content-Type` is sent without `; charset=utf-8` | Low. Every page declares UTF-8 in the HTML; Arabic, Urdu and Gujarati rendered correctly. |
| `/privacy/` redirects to `/privacy`; `/privacy.html` stays 200 | Negligible |
| Slower first byte from the UAE, if the measurement holds | Medium. Page speed is a ranking and user-experience factor. |

No indexed URL would change or be removed under the recommended option.

## 9. Does the framework need to change?

| Approach | Effort | Hosting cost | Risk | Assessment |
| --- | --- | --- | --- | --- |
| **1. Keep Next.js, move hosting** | Hours to days; no code change | $0 (four Workers) or $5 | Low | **Recommended** |
| 2. Keep React/Next, slim the static output (drop prefetch files, merge Quran JSON) | Days; touches links and the Quran reader | $0 | Medium; loses instant navigation | Still about 25,000 files, so it does not fit one free Cloudflare project anyway |
| 3. Convert to Astro or similar | Weeks; rewrite of 24 routes and 50 client components | $0 on one project (about 12,000 HTML files, estimate) | High for SEO parity and the audio player | Not justified |
| 4. Plain HTML/CSS/JS | Weeks to months | $0 | Highest | Not justified |

No technical or financial reason was found to leave Next.js.

## 10. Cost comparison

Rate: 1 USD = 3.6725 AED.

| Item | Vercel Pro (today) | Cloudflare four Workers (Free) | Cloudflare one Worker (Paid) | Firebase Spark | Netlify Free | Vercel Hobby |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Hosting per month (USD) | 20.00 | 0 | 5.00 | 0 | 0 | 0 |
| Hosting per month (AED) | 73.45 | 0 | 18.36 | 0 | 0 | 0 |
| Hosting per year (AED) | 881.40 | 0 | 220.35 | 0 | 0 | 0 |
| CDN | Included | Included | Included | Included | Included | Included |
| Server / functions | Not used | Not used | Not used | Not used | Not used | Not used |
| Image optimization | Not used | Not used | Not used | Not used | Not used | Not used |
| Bandwidth limit | Plan quota | None documented | None documented | 10 GB/month | About 15 GB at most | 100 GB/month |
| Build / deploy limit | — | None documented | None documented | — | 15 credits each | 100/day |
| Over the limit | Overage billing | — | $0.30 per million script requests (none used) | Site offline, or $0.15/GB on the paid plan | Site paused | Site paused |

Domain renewal is separate from hosting and unaffected by any option; I did not look up the registrar price. DNS on Cloudflare is free.

Check before cancelling anything: `docs/DOMAIN-MIGRATION.md` mentions an admin site with Vercel environment variables. If that project also relies on the Pro plan, moving this website alone will not end the $20 charge.

## 11. Recommended provider and architecture

**Provider:** Cloudflare Workers static assets, Free plan.

**Architecture:** the unchanged `out/` build uploaded to four asset-only Workers (no code runs per request), selected by URL prefix through zone routes:

| Worker | Content | Files | Headroom to 20,000 |
| --- | --- | ---: | ---: |
| 1 | 10 languages | 18,401 | 1,599 |
| 2 | 10 languages | 18,401 | 1,599 |
| 3 | 10 languages | 18,401 | 1,599 |
| 4 | 2 languages, `/_next/`, `/data/`, images, sitemaps, root files | 15,024 | 4,976 |

A `_redirects` file per Worker handles three things found in testing: language roots without a slash, payload files with `$` in their names (otherwise each gets an extra redirect), and `.html` URLs that must stay exact (`/privacy.html`, `/auth/*.html`).

**Known constraints**

- Growth ceiling: 31 new pages per language before Workers 1 to 3 are full. Five Workers would allow about 131.
- Deploys are four uploads and not atomic.
- It works around a per-Worker limit; Cloudflare's terms do not forbid it, but free services can be withdrawn.

## 12. Migration difficulty

| Part | Difficulty |
| --- | --- |
| Application code | None |
| Build | None (a split script runs after the existing build) |
| Deployment tooling | Low to medium: four Wrangler uploads with a timeout guard |
| DNS cutover | Low: proxy one record; reversible in minutes |
| Overall | **Low to medium**, about one to two working days including testing and monitoring setup |

## 13. Migration plan, testing and rollback

Each step needs your approval. Steps 1 and 2 are tests; nothing touches production until step 5.

1. **Done:** local emulation (Phase 3) and real upload to `workers.dev` (Phase 4).
2. **Step B, pending:** route test on `poc.rafiqalmuslim.org`. Needs your browser approval of `wrangler login`, and one proxied DNS record for `poc` (Wrangler's login cannot create DNS records, so either you add it in the dashboard or a Workers custom domain is used).
3. On that hostname: re-run the 70,227-file check, the 56-URL comparison and the browser script; measure first-byte time from several UAE networks; read Cloudflare analytics to confirm no billable Worker invocations.
4. Decide: four Workers (free), five Workers (free, more room), or one Worker on the paid plan.
5. Create production routes while the DNS record is still DNS-only (routes do nothing until the record is proxied). Add a `www` → apex redirect rule.
6. Switch the apex record to proxied. Re-run all checks on the live domain. Confirm the `rafiqapp.me` 301.
7. Resubmit the sitemap in Search Console; watch coverage, Core Web Vitals and Cloudflare analytics for two weeks.
8. Only then downgrade Vercel, after confirming the admin site does not need Pro.

**Testing checklist:** all sitemap URLs return 200 with unchanged canonical, hreflang and JSON-LD; redirects and query strings; real 404s; client navigation, prefetch, back/forward, deep-link refresh; Quran reader and audio across navigation; hadith search; prayer times; qibla; login and profile; mobile viewport; social preview fetch.

**Rollback:** set the apex and `www` records back to the Vercel values, DNS-only. The Vercel project stays deployed throughout, so rollback is one DNS edit and takes effect within the record's TTL.

## 14. Outstanding questions and unknowns

1. **Zone-route dispatch to asset-only Workers** on the Free plan. Not yet tested on Cloudflare.
2. **Speed from the UAE on Cloudflare Free.** One poor measurement; needs proper testing.
3. **Billing counters.** Cloudflare's docs say static asset requests are free; I have not been able to read the account's analytics to confirm.
4. **Current traffic.** Monthly requests and transfer from the Vercel dashboard would show whether Firebase or Vercel Hobby are realistic fallbacks. I have no access to it.
5. **Admin site and Vercel Pro** dependency.
6. **Expected content growth.** More than about 30 new pages per language changes the choice to five Workers or the paid plan.
7. **Four test Workers are public now** at `rafiq-poc-w1…w4.<account-subdomain>.workers.dev`, each response marked `noindex`. Keep them for Step B or delete them.
8. **GitHub Pages** is still enabled in the repo settings with the custom domain; switch off or keep.
9. Not tested anywhere yet: audio continuing across navigation, login and profile flows, hadith search results.
10. Unverified documentation points: Netlify commercial terms and legacy plan, Firebase Hosting redirect and domain features, OpenNext support for Next 16.4.5.

## 15. Sources

- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Workers static assets billing: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- Workers routes: https://developers.cloudflare.com/workers/configuration/routing/routes/
- Serving a subdirectory (`assets.base_path`): https://developers.cloudflare.com/workers/static-assets/routing/advanced/serving-a-subdirectory/
- HTML handling: https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
- `_redirects`: https://developers.cloudflare.com/workers/static-assets/redirects/
- Next.js on Cloudflare: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- OpenNext caching: https://opennext.js.org/cloudflare/caching
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Cloudflare terms: https://www.cloudflare.com/terms/
- Netlify credit plans: https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/
- Netlify deploy limits: https://docs.netlify.com/deploy/deploy-overview/
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Firebase Hosting quotas: https://firebase.google.com/docs/hosting/usage-quotas-pricing
- Vercel Hobby plan and limits: https://vercel.com/docs/plans/hobby, https://vercel.com/docs/limits, https://vercel.com/legal/terms
- Azure Static Web Apps quotas: https://learn.microsoft.com/en-us/azure/static-web-apps/quotas
- GitLab Pages limits: https://docs.gitlab.com/user/gitlab_com/

## 16. Final recommendations

Scores out of 10.

| | BEST OPTION | LOWEST RISK | BEST LONG-TERM |
| --- | --- | --- | --- |
| **What** | Cloudflare Workers static assets, Free plan, four Workers split by URL path | Cloudflare Workers static assets, **Paid plan**, one Worker | Same as lowest risk: one paid Worker (up to 100,000 files) |
| **Monthly cost** | $0 | $5 (18.36 AED) | $5 (18.36 AED) |
| **Code changes** | None | None | None |
| Cost | 10 | 8 | 8 |
| Compatibility | 8 | 9 | 9 |
| SEO safety | 8 | 8 | 8 |
| Performance | 6 (pending UAE measurement) | 6 (same network; pending) | 6 (pending) |
| Reliability | 7 | 9 | 9 |
| Maintenance | 6 | 9 | 9 |

- **BEST OPTION** is the only free route with no traffic cap that fits the site unchanged. It depends on Step B passing and has a tight growth ceiling.
- **LOWEST RISK** is not free. No free option is as simple: every free host that takes the site in one piece has a traffic cap that takes it offline when exceeded. If $0 is a hard requirement, the lowest-risk free choice is Firebase Spark, provided monthly transfer is well under 10 GB.
- **BEST LONG-TERM** is the same paid single Worker: room for about 30,000 more files, one atomic upload, no split to maintain. Staying free long-term would mean adding Workers as content grows.
- The performance scores apply to all Cloudflare options equally and could rise or fall once UAE speed is measured properly. Vercel today would score higher on that row.

### Explicit answer

**Yes, very likely, with conditions.** The website can stay exactly as it is: same Next.js code, same build, all 32 languages, all pages, all SEO tags. Hosting moves to four asset-only Cloudflare Workers on the Free plan, dispatched by URL prefix, with the existing Cloudflare zone and the existing `rafiqapp.me` redirect.

It is not yet a firm yes because:

1. Real path routing across the four Workers has not been tested on Cloudflare.
2. First-byte speed from the UAE measured about four times slower than Vercel in one test.

There is no technical blocker in the application. The only blocker to a guaranteed $0 is the 20,000-files-per-Worker limit, which the four-Worker split works around. If that workaround or the speed is unacceptable, $5/month on Cloudflare's paid plan removes the split and still saves 75%.

No implementation will start without your approval.
