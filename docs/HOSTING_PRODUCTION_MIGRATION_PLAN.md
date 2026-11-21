# Rafiq Al Muslim — Production Migration Plan: Vercel → Cloudflare Workers Free

Date: 2026-11-21. Status: **plan only, awaiting approval.** No production change has been made.

## 0. Summary

| Question | Answer |
| --- | --- |
| Can the public website move to Cloudflare Workers Free at $0? | **Yes.** Validated in Phase 5; the remaining work is configuration. |
| Does that end the $20/month Vercel Pro charge? | **No, not on its own.** The same Vercel Pro team still hosts 4 other projects, including the server code of the Rafiq admin (section 1). |
| Can the four test Workers be used for production as-is? | **No.** They send `X-Robots-Tag: noindex`, which would remove the site from Google. Production needs four new Workers with the same files but without that header (section 4). |
| Is a rebuild needed? | **No.** `src/`, `scripts/` and config are unchanged since the validated build; the only newer files (3 `/auth/*.html` pages) are already included (section 3). |
| Anything that must change in Cloudflare besides routes? | Yes, three zone settings: turn **on** "Always Use HTTPS", **disable** the automatically injected analytics beacon (RUM), and add one **www → apex redirect rule**. All free. |
| Any application code change? | None. |

## 1. Vercel dependency

Read from the Vercel account through the logged-in Vercel CLI and API (read-only; environment variable **names** only, no values).

Team "Mansour's projects", plan **Pro**. After you deleted `gedotravel` and `techtips` on 2026-11-21, 5 projects remain:

| Project / service | Current host | Domain | Server-side? | Requires Vercel Pro? | Migration needed for $0? |
| --- | --- | --- | --- | --- | --- |
| `rafiqapp-me` (this public website) | Vercel | `rafiqalmuslim.org`, `www` | No (static export) | No | **This plan** |
| `mynutririse-admin` (MyNutriRise admin **and the Rafiq admin**: 7 `RAFIQ_*` variables incl. Resend key, Firebase service account, GA4, assets GitHub token) | Vercel | `[admin site hostname]` | Yes: `api/index.js`, `maxDuration: 300` | **UNVERIFIED.** Pro if the 300 s function limit, team use or commercial use require it. | Yes, separately |
| `mynutririse-website` | Vercel | `mynutririse.com`, `www` | Next.js, no env vars | **UNVERIFIED** (Hobby forbids commercial use) | Yes, separately |
| `screenshot-designer` | Vercel | `screenshot-designer.vercel.app`; served under `[admin site hostname]/designer` | Yes, one route with `maxDuration = 120` | **UNVERIFIED** | Yes, separately |
| `screenshot-designer-kkwv` | Vercel | `screenshot-designer-kkwv.vercel.app` | Next.js | UNVERIFIED (looks like a duplicate) | Possibly delete |
| ~~`gedotravel`~~, ~~`techtips`~~ | — | — | — | deleted by you 2026-11-21 | — |
| `rafiqapp.me` → `rafiqalmuslim.org` 301 | Cloudflare redirect rule | `rafiqapp.me` | — | No | No |
| Rafiq Firebase Auth / Firestore | Google Firebase | `rafiq-al-muslim-500506.firebaseapp.com` | — | No | No |
| `rafiq-huawei-auth` | Cloudflare Worker | `*.workers.dev` | Yes | No | No |
| Email (MX, SPF, DKIM, DMARC, Resend) | Cloudflare DNS + Email Routing | `rafiqalmuslim.org` | — | No | No; untouched |

**Vercel Pro status: NOT SAFE TO CANCEL.** Moving the public website does not reduce the bill: Pro is a flat team fee and the admin (which also runs Rafiq's email sending and app-management functions) stays on it. Ending the $20 also requires moving or downgrading `mynutririse-admin`, `mynutririse-website` and `screenshot-designer`. That is out of scope here and not started.

What the website migration does deliver today: no dependency on Vercel for `rafiqalmuslim.org`, faster first byte from the measured UAE network, and Vercel usage removed from the Pro plan.

## 2. Readiness: Cloudflare (verified 2026-11-21)

| Check | Result |
| --- | --- |
| Zone `rafiqalmuslim.org` | Active, **Free** plan, full setup |
| Universal SSL certificate | Active for `rafiqalmuslim.org` and `*.rafiqalmuslim.org`, expires 2027-02-01, managed (auto-renew) |
| Four test Workers | Deployed; version IDs equal to Phase 5 (`67b3c49d…`, `aa45b654…`, `d5ce7155…`, `2ca89322…`) |
| Test routes | 31, all on `poc.rafiqalmuslim.org` |
| `poc` DNS record | Present (AAAA `100::`, proxied) |
| Workers on account | 5 (4 test + `rafiq-huawei-auth`); Free allows 100 |
| Worker requests today | 0 / 100,000 (static asset traffic not counted; Phase 5) |
| Always Use HTTPS | **Off** (`http://poc…` answers 200) — must be turned on |
| Automatic HTTPS Rewrites | On (no effect on this site: pages already use https links) |
| Minimum TLS | 1.0 (default); TLS 1.3 on |
| HSTS | Not configured at zone level; Vercel currently sends `strict-transport-security: max-age=63072000` |
| Real User Monitoring | Zone page shows "not configured", yet a beacon (`static.cloudflareinsights.com`, `data-cf-beacon`) **is injected into HTML for browser requests** on the proxied `poc` host. Production Vercel HTML has none. |
| Web Analytics sites | One, for `rafiqapp.me` (automatic setup) |

The Wrangler login cannot read zone settings; the rows above were read in the Cloudflare dashboard.

## 3. Readiness: source and build

| Check | Result |
| --- | --- |
| Branch / HEAD | `main` at `e7fedbb`; no modified tracked files; untracked = the audit reports only; no stashes |
| Vercel production | `rafiqapp-me`, built by Vercel from `main` |
| `out/` | Built 2026-11-12 23:22; 70,224 files |
| Changes since the build | `git diff 9233b3b^..HEAD`: **no changes** in `src/`, `scripts/`, `next.config.ts`, `package*.json`, `vercel.json`. Changes in `public/` only: `privacy.html` (already identical in `out/`) and `auth/apple.html`, `auth/email-link.html`, `auth/huawei.html` (already added to Worker 4) |
| Locales | 32 (`src/i18n/config.ts`), all present |
| Manifest | `rafiq-cf-poc/manifest.tsv`, 70,227 rows / 70,224 unique paths, md5 `20d526da50910a35f965200a38405941` |

Conclusion: the validated Worker content equals current `main`; **no rebuild**. JS and CSS file names differ from Vercel's own build (different build machine), which does not matter: each build is self-consistent.

## 4. Production design

### 4.1 Production Workers

Four new asset-only Workers, `rafiq-site-w1` … `rafiq-site-w4`.

- **Files:** byte-for-byte the same as the validated `w1`–`w4` folders, same split, same `_redirects`.
- **Only difference:** `_headers`. The test value `X-Robots-Tag: noindex, nofollow` is replaced by `Strict-Transport-Security: max-age=63072000`, the value Vercel sends today.
- **Config:** `html_handling: auto-trailing-slash`, `not_found_handling: 404-page`, `preview_urls: false`.
- **Validation:** `workers_dev: true` during validation, then `false` at cutover.

Why new Workers rather than updating the test ones: the test Workers must keep `noindex` and stay unchanged as the rollback reference and test environment (your instruction). New Workers are free (9 of 100).

### 4.2 Routes (31, same as `poc`, different hostname)

| Pattern | Worker |
| --- | --- |
| `rafiqalmuslim.org/{ar,en,ur,fa,ru,ms,tr,id,hi,bn}/*` | `rafiq-site-w1` |
| `rafiqalmuslim.org/{ha,fr,zh,ps,pa,pnb,uz,uz-Cyrl,so,sw}/*` | `rafiq-site-w2` |
| `rafiqalmuslim.org/{ku-Arab,ku-Latn,ml,de,es,az-Latn,om,am,kk-Cyrl,ta}/*` | `rafiq-site-w3` |
| `rafiqalmuslim.org/*` | `rafiq-site-w4` |

Routes only act on proxied DNS records, so they can be created while the apex is still DNS-only and pointing at Vercel. Creating them first has **no effect on visitors**.

### 4.3 DNS

| Record | Now | During migration | Rollback |
| --- | --- | --- | --- |
| `rafiqalmuslim.org` CNAME `<Vercel DNS target, see local backup>` | DNS only | **same target, Proxied** | DNS only |
| `www.rafiqalmuslim.org` CNAME (same target) | DNS only | **same target, Proxied** | DNS only |
| All other 15 records (MX, TXT, DKIM, `send`, `rsend`, `_domainconnect`, `poc`) | unchanged | unchanged | — |
| Nameservers | Cloudflare | unchanged | — |

Only the proxy switch changes; the targets stay. While proxied, Cloudflare answers every request:
- **Apex:** the `/*` route catches everything, so Vercel is never contacted.
- **`www`:** the redirect rule answers before any origin.

Rollback is the reverse switch, so Vercel serves again with no other edit.

### 4.4 `www` and old domain

| Host | Today (Vercel) | After |
| --- | --- | --- |
| `www.rafiqalmuslim.org/<path>?<q>` | 308 → `https://rafiqalmuslim.org/<path>?<q>` (path and query kept, verified 2026-11-20) | **Single Redirect rule** (Free plan includes 10): `www.rafiqalmuslim.org` → `https://rafiqalmuslim.org${path}`, 308, query string preserved |
| `rafiqapp.me`, `www.rafiqapp.me` | 301 → `rafiqalmuslim.org`, path and query kept (rule in the `rafiqapp.me` zone) | unchanged; no edit |

### 4.5 TLS, HTTPS, caching

- **Certificate:** Cloudflare Universal SSL, already active.
- **HTTP → HTTPS:** turn on **Always Use HTTPS** (301). Vercel does the same today with 308.
- **HSTS:** sent by the Workers via `_headers` (above), same value as Vercel.
- **Origin SSL mode:** irrelevant; no origin is contacted.
- **Cache:** `Cache-Control: public, max-age=0, must-revalidate` on every file, identical to Vercel; Cloudflare edge cache with ETag revalidation (99.9% HIT in Phase 5).
- **Vercel's certificate:** while proxied, Vercel cannot renew its own certificate for this domain. It stays valid for weeks (typically up to 90 days from issue), long enough for the validation window. Vercel may show a domain warning; do not remove the domain from Vercel until the migration is final.

### 4.6 Analytics

Before cutover, set Speed → Real user monitoring → **Disable completely** for `rafiqalmuslim.org`. This removes the injected beacon. Production then serves exactly the build's HTML, as today; hosting is unaffected.

### 4.7 SEO

No content change. Canonicals, hreflang (33 per page), JSON-LD, titles, descriptions, Open Graph, `robots.txt` and the 34 sitemaps are the validated bytes.

Known differences from Vercel, accepted in Phase 5:

| Request | Vercel | Cloudflare |
| --- | --- | --- |
| No-slash URLs below a language root (`/en/quran`), `…/index.html` | 308 | 307 (same target) |
| `/privacy` / `/privacy/` | redirect / 200 | 200 / redirect (`/privacy.html` unchanged) |
| `Content-Type` | includes `; charset=utf-8` | without charset (pages declare UTF-8) |

Google Search Console: verification by DNS TXT and by HTML file both remain.

### 4.8 Authentication

Firebase Auth uses `rafiq-al-muslim-500506.firebaseapp.com` as auth domain, not this host, so it is unaffected. The authorized domain `rafiqalmuslim.org` is unchanged.

The app hand-off pages `/auth/apple.html`, `/auth/email-link.html`, `/auth/huawei.html` are served at their exact URLs (verified in Phase 4/5). Sign-in itself was not exercised with credentials; include it in the post-cutover checks.

## 5. Free-plan compliance

| Item | Free allowance | Used after migration |
| --- | --- | --- |
| Workers per account | 100 | 9 |
| Files per Worker | 20,000 | 18,401 max |
| Routes per zone | 1,000 | 62 (31 test + 31 production) |
| Single Redirect rules | 10 | 1 |
| Static asset requests | free, unlimited | 0 Worker requests measured |
| Always Use HTTPS, Universal SSL, disabling RUM | Free features | — |

No payment method, plan upgrade, R2, KV or paid add-on is involved. If any Cloudflare screen asks for payment or an upgrade during execution, I stop.

## 6. Execution steps (each after approval)

**Stage 1 — preparation, no visitor impact**
1. Write `rafiq-site-wN` configs and `_headers` (HSTS instead of noindex), in `rafiq-cf-poc/`.
2. Deploy the four production Workers, Worker 4 first. Each deploy is wrapped in a timeout and must print a Version ID.
3. Verify on their `workers.dev` addresses: all 70,227 files byte-identical, `Strict-Transport-Security` present, `X-Robots-Tag` absent. (These addresses are briefly public, without noindex; their pages' canonicals point to `rafiqalmuslim.org`.)
4. Create the 31 production routes (inactive until proxied).
5. Create the `www` redirect rule (inactive until proxied).
6. Disable Real User Monitoring; confirm on `poc` that the beacon is gone.
7. Turn on Always Use HTTPS; confirm `http://poc…` redirects to https.

**Stage 2 — cutover (visitor-facing)**

8. Lower nothing: proxied records already use Cloudflare's 5-minute TTL; the current DNS-only records show TTL Auto.
9. Switch `rafiqalmuslim.org` to **Proxied**. Within minutes, visitors reach Cloudflare.
10. Switch `www` to **Proxied**.
11. Set `workers_dev: false` on the production Workers.

**Stage 3 — verification** (section 8). Failure of any critical check triggers immediate rollback.

## 7. Rollback

| Step | Action | Effect time |
| --- | --- | --- |
| 1 | Cloudflare DNS: `rafiqalmuslim.org` → **DNS only** | about 5 min (proxied TTL) |
| 2 | Cloudflare DNS: `www` → **DNS only** | about 5 min |
| 3 | Done: Vercel serves again from the unchanged project and certificate | — |
| Optional | Delete the 31 production routes and the `www` rule (inactive once DNS-only anyway) | — |

No Vercel step is needed. The Vercel project, domain and deployment remain untouched throughout. Rollback stays available until you decide otherwise; the only limit is Vercel's certificate age (section 4.5).

## 8. Post-cutover verification

Reusing the Phase 5 scripts, against `https://rafiqalmuslim.org`:

1. Every file: 70,224 paths → 200 and identical bytes; `X-Robots-Tag` absent; HSTS present.
2. 56-URL comparison with the recorded Vercel baseline (`rafiq-cf-poc/baseline-vercel.txt`).
3. All 32 languages: page, `$` payload, no-slash 308, 404.
4. `www` 308 with path and query; `http://` → `https://`; `rafiqapp.me` 301 with path and query.
5. Browser test, desktop and phone: navigation, prefetch, back/forward, deep links, language switch across Workers; 0 console errors, no injected beacon.
6. Features: Quran reader, Hadith reader (`?b=…&c=…`), hadith search, prayer times, login and profile pages; one real sign-in by you.
7. Performance: same 10 URLs, 30 interleaved rounds, against the Phase 5 Vercel figures (Vercel median TTFB 128 ms from this network).
8. Cloudflare usage: Worker requests stay at 0 / 100,000.
9. Search Console: sitemap fetch succeeds; no spike in errors over the following days.

## 9. Deployment procedure for future updates

To be written as `rafiq-cf-poc/deploy-production.sh`. Nothing publishes without your go-ahead.

1. `npm run build` in the repo (unchanged build).
2. `build-split.sh`: clone `out/` and `public/auth` into `w1`–`w4` per `split.json`; copy `404.html` into Workers 1–3; write `_redirects` and `_headers`.
3. Generate `manifest.tsv`. Fail if:
   - any Worker has more than 19,500 files (500-file safety margin),
   - any file is over 25 MiB,
   - any path is missing compared with `out/`,
   - any path other than `404.html` appears in two Workers.
4. `wrangler deploy --dry-run` for each Worker.
5. Record the current Version IDs (rollback targets).
6. Deploy Worker 4 first. It keeps the **previous** build's `/_next/static` files alongside the new ones: hashed names never collide, and this stops pages on Workers 1–3 from losing their JS during the minutes between uploads. Then deploy Workers 1, 2, 3. Each deploy has a 15-minute timeout, and must print "Current Version ID" or the script stops.
7. Smoke test: one page and one `$` payload per language, 404, `www`, `http`.
8. On any failure: `wrangler rollback <previous-version>` for every Worker already deployed.

## 10. Growth limits

| Worker | Files | Margin to 19,500 | New pages per language before it is full |
| --- | ---: | ---: | ---: |
| 1, 2, 3 | 18,401 | 1,099 | **21** (50 files per page) |
| 4 | 15,024 (+ about 105 per retained old `/_next`) | about 4,370 | about 430 |

- Every new page in 32 languages adds 160 files.
- When the script's check fails, add a fifth Worker and move three languages from each of Workers 1–3 to it. That means three route changes and no code change.
- The 20,000-file limit is a hard Cloudflare limit: an over-limit Worker is refused at upload, so the live site cannot break from it. The deploy just stops.

## 11. Test environment

Kept until production is verified and stable: `poc` record, 31 test routes, `rafiq-poc-w1`–`w4`, Phase 5 evidence.

A cleanup proposal will follow separately. Deleting the 4 test Workers removes 73,000 test files and has no cost either way.

## 12. Approval requested

| # | Action | Visitor impact | Cost |
| --- | --- | --- | --- |
| A | Stage 1, steps 1–7 (production Workers, routes, `www` rule, disable RUM, Always Use HTTPS) | None. Routes and rule stay inactive until DNS is proxied; RUM and HTTPS settings only affect proxied hosts, which today is `poc` only. | $0 |
| B | Stage 2, steps 8–11 (proxy apex and `www`) plus Stage 3 verification, with rollback on failure | Production moves to Cloudflare | $0 |

You can approve A alone first and B after reviewing the Stage 1 results. Neither step cancels or changes anything on Vercel.
