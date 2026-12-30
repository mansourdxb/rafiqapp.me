"use client";
// Browser-side Qur'an helpers: page/tafsir files, last-read page, translations, ayah audio.
import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import type { PageData } from "./data";

const cache = new Map<string, Promise<unknown>>();
function getJson<T>(url: string): Promise<T> {
  let p = cache.get(url) as Promise<T> | undefined;
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<T>;
    });
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p;
}

export const fetchPage = (p: number) => getJson<PageData>(`/data/quran/pages/${p}.json`);
/** Arabic tafsir of a page's ayahs: key → [المختصر, الجلالين, السعدي] (bundled in the app). */
export const fetchTafsir = (p: number) => getJson<Record<string, [string, string, string]>>(`/data/quran/tafsir/${p}.json`);

// ── last read ──
const LAST_KEY = "quran:lastRead";
export type LastRead = { page: number; at: number };
export function saveLastRead(page: number) {
  writePref(LAST_KEY, JSON.stringify({ page, at: Date.now() }));
}
/** Last page read (null on the server / never read). */
export function useLastRead(): LastRead | null {
  const raw = usePref(LAST_KEY);
  try {
    const v = JSON.parse(raw ?? "null");
    return v && typeof v.page === "number" && v.page >= 1 && v.page <= 604 ? v : null;
  } catch {
    return null;
  }
}

// ── translations: the app's quran.com translation per language (client/utils/translationBookCache.ts);
// English is Saheeh International, bundled in the app (and in public/data/quran/en). Punjabi (Gurmukhi) is
// Arif Haleem from QuranEnc, as the app; no Shahmukhi translation exists, so Shahmukhi shows the site's Urdu one.
// Uzbek is Muhammad Sodiq Muhammad Yusuf in both scripts, bundled per page in public/data/quran/{uz,uz-Cyrl}.
// Somali is Abdullah Hasan Yaqoub from QuranEnc (somali_yacob), as the app, bundled per page in public/data/quran/so.
// Swahili (Rowwad), Sorani (Bamoki), Malayalam (Kunhi Muhammad), German (Bubenheim) and Spanish (García) are QuranEnc
// editions, as the app, bundled per page in public/data/quran/<code>; Kurmanji has no translation of its own and shows
// the Sorani one, as the app (its pages are read from public/data/quran/ku-Arab, not copied).
// Azerbaijani (Musayev), Oromo (Rowwad), Amharic (Africa Academy), Kazakh (Khalifa Altay), Tamil (Omar Sharif) and Gujarati
// (Rabila Al-Umry) are QuranEnc editions the same way. Burmese has no verified translation: it shows the English one with a note. ──
export const TRANSLATION: Record<Exclude<Locale, "ar">, { id: number; name: string }> = {
  en: { id: 20, name: "Saheeh International" },
  ur: { id: 151, name: "تفسیرِ عثمانی — شیخ الہند محمود الحسن" },
  fa: { id: 135, name: "IslamHouse.com" },
  ru: { id: 45, name: "Эльмир Кулиев" },
  ms: { id: 39, name: "Abdullah Muhammad Basmeih" },
  tr: { id: 77, name: "Diyanet İşleri" },
  id: { id: 33, name: "Kementerian Agama Republik Indonesia" },
  hi: { id: 122, name: "मौलाना अज़ीज़ुल हक़ अल-उमरी" },
  bn: { id: 161, name: "Taisirul Quran (Tawheed Publication)" },
  ha: { id: 32, name: "Abubakar Mahmoud Gumi" },
  fr: { id: 31, name: "Muhammad Hamidullah" },
  zh: { id: 56, name: "马坚" },
  ps: { id: 118, name: "زکریا عبدالسلام" },
  pa: { id: 0, name: "ਆਰਿਫ਼ ਹਲੀਮ" }, // QuranEnc punjabi_arif (not on quran.com)
  pnb: { id: 151, name: "تفسیرِ عثمانی — شیخ الہند محمود الحسن" }, // the Urdu translation (ur)
  uz: { id: 55, name: "Muhammad Sodiq Muhammad Yusuf" },
  "uz-Cyrl": { id: 127, name: "Муҳаммад Содиқ Муҳаммад Юсуф" },
  so: { id: 0, name: "Abdullah Hasan Yaqoub (QuranEnc)" }, // QuranEnc somali_yacob (not on quran.com)
  sw: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc swahili_rwwad
  "ku-Arab": { id: 0, name: "Muhammad Salih Bamoki (QuranEnc)" }, // QuranEnc kurdish_bamoki
  "ku-Latn": { id: 0, name: "Muhammad Salih Bamoki (QuranEnc)" }, // the Sorani translation (ku-Arab)
  ml: { id: 0, name: "Abdul Hamid Haidar & Kunhi Muhammad (QuranEnc)" }, // QuranEnc malayalam_kunhi
  de: { id: 0, name: "Frank Bubenheim & Nadeem Elyas (QuranEnc)" }, // QuranEnc german_bubenheim
  es: { id: 0, name: "Muhammad Isa García (QuranEnc)" }, // QuranEnc spanish_garcia
  "az-Latn": { id: 0, name: "Alikhan Musayev (QuranEnc)" }, // QuranEnc azeri_musayev
  om: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc oromo_rwwad
  am: { id: 0, name: "Africa Academy (QuranEnc)" }, // QuranEnc amharic_zain
  "kk-Cyrl": { id: 0, name: "Khalifa Altay (QuranEnc)" }, // QuranEnc kazakh_altai_assoc
  ta: { id: 0, name: "Omar Sharif (QuranEnc)" }, // QuranEnc tamil_omar
  gu: { id: 0, name: "Rabila Al-Umry (QuranEnc)" }, // QuranEnc gujarati_omari
  my: { id: 20, name: "Saheeh International" }, // no Burmese translation: the English one, with a note
  bs: { id: 0, name: "Rowwad Translation Centre (QuranEnc)" }, // QuranEnc bosnian_rwwad
  sq: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc albanian_rwwad
  pt: { id: 0, name: "Helmi Nasr (QuranEnc)" }, // QuranEnc portuguese_nasr
  yo: { id: 0, name: "Abu Rahimah Mikael (QuranEnc)" }, // QuranEnc yoruba_mikail
  tg: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc tajik_arifi
  ky: { id: 0, name: "Shamsuddin Hakimov (QuranEnc)" }, // QuranEnc kyrgyz_hakimov
  tl: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc tagalog_rwwad
  ug: { id: 0, name: "Muhammad Saleh (QuranEnc)" }, // QuranEnc uyghur_saleh
  th: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc thai_rwwad
  nl: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc dutch_center
  ff: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc fulani_rwwad
  bm: { id: 0, name: "Baba Mamadi (QuranEnc)" }, // QuranEnc ankobambara_dayyan
  mos: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc moore_rwwad
  aa: { id: 0, name: "Mahmoud Abdulqader Hamza (QuranEnc)" }, // QuranEnc afar_hamza
  rw: { id: 0, name: "Rwanda Muslim Association (QuranEnc)" }, // QuranEnc kinyarwanda_assoc
  rn: { id: 0, name: "Yusuf Gahiti (QuranEnc)" }, // QuranEnc ikirundi_gehiti
  ak: { id: 0, name: "Harun Ismail (QuranEnc)" }, // QuranEnc asante_harun
  ln: { id: 0, name: "Mohammed Balangogo (QuranEnc)" }, // QuranEnc lingala_zakaria
  as: { id: 0, name: "Rafiqul Islam Habibur-Rahman (QuranEnc)" }, // QuranEnc assamese_rafeeq
  te: { id: 0, name: "Abdurrahim ibn Muhammad (QuranEnc)" }, // QuranEnc telugu_muhammad
  kn: { id: 0, name: "Hamza Butur (QuranEnc)" }, // QuranEnc kannada_hamza
  si: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc sinhalese_mahir
  mdh: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc maguindanao_rwwad
  ceb: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc bisayan_rwwad
  km: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc khmer_rwwad
  vi: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc vietnamese_rwwad
  ja: { id: 0, name: "Saeed Sato (QuranEnc)" }, // QuranEnc japanese_saeedsato
  sv: { id: 0, name: "Rowad Translation (QuranEnc)" }, // QuranEnc swedish_rwwad
  ro: { id: 0, name: "Islam4ro.com (QuranEnc)" }, // QuranEnc romanian_project
  sr: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc serbian_rwwad
  hr: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc croatian_rwwad
  mk: { id: 0, name: "a group of Macedonian scholars (QuranEnc)" }, // QuranEnc macedonian_group
  lt: { id: 0, name: "Rowwad Translation Center (QuranEnc)" }, // QuranEnc lithuanian_rwwad
  ka: { id: 0, name: "Georgian Translation (QuranEnc)" }, // QuranEnc georgian_rwwad
};

/** Per-page translation files in public/data/quran/<dir> (Kurmanji reads the Sorani ones) and the QuranEnc edition used as the fallback. */
const BUNDLED: Partial<Record<Exclude<Locale, "ar">, { dir: string; enc?: string }>> = {
  en: { dir: "en" },
  uz: { dir: "uz" },
  "uz-Cyrl": { dir: "uz-Cyrl" },
  so: { dir: "so", enc: "somali_yacob" },
  sw: { dir: "sw", enc: "swahili_rwwad" },
  "ku-Arab": { dir: "ku-Arab", enc: "kurdish_bamoki" },
  "ku-Latn": { dir: "ku-Arab", enc: "kurdish_bamoki" },
  ml: { dir: "ml", enc: "malayalam_kunhi" },
  de: { dir: "de", enc: "german_bubenheim" },
  es: { dir: "es", enc: "spanish_garcia" },
  "az-Latn": { dir: "az-Latn", enc: "azeri_musayev" },
  om: { dir: "om", enc: "oromo_rwwad" },
  am: { dir: "am", enc: "amharic_zain" },
  "kk-Cyrl": { dir: "kk-Cyrl", enc: "kazakh_altai_assoc" },
  ta: { dir: "ta", enc: "tamil_omar" },
  gu: { dir: "gu", enc: "gujarati_omari" },
  my: { dir: "en" }, // no Burmese translation: the English pages
  bs: { dir: "bs", enc: "bosnian_rwwad" },
  sq: { dir: "sq", enc: "albanian_rwwad" },
  pt: { dir: "pt", enc: "portuguese_nasr" },
  yo: { dir: "yo", enc: "yoruba_mikail" },
  tg: { dir: "tg", enc: "tajik_arifi" },
  ky: { dir: "ky", enc: "kyrgyz_hakimov" },
  tl: { dir: "tl", enc: "tagalog_rwwad" },
  ug: { dir: "ug", enc: "uyghur_saleh" },
  th: { dir: "th", enc: "thai_rwwad" },
  nl: { dir: "nl", enc: "dutch_center" },
  ff: { dir: "ff", enc: "fulani_rwwad" },
  bm: { dir: "bm", enc: "ankobambara_dayyan" },
  mos: { dir: "mos", enc: "moore_rwwad" },
  aa: { dir: "aa", enc: "afar_hamza" },
  rw: { dir: "rw", enc: "kinyarwanda_assoc" },
  rn: { dir: "rn", enc: "ikirundi_gehiti" },
  ak: { dir: "ak", enc: "asante_harun" },
  ln: { dir: "ln", enc: "lingala_zakaria" },
  as: { dir: "as", enc: "assamese_rafeeq" },
  te: { dir: "te", enc: "telugu_muhammad" },
  kn: { dir: "kn", enc: "kannada_hamza" },
  si: { dir: "si", enc: "sinhalese_mahir" },
  mdh: { dir: "mdh", enc: "maguindanao_rwwad" },
  ceb: { dir: "ceb", enc: "bisayan_rwwad" },
  km: { dir: "km", enc: "khmer_rwwad" },
  vi: { dir: "vi", enc: "vietnamese_rwwad" },
  ja: { dir: "ja", enc: "japanese_saeedsato" },
  sv: { dir: "sv", enc: "swedish_rwwad" },
  ro: { dir: "ro", enc: "romanian_project" },
  sr: { dir: "sr", enc: "serbian_rwwad" },
  hr: { dir: "hr", enc: "croatian_rwwad" },
  mk: { dir: "mk", enc: "macedonian_group" },
  lt: { dir: "lt", enc: "lithuanian_rwwad" },
  ka: { dir: "ka", enc: "georgian_rwwad" },
};

function stripHtml(html: string) {
  return html
    .replace(/<sup[^>]*>[\s\S]*?<\/sup>/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/** Ma Jian's text as the app cleans it (translationBookCache.ts stripHtml): two Traditional forms
 * to Simplified, the encoding leftovers 棗 (——) and ﹖ (？), no spaces between Chinese characters. */
const cleanZh = (s: string) =>
  s
    .replace(/後/g, "后")
    .replace(/於/g, "于")
    .replace(/棗/g, "——")
    .replace(/﹖/g, "？")
    .replace(/([\u4E00-\u9FFF\u3000-\u303F\uFF00-\uFFEF\u2014\u201C\u201D])\s+(?=[\u4E00-\u9FFF\u3000-\u303F\uFF00-\uFFEF\u2014\u201C\u201D])/g, "$1");

async function quranCom(id: number, key: string): Promise<string> {
  const data = await getJson<{ verse?: { translations?: { text: string }[] } }>(
    `https://api.quran.com/api/v4/verses/by_key/${key}?translations=${id}&fields=verse_key`,
  );
  const text = stripHtml(data.verse?.translations?.[0]?.text ?? "");
  return id === TRANSLATION.zh.id ? cleanZh(text) : text;
}

/**
 * The app's fixMaJianGaps: the digitised Ma Jian text repeats the previous verse in place of 4:110,
 * 7:110, 11:110 and 26:217–219, and has 4:110's meaning under 4:111. 4:110 gets its text back and the
 * verses whose text is missing stay empty — only while the source still shows the defect.
 */
const MA_JIAN_GAPS = ["7:110", "11:110", "26:217", "26:218", "26:219"];
async function maJian(key: string): Promise<string> {
  const id = TRANSLATION.zh.id;
  const prev = (k: string) => k.replace(/\d+$/, (a) => String(Number(a) - 1));
  if (key === "4:110" || key === "4:111") {
    const [t109, t110, t111] = await Promise.all(["4:109", "4:110", "4:111"].map((k) => quranCom(id, k)));
    const moved = !!t110 && t110 === t109 && !!t111;
    if (key === "4:110") return moved ? t111 : t110;
    return moved ? "" : t111;
  }
  if (MA_JIAN_GAPS.includes(key)) {
    const [before, text] = await Promise.all([quranCom(id, prev(key)), quranCom(id, key)]);
    return text && text === before ? "" : text;
  }
  return quranCom(id, key);
}

/** A QuranEnc translation (Arif Haleem's Punjabi punjabi_arif, Yaqoub's Somali somali_yacob), one surah per request, footnote markers " [1]" dropped as the app does. */
async function quranEnc(key: string, book = "punjabi_arif"): Promise<string> {
  const [s, a] = key.split(":");
  const data = await getJson<{ result?: { aya: string; translation: string }[] }>(`https://quranenc.com/api/v1/translation/sura/${book}/${s}`);
  const row = data.result?.find((r) => r.aya === a);
  return (row?.translation ?? "").replace(/\s*\[\d+\]/g, "").replace(/\s+/g, " ").trim();
}

/** The verse's translation in `lang`; "" when the translation has no text for it. */
export async function fetchTranslation(lang: Exclude<Locale, "ar">, page: number, key: string): Promise<string> {
  const bundled = BUNDLED[lang];
  if (bundled) {
    const m = await getJson<Record<string, string>>(`/data/quran/${bundled.dir}/${page}.json`);
    if (m[key]) return m[key];
  }
  if (lang === "zh") return maJian(key);
  if (lang === "pa") return quranEnc(key);
  if (bundled?.enc) return quranEnc(key, bundled.enc);
  return quranCom(TRANSLATION[lang].id, key);
}

// ── ayah audio: everyayah.com, as the app (client/src/services/quranAudio.ts; default reciter first) ──
export const RECITERS = [
  { folder: "Abdul_Basit_Murattal_192kbps", ar: "عبد الباسط عبد الصمد", lat: "Abdul Basit Abdus-Samad" },
  { folder: "Husary_128kbps", ar: "محمود خليل الحصري", lat: "Mahmoud Khalil Al-Husary" },
  { folder: "Minshawy_Murattal_128kbps", ar: "محمد صديق المنشاوي", lat: "Mohamed Siddiq El-Minshawi" },
  { folder: "MaherAlMuaiqly128kbps", ar: "ماهر المعيقلي", lat: "Maher Al-Muaiqly" },
  { folder: "Ghamadi_40kbps", ar: "سعد الغامدي", lat: "Saad Al-Ghamdi" },
  { folder: "Yasser_Ad-Dussary_128kbps", ar: "ياسر الدوسري", lat: "Yasser Al-Dosari" },
] as const;
const pad3 = (n: number) => String(n).padStart(3, "0");
export const ayahAudioUrl = (folder: string, s: number, a: number) => `https://everyayah.com/data/${folder}/${pad3(s)}${pad3(a)}.mp3`;

export const RECITER_KEY = "quran:reciter";
export const TAFSIR_KEY = "quran:tafsirBook";
export const TWO_UP_KEY = "quran:twoUp";

// ── small persisted preferences, read without a setState-in-effect (server snapshot = null) ──
const PREF_EVENT = "quran:pref";
function subscribePref(cb: () => void) {
  window.addEventListener(PREF_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(PREF_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function readPref(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function writePref(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
  window.dispatchEvent(new Event(PREF_EVENT));
}
/** localStorage value of `key` (null on the server and before hydration). */
export function usePref(key: string): string | null {
  return useSyncExternalStore(subscribePref, () => readPref(key), () => null);
}
