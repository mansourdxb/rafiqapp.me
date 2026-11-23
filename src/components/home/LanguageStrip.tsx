"use client";
// Home page strip: "Choose your language" with the page's language, opening a list of all 32. Picking one goes to
// that language's home page and remembers it, like the language menu in the header.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { flag, hreflangTag, locales, localePath, nativeName, type Locale } from "@/i18n/config";
import { chooseLanguage } from "@/i18n/messages/chooseLanguage";

export function LanguageStrip({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const remember = (l: Locale) => {
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <div className="border-b border-line bg-tint/60 dark:bg-tint">
      <div className="mx-auto max-w-6xl px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <span className="flex items-center gap-2 text-sm font-bold text-section dark:text-primary-light">
            <Icon name="globe" className="size-4.5" />
            {chooseLanguage[lang]}
            {lang !== "en" && <span lang="en" className="font-normal text-ink-2">· Choose your language</span>}
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="home-languages"
            className="flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-navy-2 ring-1 ring-edge transition hover:ring-primary dark:bg-card dark:text-ink"
          >
            <Image src={`/flags/${flag[lang]}.svg`} alt="" aria-hidden width={20} height={15} className="h-[15px] w-5 rounded-[2px] object-cover ring-1 ring-black/10" />
            {nativeName[lang]}
            <Icon name="chevron" className={`size-3.5 transition ${open ? "-rotate-90" : "rotate-90"}`} />
          </button>
        </div>
        {open && (
          <ul id="home-languages" className="mx-auto mt-3 grid max-w-3xl grid-cols-2 gap-1.5 pb-1 sm:grid-cols-3 md:grid-cols-4">
            {locales.map((l) => (
              <li key={l}>
                <Link
                  href={localePath(l)}
                  hrefLang={hreflangTag(l)}
                  lang={l}
                  onClick={() => remember(l)}
                  aria-current={l === lang ? "page" : undefined}
                  className={`flex items-center gap-2.5 rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-line transition hover:ring-primary dark:bg-card ${l === lang ? "font-bold text-primary ring-primary" : "text-navy-2 dark:text-ink"}`}
                >
                  <Image src={`/flags/${flag[l]}.svg`} alt="" aria-hidden width={20} height={15} className="h-[15px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-black/10" />
                  {nativeName[l]}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
