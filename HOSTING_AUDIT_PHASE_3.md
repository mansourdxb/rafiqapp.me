# Rafiq Al Muslim — Hosting Audit Phase 3: Cloudflare Four-Worker Proof of Concept

Date: 2026-11-20.

## Verdict: CONDITIONAL PASS

The existing `out/` build, split across four asset-only Workers, served every file correctly and behaved like the live site in the browser. **That was proven on a local emulation, not on Cloudflare.** Nothing was deployed. Two things can only be proven on Cloudflare itself and are still open:

1. Cloudflare zone routes dispatching URL prefixes to four asset-only Workers on the Free plan.
2. Cloudflare accepting the uploads (18,401 files per Worker, file names containing `$`).

Do not migrate production until both pass on a test hostname.

## What was and was not done

| | |
| --- | --- |
| Deployed to Cloudflare | **No** |
| DNS, nameservers, Vercel, production domain | Untouched |
| Application source, `out/`, Git branches | Untouched. No commit. Only this report was added to the repo. |
| Prototype location | `~/Dev/rafiq-cf-poc/` (outside the repo). The build was copied there as APFS clones. |
| Installed | Wrangler 4.165.0, into the prototype folder only |
| Live site | Read only: 56 `curl` requests and one headless-browser session, as the baseline |

**How the local test works.** Miniflare (shipped with Wrangler) runs `workerd` and Cloudflare's own asset-serving code, one instance per Worker. A small proxy I wrote on port 8790 stands in for Cloudflare zone routes: `/<locale>/…` goes to the Worker that owns the locale, everything else to Worker 4. So asset serving, redirects, `_redirects` and 404 handling are Cloudflare's code; **route dispatch is my imitation of it.**

**Cloudflare authentication.** Already available: Wrangler is logged in by OAuth with `workers (write)` and `workers_scripts (write)`. That is enough for `workers.dev` deployments. The token lacks `workers_routes:write` and `zone:read`, so the route step needs a fresh `wrangler login`.

**Tooling problem on this machine.** `wrangler dev` crashes on Node 26 (`spawn EBADF`), which is why I used Miniflare directly. `wrangler whoami` and `wrangler deploy --dry-run` work. A real `wrangler deploy` is untested.

## 1. `assets.base_path` does not solve this

I read the official page and the 2026-11-11 changelog, and confirmed the option exists in Wrangler 4.165.0.

- It mounts **one** asset directory under **one** URL prefix: "Set `assets.base_path` to serve static assets from a URL subpath. The files remain at the root of `assets.directory`."
- It is a single string, and "You can only configure one collection of assets per Worker."

A Worker holding ten locales needs ten prefixes, so `base_path` cannot be used for a four-Worker split. It would only fit one Worker per locale (33 Workers). The four-Worker design therefore uses the older approach: real `ar/`, `en/` … folders in each Worker's directory, no `base_path`, and zone routes per prefix.

The same page does confirm the principle the design relies on: "Your Worker's routes must include the base path." Its only example has a script (`main`); the docs never show an asset-only Worker on a path route. They do say `main` is optional for assets-only Workers and that Workers support "non-root routes". That is indirect support, not proof.

## 2. Architecture

```
                         rafiqalmuslim.org  (Cloudflare zone, proxied)
                                        |
                              zone route matching
                         (most specific pattern wins)
        ________________________________|_________________________________
       |                    |                     |                       |
 /ar/* /en/* /ur/*    /ha/* /fr/* /zh/*     /ku-Arab/* /ku-Latn/*      /*  (catch-all)
 /fa/* /ru/* /ms/*    /ps/* /pa/* /pnb/*    /ml/* /de/* /es/*          /gu/*  /my/*
 /tr/* /id/* /hi/*    /uz/* /uz-Cyrl/*      /az-Latn/* /om/* /am/*
 /bn/*                /so/* /sw/*           /kk-Cyrl/* /ta/*
       |                    |                     |                       |
   Worker 1             Worker 2              Worker 3                Worker 4
   10 locales           10 locales            10 locales              2 locales + everything shared:
   + 404.html           + 404.html            + 404.html              /  /_next/  /data/  /images/
                                                                      /screens/ /devices/ /flags/ /fonts/
                                                                      /auth/ sitemaps robots.txt privacy.html
```

All four are asset-only Workers (no script), so nothing runs per request. In the local test a marker script was attached to each Worker to detect any invocation; it was never invoked.

## 3. Exact URL-to-Worker mapping

| Worker | URL prefixes (routes) | Folders in its asset directory |
| --- | --- | --- |
| 1 | `/ar/*` `/en/*` `/ur/*` `/fa/*` `/ru/*` `/ms/*` `/tr/*` `/id/*` `/hi/*` `/bn/*` | those 10 locale folders, `404.html` |
| 2 | `/ha/*` `/fr/*` `/zh/*` `/ps/*` `/pa/*` `/pnb/*` `/uz/*` `/uz-Cyrl/*` `/so/*` `/sw/*` | those 10 locale folders, `404.html` |
| 3 | `/ku-Arab/*` `/ku-Latn/*` `/ml/*` `/de/*` `/es/*` `/az-Latn/*` `/om/*` `/am/*` `/kk-Cyrl/*` `/ta/*` | those 10 locale folders, `404.html` |
| 4 | `/*` (everything not matched above), including `/gu/*` and `/my/*` | `gu/`, `my/`, `_next/`, `data/`, `images/`, `screens/`, `devices/`, `flags/`, `fonts/`, `auth/`, `App/`, `404/`, `_not-found/`, and all 47 root files |

32 routes in total (30 locale routes plus the catch-all; `gu` and `my` need none). The documented limit is 1,000 routes per zone.

**Coverage check.** I compared the prototype folders with `out/` file by file:

- Missing files: 0.
- Paths present in more than one Worker: only `404.html` (deliberate, see below).
- Excluded on purpose: `.DS_Store` (not copied), `CNAME` and `.nojekyll` (GitHub Pages leftovers, listed in `.assetsignore`).
- Added: the three `/auth/*.html` pages from `public/auth/`, because the local build predates them and production has them.

## 4. File count and storage per Worker

| Worker | Uploaded files | Size (MiB) | Largest file | Headroom to 20,000 |
| --- | ---: | ---: | --- | ---: |
| 1 | 18,401 | 576.8 | 0.28 MiB | 1,599 |
| 2 | 18,401 | 572.3 | 0.28 MiB | 1,599 |
| 3 | 18,401 | 588.5 | 0.30 MiB | 1,599 |
| 4 | 15,024 | 315.2 | 4.80 MiB | 4,976 |
| **Total** | **70,227** | **2,052.8** | | |

- No file is near the 25 MiB limit.
- Wrangler counts files only. Its dry run prints "Read 22082 files" for Worker 1, but I checked the source: that figure includes directories, and the upload manifest skips them.
- `_redirects` and `.assetsignore` are not uploaded as assets.
- The 20,000 limit is enforced by Cloudflare at upload, so it is only truly tested by a real deploy.

## 5. Shared asset handling

Every shared resource lives once, in Worker 4, and is reached through the catch-all route. Pages served by Workers 1 to 3 reference them by absolute URL (`/_next/…`, `/data/…`), so the browser fetches them from Worker 4 on the same hostname.

| Resource | Where | Notes |
| --- | --- | --- |
| `/_next/` (JS, CSS, fonts) | Worker 4 | 105 files |
| `/data/` (Quran, hadith, athkar JSON) | Worker 4 | 10,734 files |
| Images, screens, devices, flags, fonts | Worker 4 | 452 files |
| Sitemaps (34 XML), `robots.txt`, manifest, root files | Worker 4 | |
| RSC / TXT payloads | With their page, in the locale's Worker | All 47,107 kept. Nothing removed, prefetch untouched. |
| `404.html` | **Duplicated into Workers 1, 2 and 3** | A Worker can only serve a 404 page from its own files |

Three things simple folder-splitting does **not** handle, each fixed with a `_redirects` file and tested:

1. **`/en` without a trailing slash returned 404.** The route `/en/*` does not match `/en`, so the request lands on Worker 4, which has no `en` folder. Fix: Worker 4 carries `/en /en/ 308` for all 32 locales. Query strings are preserved (`/en?x=1` → `/en/?x=1`).
2. **Every Next.js segment file with `$` in its name got a 307 first.** Cloudflare's asset code redirects `__next.$d$lang.txt` to `__next.%24d%24lang.txt` before serving it. That affects 23,552 files and two of the three prefetch requests per link. Fix: 24 proxy rules per Worker (one per distinct file name) serve the file directly with 200. After the fix the browser test saw 0 redirects.
3. **`.html` URLs were redirected to extensionless ones** (`/privacy.html` → 307 → `/privacy`). The privacy URL is registered with the app stores and the auth pages read their own path. Fix: five proxy rules keep `/privacy.html`, the three `/auth/*.html` pages and the Google verification file at 200 on their exact URLs.

Rule counts: 24 dynamic per Worker; Worker 4 also has 37 static. Limits are 100 dynamic and 2,000 static.

## 6. Growth capacity

A new page published in all languages adds 5 files per locale (HTML plus four payloads): 160 files site-wide, as Phase 2 said. The load is uneven:

| Worker | Locales | Files added per new page | Headroom | New pages until full |
| --- | ---: | ---: | ---: | ---: |
| 1 | 10 | 50 | 1,599 | **31** |
| 2 | 10 | 50 | 1,599 | **31** |
| 3 | 10 | 50 | 1,599 | **31** |
| 4 | 2 | 10 | 4,976 | 497 |

**The site can grow by 31 pages (8.4% of today's 368 per language) before Workers 1 to 3 hit the limit.** Worker 4's spare room cannot help them.

- No other four-Worker arrangement does better: with the 11,350 shared files, three Workers must still carry ten locales each.
- Shared-data growth lands only on Worker 4: room for 4,976 more files, for example eight more Quran translation folders of 604 files.
- A 33rd language (1,840 files) fits only in Worker 4, twice.
- **Five Workers** (eight locales each, shared files alone in the fifth) would give 5,279 headroom per locale Worker, about 131 new pages. The Free plan allows 100 Workers per account. If the site is expected to grow, five is the better number.

## 7. Routing compatibility

56 URLs requested from the live site and from the local prototype. 44 are identical in status and redirect target. The rest:

| URL | Vercel today | Cloudflare (local) | Assessment |
| --- | --- | --- | --- |
| `/en`, `/ar`, … (locale root, no slash) | 308 → `/en/` | 308 → `/en/` | Same, after the `_redirects` fix |
| `/en/quran`, deeper paths without slash | 308 → with slash | **307** → with slash | Different status code |
| `/en/quran/read?p=5` | 308 → `/en/quran/read/?p=5` | **307**, same target | Query string preserved |
| `/index.html`, `/en/index.html` | 308 → folder URL | **307** → folder URL | Different status code |
| `/App` | 308 → `/App/` | **307** → `/App/` | Different status code |
| `/privacy` | 308 → `/privacy/` → 200 | 200 directly | Fewer hops |
| `/privacy/` | 200 | 307 → `/privacy` → 200 | Still resolves |
| `/privacy.html`, `/auth/*.html` | 200 | 200 | Same, after the fix |
| `/nope` | 308 → `/nope/` → 404 | 404 directly | Fewer hops |
| `/404.html` | 200 | 307 → `/404` | Irrelevant |
| JS content type | `application/javascript` | `text/javascript` | Both valid |
| One CSS file | 404 | 200 | Not a host difference: production runs a newer build with different file hashes |

Also confirmed locally:

- Trailing-slash URLs, query parameters, JS, CSS, fonts, images, JSON, TXT payloads, sitemaps and `robots.txt` all return 200 with the right content type.
- Missing URLs return a real **404** with the site's 404 page, byte-identical from every Worker.
- No redirect loops.
- `Cache-Control: public, max-age=0, must-revalidate`, the same value Vercel sends.
- `POST` to an auth page returns 405, the same as on Vercel.

**Full-site check.** Every one of the 70,221 files of the original build was requested through the router by its public URL: 70,221 returned 200, with no redirect, bytes identical to the source file, from the expected Worker. 0 failures.

## 8. Browser testing results

Headless Chrome, same script against the local prototype and the live Vercel site. Prefetching on, no payload files removed.

| Step | Local four Workers | Live Vercel |
| --- | --- | --- |
| Direct load `/en/` | OK | OK |
| Client-side navigation: athkar, athkar/61, Quran, Quran reader `?p=1`, Quran listen, hadith, hadith/bukhari, articles, an article, names, names/7 | All stayed in the same document | Same |
| Back and forward | OK | OK |
| Language switch from the menu: en → ar → fr → gu → en (crosses Workers 1, 2 and 4) | Client-side, correct `lang` and direction | Same |
| Direct deep link, then refresh | OK | OK |
| `/ur/quran/read/?p=5`, `/en/hadith/read/?book=bukhari` | OK, data JSON loaded | OK |
| Missing URL | 404 page | 404 page |
| CSS applied, fonts loaded | Yes (29 font faces) | Yes (29) |
| Redirects seen by the browser | **0** | 0 |
| 4xx / 5xx | 1 (the deliberate missing URL) | 1 |
| Console errors or exceptions | **0** | 0 |
| Requests in the session | 1,244, of which 500 TXT payloads | 1,132, of which 399 |

The request totals differ because prefetch timing varies between runs, not because anything failed. The same script on a 390 x 844 phone viewport also passed locally with 0 redirects and 0 errors.

Not covered: the audio player continuing across navigation, login and profile flows, prayer times, qibla, and hadith search results.

## 9. SEO testing results

Because every served HTML file is byte-identical to the build (section 7), the tags cannot differ from what the build contains. I still checked the build and compared with production.

All 11,776 language pages:

| Check | Result |
| --- | --- |
| Canonical equals the page's own `https://rafiqalmuslim.org/…/` URL | 11,776 of 11,776 |
| hreflang links | 33 on every page (32 languages plus `x-default`), all absolute with trailing slash |
| Title, meta description, `html lang` | Present on all |
| Open Graph title, image, URL; Twitter card | Present on all |
| JSON-LD | 2 blocks on 8,480 pages, 4 blocks on 3,296 pages |
| `noindex` | 64 pages (login and profile), as intended |

- **Against production:** on six sample pages in six languages spread across all four Workers, the title, canonical, hreflang set, description, Open Graph tags and JSON-LD were identical between the live site and the prototype.
- **Sitemaps and robots.txt:** `sitemap.xml`, the per-language sitemaps and `robots.txt` return 200 with the same content type as production.
- **Status codes:** real 404s confirmed. Locale-root redirects are 308.

**The one SEO difference: 307 instead of 308.** Cloudflare's asset server answers `/en/quran` (no slash) and `/en/index.html` with a temporary 307 where Vercel sends a permanent 308. I could not change this: there are 11,776 page folders, far over the 2,000 static-rule limit, and a wildcard rule would also catch the payload files.

- Impact is limited to links that omit the trailing slash. Every internal link, canonical tag, hreflang link and sitemap entry already uses the slash form.
- Search engines treat a 307 as temporary, so an external link to a no-slash URL may pass its signal more slowly. The canonical tag on the target page still points to the right URL.

## 10. Differences compared with Vercel

| Area | Vercel | Cloudflare four Workers |
| --- | --- | --- |
| Deploy | One atomic deployment on Git push | Four separate uploads; not atomic |
| Pull-request previews | Automatic | None |
| No-slash and `index.html` redirects | 308 | 307 (locale roots are 308) |
| `$` in file names | Served directly | Needs the 24 proxy rules per Worker |
| `.html` URLs | Served directly | Needs proxy rules to avoid a redirect |
| Redirect config | `vercel.json` | A `_redirects` file per Worker |
| `www` → apex | Vercel domain setting | Needs a Cloudflare redirect rule |
| Request limits | Plan quota | Static asset requests "free and unlimited" per Cloudflare's docs |
| Compression | Brotli observed | Not measurable locally |

## 11. Known limitations and open risks

**Not proven (needs real Cloudflare):**

1. **Route dispatch to asset-only Workers.** The core assumption. Supported indirectly by the docs, never shown explicitly.
2. **Upload acceptance:** 18,401 files per Worker on Free, and `$` in file names.
3. **`_redirects` as parsed by Wrangler at deploy.** I tested with Miniflare's parser from the same package; it should match.
4. **Billing.** The docs say asset requests are free and only script invocations are billed. They do not say this explicitly for requests arriving by a zone route, or for 404s and `_redirects` responses from an asset-only Worker. The Free plan limit is 100,000 script requests per day.
5. **Compression and real cache behaviour.**
6. **Real `wrangler deploy` on this machine,** given the Node 26 crash in `wrangler dev`.

**Known and accepted if you proceed:**

7. **Growth ceiling of 31 new pages** with four Workers (section 6).
8. **Non-atomic deploys.** While four uploads are in progress, a page from one Worker can reference JS from a build that Worker 4 no longer has, or does not have yet. Uploading Worker 4 first and keeping the previous build's `/_next/` files for one cycle would avoid this; it is not built or tested.
9. **307 instead of 308** on no-slash URLs below the locale root.
10. **Cloudflare route known issue:** the docs warn that a trailing `/*` "may not act as expected" when two patterns differ only by `/*` versus `*`. The design uses only `/x/*` patterns plus one catch-all and never mixes the two forms, but this must be watched in the real test.
11. **A workaround of a plan limit.** Not forbidden by Cloudflare's terms, but free services can be withdrawn at their discretion.
12. **Search Console file verification** stays at 200 on its exact URL; untested with Google itself.

## 12. Expected monthly cost

Rate: 1 USD = 3.6725 AED.

| Option | USD/month | AED/month |
| --- | ---: | ---: |
| Vercel Pro (today) | 20.00 | 73.45 |
| Four Workers on Cloudflare Free, if the open items pass | 0 | 0 |
| Fallback: one Worker on Workers Paid (100,000 files, no split) | 5.00 | 18.36 |

The Workers Paid fallback would remove the split, the 404 duplication, the growth ceiling and the non-atomic deploy. The `$` and `.html` rules would still be needed.

## 13. Plan from here

Each step needs your explicit approval. Nothing below has been run.

**Step A — `workers.dev` test (no DNS, no zone, no production domain).**
Script prepared: `rafiq-cf-poc/deploy-workers-dev.sh`. It publishes the four Workers to temporary `*.workers.dev` addresses with a `noindex` header on every response.
- Proves: upload acceptance, the 20,000 limit, `$` file names, real `_redirects` parsing, content types, compression, 404 status.
- Does **not** prove route dispatch: each Worker gets its own hostname there, so pages on Workers 1 to 3 cannot reach `/_next/` on Worker 4 and will render unstyled. Worker 4 (with `gu` and `my`) will work fully.
- The copies are publicly reachable until deleted (`wrangler delete`).

**Step B — route test on a test hostname.**
Route dispatch needs a hostname on a Cloudflare zone. You ruled out the production domain and DNS changes, so I need a decision: either a spare domain, or permission to add one new proxied record such as `poc.rafiqapp.me` (an added record; no existing record changes). It also needs `wrangler login` again for the route scope. Templates: `wrangler.wN.routes.example.jsonc`.
- Pass criteria: the 70,221-file check, the 56-URL table and the browser script all pass against the test hostname, and Cloudflare's analytics show no Worker invocations.

**Step C — production cutover (only if A and B pass).**
1. Create the production routes while the DNS record is still unproxied and pointing at Vercel. Routes have no effect until the record is proxied.
2. Add the `www` → apex redirect rule.
3. Switch the apex record to proxied. The site is now served by the Workers.
4. Re-run the checks on the live domain. Confirm the `rafiqapp.me` 301 still works.
5. Watch Search Console and Cloudflare analytics for two weeks.
6. Only then consider Vercel Pro, after checking the admin site does not depend on it.

**Rollback.** Set the apex and `www` records back to the Vercel values, DNS only. The Vercel project stays deployed and untouched throughout, so rollback is one DNS edit and takes effect within the record's TTL.

## Recommendation

- Do not migrate production yet.
- Approve Step A if you want to continue; it is isolated and removable.
- Decide the hostname for Step B. It is the test that settles the verdict.
- If the content will grow by more than about 30 pages per language, plan for five Workers, or take Workers Paid at $5 (18.36 AED) and skip the split.
