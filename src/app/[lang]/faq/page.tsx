import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, langTag, type Locale } from "@/i18n/config";
import { alternates, social } from "@/i18n/metadata";
import { faq as msgs } from "@/i18n/messages/faq";
import { localDigits } from "@/lib/digits";
import { FaqList } from "@/components/faq/FaqList";
import { articles as articleMsgs } from "@/i18n/messages/articles";
import { mostRead } from "@/lib/articles";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { GetAppCard, SideBox } from "@/components/articles/Parts";
import { PageHeader } from "@/components/ui/PageHeader";
import ar from "@/generated/faq-ar.json";
import en from "@/generated/faq-en.json";
import ur from "@/generated/faq-ur.json";
import fa from "@/generated/faq-fa.json";
import ru from "@/generated/faq-ru.json";
import ms from "@/generated/faq-ms.json";
import tr from "@/generated/faq-tr.json";
import id from "@/generated/faq-id.json";
import hi from "@/generated/faq-hi.json";
import bn from "@/generated/faq-bn.json";
import ha from "@/generated/faq-ha.json";
import fr from "@/generated/faq-fr.json";
import zh from "@/generated/faq-zh.json";
import ps from "@/generated/faq-ps.json";
import pa from "@/generated/faq-pa.json";
import pnb from "@/generated/faq-pnb.json";
import uz from "@/generated/faq-uz.json";
import uzCyrl from "@/generated/faq-uz-Cyrl.json";
import so from "@/generated/faq-so.json";
import sw from "@/generated/faq-sw.json";
import kuArab from "@/generated/faq-ku-Arab.json";
import kuLatn from "@/generated/faq-ku-Latn.json";
import ml from "@/generated/faq-ml.json";
import de from "@/generated/faq-de.json";
import es from "@/generated/faq-es.json";
import azLatn from "@/generated/faq-az-Latn.json";
import om from "@/generated/faq-om.json";
import am from "@/generated/faq-am.json";
import kkCyrl from "@/generated/faq-kk-Cyrl.json";
import ta from "@/generated/faq-ta.json";
import gu from "@/generated/faq-gu.json";
import my from "@/generated/faq-my.json";
import faq_bs from "@/generated/faq-bs.json";
import faq_sq from "@/generated/faq-sq.json";
import faq_pt from "@/generated/faq-pt.json";
import faq_yo from "@/generated/faq-yo.json";
import faq_tg from "@/generated/faq-tg.json";
import faq_ky from "@/generated/faq-ky.json";
import faq_tl from "@/generated/faq-tl.json";
import faq_ug from "@/generated/faq-ug.json";
import faq_th from "@/generated/faq-th.json";
import faq_nl from "@/generated/faq-nl.json";
import faq_ff from "@/generated/faq-ff.json";
import faq_bm from "@/generated/faq-bm.json";
import faq_mos from "@/generated/faq-mos.json";
import faq_aa from "@/generated/faq-aa.json";
import faq_rw from "@/generated/faq-rw.json";
import faq_rn from "@/generated/faq-rn.json";
import faq_ak from "@/generated/faq-ak.json";
import faq_ln from "@/generated/faq-ln.json";
import faq_as from "@/generated/faq-as.json";
import faq_te from "@/generated/faq-te.json";
import faq_kn from "@/generated/faq-kn.json";
import faq_si from "@/generated/faq-si.json";
import faq_mdh from "@/generated/faq-mdh.json";
import faq_ceb from "@/generated/faq-ceb.json";
import faq_km from "@/generated/faq-km.json";
import faq_vi from "@/generated/faq-vi.json";
import faq_ja from "@/generated/faq-ja.json";
import faq_sv from "@/generated/faq-sv.json";
import faq_ro from "@/generated/faq-ro.json";
import faq_sr from "@/generated/faq-sr.json";
import faq_hr from "@/generated/faq-hr.json";
import faq_mk from "@/generated/faq-mk.json";
import faq_lt from "@/generated/faq-lt.json";
import faq_ka from "@/generated/faq-ka.json";

type FaqData = { title: string; items: { id: string; q: string; steps: string[] }[] };
const DATA: Record<Locale, FaqData> = { ar, en, ur, fa, ru, ms, tr, id, hi, bn, ha, fr, zh, ps, pa, pnb, uz, "uz-Cyrl": uzCyrl, so, sw, "ku-Arab": kuArab, "ku-Latn": kuLatn, ml, de, es, "az-Latn": azLatn, om, am, "kk-Cyrl": kkCyrl, ta, gu, my, bs: faq_bs, sq: faq_sq, pt: faq_pt, yo: faq_yo, tg: faq_tg, ky: faq_ky, tl: faq_tl, ug: faq_ug, th: faq_th, nl: faq_nl, ff: faq_ff, bm: faq_bm, mos: faq_mos, aa: faq_aa, rw: faq_rw, rn: faq_rn, ak: faq_ak, ln: faq_ln, as: faq_as, te: faq_te, kn: faq_kn, si: faq_si, mdh: faq_mdh, ceb: faq_ceb, km: faq_km, vi: faq_vi, ja: faq_ja, sv: faq_sv, ro: faq_ro, sr: faq_sr, hr: faq_hr, mk: faq_mk, lt: faq_lt, ka: faq_ka };

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const title = DATA[lang].title;
  const description = msgs[lang].metaDescription;
  return {
    title,
    description,
    alternates: alternates(lang, "/faq/"),
    ...social(lang, "/faq/", title, description),
  };
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang: l } = await params;
  if (!isLocale(l)) notFound();
  const lang = l as Locale;
  const t = msgs[lang];
  const data = DATA[lang];
  const maxSteps = Math.max(...data.items.map((i) => i.steps.length));
  const digits = Array.from({ length: maxSteps }, (_, i) => localDigits(lang, i + 1));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: langTag(lang),
    mainEntity: data.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.steps.map((s, n) => `${n + 1}. ${s}`).join("\n") },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader lang={lang} crumbs={[{ label: data.title }]} title={data.title} subtitle={t.subtitle} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0">
          <FaqList
            items={data.items}
            digits={digits}
            labels={{ searchPlaceholder: t.searchPlaceholder, noResults: t.noResults, expandAll: t.expandAll, collapseAll: t.collapseAll }}
          />
        </div>
        <aside className="flex flex-col gap-8 lg:pt-16">
          <SideBox title={articleMsgs[lang].mostRead}>
            <div className="space-y-4">
              {mostRead(lang, 3).map((c) => (
                <ArticleCard key={c.href} lang={lang} card={c} size="row" />
              ))}
            </div>
          </SideBox>
          <GetAppCard lang={lang} compact />
        </aside>
      </div>
    </>
  );
}
