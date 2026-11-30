import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterView } from "@/components/hadith/ChapterView";
import { isLocale } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { alternates, social } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/hadith/read">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  // The chapter is chosen by query string and rendered in the browser, so this one URL has no stable content of its own:
  // keep it out of the index (and the sitemap), but let crawlers follow its links.
  return { title: common[lang].nav.hadith, robots: { index: false, follow: true }, alternates: alternates(lang, "/hadith/read/"), ...social(lang, "/hadith/read/", common[lang].nav.hadith, common[lang].description) };
}

export default async function HadithReadPage({ params }: PageProps<"/[lang]/hadith/read">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ChapterView lang={lang} />;
}
