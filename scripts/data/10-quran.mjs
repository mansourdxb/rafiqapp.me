// Qur'an section data, derived from the app's bundled mushaf data (client/data/mushaf, client/data/Quran).
//   src/generated/quran-surahs.json   — 114 surahs: Arabic + localized names, type, ayahs, first page, juz
//   src/generated/quran-meta.json     — juz starts, hizb quarters (index Juz tab), juz + surah of every page
//   public/data/quran/pages/{p}.json  — one mushaf page: QCF V1 glyph lines + Unicode fallback lines + ayah texts
//   public/data/quran/tafsir/{p}.json — Arabic tafsir (المختصر, الجلالين, السعدي) of the page's ayahs
//   public/data/quran/en/{p}.json     — English translation (Saheeh International, bundled in the app)
//   public/data/quran/uz/{p}.json, uz-Cyrl/{p}.json — Uzbek, Muhammad Sodiq Muhammad Yusuf (quran.com 55 Latin,
//     127 Cyrillic) from scripts/data/translations/, as the app saves it (Latin oʻ/gʻ/ʼ, translationBookCache)
//   public/data/quran/so/{p}.json     — Somali, Abdullah Hasan Yaqoub (QuranEnc somali_yacob) from scripts/data/translations/,
//     verse numbers and [n] footnote markers removed as the app saves it
//   public/data/quran/{sw,ku-Arab,ml,de,es}/{p}.json — QuranEnc swahili_rwwad (Rowwad), kurdish_bamoki (Sorani),
//     malayalam_kunhi (ZWJ chillu → atomic chillu, ൻറ → ന്റ), german_bubenheim, spanish_garcia, cleaned the same way;
//     Kurmanji (ku-Latn) has no translation of its own and reads the Sorani pages, as the app
//   public/data/quran/{az-Latn,om,am,kk-Cyrl,ta,gu}/{p}.json — QuranEnc Musayev, Rowwad, Africa Academy, Khalifa Altay, Omar Sharif,
//     Rabila Al-Umry, cleaned the same way; Burmese (my) has no translation and the reader shows English with a note
//   public/data/quran/fonts, frame    — medallion / surah-title / basmala fonts and the page frame artwork
// The 604 QCF page fonts are not copied: the reader loads them from the assets repo (then quran.com).
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { readJson, writeJson } from "./_lib.mjs";

export default async function quranData(ctx) {
  const app = (...p) => join(ctx.app, "client", ...p);
  const out = join(ctx.root, "public", "data", "quran");
  const gen = join(ctx.root, "src", "generated");

  const qcf = readJson(app("data", "mushaf", "qcf-v1-lines.json"));
  const lines = readJson(app("data", "mushaf", "mushaf-lines.json"));
  const hafs = readJson(app("data", "mushaf", "qpc-hafs.json")).surahs; // [sura-1][aya-1] = text
  const snippets = readJson(app("data", "mushaf", "quarter-snippets.json")).snippets;
  const suraMeta = readJson(app("data", "Quran", "sura-meta.json"));
  const pageStarts = readJson(app("data", "Quran", "mushaf-pages.json"));
  const juzStarts = readJson(app("data", "Quran", "mushaf-juz.json"));
  const quarters = readJson(app("data", "Quran", "hizb-quarters.json"));
  const english = readJson(app("assets", "data", "quran_en.json"));
  const uzbek = {
    // an apostrophe after a letter is always the tutuq belgisi in Sodiq's text, word-final too (rukuʼ), as the app
    uz: Object.fromEntries(Object.entries(readJson(join(ctx.root, "scripts", "data", "translations", "uz-sodiq-latn.json"))).map(([k, v]) => [k, v.replace(/(?<=\p{L})['’]/gu, "ʼ")])),
    "uz-Cyrl": readJson(join(ctx.root, "scripts", "data", "translations", "uz-sodiq-cyrl.json")),
    so: readJson(join(ctx.root, "scripts", "data", "translations", "so-yacob.json")),
    sw: readJson(join(ctx.root, "scripts", "data", "translations", "sw-rwwad.json")),
    "ku-Arab": readJson(join(ctx.root, "scripts", "data", "translations", "ku-bamoki.json")),
    ml: readJson(join(ctx.root, "scripts", "data", "translations", "ml-kunhi.json")),
    de: readJson(join(ctx.root, "scripts", "data", "translations", "de-bubenheim.json")),
    es: readJson(join(ctx.root, "scripts", "data", "translations", "es-garcia.json")),
    "az-Latn": readJson(join(ctx.root, "scripts", "data", "translations", "az-musayev.json")),
    om: readJson(join(ctx.root, "scripts", "data", "translations", "om-rwwad.json")),
    am: readJson(join(ctx.root, "scripts", "data", "translations", "am-sadiq.json")),
    "kk-Cyrl": readJson(join(ctx.root, "scripts", "data", "translations", "kk-altay.json")),
    ta: readJson(join(ctx.root, "scripts", "data", "translations", "ta-omar.json")),
    gu: readJson(join(ctx.root, "scripts", "data", "translations", "gu-rabila.json")),
    // the 34 languages added 2026-12-30: the app's first QuranEnc edition per language, text as the pack
    bs: readJson(join(ctx.root, "scripts", "data", "translations", "bs-qe.json")), // bosnian_rwwad
    sq: readJson(join(ctx.root, "scripts", "data", "translations", "sq-qe.json")), // albanian_rwwad
    pt: readJson(join(ctx.root, "scripts", "data", "translations", "pt-qe.json")), // portuguese_nasr
    yo: readJson(join(ctx.root, "scripts", "data", "translations", "yo-qe.json")), // yoruba_mikail
    tg: readJson(join(ctx.root, "scripts", "data", "translations", "tg-qe.json")), // tajik_arifi
    ky: readJson(join(ctx.root, "scripts", "data", "translations", "ky-qe.json")), // kyrgyz_hakimov
    tl: readJson(join(ctx.root, "scripts", "data", "translations", "tl-qe.json")), // tagalog_rwwad
    ug: readJson(join(ctx.root, "scripts", "data", "translations", "ug-qe.json")), // uyghur_saleh
    th: readJson(join(ctx.root, "scripts", "data", "translations", "th-qe.json")), // thai_rwwad
    nl: readJson(join(ctx.root, "scripts", "data", "translations", "nl-qe.json")), // dutch_center
    ff: readJson(join(ctx.root, "scripts", "data", "translations", "ff-qe.json")), // fulani_rwwad
    bm: readJson(join(ctx.root, "scripts", "data", "translations", "bm-qe.json")), // ankobambara_dayyan
    mos: readJson(join(ctx.root, "scripts", "data", "translations", "mos-qe.json")), // moore_rwwad
    aa: readJson(join(ctx.root, "scripts", "data", "translations", "aa-qe.json")), // afar_hamza
    rw: readJson(join(ctx.root, "scripts", "data", "translations", "rw-qe.json")), // kinyarwanda_assoc
    rn: readJson(join(ctx.root, "scripts", "data", "translations", "rn-qe.json")), // ikirundi_gehiti
    ak: readJson(join(ctx.root, "scripts", "data", "translations", "ak-qe.json")), // asante_harun
    ln: readJson(join(ctx.root, "scripts", "data", "translations", "ln-qe.json")), // lingala_zakaria
    as: readJson(join(ctx.root, "scripts", "data", "translations", "as-qe.json")), // assamese_rafeeq
    te: readJson(join(ctx.root, "scripts", "data", "translations", "te-qe.json")), // telugu_muhammad
    kn: readJson(join(ctx.root, "scripts", "data", "translations", "kn-qe.json")), // kannada_hamza
    si: readJson(join(ctx.root, "scripts", "data", "translations", "si-qe.json")), // sinhalese_mahir
    mdh: readJson(join(ctx.root, "scripts", "data", "translations", "mdh-qe.json")), // maguindanao_rwwad
    ceb: readJson(join(ctx.root, "scripts", "data", "translations", "ceb-qe.json")), // bisayan_rwwad
    km: readJson(join(ctx.root, "scripts", "data", "translations", "km-qe.json")), // khmer_rwwad
    vi: readJson(join(ctx.root, "scripts", "data", "translations", "vi-qe.json")), // vietnamese_rwwad
    ja: readJson(join(ctx.root, "scripts", "data", "translations", "ja-qe.json")), // japanese_saeedsato
    sv: readJson(join(ctx.root, "scripts", "data", "translations", "sv-qe.json")), // swedish_rwwad
    ro: readJson(join(ctx.root, "scripts", "data", "translations", "ro-qe.json")), // romanian_project
    sr: readJson(join(ctx.root, "scripts", "data", "translations", "sr-qe.json")), // serbian_rwwad
    hr: readJson(join(ctx.root, "scripts", "data", "translations", "hr-qe.json")), // croatian_rwwad
    mk: readJson(join(ctx.root, "scripts", "data", "translations", "mk-qe.json")), // macedonian_group
    lt: readJson(join(ctx.root, "scripts", "data", "translations", "lt-qe.json")), // lithuanian_rwwad
    ka: readJson(join(ctx.root, "scripts", "data", "translations", "ka-qe.json")), // georgian_rwwad
  };
  // page font URLs (bases tried in order) + SHA-256 of every page font: a font is used only if it matches
  const fonts = readJson(app("data", "mushaf", "qcf-v1-fonts.json"));

  // ── localized surah names (index 0 unused), from the app's QuranSurahListScreen ──
  const listSrc = readFileSync(app("screens", "quran", "QuranSurahListScreen.tsx"), "utf8");
  const namesOf = (code) => {
    const m = listSrc.match(new RegExp(`export const SURAH_NAMES_${code}: string\\[\\] = (\\[[\\s\\S]*?\\]);`));
    if (!m) throw new Error(`SURAH_NAMES_${code} not found`);
    return new Function(`return ${m[1]}`)();
  };
  const localized = Object.fromEntries(["fa", "ur", "tr", "id", "ru", "hi", "bn", "ha", "fr", "zh", "pa"].map((l) => [l, namesOf(l.toUpperCase())]));
  localized.pnb = localized.ur; // Shahmukhi reads the Urdu names, as the app (surahLocale.localizedSurahName)
  localized.uz = namesOf("UZ");
  localized["uz-Cyrl"] = namesOf("UZC");
  localized.so = namesOf("SO");
  localized.sw = namesOf("SW");
  localized["ku-Arab"] = namesOf("KUA");
  localized["ku-Latn"] = namesOf("KUL");
  localized.ml = namesOf("ML");
  localized.de = namesOf("DE");
  localized.es = namesOf("ES");
  localized["az-Latn"] = namesOf("AZ");
  localized.om = namesOf("OM");
  localized.am = namesOf("AM");
  localized["kk-Cyrl"] = namesOf("KK");
  localized.ta = namesOf("TA");
  localized.gu = namesOf("GU");
  localized.my = namesOf("MY");
  localized.bs = namesOf("BS");
  localized.sq = namesOf("SQ");
  localized.tg = namesOf("TG");
  localized.ky = namesOf("KY");

  // ── page / juz lookups (binary search over the start lists, as the app does) ──
  const cmp = (a, b) => (a.sura !== b.sura ? a.sura - b.sura : a.aya - b.aya);
  const lookup = (list) => (sura, aya) => {
    let lo = 0, hi = list.length - 1, best = list[0].index;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (cmp({ sura, aya }, list[mid]) >= 0) { best = list[mid].index; lo = mid + 1; } else hi = mid - 1;
    }
    return best;
  };
  const pageOf = lookup(pageStarts);
  const juzOf = lookup(juzStarts);

  const surahs = suraMeta.map((s) => ({
    n: s.index,
    ar: s.name,
    lat: s.tname ?? "",
    type: s.type?.toLowerCase() === "meccan" ? "meccan" : "madinan",
    ayahs: s.ayas,
    page: pageOf(s.index, 1),
    juz: juzOf(s.index, 1),
    names: Object.fromEntries(Object.entries(localized).map(([l, arr]) => [l, arr[s.index] ?? ""])),
  }));
  writeJson(join(gen, "quran-surahs.json"), surahs);

  // quarter titles exactly like AlMosalyQuranIndex.quarterTitle (Tanzil snippet, else first 6 words)
  const quarterTitle = (s, a) =>
    snippets[`${s}:${a}`] ??
    hafs[s - 1][a - 1].replace(/[ً-ٰٟۖ-ۭ۞]/g, "").replace(/ٱ/g, "ا").replace(/\s+/g, " ").trim().split(" ").slice(0, 6).join(" ");

  const pageJuz = [];
  const pageSurah = [];
  for (let p = 1; p <= 604; p++) {
    const st = pageStarts.find((x) => x.index === p);
    pageJuz.push(juzOf(st.sura, st.aya));
    pageSurah.push(st.sura);
  }
  writeJson(join(gen, "quran-meta.json"), {
    juz: juzStarts.map((j) => ({ s: j.sura, a: j.aya, p: pageOf(j.sura, j.aya) })),
    quarters: quarters.map((q) => ({ s: q.sura, a: q.aya, p: pageOf(q.sura, q.aya), j: juzOf(q.sura, q.aya), t: quarterTitle(q.sura, q.aya) })),
    pageJuz,
    pageSurah,
    pageStart: pageStarts.map((x) => [x.sura, x.aya]),
  });

  // ── tafsir per ayah: [المختصر, الجلالين, السعدي] ──
  const tafsir = new Map();
  for (const f of readdirSync(app("data", "Quran")).filter((f) => /^\d{3}_.*\.json$/.test(f))) {
    const j = readJson(app("data", "Quran", f));
    for (const a of j.ayahs) {
      const list = a.tafsir ?? [];
      const pick = (m) => list.find((e) => e.type?.includes(m))?.text ?? "";
      const row = [pick("مختصر") || list[0]?.text || "", pick("الجلالين"), pick("السعدي")];
      tafsir.set(`${j.number}:${a.ayah_number}`, row);
    }
  }
  const en = new Map();
  for (const s of english) for (const v of s.verses) en.set(`${s.id}:${v.id}`, v.translation);

  // ── per-page files ──
  for (const d of ["pages", "tafsir", "en", ...Object.keys(uzbek)]) rmSync(join(out, d), { recursive: true, force: true });
  const rub = new Set(lines.rub);
  for (let p = 1; p <= 604; p++) {
    const keys = new Set();
    const q = qcf.pages[p - 1];
    for (const slot of q) if (slot[0] === "q") for (const seg of slot[1]) keys.add(`${seg[0]}:${seg[1]}`);
    // Unicode fallback: ['t', [[sura, aya, firstWordIndex, lastWordIndex]...], widthEm]; index == wordCount = medallion
    const u = lines.pages[p - 1].map((slot) => {
      if (slot[0] !== "t") return slot;
      let [s, a, i] = slot[1];
      const [s2, a2, i2] = slot[1].slice(3);
      const segs = [];
      for (;;) {
        const n = hafs[s - 1][a - 1].split(" ").length;
        const last = s === s2 && a === a2 ? i2 : n;
        segs.push([s, a, i, last]);
        keys.add(`${s}:${a}`);
        if (s === s2 && a === a2) break;
        if (a < hafs[s - 1].length) { a += 1; i = 0; } else { s += 1; a = 1; i = 0; }
      }
      return ["t", segs, slot[2]];
    });
    const ayahs = {};
    const tf = {};
    const tr = {};
    for (const k of keys) {
      const [s, a] = k.split(":").map(Number);
      ayahs[k] = hafs[s - 1][a - 1];
      tf[k] = tafsir.get(k) ?? ["", "", ""];
      tr[k] = en.get(k) ?? "";
    }
    const rubOnPage = [...keys].filter((k) => rub.has(k));
    writeJson(join(out, "pages", `${p}.json`), { p, juz: pageJuz[p - 1], sha: fonts.sha256[p - 1], q, u, ayahs, rub: rubOnPage });
    writeJson(join(out, "tafsir", `${p}.json`), tf);
    writeJson(join(out, "en", `${p}.json`), tr);
    for (const [l, m] of Object.entries(uzbek)) writeJson(join(out, l, `${p}.json`), Object.fromEntries([...keys].map((k) => [k, m[k] ?? ""])));
  }

  // ── fonts + frame artwork ──
  mkdirSync(join(out, "fonts"), { recursive: true });
  copyFileSync(app("assets", "fonts", "KFGQPC Uthmanic Script HAFS Regular.otf"), join(out, "fonts", "kfgqpc-hafs.otf"));
  copyFileSync(app("assets", "fonts", "sura_names.ttf"), join(out, "fonts", "sura-names.ttf"));
  copyFileSync(app("assets", "fonts", "qcf1_p1.ttf"), join(out, "fonts", "qcf-basmala.ttf"));
  mkdirSync(join(out, "frame"), { recursive: true });
  const frame = app("assets", "mushaf", "frame");
  for (const f of readdirSync(frame).filter((f) => f.endsWith(".png"))) {
    copyFileSync(join(frame, f), join(out, "frame", f.replace(/@\dx/, "")));
  }
  writeJson(join(gen, "quran-fonts.json"), { bases: fonts.bases });
}
