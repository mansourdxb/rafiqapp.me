// Articles library: the app's reviewed content (scripts/data/50-articles.mjs), one JSON per language.
// Server-only: pages pass the slices a client component needs, so the library never ships whole.
import ar from "@/generated/articles-ar.json";
import en from "@/generated/articles-en.json";
import ur from "@/generated/articles-ur.json";
import fa from "@/generated/articles-fa.json";
import ru from "@/generated/articles-ru.json";
import ms from "@/generated/articles-ms.json";
import tr from "@/generated/articles-tr.json";
import id from "@/generated/articles-id.json";
import hi from "@/generated/articles-hi.json";
import bn from "@/generated/articles-bn.json";
import ha from "@/generated/articles-ha.json";
import fr from "@/generated/articles-fr.json";
import zh from "@/generated/articles-zh.json";
import ps from "@/generated/articles-ps.json";
import pa from "@/generated/articles-pa.json";
import pnb from "@/generated/articles-pnb.json";
import uz from "@/generated/articles-uz.json";
import uzCyrl from "@/generated/articles-uz-Cyrl.json";
import so from "@/generated/articles-so.json";
import sw from "@/generated/articles-sw.json";
import kuArab from "@/generated/articles-ku-Arab.json";
import kuLatn from "@/generated/articles-ku-Latn.json";
import ml from "@/generated/articles-ml.json";
import de from "@/generated/articles-de.json";
import es from "@/generated/articles-es.json";
import azLatn from "@/generated/articles-az-Latn.json";
import om from "@/generated/articles-om.json";
import am from "@/generated/articles-am.json";
import kkCyrl from "@/generated/articles-kk-Cyrl.json";
import ta from "@/generated/articles-ta.json";
import gu from "@/generated/articles-gu.json";
import my from "@/generated/articles-my.json";
import articles_bs from "@/generated/articles-bs.json";
import articles_sq from "@/generated/articles-sq.json";
import articles_pt from "@/generated/articles-pt.json";
import articles_yo from "@/generated/articles-yo.json";
import articles_tg from "@/generated/articles-tg.json";
import articles_ky from "@/generated/articles-ky.json";
import articles_tl from "@/generated/articles-tl.json";
import articles_ug from "@/generated/articles-ug.json";
import articles_th from "@/generated/articles-th.json";
import articles_nl from "@/generated/articles-nl.json";
import articles_ff from "@/generated/articles-ff.json";
import articles_bm from "@/generated/articles-bm.json";
import articles_mos from "@/generated/articles-mos.json";
import articles_aa from "@/generated/articles-aa.json";
import articles_rw from "@/generated/articles-rw.json";
import articles_rn from "@/generated/articles-rn.json";
import articles_ak from "@/generated/articles-ak.json";
import articles_ln from "@/generated/articles-ln.json";
import articles_as from "@/generated/articles-as.json";
import articles_te from "@/generated/articles-te.json";
import articles_kn from "@/generated/articles-kn.json";
import articles_si from "@/generated/articles-si.json";
import articles_mdh from "@/generated/articles-mdh.json";
import articles_ceb from "@/generated/articles-ceb.json";
import articles_km from "@/generated/articles-km.json";
import articles_vi from "@/generated/articles-vi.json";
import articles_ja from "@/generated/articles-ja.json";
import articles_sv from "@/generated/articles-sv.json";
import articles_ro from "@/generated/articles-ro.json";
import articles_sr from "@/generated/articles-sr.json";
import articles_hr from "@/generated/articles-hr.json";
import articles_mk from "@/generated/articles-mk.json";
import articles_lt from "@/generated/articles-lt.json";
import articles_ka from "@/generated/articles-ka.json";
import { localePath, type Locale } from "@/i18n/config";
import { articles as msgs, type CategoryId } from "@/i18n/messages/articles";

/** Body blocks: p = paragraph, h = numbered step heading, ar = Arabic recitation (verbatim), mean = meaning, src = source. */
export type Block =
  | { k: "p"; v: string }
  | { k: "h"; v: string; n: number }
  | { k: "ar"; v: string; l?: string; n?: number }
  | { k: "mean"; v: string }
  | { k: "src"; v: string };

/** c = category, s = slug, t = title, k = kicker, x = excerpt, m = minutes to read, b = body. */
export type Article = { c: CategoryId; s: string; t: string; k?: string; x: string; m: number; b: Block[] };
type Library = { categories: { id: CategoryId; name?: string; n: number }[]; articles: Article[] };

const DATA = { ar, en, ur, fa, ru, ms, tr, id, hi, bn, ha, fr, zh, ps, pa, pnb, uz, "uz-Cyrl": uzCyrl, so, sw, "ku-Arab": kuArab, "ku-Latn": kuLatn, ml, de, es, "az-Latn": azLatn, om, am, "kk-Cyrl": kkCyrl, ta, gu, my, bs: articles_bs, sq: articles_sq, pt: articles_pt, yo: articles_yo, tg: articles_tg, ky: articles_ky, tl: articles_tl, ug: articles_ug, th: articles_th, nl: articles_nl, ff: articles_ff, bm: articles_bm, mos: articles_mos, aa: articles_aa, rw: articles_rw, rn: articles_rn, ak: articles_ak, ln: articles_ln, as: articles_as, te: articles_te, kn: articles_kn, si: articles_si, mdh: articles_mdh, ceb: articles_ceb, km: articles_km, vi: articles_vi, ja: articles_ja, sv: articles_sv, ro: articles_ro, sr: articles_sr, hr: articles_hr, mk: articles_mk, lt: articles_lt, ka: articles_ka } as unknown as Record<Locale, Library>;

export const CATEGORY_IDS: CategoryId[] = ["seerah", "prophets", "fiqh", "hajj", "prayer", "duas", "ruqyah", "tajweed"];
export const isCategory = (v: string): v is CategoryId => (CATEGORY_IDS as string[]).includes(v);

export const allArticles = (lang: Locale) => DATA[lang].articles;
export const categoryArticles = (lang: Locale, cat: CategoryId) => DATA[lang].articles.filter((a) => a.c === cat);
export const getArticle = (lang: Locale, cat: string, slug: string) => DATA[lang].articles.find((a) => a.c === cat && a.s === slug);
export const categoryCount = (lang: Locale, cat: CategoryId) => DATA[lang].categories.find((c) => c.id === cat)?.n ?? 0;

/** Category name: the app's own wording where the app has one, else the site's. */
export function categoryName(lang: Locale, cat: CategoryId) {
  const fromApp = DATA[lang].categories.find((c) => c.id === cat)?.name;
  return fromApp ?? (cat === "fiqh" || cat === "duas" ? msgs[lang].cat[cat] : cat);
}

export const articlesPath = (lang: Locale) => localePath(lang, "/articles/");
export const categoryPath = (lang: Locale, cat: CategoryId) => localePath(lang, `/articles/${cat}/`);
export const articlePath = (lang: Locale, a: Pick<Article, "c" | "s">) => localePath(lang, `/articles/${a.c}/${a.s}/`);

export type ArticleCardData = {
  title: string;
  excerpt: string;
  href: string;
  category: CategoryId;
  categoryName: string;
  minutes?: number;
  id?: string;
};

export function toCard(lang: Locale, a: Article): ArticleCardData {
  return { title: a.t, excerpt: a.x, href: articlePath(lang, a), category: a.c, categoryName: categoryName(lang, a.c), minutes: a.m, id: `${a.c}/${a.s}` };
}

// A varied pick: one article per category in turn, starting from each category's newest-looking end.
const RECENT_ORDER: [CategoryId, number][] = [
  ["seerah", 7],
  ["duas", 1],
  ["tajweed", 2],
  ["prophets", 10],
  ["prayer", 0],
  ["ruqyah", 4],
  ["fiqh", 1],
  ["hajj", 1],
  ["seerah", 12],
  ["prophets", 13],
  ["duas", 7],
  ["tajweed", 9],
];

/** Cards for the home page / "Recent articles": a varied set across categories. */
export function latestArticles(lang: Locale, n: number): ArticleCardData[] {
  const out: ArticleCardData[] = [];
  for (const [cat, i] of RECENT_ORDER) {
    const a = categoryArticles(lang, cat)[i];
    if (a) out.push(toCard(lang, a));
    if (out.length >= n) break;
  }
  return out;
}

// "Most read": a curated order (the site has no view counts and shows none).
const MOST_READ: [CategoryId, string][] = [
  ["prayer", "prayer-salah"],
  ["ruqyah", "ayat-al-kursi"],
  ["hajj", "umrah"],
  ["duas", "the-istikharah-dua"],
  ["prophets", "yusuf-joseph"],
  ["seerah", "the-migration-to-medina"],
];

export function mostRead(lang: Locale, n = MOST_READ.length): ArticleCardData[] {
  return MOST_READ.map(([c, s]) => getArticle(lang, c, s))
    .filter((a): a is Article => !!a)
    .slice(0, n)
    .map((a) => toCard(lang, a));
}

/** Neighbours in the same category (next ones first, wrapping), then other categories. */
export function relatedArticles(lang: Locale, a: Article, n = 3): ArticleCardData[] {
  const same = categoryArticles(lang, a.c);
  const i = same.findIndex((x) => x.s === a.s);
  const rotated = [...same.slice(i + 1), ...same.slice(0, i)];
  const picks = rotated.slice(0, n);
  if (picks.length < n) picks.push(...mostRead(lang).map((c) => getArticle(lang, c.category, c.id!.split("/")[1])!).filter((x) => x.s !== a.s && x.c !== a.c).slice(0, n - picks.length));
  return picks.map((x) => toCard(lang, x));
}

/** Previous / next article in the category, for in-series reading (seerah chapters, steps…). */
export function siblings(lang: Locale, a: Article) {
  const same = categoryArticles(lang, a.c);
  const i = same.findIndex((x) => x.s === a.s);
  return { prev: i > 0 ? same[i - 1] : undefined, next: i < same.length - 1 ? same[i + 1] : undefined };
}

/** Title index for the client-side search box (small: title + href + category). */
export function searchIndex(lang: Locale) {
  return allArticles(lang).map((a) => ({ t: a.t, h: articlePath(lang, a), c: categoryName(lang, a.c) }));
}
