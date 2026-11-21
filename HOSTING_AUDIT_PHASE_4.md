# Rafiq Al Muslim — Hosting Audit Phase 4: Step A Results (temporary `workers.dev` deployment)

Date: 2026-11-20. Scope: Step A only. Step B was not started.

## Result: Step A PASSED

Cloudflare accepted all four Workers on the Free plan and serves every file correctly. The overall Phase 3 verdict stays **CONDITIONAL PASS**: Step A does not test zone-route dispatch, which is Step B.

| Step A question | Answer |
| --- | --- |
| Does Cloudflare accept 18,401 files in one Free-plan Worker? | Yes, three times |
| Are file names containing `$` accepted and served? | Yes |
| Does the real `_redirects` parser accept the rules? | Yes, all behave as in the local emulation |
| Is every file served intact? | Yes: 70,227 of 70,227 byte-identical |
| Does `wrangler deploy` work under Node 26? | Yes. No other Node runtime was needed or installed. |

## 1. Deployments

| Worker | URL | Result | Files uploaded | Size (MiB) | Upload time | Version ID |
| --- | --- | --- | ---: | ---: | --- | --- |
| 1 | https://rafiq-poc-w1.<account-subdomain>.workers.dev | Success | 18,401 | 576.8 | 212 s | `67b3c49d-ae13-4273-baea-e57553e04e63` |
| 2 | https://rafiq-poc-w2.<account-subdomain>.workers.dev | Success | 18,401 | 572.3 | about 100 s | `aa45b654-5a49-4045-9fa1-6d12feeec2bb` |
| 3 | https://rafiq-poc-w3.<account-subdomain>.workers.dev | Success | 18,401 | 588.5 | about 100 s | `d5ce7155-bdcf-403d-acad-1affff7a9c2b` |
| 4 | https://rafiq-poc-w4.<account-subdomain>.workers.dev | Success | 15,024 | 315.2 | 66 s | `2ca89322-7b23-4fb3-b864-e30ce9e6bb59` |
| **Total** | | | **70,227** | **2,052.8** | | |

- **Account:** one Cloudflare account, existing Wrangler OAuth login (Workers write scope). The four Worker names did not exist beforehand, so nothing was overwritten.
- **Settings reviewed before upload:** asset-only (no script), `workers_dev: true`, `preview_urls: false`, no routes, no custom domains, `html_handling: auto-trailing-slash`, `not_found_handling: 404-page`.
- **Content:** public website files only. `.DS_Store`, `CNAME` and `.nojekyll` were excluded. No admin application, no secrets.
- **Upload counts:** Wrangler reports unique content. Worker 1, for example, uploaded 14,851 files and skipped 3,550 "already uploaded" duplicates; together that is the 18,401 files in the manifest.
- **Uncompressed size** is what the table shows. Cloudflare does not report a stored size.

**These four addresses are public right now** and will stay public until deleted. Every response carries `X-Robots-Tag: noindex, nofollow` (checked on all 70,227 files). That discourages indexing; it is not access control. Removal command, not run:
`for w in w1 w2 w3 w4; do npx wrangler delete -c wrangler.$w.jsonc; done` (from `~/Dev/rafiq-cf-poc/`).

## 2. Node 26 / Wrangler

- `wrangler deploy` (4.165.0) works under the existing Node 26. The global Node version and environment were not changed.
- The `spawn EBADF` crash from Phase 3 affects only `wrangler dev` (local server), not deployment.
- **One anomaly:** after Worker 1 finished deploying, its Wrangler process did not exit and blocked the queue for about 15 minutes. The deployment itself was complete and live. I ended that local process; Workers 2, 3 and 4 exited normally. A production deploy script should use a timeout.

## 3. Upload acceptance and content integrity

Every uploaded file was requested from its `workers.dev` address and compared with the local source file.

| Worker | Files requested | 200 and byte-identical | Failures |
| --- | ---: | ---: | ---: |
| 1 | 18,401 | 18,401 | 0 |
| 2 | 18,401 | 18,401 | 0 |
| 3 | 18,401 | 18,401 | 0 |
| 4 | 15,024 | 15,024 | 0 |
| **Total** | **70,227** | **70,227** | **0** |

No redirects, no rate limiting and no errors occurred during the 70,227 requests.

## 4. MIME types, compression and headers

Observed on every file of that type:

| Extension | Files | Content-Type | Compression |
| --- | ---: | --- | --- |
| html | 11,789 | `text/html` | Brotli |
| txt (RSC payloads, `robots.txt`) | 47,108 | `text/plain` | Brotli |
| json | 10,710 | `application/json` | Brotli |
| xml | 34 | `application/xml` | Brotli |
| js | 44 | `text/javascript` | Brotli |
| css | 3 | `text/css` | Brotli |
| svg | 33 | `image/svg+xml` | Brotli |
| woff2 | 58 | `font/woff2` | none (already compressed) |
| webp | 418 | `image/webp` | none |
| png | 24 | `image/png` | none |
| ttf / otf | 4 | `font/ttf` / `font/otf` | Brotli |
| ico | 1 | `image/vnd.microsoft.icon` | Brotli |
| webmanifest | 1 | `application/manifest+json` | Brotli |

- `Cache-Control: public, max-age=0, must-revalidate` on every file, the same value Vercel sends.
- `ETag` present; `Server: cloudflare`.
- `text/plain` satisfies the Next.js client, which only checks that the type starts with `text/plain`.

**Difference from the local emulation and from Vercel:** Cloudflare sends `text/html`, `text/plain` and `application/json` **without `; charset=utf-8`**. I checked the consequences:

- All HTML files declare `<meta charset="utf-8">` within the first 1,024 bytes, and the sitemaps declare UTF-8 in the XML header.
- Browsers decode fetched payloads and JSON as UTF-8 regardless.
- In the real-browser test Arabic, Urdu and Gujarati pages rendered with correct titles.

So it works, but it is a real difference and worth a look in Search Console after any migration.

## 5. HTTP response tests

**Per Worker**, 20 representative URLs each on Workers 1 (`en`), 2 (`fr`), 3 (`de`) and 4 (`gu`), plus spot checks on `ar`, `ur`, `bn`, `uz-Cyrl`, `pnb`, `zh`, `ku-Arab`, `kk-Cyrl`, `ta`, `my`:

| Request | Result |
| --- | --- |
| Page with trailing slash, Quran, hadith, deep article | 200 |
| Page with query string (`/quran/read/?p=5`) | 200 |
| Same without trailing slash | 307 to the slash form, query string preserved |
| `…/index.html` | 307 to the folder URL |
| `index.txt`, `__next._tree.txt`, also with `?_rsc=` | 200 `text/plain` |
| Missing page | **404** with the site's 404 page (identical body from all four Workers) |
| `POST` to a page | 405, the same as Vercel |

**Worker 4, shared and root resources** — all 200 with the right type: `/`, `/robots.txt`, `/sitemap.xml`, `/sitemap-en.xml`, `/sitemap-pages.xml`, `/manifest.webmanifest`, `/favicon.ico`, `/logo.png`, `/og-image.png`, an SVG, a WebP, the Quran font, Quran and hadith JSON (including the 4.8 MiB search index), a JS chunk, a CSS chunk, a WOFF2 font, `/App/`. Missing JS chunk and unknown paths return 404. `/_redirects`, `/_headers`, `/.assetsignore` and `/CNAME` return 404, so the config files are not exposed.

**Combined test against production.** The four `workers.dev` hosts were stitched into one origin by a local test proxy (it imitates the path dispatch; the serving is real Cloudflare) and the 56-URL list from Phase 3 was compared with the live site:

- 44 of 56 identical in status and redirect target, exactly the same result as the local emulation.
- The 12 differences are the ones already documented in Phase 3: 307 instead of 308 on no-slash and `index.html` URLs, `/privacy` and `/privacy/` swapping roles, `/nope` going straight to 404, `/404.html`, and one CSS file that only differs because production runs a newer build.

## 6. Filename and redirect tests

| Test | Real Cloudflare result |
| --- | --- |
| `__next.$d$lang.txt` (literal `$`) | 200, no redirect |
| `__next.%24d%24lang.txt` (encoded) | 200 |
| `__next.$d$lang.athkar.$d$id.__PAGE__.txt`, `…names.$d$n.__PAGE__.txt` | 200, no redirect |
| All 23,552 `$` files across the four Workers | 200 and byte-identical (part of the full check) |
| `/en`, `/ar`, `/uz-Cyrl`, `/gu` on Worker 4 | **308** to the slash form |
| `/en?x=1` | 308 to `/en/?x=1` (query preserved) |
| `/privacy.html` | 200 on the exact URL |
| `/privacy` | 200; `/privacy/` → 307 → `/privacy` |
| `/auth/apple.html`, with and without query string; `email-link.html`; `huawei.html` | 200 on the exact URL |
| `/google877990112dc43f1c.html` | 200 on the exact URL |

The `$` rules, the locale-root rules and the exact-`.html` rules all work with Cloudflare's real parser.

## 7. Browser test on real Cloudflare

Headless Chrome, same script as Phase 3, prefetching on.

| Test | Result |
| --- | --- |
| Worker 4 alone on its own address (`gu`, switching to `my` and back) | All navigation client-side, CSS and fonts loaded, 0 redirects, 0 console errors |
| All four Workers through the stitching proxy, desktop: direct load, athkar, Quran reader, Quran listen, hadith, articles, names, back/forward, language switch en → ar → fr → gu → en (three Workers), deep-link refresh, query-string pages, missing URL | All passed. 954 requests, 0 redirects, 0 console errors, one 404 (the deliberate missing URL) |
| Same, phone viewport 390 x 844 | Passed. 0 redirects, 0 console errors |

On Worker 4's own address the browser logged 32 expected 404s: the language menu prefetches the other locales, which live on other Workers there. They disappear once all four share one hostname.

Workers 1 to 3 cannot be browser-tested on their own addresses, because their pages need `/_next/` from Worker 4. That is the limitation Step B removes.

## 8. Errors and limitations

**Encountered**

1. Worker 1's Wrangler process hung after a successful deploy (section 2).
2. Content types have no `charset` parameter (section 4).

**Still unproven after Step A**

3. **Zone-route dispatch to asset-only Workers.** The proxy in this test imitates it. This is the remaining critical item.
4. **Billing counters.** I could not read Cloudflare analytics (the login lacks that scope), so I have not confirmed that these requests registered as free static-asset requests rather than Worker invocations. There is no script in any of the Workers, and no request failed or was throttled across roughly 75,000 requests.
5. Search engine behaviour (307 redirects, missing charset) cannot be tested on a `noindex` test host.

**Unchanged from Phase 3**

6. Growth ceiling of 31 new pages per language with four Workers.
7. Four separate, non-atomic uploads; about 8 minutes in total for a first upload.
8. 307 instead of 308 on no-slash URLs below the locale root.

## 9. Estimated remaining monthly cost

Rate: 1 USD = 3.6725 AED.

| Item | USD/month | AED/month |
| --- | ---: | ---: |
| The four test Workers on `workers.dev` (Free plan, asset-only) | 0 | 0 |
| Vercel Pro, unchanged and still serving production | 20.00 | 73.45 |
| After a full migration, if Step B passes | 0 | 0 |
| Fallback: one Worker on Workers Paid | 5.00 | 18.36 |

Step A created no paid resource. No payment method, plan or subscription was changed.

## 10. Evidence that production is untouched

Captured before the first deploy (11:17 UTC) and after the last test (11:55 UTC):

| Check | Before | After |
| --- | --- | --- |
| `server` header on rafiqalmuslim.org | `Vercel` | `Vercel` |
| ETag and Last-Modified of `/`, `/en/`, `/ar/athkar/61/`, `/sitemap.xml`, `/privacy.html` | recorded | identical, all five |
| Nameservers | `anton` / `roxy.ns.cloudflare.com` | same |
| `www` record | CNAME to `…vercel-dns-017.com` | same |
| Apex A records | `216.150.16.1`, `216.150.1.1` | `216.150.16.129`, `216.150.1.129` |
| `out/` file count | 70,224 | 70,224 |
| Git | `e7fedbb`, only untracked audit reports | same; nothing committed or pushed |

- **The apex IPs differ between the two captures.** Both pairs are in Vercel's range, the `www` name (a Vercel-managed CNAME) rotated to the same new addresses, and the site kept answering from Vercel with unchanged ETags. This is Vercel rotating its own addresses, not a DNS edit.
- I could not have edited DNS: the Wrangler login has no zone, DNS or route scope.
- The test Workers have no routes and no custom domains. No DNS record was added. Vercel was not touched. The application source and `out/` were only read.
- All work files are in `~/Dev/rafiq-cf-poc/`, outside the repository. This report is the only file added to the repo, untracked.

## 11. Status

Stopped after Step A, as instructed. Waiting for your decision on:

1. **Step B** (route test). It needs a hostname on a Cloudflare zone, which means either a spare domain or one added DNS record on a test subdomain, plus a fresh `wrangler login` for the route scope.
2. **The four test Workers:** keep them for Step B, or delete them now.
