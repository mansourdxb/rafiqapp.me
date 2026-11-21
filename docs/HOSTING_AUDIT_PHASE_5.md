# Rafiq Al Muslim — Hosting Audit Phase 5: Step B (real-hostname route test)

Date: 2026-11-20/21 (UTC 2026-11-20). Scope: Step B only, on the test hostname `poc.rafiqalmuslim.org`. Production was not touched.

## 1. Verdict: CONDITIONAL PASS

Every critical test passed on the real Cloudflare hostname:

- **Route dispatch:** zone routes send each URL prefix to the right asset-only Worker, for all 32 languages and the shared files.
- **Completeness:** all 70,224 public paths were served through `poc.rafiqalmuslim.org`, every one returning 200 with bytes identical to the build.
- **Browser:** navigation, prefetch, language switching across Workers, Quran and Hadith readers, hadith search, prayer times, and the login and profile pages work, with 0 console errors and 0 unexpected redirects. Results match production.
- **Speed from the UAE:** faster than Vercel. Median first byte 59 ms against 128 ms, served from Dubai.
- **Billing:** 143,868 requests reached the test hostname and the account shows **0 billable Worker requests**.

"Conditional" because of operational limits, not failures:

- The four-Worker split leaves room for only **31 new pages per language**.
- Deploys are four separate uploads.
- No-slash URLs get 307 instead of 308.
- `Content-Type` has no `charset`.
- Performance was measured from one UAE network.

Details in section 14.

## 2. Scope and actions performed

| Action | Detail |
| --- | --- |
| Read prior evidence | `docs/HOSTING_COST_ELIMINATION_AUDIT.md`, `HOSTING_AUDIT_PHASE_3.md`, `HOSTING_AUDIT_PHASE_4.md`, and the proof-of-concept folder `~/Dev/rafiq-cf-poc/` (`manifest.tsv`, `split.json`, configs, `_redirects`, Phase 4 results). All present. |
| Re-authenticated Wrangler | You ran `wrangler login` and approved it in the browser. It added `zone:read` and `workers_routes:write`. It has no DNS write permission. |
| Created the test DNS record | Through the Cloudflare dashboard in Chrome, after your explicit "yes" (section 5) |
| Created routes | 31 routes, all on `poc.rafiqalmuslim.org`, through the Cloudflare API (section 6) |
| Four Workers | Reused unchanged. Same version IDs before and after; not redeployed. |
| Tests | Section 8 onwards; all through `https://poc.rafiqalmuslim.org`, no local proxy |

**Incident during testing.** The Mac's disk filled up partway through: "no space left on device". It stopped one background test and one probe. You freed space, then I re-ran both. The disk had 21 GB free afterwards. My temporary headless-Chrome profiles in the macOS temp folder use about 0.9 GB; I have not deleted them and can on your word.

## 3. Production untouched

| Check | Phase 4 baseline | After Step B |
| --- | --- | --- |
| `server` on `rafiqalmuslim.org` | Vercel | Vercel |
| ETag of `/`, `/en/`, `/ar/athkar/61/`, `/sitemap.xml`, `/privacy.html` | recorded | **identical, all five** |
| `www.rafiqalmuslim.org` | 308 → apex, Vercel | same |
| `rafiqapp.me` → `rafiqalmuslim.org` 301 with path and query | working | same |
| Nameservers | `anton` / `roxy.ns.cloudflare.com` | same |
| Apex and `www` DNS records | CNAME to Vercel, DNS only | same (seen in the dashboard) |
| Routes on any hostname other than `poc` | none | none |
| Vercel, GitHub Pages | untouched | untouched |
| Repo | `main` at `e7fedbb`, no modified files | same; nothing committed or pushed |
| `out/` | 70,224 files | 70,224 files |

## 4. Authentication and zone eligibility

| Item | Result |
| --- | --- |
| Login | OAuth, one account; scopes now include `zone (read)` and `workers_routes (write)`; no DNS write |
| Zone `rafiqalmuslim.org` | **active**, Free Website plan, full setup, not paused |
| Other zones on the account | `rafiqapp.me`, `mpsuae.com` (not touched) |
| Existing Worker routes on the zone before the test | **none** |
| Other Workers on the account | `rafiq-huawei-auth` (yours; not touched) |

## 5. Test DNS record

| Field | Value |
| --- | --- |
| Zone | `rafiqalmuslim.org` |
| Type | `AAAA` |
| Name | `poc` |
| Content | `100::` |
| Proxy | Proxied |
| TTL | Auto |

- Before: no `poc` record (16 records in the zone; both Cloudflare nameservers answered NXDOMAIN).
- After: 17 records. No existing record was edited.
- How it was created: you approved with "yes"; I added it in the dashboard (Add record → AAAA → `poc` → `100::` → Save) and confirmed the saved row.
- `poc.rafiqalmuslim.org` now resolves to Cloudflare addresses.

## 6. Worker routes configured

31 routes, created through the zone API. Route IDs are saved in `rafiq-cf-poc/routes-created.tsv`.

| Pattern | Worker |
| --- | --- |
| `poc.rafiqalmuslim.org/{ar,en,ur,fa,ru,ms,tr,id,hi,bn}/*` | `rafiq-poc-w1` |
| `poc.rafiqalmuslim.org/{ha,fr,zh,ps,pa,pnb,uz,uz-Cyrl,so,sw}/*` | `rafiq-poc-w2` |
| `poc.rafiqalmuslim.org/{ku-Arab,ku-Latn,ml,de,es,az-Latn,om,am,kk-Cyrl,ta}/*` | `rafiq-poc-w3` |
| `poc.rafiqalmuslim.org/*` (everything else, including `gu` and `my`) | `rafiq-poc-w4` |

This is exactly the Phase 3/4 partition; no new routing scheme was needed.

## 7. URL-to-Worker mapping, verified

Each file exists in only one Worker, so a 200 for a language-specific file proves the route reached the right Worker.

| Test per language (all 32) | Result |
| --- | --- |
| `/<lang>/athkar/61/` | 200 for all 32 |
| `/<lang>/athkar/61/__next.$d$lang.txt` (payload file only in that language's Worker) | 200 for all 32, no redirect |
| `/<lang>` without slash | **308** → `/<lang>/` for all 32 |
| `/<lang>/zz-missing/` | **404** for all 32 |

The 308 comes from Worker 4's `_redirects`. That proves `/<lang>/*` routes do **not** capture `/<lang>`, so Cloudflare's documented trailing-`/*` route quirk did not occur here.

## 8. Functional regression results

**Every file through the test hostname:**

| Measure | Result |
| --- | ---: |
| Unique public paths requested | 70,224 |
| 200 with md5 identical to `manifest.tsv` | **70,224** |
| Failures / retries | 0 / 0 |
| Edge cache | 70,123 HIT, 101 MISS |
| `noindex` header present | 70,224 |
| Time | 169 s |

**Features in real headless Chrome**, on `poc` and on production with the same script:

| Feature | `poc.rafiqalmuslim.org` | Production (Vercel) |
| --- | --- | --- |
| Quran reader `?p=1`, `?p=300` | Mushaf page fonts load (`qcf1_p1…p300`), page glyphs rendered | identical |
| Hadith reader `?b=bukhari&c=1`, `?b=muslim&c=5` (ar), `?b=tirmidhi&c=3` (fr) | Chapter text rendered (12,000–30,000 characters), chapter JSON 200 | identical |
| Hadith search "prayer" | Results shown (45 matches on page) | identical |
| Prayer times, location set to Dubai | 189 times rendered | identical |
| Quran listen | Rendered (108 controls) | identical |
| Login page | Email, password and Google button present | identical |
| Profile, signed out | Renders | identical |

My first automated check reported the Quran and Hadith readers as failed on **both** hosts. That was a defect in my test: the reader draws the Mushaf with page fonts rather than plain Arabic text, and I used a wrong Hadith URL parameter. Corrected checks pass.

**Not exercised:**

- Actual sign-in (no credentials entered).
- Audible audio playback (headless browser).
- Push notifications.

## 9. HTTP status, redirect, MIME, compression and 404

**56-URL comparison with production:** 44 identical in status and redirect target, the same result as the local emulation and the `workers.dev` test. The 12 differences:

| URL type | Vercel | Cloudflare |
| --- | --- | --- |
| No slash below the language root (`/en/quran`), `…/index.html`, `/App` | 308 | **307**, same target, query string kept |
| `/privacy` / `/privacy/` | 308 → `/privacy/` / 200 | 200 / 307 → `/privacy` |
| `/nope` | 308 → `/nope/` → 404 | 404 directly |
| `/404.html` | 200 | 307 → `/404` |
| One CSS file | 404 | 200 (local build is older than production; not a host difference) |

**MIME types, all 70,224 files:**

| File type | Content-Type |
| --- | --- |
| html | `text/html` |
| txt (payloads, `robots.txt`) | `text/plain` |
| json | `application/json` |
| xml | `application/xml` |
| js | `text/javascript` |
| css | `text/css` |
| woff2, ttf, otf | `font/*` |
| webp, png, svg, ico | `image/*` |
| webmanifest | `application/manifest+json` |

Vercel appends `; charset=utf-8` to HTML, TXT and JSON; Cloudflare does not.

**Other headers and behaviour:**

- **Compression:** Brotli on all text types; images and woff2 sent as-is. Cloudflare's bodies were up to 3% smaller.
- **Cache header:** `public, max-age=0, must-revalidate` on every file, the same as Vercel.
- **404:** real 404 status with the site's 404 page, from all four Workers.
- **Query strings:** preserved on every redirect.
- **`$` files:** served 200 directly.
- **SEO tags:** `robots.txt` and the 34 sitemaps return 200. Canonical, hreflang (33 per page), JSON-LD and Open Graph are byte-identical, because every HTML file is.

## 10. Browser test results

Same navigation script as Phases 3 and 4, against `https://poc.rafiqalmuslim.org`.

| | Desktop 1280x900 | Phone 390x844 |
| --- | --- | --- |
| Direct load, client-side navigation (athkar, Quran, reader, listen, hadith, articles, names) | all client-side | all client-side |
| Back / forward | OK | OK |
| Language switch en → ar → fr → gu → en (Workers 1 → 1 → 2 → 4 → 1) | client-side, correct `lang`/`dir` | same |
| Deep link + refresh, query-string pages | OK | OK |
| CSS and fonts | applied, 29 faces loaded | same |
| Requests | 1,209 (456 payloads, 57 data JSON) | 715 |
| Redirects seen | **0** | **0** |
| 4xx/5xx | 1 (the deliberate missing URL) | 1 |
| Console errors | **0** | **0** |
| Failed requests | 0 | 0 |

**New finding:** pages on `poc` also loaded `static.cloudflareinsights.com` and sent six 204 beacons. That is Cloudflare Web Analytics, injected automatically on this proxied zone; production on Vercel does not load it. It would apply to production after a cutover unless switched off in the dashboard (Web Analytics settings). It is a privacy and content change, not a functional problem.

## 11. Performance

**Method**

- Source: this Mac. Network egress country confirmed **United Arab Emirates (AE)**; Cloudflare edge `DXB`. TLS 1.3 over HTTP/2.
- URLs: 10 representative URLs (four language homes and sections, Quran reader with query, athkar, hadith, names, articles, one RSC payload, one data JSON).
- Samples: each URL requested alternately on the two hosts, **30 rounds**. That gives **300 requests per host**, each on a new connection, Brotli/gzip accepted.
- Nothing else was running during the measurement.

| Phase (ms) | `poc.rafiqalmuslim.org` | `rafiqalmuslim.org` (Vercel) |
| --- | --- | --- |
| Served from | Cloudflare **DXB** (300/300) | Vercel **bom1** Mumbai (300/300) |
| Cache | 299 HIT, 1 MISS | 300 HIT |
| DNS lookup median / p95 | 2 / 3 | 2 / 3 |
| TCP connected median / p95 | 9 / 68 | 11 / 69 |
| TLS done median / p95 | 24 / 91 | 76 / 142 |
| **First byte median / p75 / p95** | **59 / 88 / 133** | **128 / 158 / 214** |
| Server time after TLS, median | 32 | 48 |
| Total median / p95 | 63 / 135 | 131 / 218 |
| Download median | 3 | 3 |
| Status | 300 x 200 | 300 x 200 |

Median first byte per URL on Cloudflare was 52–65 ms; on Vercel 125–133 ms.

**Interpretation**

- The gap is network distance: Dubai versus Mumbai, visible in the TLS handshake (24 ms against 76 ms). Both hosts served from edge cache, and the server portion is similar.
- The 650 ms first byte reported earlier came from the `workers.dev` address, which this network routed through London. That address is not what visitors would use. On the real zone hostname, traffic stays in Dubai.

## 12. UAE performance conclusion

From one UAE network, `poc.rafiqalmuslim.org` on Cloudflare Free answered about **twice as fast** as production on Vercel (median 59 ms against 128 ms first byte).

Limitations:

- One machine, one internet provider (the one this Mac uses), one time window.
- Other UAE providers may be routed differently. Cloudflare Free does not guarantee the nearest data centre for every provider.
- No other UAE or Middle East measurement points were available, so I have not measured other networks or countries.

The earlier performance concern is resolved for this network and remains open for others.

## 13. Usage and billing

| Evidence | Value |
| --- | --- |
| Requests to `poc.rafiqalmuslim.org` since 2026-11-20 00:00 UTC (zone analytics, GraphQL) | **143,868** (142,636 x 200) |
| Worker script invocations since 2026-11-19 (GraphQL `workersInvocationsAdaptive`) | **0 rows** |
| Dashboard → Workers & Pages → Usage, "Requests today" | **0 / 100,000** (checked twice, before and after about 71,000 test requests) |
| Dashboard metrics, `rafiq-poc-w1` | 39.16k "asset requests" in 24 h (19.97k via `poc`), 0 5xx |
| Dashboard metrics, `rafiq-poc-w4` | 46.06k asset requests (29.1k via `poc`), 0 5xx |
| Plan | Free (dashboard offers "Upgrade") |
| CPU | 0 (no script) |
| Charges | None visible; no payment method was involved. The subscriptions API refused this login, so the billing page itself was not read. |

**Conclusion:** static asset requests through a zone route are counted as asset requests, not as Worker requests, and do not consume the 100,000/day Free quota. This is now measured, not inferred from documentation.

One mistake on my side, already corrected: my first analytics query used a start date in the future (the machine's UTC date was still Nov 20). It returned empty and I briefly mis-read that as a permission problem. Re-run with the right date, it shows the 143,868 requests above.

## 14. Remaining risks and unresolved issues

1. **Growth ceiling:** Workers 1–3 each have 1,599 files of room, enough for **31 new pages per language**. A fifth Worker would raise this to about 131.
2. **Deploys:** four separate uploads, not atomic. A page from one Worker can briefly reference JS another Worker no longer has.
3. **307 instead of 308** on no-slash URLs below the language root. Low SEO risk: every internal link, canonical and sitemap entry uses the slash form.
4. **No `charset` on Content-Type.** Pages declare UTF-8 in the HTML; Arabic, Urdu and Gujarati render correctly.
5. **Cloudflare Web Analytics injection** on the proxied zone (section 10). Decide before any cutover.
6. **Performance** measured from one UAE network only.
7. **Wrangler under Node 26:**
   - `wrangler deploy` works; `wrangler dev` (local server) crashes with `spawn EBADF`.
   - Phase 4's hung Worker 1 deploy: Wrangler's own log shows the only upload error of the four runs (`fetch failed`, retried successfully), and that was the only process that did not exit. Likely a left-open connection. Not reproduced.
   - Mitigation for any deploy script: a timeout plus a check for "Current Version ID".
8. **Not exercised:** real sign-in, audible audio, behaviour under real visitor load.
9. **Free-tier policy:** splitting a site across Workers is not forbidden, but free services can be withdrawn at Cloudflare's discretion.
10. **Test resources still live:** the `poc` record, 31 routes and four Workers. All are marked `noindex` and publicly reachable.

## 15. Four Workers on Free ($0) against one Worker on Paid ($5)

| | Four Workers, Free | One Worker, Workers Paid |
| --- | --- | --- |
| Monthly cost | **$0** (0 AED) | **$5** (18.36 AED) |
| Proven in this test | Yes: dispatch, all files, browser, speed, billing | Not tested; same asset serving, so same speed and behaviour expected |
| File limit | 20,000 per Worker; 31 new pages per language of room | 100,000; about 29,000 files of room (about 180 new pages per language) |
| Routes | 31 | 1 |
| Deploy | 4 uploads, not atomic | 1 upload, atomic |
| `404.html` | Copied into 4 Workers | Once |
| `_redirects` | 4 files | 1 file |
| Maintenance | Re-balance as content grows | None for size |
| Billing exposure | None; no payment method | Card on file; $0.30 per extra million script requests (the site uses none) |
| Saving against Vercel Pro ($20) | 100% (881.40 AED/year) | 75% (661.05 AED/year) |

## 16. Recommendation

The free four-Worker architecture is **sufficiently validated for the website itself**. Every critical test passed on the real hostname, it was faster than Vercel from the tested UAE network, and it consumed no billable quota.

- **Choose four Workers on Free ($0)** if you accept: roughly 30 new pages per language before re-splitting, four-step deploys, and a deploy script with a timeout.
- **Choose one Worker on Paid ($5)** if the site will grow, or if you want one atomic deploy and no split to maintain. It is the safer operational choice for a small fee.

What is still needed before the $20 Vercel charge can end:

1. Your decision on Free four-Worker or Paid single-Worker.
2. A decision on Cloudflare Web Analytics (keep or turn off).
3. A fresh build from current `main` (the local `out/` is from 2026-11-12) and a deploy script with timeout and verification.
4. **Separately approved** production cutover: proxy the apex and `www` records with production routes, re-run the checks, monitor two weeks.
5. Confirm the admin site on Vercel does not depend on the Pro plan before downgrading.

## 17. Files and settings changed or created

**Repository** (`~/Dev/rafiqapp.me`):
- Created: `docs/HOSTING_AUDIT_PHASE_5.md` (this file, untracked). Nothing else changed.

**Cloudflare:**
- 1 DNS record created (section 5).
- 31 Worker routes created (section 6).
- Wrangler credentials refreshed by `wrangler login`. File: `~/Library/Preferences/.wrangler/config/default.toml`.

**Proof-of-concept folder** (`~/Dev/rafiq-cf-poc/`, outside the repo):

| Created | Purpose |
| --- | --- |
| `verify-poc.mjs`, `poc-all-files.json` | Full-file check through `poc` |
| `feature-test.mjs`, `reader-probe.mjs`, `hadith-probe.mjs` | Feature tests |
| `perf.sh`, `perf.tsv` | Performance measurements |
| `poc-urls.txt` | 56-URL results |
| `routes-plan.tsv`, `routes-created.tsv` | Route definitions and IDs |
| `evidence-phase5.txt` | Production state after the test |
| `login.log` | Wrangler login output |

**Temporary:** headless Chrome profiles in the macOS temp folder (about 0.9 GB).

**Reverting the test** (when you decide; not done):
- Delete the 31 routes (IDs in `routes-created.tsv`) and the `poc` DNS record.
- Optionally delete the four Workers: `npx wrangler delete -c wrangler.wN.jsonc`.
- None of this affects production.

## 18. File-count reconciliation

| Count | Meaning |
| ---: | --- |
| 70,224 | Files in `out/` (build of 2026-11-12) |
| −3 | Not deployed: `.DS_Store` (local only), `CNAME` and `.nojekyll` (GitHub Pages leftovers; excluded by `.assetsignore`) |
| +3 | Deployed though not in `out/`: `auth/apple.html`, `auth/email-link.html`, `auth/huawei.html`. They are in `public/auth/` but newer than the build, and production has them. |
| **70,224** | **Unique public URL paths** served |
| +3 | Extra copies of `404.html` (in Workers 1, 2 and 3, so each Worker has its own 404 page) |
| **70,227** | **Rows in `manifest.tsv` = files uploaded** (18,401 + 18,401 + 18,401 + 15,024) |

- Phase 3's "70,221" was `out/` minus the three excluded files, before the auth pages were added.
- `_redirects`, `_headers` and `.assetsignore` are configuration, not counted, and return 404 publicly.
- `manifest.tsv` checksum (md5) `20d526da50910a35f965200a38405941`, unchanged since Phase 4.

## 19. Confirmation

- No commits, pushes, merges or branch changes.
- No production DNS, route, redirect, nameserver or Vercel change.
- No application source or `out/` change; no rebuild.
- The four Workers were not redeployed or deleted.
- Stopped after Step B. Production migration needs your separate approval.
