# Rafiq Al Muslim — Phase B Production Cutover Report

## 1. Result: PASS

`rafiqalmuslim.org` and `www.rafiqalmuslim.org` are now served by Cloudflare Workers on the Free plan.

- **Checks:** every critical check passed on the live domain; no rollback was needed.
- **Vercel:** remains deployed and ready as the rollback target.

## 2. Times (UTC; the machine clock matches the servers' `Date` headers)

| Event | Time |
| --- | --- |
| Preflight start | 2026-11-20 21:28:48 |
| `www` redirect rule deployed, RUM disabled, Always Use HTTPS on | between preflight and apex cutover |
| **Apex switched to Proxied** | 2026-11-21 01:25:32 |
| Apex served by Cloudflare: authoritative and public resolvers | within the first check (seconds) |
| Apex served by Cloudflare: this Mac's own DNS cache | about 210 s later |
| **`www` switched to Proxied** | 2026-11-21 01:35:24 |
| `www` via this Mac's DNS | about 50 s later |
| Completion | 2026-11-21 01:38:03 |

## 3. Preflight (all passed before any change)

| Check | Result |
| --- | --- |
| Production Worker versions | Equal to Phase A (`4da5eaae…`, `64f21fae…`, `68df79fb…`, `f91ee0c8…`) |
| 31 production routes | Match `split.json` exactly; 31 `poc` routes untouched; no other routes |
| Zone | Active, Free plan, not paused |
| Apex and `www` DNS | CNAME `<Vercel DNS target, see local backup>`, DNS only, TTL Auto |
| Vercel health | `/`, `/en/`, `/ar/athkar/61/`, `/sitemap.xml`, `/privacy.html`, `/auth/apple.html` → 200 from Vercel; `www` and `http` → 308 |
| Deploy script, check mode | Passed; its manifest equals the validated `manifest.tsv` (70,227 rows) |
| HTML rewriting by Cloudflare (tested on `poc` with browser headers) | Only the RUM beacon was injected; no email obfuscation or other change |
| Backup | `rafiq-cf-poc/phaseB-backup-20261120T2135Z.md` (all 17 DNS records, zone settings, versions, routes, rollback steps) and `routes-preB.json` |

## 4. DNS before and after

| Record | Before | After |
| --- | --- | --- |
| `rafiqalmuslim.org` CNAME `<Vercel DNS target, see local backup>`, TTL Auto | DNS only | **Proxied** (target unchanged) |
| `www.rafiqalmuslim.org` CNAME `<Vercel DNS target, see local backup>`, TTL Auto | DNS only | **Proxied** (target unchanged) |
| The other 15 records (`poc`, `_domainconnect`, Firebase DKIM ×2, `send`, `rsend`, MX ×3, TXT ×6) | — | unchanged; still 17 records |
| Nameservers | anton / roxy.ns.cloudflare.com | unchanged |

- **Resolution now:** `172.67.159.203` and `104.21.89.134` (Cloudflare) from the authoritative servers, 1.1.1.1, 8.8.8.8 and 9.9.9.9.
- **Origin unused:** the CNAME targets still point at Vercel, but no request is forwarded there. The apex is fully answered by the `/*` Worker route; `www` is answered by the redirect rule.

## 5. `www` redirect rule

| Field | Value |
| --- | --- |
| Name | `www to apex (rafiqalmuslim.org)` |
| Filter | `(http.host eq "www.rafiqalmuslim.org")` |
| Target | `concat("https://rafiqalmuslim.org", http.request.uri.path)` |
| Status | 308 |
| Query string | preserved |
| State | Deployed, enabled; 1 of 10 rules |

- **Before saving**, I read the form values back from the page and they matched the table above; Cloudflare reported "validation passed".
- **DNS dialog:** Cloudflare asked whether to "Ignore and deploy rule anyway" or "Create a new proxied DNS record". I chose **Ignore and deploy**; no DNS record was created.

## 6. Real User Monitoring (RUM)

| | Value |
| --- | --- |
| Before | Zone page "not configured"; the beacon (`static.cloudflareinsights.com`, token `2109ce48…`) was injected into HTML on proxied hosts |
| Scope, reconfirmed | `rafiqalmuslim.org` zone only; the only proxied web host was `poc`; the `rafiqapp.me` Web Analytics site is separate and was not touched |
| Action | Speed → Real user monitoring → Disable completely → confirmed ("You can re-enable RUM at any time") |
| After | "RUM is currently disabled for this zone" |
| Effect on `poc` | Beacon gone within about 20 s |
| Effect on production | No beacon; browser-served HTML is **byte-identical** to the build on 4 pages across 3 Workers |

To restore: the same page, **Enable Globally** or **Exclude EU**.

## 7. Always Use HTTPS

| | Value |
| --- | --- |
| Before | Off |
| Scope, reconfirmed | Whole zone, proxied web traffic only. Email, DNS-only records and other zones are not affected. |
| After | On ("last changed a few seconds ago"). Other TLS settings unchanged: TLS 1.3 on, Automatic HTTPS Rewrites on, Opportunistic Encryption on, minimum TLS 1.0. |
| Loop risk | None: no origin is contacted, and there are no other redirect or page rules |

Verified results:

| Request | Result |
| --- | --- |
| `http://poc…/en/?q=1` | 301 → https, query kept, 1 hop |
| `http://rafiqalmuslim.org/en/quran/read/?p=5` | 301 → `https://rafiqalmuslim.org/en/quran/read/?p=5` |
| `http://rafiqalmuslim.org/en` | 2 hops (https, then trailing slash) → 200 |
| `http://www.rafiqalmuslim.org/en/?x=1` | 308 → `https://rafiqalmuslim.org/en/?x=1` (1 hop) |

To restore: SSL/TLS → Edge Certificates → Always Use HTTPS → off.

## 8. Apex cutover verification (`https://rafiqalmuslim.org`)

| Check | Result |
| --- | --- |
| Served by | `server: cloudflare`, edge **DXB**, on every response |
| Every file (70,224 public paths) | **70,224 / 70,224** → 200, md5 identical to the manifest; 0 errors, 0 retries; 99.96% edge cache HIT |
| HSTS `max-age=63072000` | 70,224 / 70,224 |
| `X-Robots-Tag` | 0 |
| MIME / compression / cache | Same as Phase 5 (html, txt, json, xml, js and css with Brotli; images and woff2 uncompressed; `public, max-age=0, must-revalidate`) |
| 32 languages (root, deep page, `$` payload, no-slash 308, missing 404) | **32 / 32** |
| 56-URL list | All from Cloudflare; status and redirect target identical to the validated Phase 5 results (44 identical to Vercel; 12 known differences) |
| Auth hand-off pages `/auth/apple.html` (incl. query), `/auth/email-link.html`, `/auth/huawei.html` | 200 at exact URLs |
| `/privacy.html`, `/privacy`, Google verification file, `robots.txt`, `sitemap.xml`, manifest | 200 |
| RUM beacon | none |
| Browser HTML vs build | identical |

Browser tests (headless Chrome against the live domain):

| Test | Desktop | Phone 390×844 |
| --- | --- | --- |
| Client-side navigation, prefetch, back/forward, language switch across Workers, deep link + refresh, query-string pages, missing URL | pass | pass |
| Requests | 1,295 (501 payloads, 57 data JSON) | 705 |
| Redirects | 0 | 0 |
| 4xx/5xx | 1 (the deliberate missing URL) | 1 |
| Failed requests | 0 | 0 |
| Console errors | **0** | **0** |

Features on the live domain:

| Feature | Result |
| --- | --- |
| Quran reader `?p=1`, `?p=300` | Mushaf page fonts loaded (`qcf1_p1…p302`), page glyphs rendered |
| Hadith reader `?b=bukhari&c=1` (en), `?b=muslim&c=5` (ar), `?b=tirmidhi&c=3` (fr) | Chapter text rendered (12,098–30,174 characters), chapter JSON 200 |
| Hadith search "prayer" | 45 matches |
| Prayer times (location Dubai) | 189 times rendered |
| Quran listen | rendered |
| Login page | email, password and Google button present |
| Profile (signed out) | renders |

The old feature script still prints "FAIL" for the readers because it checks for plain Arabic text and uses an outdated Hadith URL. It printed the same on Vercel in Phase 5. The corrected probes above are the valid result.

**Apex checkpoint: passed.**

## 9. `www` cutover verification

| Request | Result |
| --- | --- |
| `https://www…/` | 308 → `https://rafiqalmuslim.org/` |
| `https://www…/en/quran/read/?p=5` | 308 → same path and query on apex |
| `https://www…/ar/athkar/61/?a=1&b=2` | 308 → same path and query |
| `https://www…/privacy.html`, `/sitemap.xml` | 308 → same path |
| `https://www…/fr/hadith/bukhari/?q=x` | 308 → same path and query |
| `http://www…/en/?x=1` | 308 → `https://rafiqalmuslim.org/en/?x=1` |
| `http://www…/de/` | 1 hop → 200 (no loop) |
| Served by | Cloudflare |
| Apex during and after | 200 from Cloudflare |

**`www` checkpoint: passed.**

## 10. Functionality summary

All 32 languages and all core features listed in sections 8 and 9 passed on desktop and phone.

Not exercised:
- An actual sign-in with credentials (no credentials were entered).
- Audible audio playback.

Please sign in once yourself to confirm.

## 11. SEO

| Check | Result |
| --- | --- |
| `robots.txt` | `Allow: /`, `Sitemap: https://rafiqalmuslim.org/sitemap.xml` |
| Sitemap index | 33 sitemaps, all on `rafiqalmuslim.org`; per-language sitemaps 366 URLs each (en, ar, my sampled) |
| Canonical | Self-referencing on 6 sampled pages spread over all 4 Workers (and on all 11,776 pages, since the bytes are identical) |
| hreflang | 33 per page, `x-default` present |
| JSON-LD | present (2–4 blocks) |
| `og:url` | on `rafiqalmuslim.org` |
| `noindex` anywhere | none (headers or HTML) |
| References to `poc.` or `workers.dev` | none |
| Old domain | `https://rafiqapp.me/en/quran/read/?p=5` → 301 with path and query; `http://www.rafiqapp.me/privacy.html` → 1 hop → 200 on the new domain |

Known differences from Vercel, all unchanged and accepted in Phase 5:
- 307 instead of 308 for no-slash URLs below a language root.
- No `charset` in Content-Type.
- `http://` → https uses 301 instead of 308.

## 12. Worker routing and versions

| Worker | Version | Routes |
| --- | --- | --- |
| `rafiq-site-w1` | `4da5eaae-66ac-4b1a-9c25-c32e23bb606c` | `rafiqalmuslim.org/{ar,en,ur,fa,ru,ms,tr,id,hi,bn}/*` |
| `rafiq-site-w2` | `64f21fae-b50e-40b8-bc67-9cf6b0e1b84f` | `rafiqalmuslim.org/{ha,fr,zh,ps,pa,pnb,uz,uz-Cyrl,so,sw}/*` |
| `rafiq-site-w3` | `68df79fb-a69a-4a67-8d52-fec672dcd617` | `rafiqalmuslim.org/{ku-Arab,ku-Latn,ml,de,es,az-Latn,om,am,kk-Cyrl,ta}/*` |
| `rafiq-site-w4` | `f91ee0c8-5fd1-4422-8336-cdaf73850db6` | `rafiqalmuslim.org/*` |

No Worker was redeployed in Phase B. Correct routing is proven by the full-file check: every file exists in only one Worker and all 70,224 returned the right bytes.

## 13. Performance

From this Mac (UAE network), 10 URLs × 30 interleaved rounds per host, a new connection each time:

| Host | Edge | TLS done, median | TTFB median | TTFB p75 | TTFB p95 | Total median |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `rafiqalmuslim.org` (Cloudflare, live) | DXB | 21 ms | **42 ms** | 45 ms | 109 ms | 46 ms |
| `rafiqapp-me.vercel.app` (same Vercel deployment) | bom1 | 74 ms | **122 ms** | 155 ms | 187 ms | 126 ms |

300/300 responses were 200 on each host. One machine and one ISP only; other networks are not measured.

## 14. Errors, retries, unexpected behaviour

| Item | Handling |
| --- | --- |
| `rm` of the check-mode folder needed a retry | No effect on production |
| One `$(…)` checksum comparison of mine stripped a trailing newline and showed a false mismatch | Re-run with a direct pipe: identical |
| This Mac's DNS cache kept Vercel for about 3.5 min after the apex change (`www`: about 50 s) | Expected; tested with requests pinned to Cloudflare's IP until the cache expired |
| The Chrome automation approval was briefly unavailable at the start | Retried after your "continue" |

No 5xx, no redirect loop, and no failed critical check at any point.

## 15. Rollback

**Not needed.** Readiness was confirmed before the first change, and remains available.

Steps, in Cloudflare → DNS → Records:
1. Edit `rafiqalmuslim.org` → Proxy off (DNS only). Confirm the target is still `<Vercel DNS target, see local backup>`, TTL Auto → Save.
2. Do the same for `www.rafiqalmuslim.org`.
3. Verify `server: Vercel` from several checks. Vercel's project still lists both domains as verified, and its production deployment is READY. Allow for resolver and browser caching; don't assume five minutes.

Optional after a rollback (not required for it to work):
- Turn off the `www` redirect rule.
- Re-enable RUM.
- Turn off Always Use HTTPS.

Keep the Workers for investigation.

## 16. Cloudflare plan and cost

- **Plan:** Free ("Upgrade" still offered).
- **Workers:** 9 of 100.
- **Routes:** 62 of 1,000.
- **Redirect rules:** 1 of 10.
- **Worker requests today:** **0 / 100,000** after the live traffic and the 70,224-file check (static asset requests aren't counted).
- No paid resource or add-on was created. Hosting cost for the website: **$0**.

## 17. Vercel

| Item | State |
| --- | --- |
| Project `rafiqapp-me` | Untouched; domains `rafiqalmuslim.org`, `www.rafiqalmuslim.org` and `rafiqapp-me.vercel.app` still listed and verified |
| Production deployment | READY; `rafiqapp-me.vercel.app/en/` → 200 |
| Plan | Pro, unchanged ($20/month, still needed by `mynutririse-admin` including the Rafiq admin, `mynutririse-website` and `screenshot-designer`) |

## 18. Unrelated DNS and services

- **DNS:** only the two records above changed (the proxy flag); all other 15 records and the nameservers are identical to the backup.
- **Unchanged services:**
  - Email routing
  - Resend
  - Firebase
  - The `rafiqapp.me` zone and its redirect
  - `mpsuae.com`
  - `rafiq-huawei-auth`
  - Test Workers and `poc`

## 19. Remaining risks and follow-ups

1. **Sign in once yourself** (Google, email, and the app hand-off flows) to confirm authentication end to end.
2. **Search Console:** resubmit `https://rafiqalmuslim.org/sitemap.xml` and watch coverage and Core Web Vitals over the next two weeks.
3. **Vercel's certificate for the domain** can't renew while proxied. Rollback stays straightforward for weeks; decide on a final state within that time (keep Vercel as a standby or remove its domain entry).
4. **Growth limit:** 21 new pages per language with the 500-file safety margin (31 at the hard limit). Use `deploy-production.sh` for future updates; it refuses over-limit folders.
5. **Future content updates** go through `deploy-production.sh deploy`. Vercel no longer publishes to the live domain, and Git pushes to `main` no longer change the live site.
6. **Test environment** (`poc` record, 31 test routes, 4 test Workers) is still in place; cleanup needs a separate approval.
7. **Vercel Pro:** NOT SAFE TO CANCEL until the other projects move.
