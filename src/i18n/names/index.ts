// Meaning and explanation of the 99 Names per language (Arabic and English come from the app data, src/generated/names.json).
// One file per language, keyed by the name's number.
import type { Locale } from "../config";
import ur from "./ur.json";
import fa from "./fa.json";
import ru from "./ru.json";
import ms from "./ms.json";
import tr from "./tr.json";
import id from "./id.json";
import hi from "./hi.json";
import bn from "./bn.json";
import ha from "./ha.json";
import fr from "./fr.json";
import zh from "./zh.json";
import ps from "./ps.json";
import pa from "./pa.json";
import pnb from "./pnb.json";
import uz from "./uz.json";
import uz_Cyrl from "./uz-Cyrl.json";
import so from "./so.json";
import sw from "./sw.json";
import ku_Arab from "./ku-Arab.json";
import ku_Latn from "./ku-Latn.json";
import ml from "./ml.json";
import de from "./de.json";
import es from "./es.json";
import az_Latn from "./az-Latn.json";
import om from "./om.json";
import am from "./am.json";
import kk_Cyrl from "./kk-Cyrl.json";
import ta from "./ta.json";
import gu from "./gu.json";
import my from "./my.json";

export const NAME_TEXT: Partial<Record<Locale, Record<string, { m: string; d: string }>>> = { ur, fa, ru, ms, tr, id, hi, bn, ha, fr, zh, ps, pa, pnb, uz, "uz-Cyrl": uz_Cyrl, so, sw, "ku-Arab": ku_Arab, "ku-Latn": ku_Latn, ml, de, es, "az-Latn": az_Latn, om, am, "kk-Cyrl": kk_Cyrl, ta, gu, my };
