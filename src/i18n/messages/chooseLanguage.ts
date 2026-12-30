import type { Locale, LocaleA, LocaleB } from "../config";
import { chooseLanguageA } from "./added/chooseLanguage.A";
import { chooseLanguageB } from "./added/chooseLanguage.B";

/** "Choose your language", shown above the home page's language list. */
const chooseLanguage32: Omit<Record<Locale, string>, LocaleA | LocaleB> = {
  ar: "اختر لغتك",
  en: "Choose your language",
  ur: "اپنی زبان منتخب کریں",
  fa: "زبان خود را انتخاب کنید",
  ru: "Выберите язык",
  ms: "Pilih bahasa anda",
  tr: "Dilinizi seçin",
  id: "Pilih bahasa Anda",
  hi: "अपनी भाषा चुनें",
  bn: "আপনার ভাষা বেছে নিন",
  ha: "Zaɓi harshenka",
  fr: "Choisissez votre langue",
  zh: "选择您的语言",
  ps: "خپله ژبه وټاکئ",
  pa: "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
  pnb: "اپنی بولی چݨو",
  uz: "Tilingizni tanlang",
  "uz-Cyrl": "Тилингизни танланг",
  so: "Dooro luqaddaada",
  sw: "Chagua lugha yako",
  "ku-Arab": "زمانەکەت هەڵبژێرە",
  "ku-Latn": "Zimanê xwe hilbijêre",
  ml: "നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക",
  de: "Wählen Sie Ihre Sprache",
  es: "Elige tu idioma",
  "az-Latn": "Dilinizi seçin",
  om: "Afaan kee filadhu",
  am: "ቋንቋዎን ይምረጡ",
  "kk-Cyrl": "Тілді таңдаңыз",
  ta: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
  gu: "તમારી ભાષા પસંદ કરો",
  my: "သင့်ဘာသာစကားကို ရွေးပါ",
};

export const chooseLanguage: Record<Locale, string> = { ...chooseLanguage32, ...chooseLanguageA, ...chooseLanguageB };
