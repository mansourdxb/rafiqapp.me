// Server-only loaders for the generated adhkar / tasbeeh / names data (scripts/data/30-athkar.mjs).
// Pages pick what they need and pass it down as props, so client bundles never include these files.
import type { Locale } from "@/i18n/config";
import index from "@/generated/athkar-index.json";
import tasbeehData from "@/generated/tasbeeh.json";
import namesData from "@/generated/names.json";
import { NAME_TEXT } from "@/i18n/names";

export type Dhikr = {
  /** Arabic text */
  ar: string;
  /** times to repeat */
  c: number;
  /** translation (non-Arabic languages) */
  tr?: string;
  /** virtue (fadl), in the page language when the app has it */
  s?: string;
  /** reference */
  r?: string;
  /** audio file name in the assets repo (azkar/audio/<a>.mp3) */
  a?: string;
};
export type AthkarCategory = { id: number; a?: string; items: Dhikr[] };
export type CategoryEntry = { id: number; t: Record<Locale, string>; n: number };

export const CATEGORIES = index as CategoryEntry[];

/** The big cards on top of /athkar/ (ids in the app's adhkar.json). */
export const FEATURED = [
  { id: 1, key: "morning", img: "azcard_morning.png", bg: "#FFF9E5", fg: "#B7772A" },
  { id: 133, key: "evening", img: "azcard_evening.png", bg: "#EFF6FE", fg: "#4F5FE0" },
  { id: 27, key: "afterPrayer", img: "azcard_after.png", bg: "#EFF6FE", fg: "#15294D" },
  { id: 2, key: "sleep", img: "azcard_sleep.png", bg: "#F1F2F7", fg: "#15294D" },
  { id: 3, key: "wake", img: "azcard_morning.png", bg: "#FFF4E8", fg: "#C2601A" },
] as const;

const LOADERS: Record<Locale, () => Promise<{ default: unknown }>> = {
  ar: () => import("@/generated/athkar-ar.json"),
  en: () => import("@/generated/athkar-en.json"),
  ur: () => import("@/generated/athkar-ur.json"),
  fa: () => import("@/generated/athkar-fa.json"),
  ru: () => import("@/generated/athkar-ru.json"),
  ms: () => import("@/generated/athkar-ms.json"),
  tr: () => import("@/generated/athkar-tr.json"),
  id: () => import("@/generated/athkar-id.json"),
  hi: () => import("@/generated/athkar-hi.json"),
  bn: () => import("@/generated/athkar-bn.json"),
  ha: () => import("@/generated/athkar-ha.json"),
  fr: () => import("@/generated/athkar-fr.json"),
  zh: () => import("@/generated/athkar-zh.json"),
  ps: () => import("@/generated/athkar-ps.json"),
  pa: () => import("@/generated/athkar-pa.json"),
  pnb: () => import("@/generated/athkar-pnb.json"),
  uz: () => import("@/generated/athkar-uz.json"),
  "uz-Cyrl": () => import("@/generated/athkar-uz-Cyrl.json"),
  so: () => import("@/generated/athkar-so.json"),
  sw: () => import("@/generated/athkar-sw.json"),
  "ku-Arab": () => import("@/generated/athkar-ku-Arab.json"),
  "ku-Latn": () => import("@/generated/athkar-ku-Latn.json"),
  ml: () => import("@/generated/athkar-ml.json"),
  de: () => import("@/generated/athkar-de.json"),
  es: () => import("@/generated/athkar-es.json"),
  "az-Latn": () => import("@/generated/athkar-az-Latn.json"),
  om: () => import("@/generated/athkar-om.json"),
  am: () => import("@/generated/athkar-am.json"),
  "kk-Cyrl": () => import("@/generated/athkar-kk-Cyrl.json"),
  ta: () => import("@/generated/athkar-ta.json"),
  gu: () => import("@/generated/athkar-gu.json"),
  my: () => import("@/generated/athkar-my.json"),
  bs: () => import("@/generated/athkar-bs.json"),
  sq: () => import("@/generated/athkar-sq.json"),
  pt: () => import("@/generated/athkar-pt.json"),
  yo: () => import("@/generated/athkar-yo.json"),
  tg: () => import("@/generated/athkar-tg.json"),
  ky: () => import("@/generated/athkar-ky.json"),
  tl: () => import("@/generated/athkar-tl.json"),
  ug: () => import("@/generated/athkar-ug.json"),
  th: () => import("@/generated/athkar-th.json"),
  nl: () => import("@/generated/athkar-nl.json"),
  ff: () => import("@/generated/athkar-ff.json"),
  bm: () => import("@/generated/athkar-bm.json"),
  mos: () => import("@/generated/athkar-mos.json"),
  aa: () => import("@/generated/athkar-aa.json"),
  rw: () => import("@/generated/athkar-rw.json"),
  rn: () => import("@/generated/athkar-rn.json"),
  ak: () => import("@/generated/athkar-ak.json"),
  ln: () => import("@/generated/athkar-ln.json"),
  as: () => import("@/generated/athkar-as.json"),
  te: () => import("@/generated/athkar-te.json"),
  kn: () => import("@/generated/athkar-kn.json"),
  si: () => import("@/generated/athkar-si.json"),
  mdh: () => import("@/generated/athkar-mdh.json"),
  ceb: () => import("@/generated/athkar-ceb.json"),
  km: () => import("@/generated/athkar-km.json"),
  vi: () => import("@/generated/athkar-vi.json"),
  ja: () => import("@/generated/athkar-ja.json"),
  sv: () => import("@/generated/athkar-sv.json"),
  ro: () => import("@/generated/athkar-ro.json"),
  sr: () => import("@/generated/athkar-sr.json"),
  hr: () => import("@/generated/athkar-hr.json"),
  mk: () => import("@/generated/athkar-mk.json"),
  lt: () => import("@/generated/athkar-lt.json"),
  ka: () => import("@/generated/athkar-ka.json"),
};

export async function loadCategory(lang: Locale, id: number) {
  const all = (await LOADERS[lang]()).default as AthkarCategory[];
  return all.find((c) => c.id === id);
}

export const categoryTitle = (lang: Locale, id: number) => CATEGORIES.find((c) => c.id === id)?.t[lang] ?? "";

export type TasbeehPreset = {
  id: string;
  target: number;
  translit: string;
  name: Record<Locale, string>;
  text: Record<Locale, string>;
  fadl: Partial<Record<Locale, string>>;
};
export const TASBEEH = tasbeehData as TasbeehPreset[];

export type AllahName = {
  n: number;
  ar: string;
  tl: string;
  /** Qur'an references, "s:a" */
  q: string[];
  m: { ar: string; en: string };
  d: { ar: string; en: string };
};
export const NAMES = namesData as AllahName[];

/** Meaning / explanation in the page language (src/i18n/names); a name with no translation shows the English. */
export const nameText = (lang: Locale, n: AllahName) => {
  if (lang === "ar") return { meaning: n.m.ar, desc: n.d.ar, english: false };
  const t = NAME_TEXT[lang]?.[n.n];
  return { meaning: t?.m ?? n.m.en, desc: t?.d ?? n.d.en, english: lang !== "en" && !t };
};
