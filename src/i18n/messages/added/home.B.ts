import type { Home } from "../home";
import type { LocaleB } from "../../config";

export const homeB: Record<LocaleB, Home> = {
  ln: {
    strip: { tagline: "Moninga na yo na kosambela", sub: "Kurani · Hadith · Adhkar · Losambo — ofele, kozanga piblisite" },
    hero: {
      slides: [
        { before: "Yeba ", highlight: "ntango ya losambo", after: " engebene esika ozali, mpo na mokolo mpe sanza, malamu mpenza", body: "Yeba ntango ya losambo ya engumba na yo malamu, na adhan na losambo nyonso — na Rafiq Al Muslim." },
        { before: "Tala ", highlight: "adhkar mpe mabondeli", after: " ya solo uta na Kurani mpe Sunna oyo Moislam nyonso asengeli na yango", body: "Adhkar ya ntɔngɔ mpe ya mpokwa, Hisn Al-Muslim mpe tasbih, na mongongo mpe na motángi." },
        { before: "Tánga Kurani na ", highlight: "Mushaf ya Madina", after: ", na tafsir, bobongoli mpe botángi", body: "Lokasa nyonso lokola ebimisamaki na Madina, na ndimbola ya mavɛrsɛ na lokota na yo." },
        { before: "Luka ", highlight: "Qibla", after: " mpe yoka adhan esika nyonso ozali", body: "Bousole, moi mpe sanza, mpe kartɛ — mpe adhan na ekrani mobimba na ntango ya losambo nyonso." },
      ],
      getApp: "Zwa Rafiq Al Muslim sikoyo",
    },
    prayer: { title: "Ntango ya losambo", more: "Mosusu", method: "Lolenge", next: "Losambo oyo elandi" },
    articles: { recent: "Masolo ya sika", mostRead: "Oyo etángami mingi", viewMore: "Tala mingi" },
    qibla: {
      before: "Yeba ",
      highlight: "ngámbo ya Qibla",
      after: " esika nyonso ozali, na mayele ndenge na ndenge",
      methods: { compass: "bousole", sunMoon: "moi mpe sanza", shadow: "elili", map: "kartɛ" },
    },
    about: {
      title: "Nyonso oyo Moislam asengeli na yango, na application moko ya ofele",
      body: "Rafiq Al Muslim ekundolaka yo ntango ya losambo, esalisaka yo kokanisa Allah, ekangisaka yo na Kurani mpe elendisaka yo osala malamu mingi. Moninga ya Moislam nyonso.",
      stats: [
        { value: "9", label: "Babuku ya Hadith" },
        { value: "66", label: "Nkota" },
        { value: "Kozanga piblisite", label: "Ofele libela" },
      ],
    },
    reviews: {
      title: "Makanisi ya basaleli na biso",
      body: "Rafiq Al Muslim ekundolaka yo ntango ya losambo, esalisaka yo kokanisa Allah mpe ekangisaka yo na Kurani.",
      write: "Koma likanisi na yo",
    },
    contact: {
      title: "Solola na biso",
      body: "Motuna, likanisi to mokakatano? Tikelá biso nkomá — totángaka nkomá nyonso.",
      message: "Tozali na esengo koyoka yo",
      send: "Tinda",
    },
  },
  as: {
    strip: { tagline: "ইবাদতত আপোনাৰ সংগী", sub: "কোৰআন · হাদীছ · আজকাৰ · ছালাত — বিনামূলীয়া, বিজ্ঞাপন নোহোৱাকৈ" },
    hero: {
      slides: [
        { before: "আপোনাৰ অৱস্থান অনুসৰি দিন আৰু মাহৰ ", highlight: "ছালাতৰ সময়", after: " সম্পূৰ্ণ সঠিকভাৱে জানক", body: "আপোনাৰ চহৰৰ ছালাতৰ সঠিক সময় জানক, প্ৰতিটো ছালাতত আজানৰ সৈতে — Rafiq Al Muslim ৰ সৈতে।" },
        { before: "প্ৰতিজন মুছলমানৰ প্ৰয়োজনীয় কোৰআন আৰু ছুন্নাহৰ বিশুদ্ধ ", highlight: "আজকাৰ আৰু দোৱা", after: " চাওক", body: "পুৱা আৰু সন্ধিয়াৰ আজকাৰ, হিছনুল মুছলিম আৰু তাছবীহ, অডিঅ' আৰু গণকৰ সৈতে।" },
        { before: "", highlight: "মদীনা মুছহাফত", after: " তাফছীৰ, অনুবাদ আৰু তিলাৱতৰ সৈতে কোৰআন পঢ়ক", body: "মদীনাত ছপা হোৱাৰ দৰে প্ৰতিটো পৃষ্ঠা, আপোনাৰ ভাষাত আয়াতৰ অৰ্থৰ সৈতে।" },
        { before: "আপুনি য'তেই নাথাকক কিয়, ", highlight: "কিবলা", after: " বিচাৰি উলিয়াওক আৰু আজান শুনক", body: "কম্পাছ, সূৰ্য আৰু চন্দ্ৰ আৰু মানচিত্ৰ — আৰু প্ৰতিটো ছালাতৰ সময়ত সম্পূৰ্ণ স্ক্ৰীণত আজান।" },
      ],
      getApp: "এতিয়াই Rafiq Al Muslim লওক",
    },
    prayer: { title: "ছালাতৰ সময়", more: "অধিক", method: "পদ্ধতি", next: "পৰৱৰ্তী ছালাত" },
    articles: { recent: "শেহতীয়া প্ৰবন্ধ", mostRead: "সৰ্বাধিক পঢ়া", viewMore: "অধিক চাওক" },
    qibla: {
      before: "আপুনি য'তেই নাথাকক কিয়, বিভিন্ন পদ্ধতিৰে ",
      highlight: "কিবলাৰ দিশ",
      after: " জানক",
      methods: { compass: "কম্পাছ", sunMoon: "সূৰ্য আৰু চন্দ্ৰ", shadow: "ছাঁ", map: "মানচিত্ৰ" },
    },
    about: {
      title: "এজন মুছলমানৰ প্ৰয়োজনীয় সকলো, এটা বিনামূলীয়া এপত",
      body: "Rafiq Al Muslim এ আপোনাক ছালাতৰ সময় সোঁৱৰাই দিয়ে, আল্লাহক স্মৰণ কৰাত সহায় কৰে, কোৰআনৰ সৈতে সংযোগ কৰে আৰু অধিক ভাল কাম কৰিবলৈ উৎসাহিত কৰে। প্ৰতিজন মুছলমানৰ সংগী।",
      stats: [
        { value: "9", label: "হাদীছৰ কিতাপ" },
        { value: "66", label: "ভাষা" },
        { value: "বিজ্ঞাপন নাই", label: "চিৰদিন বিনামূলীয়া" },
      ],
    },
    reviews: {
      title: "আমাৰ ব্যৱহাৰকাৰীসকলৰ মতামত",
      body: "Rafiq Al Muslim এ আপোনাক ছালাতৰ সময় সোঁৱৰাই দিয়ে, আল্লাহক স্মৰণ কৰাত সহায় কৰে আৰু কোৰআনৰ সৈতে সংযোগ কৰে।",
      write: "আপোনাৰ মতামত লিখক",
    },
    contact: {
      title: "আমাৰ সৈতে যোগাযোগ কৰক",
      body: "প্ৰশ্ন, পৰামৰ্শ বা কোনো সমস্যা? আমাক লিখক — আমি প্ৰতিটো বাৰ্তা পঢ়োঁ।",
      message: "আপোনাৰ পৰা শুনি আমি আনন্দিত",
      send: "পঠিয়াওক",
    },
  },
  te: {
    strip: { tagline: "ఆరాధనలో మీ తోడు", sub: "ఖుర్ఆన్ · హదీస్ · అజ్కార్ · నమాజ్ — ఉచితం, ప్రకటనలు లేకుండా" },
    hero: {
      slides: [
        { before: "మీ ప్రదేశం ప్రకారం రోజు మరియు నెల ", highlight: "నమాజ్ సమయాలు", after: " పూర్తి ఖచ్చితత్వంతో తెలుసుకోండి", body: "మీ నగరానికి ఖచ్చితమైన నమాజ్ సమయాలు తెలుసుకోండి, ప్రతి నమాజ్‌కు అజాన్‌తో — Rafiq Al Muslim తో." },
        { before: "ప్రతి ముస్లిమ్‌కు అవసరమైన ఖుర్ఆన్ మరియు సున్నత్ నుండి ప్రామాణికమైన ", highlight: "అజ్కార్ మరియు దుఆలు", after: " చూడండి", body: "ఉదయం మరియు సాయంత్రం అజ్కార్, హిస్నుల్ ముస్లిమ్ మరియు తస్బీహ్, ఆడియో మరియు కౌంటర్‌తో." },
        { before: "", highlight: "మదీనా ముస్‌హఫ్‌లో", after: " తఫ్సీర్, అనువాదం మరియు పారాయణంతో ఖుర్ఆన్ చదవండి", body: "మదీనాలో ముద్రించినట్లే ప్రతి పేజీ, మీ భాషలో ఆయతుల అర్థాలతో." },
        { before: "మీరు ఎక్కడ ఉన్నా ", highlight: "ఖిబ్లా", after: "ను కనుగొనండి మరియు అజాన్ వినండి", body: "దిక్సూచి, సూర్యుడు మరియు చంద్రుడు, మ్యాప్ — ప్రతి నమాజ్ సమయంలో పూర్తి స్క్రీన్ అజాన్." },
      ],
      getApp: "Rafiq Al Muslim ఇప్పుడే పొందండి",
    },
    prayer: { title: "నమాజ్ సమయం", more: "మరిన్ని", method: "పద్ధతి", next: "తదుపరి నమాజ్" },
    articles: { recent: "ఇటీవలి వ్యాసాలు", mostRead: "ఎక్కువగా చదివినవి", viewMore: "మరిన్ని చూడండి" },
    qibla: {
      before: "మీరు ఎక్కడ ఉన్నా, వివిధ పద్ధతులతో ",
      highlight: "ఖిబ్లా దిశ",
      after: "ను తెలుసుకోండి",
      methods: { compass: "దిక్సూచి", sunMoon: "సూర్యుడు & చంద్రుడు", shadow: "నీడ", map: "మ్యాప్" },
    },
    about: {
      title: "ముస్లిమ్‌కు కావలసినవన్నీ, ఒకే ఉచిత యాప్‌లో",
      body: "Rafiq Al Muslim మీకు నమాజ్ సమయాలను గుర్తు చేస్తుంది, అల్లాహ్‌ను స్మరించడంలో సహాయపడుతుంది, ఖుర్ఆన్‌తో మిమ్మల్ని కలుపుతుంది మరియు మరిన్ని మంచి పనులు చేయమని ప్రోత్సహిస్తుంది. ప్రతి ముస్లిమ్ తోడు.",
      stats: [
        { value: "9", label: "హదీస్ పుస్తకాలు" },
        { value: "66", label: "భాషలు" },
        { value: "ప్రకటనలు లేవు", label: "ఎప్పటికీ ఉచితం" },
      ],
    },
    reviews: {
      title: "మా వినియోగదారుల అభిప్రాయాలు",
      body: "Rafiq Al Muslim మీకు నమాజ్ సమయాలను గుర్తు చేస్తుంది, అల్లాహ్‌ను స్మరించడంలో సహాయపడుతుంది మరియు ఖుర్ఆన్‌తో మిమ్మల్ని కలుపుతుంది.",
      write: "మీ సమీక్ష రాయండి",
    },
    contact: {
      title: "మమ్మల్ని సంప్రదించండి",
      body: "ప్రశ్నలు, సూచనలు లేదా సమస్యా? మాకు రాయండి — మేము ప్రతి సందేశాన్ని చదువుతాము.",
      message: "మీ నుండి వినడం ఆనందంగా ఉంది",
      send: "పంపండి",
    },
  },
  kn: {
    strip: { tagline: "ಆರಾಧನೆಯಲ್ಲಿ ನಿಮ್ಮ ಸಂಗಾತಿ", sub: "ಕುರ್‌ಆನ್ · ಹದೀಸ್ · ಅಝ್ಕಾರ್ · ನಮಾಝ್ — ಉಚಿತ, ಜಾಹೀರಾತುಗಳಿಲ್ಲದೆ" },
    hero: {
      slides: [
        { before: "ನಿಮ್ಮ ಸ್ಥಳಕ್ಕೆ ಅನುಗುಣವಾಗಿ ದಿನ ಮತ್ತು ತಿಂಗಳ ", highlight: "ನಮಾಝ್ ಸಮಯಗಳನ್ನು", after: " ಸಂಪೂರ್ಣ ನಿಖರತೆಯೊಂದಿಗೆ ತಿಳಿಯಿರಿ", body: "ನಿಮ್ಮ ನಗರದ ನಿಖರವಾದ ನಮಾಝ್ ಸಮಯಗಳನ್ನು ತಿಳಿಯಿರಿ, ಪ್ರತಿ ನಮಾಝ್‌ಗೆ ಅಝಾನ್‌ನೊಂದಿಗೆ — Rafiq Al Muslim ಜೊತೆಗೆ." },
        { before: "ಪ್ರತಿಯೊಬ್ಬ ಮುಸ್ಲಿಮನಿಗೆ ಅಗತ್ಯವಿರುವ ಕುರ್‌ಆನ್ ಮತ್ತು ಸುನ್ನತ್‌ನಿಂದ ಅಧಿಕೃತ ", highlight: "ಅಝ್ಕಾರ್ ಮತ್ತು ದುಆಗಳನ್ನು", after: " ನೋಡಿ", body: "ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆಯ ಅಝ್ಕಾರ್, ಹಿಸ್ನುಲ್ ಮುಸ್ಲಿಮ್ ಮತ್ತು ತಸ್ಬೀಹ್, ಧ್ವನಿ ಮತ್ತು ಕೌಂಟರ್‌ನೊಂದಿಗೆ." },
        { before: "", highlight: "ಮದೀನಾ ಮುಸ್‌ಹಫ್‌ನಲ್ಲಿ", after: " ತಫ್ಸೀರ್, ಅನುವಾದ ಮತ್ತು ಪಠಣದೊಂದಿಗೆ ಕುರ್‌ಆನ್ ಓದಿ", body: "ಮದೀನಾದಲ್ಲಿ ಮುದ್ರಿಸಿದಂತೆಯೇ ಪ್ರತಿಯೊಂದು ಪುಟ, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಆಯತ್‌ಗಳ ಅರ್ಥಗಳೊಂದಿಗೆ." },
        { before: "ನೀವು ಎಲ್ಲೇ ಇರಲಿ, ", highlight: "ಕಿಬ್ಲಾವನ್ನು", after: " ಕಂಡುಕೊಳ್ಳಿ ಮತ್ತು ಅಝಾನ್ ಆಲಿಸಿ", body: "ದಿಕ್ಸೂಚಿ, ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರ, ನಕ್ಷೆ — ಮತ್ತು ಪ್ರತಿ ನಮಾಝ್ ಸಮಯದಲ್ಲಿ ಪೂರ್ಣ ಪರದೆಯ ಅಝಾನ್." },
      ],
      getApp: "Rafiq Al Muslim ಈಗಲೇ ಪಡೆಯಿರಿ",
    },
    prayer: { title: "ನಮಾಝ್ ಸಮಯ", more: "ಇನ್ನಷ್ಟು", method: "ವಿಧಾನ", next: "ಮುಂದಿನ ನಮಾಝ್" },
    articles: { recent: "ಇತ್ತೀಚಿನ ಲೇಖನಗಳು", mostRead: "ಹೆಚ್ಚು ಓದಿದವು", viewMore: "ಇನ್ನಷ್ಟು ನೋಡಿ" },
    qibla: {
      before: "ನೀವು ಎಲ್ಲೇ ಇರಲಿ, ವಿವಿಧ ವಿಧಾನಗಳ ಮೂಲಕ ",
      highlight: "ಕಿಬ್ಲಾ ದಿಕ್ಕನ್ನು",
      after: " ತಿಳಿಯಿರಿ",
      methods: { compass: "ದಿಕ್ಸೂಚಿ", sunMoon: "ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರ", shadow: "ನೆರಳು", map: "ನಕ್ಷೆ" },
    },
    about: {
      title: "ಮುಸ್ಲಿಮನಿಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ, ಒಂದೇ ಉಚಿತ ಆ್ಯಪ್‌ನಲ್ಲಿ",
      body: "Rafiq Al Muslim ನಿಮಗೆ ನಮಾಝ್ ಸಮಯಗಳನ್ನು ನೆನಪಿಸುತ್ತದೆ, ಅಲ್ಲಾಹನನ್ನು ಸ್ಮರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಕುರ್‌ಆನ್‌ನೊಂದಿಗೆ ನಿಮ್ಮನ್ನು ಜೋಡಿಸುತ್ತದೆ ಮತ್ತು ಹೆಚ್ಚು ಒಳ್ಳೆಯದನ್ನು ಮಾಡಲು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತದೆ. ಪ್ರತಿಯೊಬ್ಬ ಮುಸ್ಲಿಮನ ಸಂಗಾತಿ.",
      stats: [
        { value: "9", label: "ಹದೀಸ್ ಪುಸ್ತಕಗಳು" },
        { value: "66", label: "ಭಾಷೆಗಳು" },
        { value: "ಜಾಹೀರಾತುಗಳಿಲ್ಲ", label: "ಎಂದೆಂದಿಗೂ ಉಚಿತ" },
      ],
    },
    reviews: {
      title: "ನಮ್ಮ ಬಳಕೆದಾರರ ಅಭಿಪ್ರಾಯಗಳು",
      body: "Rafiq Al Muslim ನಿಮಗೆ ನಮಾಝ್ ಸಮಯಗಳನ್ನು ನೆನಪಿಸುತ್ತದೆ, ಅಲ್ಲಾಹನನ್ನು ಸ್ಮರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ ಮತ್ತು ಕುರ್‌ಆನ್‌ನೊಂದಿಗೆ ನಿಮ್ಮನ್ನು ಜೋಡಿಸುತ್ತದೆ.",
      write: "ನಿಮ್ಮ ವಿಮರ್ಶೆ ಬರೆಯಿರಿ",
    },
    contact: {
      title: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
      body: "ಪ್ರಶ್ನೆಗಳು, ಸಲಹೆಗಳು ಅಥವಾ ಸಮಸ್ಯೆಯೇ? ನಮಗೆ ಬರೆಯಿರಿ — ನಾವು ಪ್ರತಿ ಸಂದೇಶವನ್ನು ಓದುತ್ತೇವೆ.",
      message: "ನಿಮ್ಮಿಂದ ಕೇಳಲು ಸಂತೋಷ",
      send: "ಕಳುಹಿಸಿ",
    },
  },
  si: {
    strip: { tagline: "නැමදුමේදී ඔබේ සහකරු", sub: "කුර්ආනය · හදීස් · අද්කාර් · සලාතය — නොමිලේ, දැන්වීම් නොමැතිව" },
    hero: {
      slides: [
        { before: "ඔබේ ස්ථානයට අනුව දිනයේ සහ මාසයේ ", highlight: "සලාත් වේලාවන්", after: " සම්පූර්ණ නිරවද්‍යතාවයෙන් දැනගන්න", body: "ඔබේ නගරයේ නිවැරදි සලාත් වේලාවන් දැනගන්න, සෑම සලාතයකටම අදාන් සමඟ — Rafiq Al Muslim සමඟ." },
        { before: "සෑම මුස්ලිම්වරයෙකුටම අවශ්‍ය කුර්ආනයෙන් සහ සුන්නාවෙන් සහීහ් ", highlight: "අද්කාර් සහ දුආ", after: " බලන්න", body: "උදෑසන සහ සවස අද්කාර්, හිස්නුල් මුස්ලිම් සහ තස්බීහ්, හඬ සහ ගණකය සමඟ." },
        { before: "", highlight: "මදීනා මුස්හෆයෙන්", after: " තෆ්සීර්, පරිවර්තනය සහ පාරායනය සමඟ කුර්ආනය කියවන්න", body: "මදීනාවේ මුද්‍රණය කළ ආකාරයටම සෑම පිටුවක්ම, ඔබේ භාෂාවෙන් ආයාත්වල අර්ථ සමඟ." },
        { before: "ඔබ කොතැනක සිටියත් ", highlight: "කිබ්ලාව", after: " සොයාගෙන අදාන් අසන්න", body: "මාලිමාව, හිරු සහ සඳ, සිතියම — සෑම සලාත් වේලාවකම සම්පූර්ණ තිරයේ අදාන්." },
      ],
      getApp: "Rafiq Al Muslim දැන්ම ලබා ගන්න",
    },
    prayer: { title: "සලාත් වේලාව", more: "තවත්", method: "ක්‍රමය", next: "ඊළඟ සලාතය" },
    articles: { recent: "නවතම ලිපි", mostRead: "වැඩිපුරම කියවූ", viewMore: "තවත් බලන්න" },
    qibla: {
      before: "ඔබ කොතැනක සිටියත්, විවිධ ක්‍රම භාවිතයෙන් ",
      highlight: "කිබ්ලා දිශාව",
      after: " දැනගන්න",
      methods: { compass: "මාලිමාව", sunMoon: "හිරු සහ සඳ", shadow: "සෙවණැල්ල", map: "සිතියම" },
    },
    about: {
      title: "මුස්ලිම්වරයෙකුට අවශ්‍ය සියල්ල, එක් නොමිලේ යෙදුමක",
      body: "Rafiq Al Muslim ඔබට සලාත් වේලාවන් සිහිපත් කරයි, අල්ලාහ්ව සිහි කිරීමට උදව් කරයි, කුර්ආනය සමඟ ඔබව සම්බන්ධ කරයි සහ තවත් යහපත් දේ කිරීමට දිරිමත් කරයි. සෑම මුස්ලිම්වරයෙකුගේම සහකරු.",
      stats: [
        { value: "9", label: "හදීස් පොත්" },
        { value: "66", label: "භාෂා" },
        { value: "දැන්වීම් නැත", label: "සදහටම නොමිලේ" },
      ],
    },
    reviews: {
      title: "අපේ පරිශීලකයින්ගේ අදහස්",
      body: "Rafiq Al Muslim ඔබට සලාත් වේලාවන් සිහිපත් කරයි, අල්ලාහ්ව සිහි කිරීමට උදව් කරයි සහ කුර්ආනය සමඟ ඔබව සම්බන්ධ කරයි.",
      write: "ඔබේ සමාලෝචනය ලියන්න",
    },
    contact: {
      title: "අප අමතන්න",
      body: "ප්‍රශ්න, යෝජනා හෝ ගැටලුවක්ද? අපට ලියන්න — අපි සෑම පණිවිඩයක්ම කියවමු.",
      message: "ඔබෙන් අසන්නට ලැබීම සතුටක්",
      send: "යවන්න",
    },
  },
  mdh: {
    strip: { tagline: "Pagali nengka sa kasimba", sub: "Qur’an · Hadith · Adhkar · Sambayang — da bayad, da ads" },
    hero: {
      slides: [
        { before: "Katawi su ", highlight: "manga waktu nu sambayang", after: " sa kina-ayun sa lugar nengka, para sa gay andu ulan, a matitu sa langun", body: "Katawi su matitu a manga waktu nu sambayang sa syudad nengka, aden bang sa uman sambayang — sa Rafiq Al Muslim." },
        { before: "Ilay su matitu a ", highlight: "adhkar andu duwa", after: " a pumun sa Qur’an andu Sunnah a kailangan nu langun a Muslim", body: "Adhkar sa mapita andu sa malulem, Hisn Al-Muslim andu tasbih, aden suara andu pang-isip." },
        { before: "Batiya su Qur’an sa ", highlight: "Mushaf nu Madinah", after: ", aden tafsir, kasalin andu kapangadi", body: "Uman pahina na mana su kinapamprint sa Madinah, aden ma’na nu manga ayat sa basa nengka." },
        { before: "Ilay su ", highlight: "Qibla", after: " andu pakinegi su bang sa apiya endaw ka", body: "Kumpas, senang andu ulan, andu mapa — andu bang a sampay sa langun a screen sa uman waktu nu sambayang." },
      ],
      getApp: "Kuwa su Rafiq Al Muslim sa kanu",
    },
    prayer: { title: "Waktu nu sambayang", more: "Madakel pan", method: "Lalan", next: "Sambayang a mawli" },
    articles: { recent: "Manga bagu a artikulo", mostRead: "Pinakamadakel a nabatya", viewMore: "Ilay pan" },
    qibla: {
      before: "Katawi su ",
      highlight: "lalan nu Qibla",
      after: " sa apiya endaw ka, sa manga lalan a mabida",
      methods: { compass: "kumpas", sunMoon: "senang andu ulan", shadow: "alung", map: "mapa" },
    },
    about: {
      title: "Langun a kailangan nu Muslim, sa sabuwa a app a da bayad",
      body: "Su Rafiq Al Muslim na pedtadmanen ka sa manga waktu nu sambayang, tabanganan ka sa kadtadem sa Allah, idsugpat ka sa Qur’an andu pagilayan ka a mapiya pan. Pagali nu langun a Muslim.",
      stats: [
        { value: "9", label: "Manga kitab nu hadith" },
        { value: "66", label: "Manga basa" },
        { value: "Da ads", label: "Da bayad sa taman" },
      ],
    },
    reviews: {
      title: "Manga pamikir nu manga pedgamit lekami",
      body: "Su Rafiq Al Muslim na pedtadmanen ka sa manga waktu nu sambayang, tabanganan ka sa kadtadem sa Allah andu idsugpat ka sa Qur’an.",
      write: "Isulat su pamikir nengka",
    },
    contact: {
      title: "Kauma sa lekami",
      body: "Aden pedsan, pamikir atawka problema? Sulati kami — babatyan nami su langun a sulat.",
      message: "Kalilinyan nami i makineg kanu",
      send: "Ipaawid",
    },
  },
  ceb: {
    strip: { tagline: "Imong kauban sa pagsimba", sub: "Qur’an · Hadith · Adhkar · Pag-ampo — libre, walay ads" },
    hero: {
      slides: [
        { before: "Hibaloi ang ", highlight: "mga oras sa pag-ampo", after: " sumala sa imong lokasyon, alang sa adlaw ug bulan, sa hingpit nga katukma", body: "Hibaloi ang eksaktong mga oras sa pag-ampo sa imong siyudad, uban ang adhan sa matag pag-ampo — uban sa Rafiq Al Muslim." },
        { before: "Susiha ang tinuod nga ", highlight: "adhkar ug mga dua", after: " gikan sa Qur’an ug Sunnah nga gikinahanglan sa matag Muslim", body: "Adhkar sa buntag ug gabii, Hisn Al-Muslim ug tasbih, uban ang audio ug counter." },
        { before: "Basaha ang Qur’an sa ", highlight: "Mushaf sa Madinah", after: ", uban ang tafsir, hubad ug pagbasa", body: "Matag panid sama sa giimprinta sa Madinah, uban ang kahulogan sa mga bersikulo sa imong pinulongan." },
        { before: "Pangitaa ang ", highlight: "Qibla", after: " ug paminawa ang adhan bisan asa ka", body: "Kompas, adlaw ug bulan, ug mapa — ug full-screen nga adhan sa matag oras sa pag-ampo." },
      ],
      getApp: "Kuhaa ang Rafiq Al Muslim karon",
    },
    prayer: { title: "Oras sa pag-ampo", more: "Dugang pa", method: "Paagi", next: "Sunod nga pag-ampo" },
    articles: { recent: "Bag-ong mga artikulo", mostRead: "Labing gibasa", viewMore: "Tan-awa pa" },
    qibla: {
      before: "Hibaloi ang ",
      highlight: "direksyon sa Qibla",
      after: " bisan asa ka, gamit ang lain-laing paagi",
      methods: { compass: "kompas", sunMoon: "adlaw ug bulan", shadow: "landong", map: "mapa" },
    },
    about: {
      title: "Tanan nga gikinahanglan sa Muslim, sa usa ka libre nga app",
      body: "Ang Rafiq Al Muslim magpahinumdom kanimo sa mga oras sa pag-ampo, motabang kanimo sa paghinumdom sa Allah, magkonektar kanimo sa Qur’an ug magdasig kanimo sa pagbuhat og dugang kaayohan. Ang kauban sa matag Muslim.",
      stats: [
        { value: "9", label: "Mga libro sa hadith" },
        { value: "66", label: "Mga pinulongan" },
        { value: "Walay ads", label: "Libre hangtod sa hangtod" },
      ],
    },
    reviews: {
      title: "Mga opinyon sa among mga user",
      body: "Ang Rafiq Al Muslim magpahinumdom kanimo sa mga oras sa pag-ampo, motabang kanimo sa paghinumdom sa Allah ug magkonektar kanimo sa Qur’an.",
      write: "Isulat ang imong review",
    },
    contact: {
      title: "Kontaka Kami",
      body: "Pangutana, sugyot o problema? Sulati kami — among basahon ang matag mensahe.",
      message: "Malipay kami nga makadungog gikan kanimo",
      send: "Ipadala",
    },
  },
  km: {
    strip: { tagline: "ដៃគូរបស់អ្នកក្នុងការគោរពសក្ការៈ", sub: "គម្ពីរគួរអាន · ហាទីស · អាហ្សកា · សឡាត — ឥតគិតថ្លៃ គ្មានការផ្សាយពាណិជ្ជកម្ម" },
    hero: {
      slides: [
        { before: "ស្គាល់", highlight: "ម៉ោងសឡាត", after: "តាមទីតាំងរបស់អ្នក សម្រាប់ថ្ងៃ និងខែ ដោយភាពត្រឹមត្រូវពេញលេញ", body: "ស្គាល់ម៉ោងសឡាតពិតប្រាកដសម្រាប់ទីក្រុងរបស់អ្នក ជាមួយអាហ្សានគ្រប់ពេលសឡាត — ជាមួយ Rafiq Al Muslim។" },
        { before: "រុករក", highlight: "អាហ្សកា និងឌូអា", after: "ត្រឹមត្រូវពីគម្ពីរគួរអាន និងស៊ុនណះ ដែលមូស្លីមគ្រប់រូបត្រូវការ", body: "អាហ្សកាពេលព្រឹក និងពេលល្ងាច ហ៊ិសនុលមូស្លីម និងតាសប៊ីហ៍ ជាមួយសំឡេង និងឧបករណ៍រាប់។" },
        { before: "អានគម្ពីរគួរអានក្នុង", highlight: "មូស្ហាហ្វម៉ាឌីណះ", after: " ជាមួយតាហ្វសៀរ ការបកប្រែ និងការសូត្រ", body: "គ្រប់ទំព័រដូចបានបោះពុម្ពនៅម៉ាឌីណះ ជាមួយអត្ថន័យនៃអាយ៉ាត់ជាភាសារបស់អ្នក។" },
        { before: "ស្វែងរក", highlight: "គិបឡាត់", after: " និងស្ដាប់អាហ្សាន ទោះអ្នកនៅទីណាក៏ដោយ", body: "ត្រីវិស័យ ព្រះអាទិត្យ និងព្រះចន្ទ និងផែនទី — និងអាហ្សានពេញអេក្រង់គ្រប់ម៉ោងសឡាត។" },
      ],
      getApp: "ទាញយក Rafiq Al Muslim ឥឡូវនេះ",
    },
    prayer: { title: "ម៉ោងសឡាត", more: "ច្រើនទៀត", method: "វិធីសាស្ត្រ", next: "សឡាតបន្ទាប់" },
    articles: { recent: "អត្ថបទថ្មីៗ", mostRead: "អានច្រើនបំផុត", viewMore: "មើលបន្ថែម" },
    qibla: {
      before: "ស្គាល់",
      highlight: "ទិសគិបឡាត់",
      after: " ទោះអ្នកនៅទីណាក៏ដោយ ដោយប្រើវិធីសាស្ត្រផ្សេងៗ",
      methods: { compass: "ត្រីវិស័យ", sunMoon: "ព្រះអាទិត្យ និងព្រះចន្ទ", shadow: "ស្រមោល", map: "ផែនទី" },
    },
    about: {
      title: "អ្វីៗទាំងអស់ដែលមូស្លីមត្រូវការ ក្នុងកម្មវិធីឥតគិតថ្លៃតែមួយ",
      body: "Rafiq Al Muslim រំលឹកអ្នកពីម៉ោងសឡាត ជួយអ្នកឱ្យរំលឹកដល់អល់ឡោះ ភ្ជាប់អ្នកជាមួយគម្ពីរគួរអាន និងលើកទឹកចិត្តអ្នកឱ្យធ្វើអំពើល្អបន្ថែមទៀត។ ដៃគូរបស់មូស្លីមគ្រប់រូប។",
      stats: [
        { value: "9", label: "សៀវភៅហាទីស" },
        { value: "66", label: "ភាសា" },
        { value: "គ្មានការផ្សាយពាណិជ្ជកម្ម", label: "ឥតគិតថ្លៃជារៀងរហូត" },
      ],
    },
    reviews: {
      title: "មតិរបស់អ្នកប្រើប្រាស់យើង",
      body: "Rafiq Al Muslim រំលឹកអ្នកពីម៉ោងសឡាត ជួយអ្នកឱ្យរំលឹកដល់អល់ឡោះ និងភ្ជាប់អ្នកជាមួយគម្ពីរគួរអាន។",
      write: "សរសេរមតិរបស់អ្នក",
    },
    contact: {
      title: "ទាក់ទងមកយើង",
      body: "មានសំណួរ សំណូមពរ ឬបញ្ហា? សរសេរមកយើង — យើងអានគ្រប់សារ។",
      message: "រីករាយដែលបានឮពីអ្នក",
      send: "ផ្ញើ",
    },
  },
  vi: {
    strip: { tagline: "Người bạn đồng hành trong thờ phụng", sub: "Qur’an · Hadith · Adhkar · Salah — miễn phí, không quảng cáo" },
    hero: {
      slides: [
        { before: "Biết ", highlight: "giờ Salah", after: " theo vị trí của bạn, cho cả ngày và tháng, với độ chính xác hoàn toàn", body: "Biết chính xác giờ Salah cho thành phố của bạn, với Adhan vào mỗi lần Salah — cùng Rafiq Al Muslim." },
        { before: "Khám phá ", highlight: "adhkar và du’a", after: " chính xác từ Qur’an và Sunnah mà mọi người Muslim đều cần", body: "Adhkar buổi sáng và buổi tối, Hisn Al-Muslim và tasbih, có âm thanh và bộ đếm." },
        { before: "Đọc Qur’an trong ", highlight: "Mushaf Madinah", after: ", với tafsir, bản dịch và giọng đọc", body: "Mỗi trang như bản in tại Madinah, cùng ý nghĩa các câu kinh bằng ngôn ngữ của bạn." },
        { before: "Tìm ", highlight: "Qiblah", after: " và nghe Adhan dù bạn ở đâu", body: "La bàn, mặt trời và mặt trăng, bản đồ — và Adhan toàn màn hình vào mỗi giờ Salah." },
      ],
      getApp: "Tải Rafiq Al Muslim ngay",
    },
    prayer: { title: "Giờ Salah", more: "Thêm", method: "Phương pháp", next: "Lần Salah kế tiếp" },
    articles: { recent: "Bài viết mới", mostRead: "Đọc nhiều nhất", viewMore: "Xem thêm" },
    qibla: {
      before: "Biết ",
      highlight: "hướng Qiblah",
      after: " dù bạn ở đâu, bằng nhiều cách khác nhau",
      methods: { compass: "la bàn", sunMoon: "mặt trời & mặt trăng", shadow: "bóng", map: "bản đồ" },
    },
    about: {
      title: "Mọi thứ người Muslim cần, trong một ứng dụng miễn phí",
      body: "Rafiq Al Muslim nhắc bạn giờ Salah, giúp bạn tưởng nhớ Allah, kết nối bạn với Qur’an và khuyến khích bạn làm thêm nhiều điều tốt. Người bạn đồng hành của mọi người Muslim.",
      stats: [
        { value: "9", label: "Bộ sách Hadith" },
        { value: "66", label: "Ngôn ngữ" },
        { value: "Không quảng cáo", label: "Miễn phí mãi mãi" },
      ],
    },
    reviews: {
      title: "Ý kiến người dùng",
      body: "Rafiq Al Muslim nhắc bạn giờ Salah, giúp bạn tưởng nhớ Allah và kết nối bạn với Qur’an.",
      write: "Viết đánh giá",
    },
    contact: {
      title: "Liên hệ",
      body: "Có câu hỏi, góp ý hay gặp sự cố? Hãy viết cho chúng tôi — chúng tôi đọc mọi tin nhắn.",
      message: "Rất vui được nghe từ bạn",
      send: "Gửi",
    },
  },
  ja: {
    strip: { tagline: "信仰生活のパートナー", sub: "クルアーン · ハディース · ズィクル · 礼拝 — 無料・広告なし" },
    hero: {
      slides: [
        { before: "現在地に合わせた一日・一か月の", highlight: "礼拝時刻", after: "を正確に確認", body: "あなたの街の正確な礼拝時刻を、毎回の礼拝のアザーンとともに — Rafiq Al Muslim で。" },
        { before: "すべてのムスリムに必要な、クルアーンとスンナからの正しい", highlight: "ズィクルとドゥアー", after: "を閲覧", body: "朝夕のズィクル、ヒスン・アル＝ムスリム、タスビーフを、音声とカウンター付きで。" },
        { before: "", highlight: "マディーナ版ムスハフ", after: "でクルアーンを読む — タフスィール、翻訳、読誦付き", body: "マディーナで印刷されたままの各ページを、あなたの言語による節の意味とともに。" },
        { before: "どこにいても", highlight: "キブラ", after: "を見つけ、アザーンを聴く", body: "コンパス、太陽と月、地図 — そして礼拝時刻ごとの全画面アザーン。" },
      ],
      getApp: "今すぐ Rafiq Al Muslim を入手",
    },
    prayer: { title: "礼拝時刻", more: "もっと見る", method: "計算方法", next: "次の礼拝" },
    articles: { recent: "最新記事", mostRead: "よく読まれている記事", viewMore: "もっと見る" },
    qibla: {
      before: "どこにいても、さまざまな方法で",
      highlight: "キブラの方向",
      after: "がわかります",
      methods: { compass: "コンパス", sunMoon: "太陽と月", shadow: "影", map: "地図" },
    },
    about: {
      title: "ムスリムに必要なすべてを、ひとつの無料アプリに",
      body: "Rafiq Al Muslim は礼拝時刻を知らせ、アッラーを念じる助けとなり、クルアーンとあなたをつなぎ、より多くの善行を後押しします。すべてのムスリムのパートナー。",
      stats: [
        { value: "9", label: "ハディース集" },
        { value: "66", label: "言語" },
        { value: "広告なし", label: "ずっと無料" },
      ],
    },
    reviews: {
      title: "ユーザーの声",
      body: "Rafiq Al Muslim は礼拝時刻を知らせ、アッラーを念じる助けとなり、クルアーンとあなたをつなぎます。",
      write: "レビューを書く",
    },
    contact: {
      title: "お問い合わせ",
      body: "ご質問、ご提案、不具合などはお気軽にどうぞ — すべてのメッセージに目を通しています。",
      message: "ご連絡をお待ちしています",
      send: "送信",
    },
  },
  sv: {
    strip: { tagline: "Din följeslagare i tillbedjan", sub: "Koranen · Hadith · Adhkar · Bön — gratis, utan annonser" },
    hero: {
      slides: [
        { before: "Se ", highlight: "bönetiderna", after: " för din plats, för dagen och månaden, med full noggrannhet", body: "Se exakta bönetider för din stad, med adhan vid varje bön — med Rafiq Al Muslim." },
        { before: "Bläddra bland autentiska ", highlight: "adhkar och duas", after: " från Koranen och sunna som varje muslim behöver", body: "Morgon- och kvällsadhkar, Hisn al-Muslim och tasbih, med ljud och räknare." },
        { before: "Läs Koranen i ", highlight: "Medinamushafen", after: ", med tafsir, översättning och recitation", body: "Varje sida som den trycktes i Medina, med versernas betydelse på ditt språk." },
        { before: "Hitta ", highlight: "qibla", after: " och hör adhan var du än är", body: "Kompass, sol och måne och karta — och adhan i helskärm vid varje bönetid." },
      ],
      getApp: "Hämta Rafiq Al Muslim nu",
    },
    prayer: { title: "Bönetid", more: "Mer", method: "Metod", next: "Nästa bön" },
    articles: { recent: "Senaste artiklar", mostRead: "Mest lästa", viewMore: "Visa fler" },
    qibla: {
      before: "Se ",
      highlight: "qiblans riktning",
      after: " var du än är, med olika metoder",
      methods: { compass: "kompass", sunMoon: "sol & måne", shadow: "skugga", map: "karta" },
    },
    about: {
      title: "Allt en muslim behöver, i en gratis app",
      body: "Rafiq Al Muslim påminner dig om bönetiderna, hjälper dig att minnas Allah, knyter dig till Koranen och uppmuntrar dig att göra mer gott. Varje muslims följeslagare.",
      stats: [
        { value: "9", label: "Hadithböcker" },
        { value: "66", label: "Språk" },
        { value: "Inga annonser", label: "Gratis för alltid" },
      ],
    },
    reviews: {
      title: "Våra användares åsikter",
      body: "Rafiq Al Muslim påminner dig om bönetiderna, hjälper dig att minnas Allah och knyter dig till Koranen.",
      write: "Skriv ditt omdöme",
    },
    contact: {
      title: "Kontakta oss",
      body: "Frågor, förslag eller problem? Skriv till oss — vi läser varje meddelande.",
      message: "Vi hör gärna från dig",
      send: "Skicka",
    },
  },
  ro: {
    strip: { tagline: "Însoțitorul tău în adorare", sub: "Coran · Hadith · Adhkar · Rugăciune — gratuit, fără reclame" },
    hero: {
      slides: [
        { before: "Află ", highlight: "orele de rugăciune", after: " după locația ta, pentru zi și lună, cu deplină exactitate", body: "Află orele exacte de rugăciune pentru orașul tău, cu adhan la fiecare rugăciune — cu Rafiq Al Muslim." },
        { before: "Răsfoiește ", highlight: "adhkar și dua", after: " autentice din Coran și Sunna, de care are nevoie orice musulman", body: "Adhkar de dimineață și de seară, Hisn Al-Muslim și tasbih, cu audio și contor." },
        { before: "Citește Coranul în ", highlight: "Mushaf-ul de la Medina", after: ", cu tafsir, traducere și recitare", body: "Fiecare pagină așa cum a fost tipărită la Medina, cu înțelesul versetelor în limba ta." },
        { before: "Găsește ", highlight: "qibla", after: " și ascultă adhanul oriunde te-ai afla", body: "Busolă, soare și lună și hartă — și adhan pe tot ecranul la fiecare oră de rugăciune." },
      ],
      getApp: "Descarcă Rafiq Al Muslim acum",
    },
    prayer: { title: "Ora rugăciunii", more: "Mai mult", method: "Metodă", next: "Următoarea rugăciune" },
    articles: { recent: "Articole recente", mostRead: "Cele mai citite", viewMore: "Vezi mai multe" },
    qibla: {
      before: "Află ",
      highlight: "direcția qibla",
      after: " oriunde te-ai afla, prin metode diferite",
      methods: { compass: "busolă", sunMoon: "soare și lună", shadow: "umbră", map: "hartă" },
    },
    about: {
      title: "Tot ce are nevoie un musulman, într-o singură aplicație gratuită",
      body: "Rafiq Al Muslim îți amintește orele de rugăciune, te ajută să-L pomenești pe Allah, te leagă de Coran și te îndeamnă să faci mai mult bine. Însoțitorul oricărui musulman.",
      stats: [
        { value: "9", label: "Cărți de hadith" },
        { value: "66", label: "Limbi" },
        { value: "Fără reclame", label: "Gratuit pentru totdeauna" },
      ],
    },
    reviews: {
      title: "Părerile utilizatorilor noștri",
      body: "Rafiq Al Muslim îți amintește orele de rugăciune, te ajută să-L pomenești pe Allah și te leagă de Coran.",
      write: "Scrie recenzia ta",
    },
    contact: {
      title: "Contactează-ne",
      body: "Întrebări, sugestii sau o problemă? Scrie-ne — citim fiecare mesaj.",
      message: "Ne bucurăm să auzim de la tine",
      send: "Trimite",
    },
  },
  sr: {
    strip: { tagline: "Ваш сапутник у ибадету", sub: "Кур'ан · Хадис · Зикрови · Намаз — бесплатно, без реклама" },
    hero: {
      slides: [
        { before: "Сазнајте ", highlight: "времена намаза", after: " према вашој локацији, за дан и месец, потпуно тачно", body: "Сазнајте тачна времена намаза за ваш град, уз езан за сваки намаз — уз Rafiq Al Muslim." },
        { before: "Прегледајте веродостојне ", highlight: "зикрове и дове", after: " из Кур'ана и суннета, потребне сваком муслиману", body: "Јутарњи и вечерњи зикрови, Хисну-л-муслим и тесбих, са звуком и бројачем." },
        { before: "Читајте Кур'ан у ", highlight: "Мединском мусхафу", after: ", са тефсиром, преводом и учењем", body: "Свака страница онако како је штампана у Медини, са значењем ајета на вашем језику." },
        { before: "Пронађите ", highlight: "киблу", after: " и слушајте езан где год да сте", body: "Компас, сунце и месец и мапа — и езан преко целог екрана у свако време намаза." },
      ],
      getApp: "Преузмите Rafiq Al Muslim сада",
    },
    prayer: { title: "Време намаза", more: "Више", method: "Метод", next: "Следећи намаз" },
    articles: { recent: "Најновији чланци", mostRead: "Најчитаније", viewMore: "Прикажи више" },
    qibla: {
      before: "Сазнајте ",
      highlight: "правац кибле",
      after: " где год да сте, на различите начине",
      methods: { compass: "компас", sunMoon: "сунце и месец", shadow: "сенка", map: "мапа" },
    },
    about: {
      title: "Све што муслиману треба, у једној бесплатној апликацији",
      body: "Rafiq Al Muslim вас подсећа на времена намаза, помаже вам да спомињете Аллаха, повезује вас са Кур'аном и подстиче вас да чините више добра. Сапутник сваког муслимана.",
      stats: [
        { value: "9", label: "Збирки хадиса" },
        { value: "66", label: "Језика" },
        { value: "Без реклама", label: "Заувек бесплатно" },
      ],
    },
    reviews: {
      title: "Мишљења наших корисника",
      body: "Rafiq Al Muslim вас подсећа на времена намаза, помаже вам да спомињете Аллаха и повезује вас са Кур'аном.",
      write: "Напишите рецензију",
    },
    contact: {
      title: "Контактирајте нас",
      body: "Питања, предлози или проблем? Пишите нам — читамо сваку поруку.",
      message: "Радо ћемо вас чути",
      send: "Пошаљи",
    },
  },
  hr: {
    strip: { tagline: "Vaš suputnik u ibadetu", sub: "Kur'an · Hadis · Zikrovi · Namaz — besplatno, bez oglasa" },
    hero: {
      slides: [
        { before: "Saznajte ", highlight: "vremena namaza", after: " prema vašoj lokaciji, za dan i mjesec, potpuno točno", body: "Saznajte točna vremena namaza za vaš grad, uz ezan za svaki namaz — uz Rafiq Al Muslim." },
        { before: "Pregledajte vjerodostojne ", highlight: "zikrove i dove", after: " iz Kur'ana i sunneta, potrebne svakom muslimanu", body: "Jutarnji i večernji zikrovi, Hisnul-muslim i tesbih, sa zvukom i brojačem." },
        { before: "Čitajte Kur'an u ", highlight: "Medinskom mushafu", after: ", s tefsirom, prijevodom i učenjem", body: "Svaka stranica onako kako je tiskana u Medini, sa značenjem ajeta na vašem jeziku." },
        { before: "Pronađite ", highlight: "kiblu", after: " i slušajte ezan gdje god bili", body: "Kompas, sunce i mjesec te karta — i ezan preko cijelog zaslona u svako vrijeme namaza." },
      ],
      getApp: "Preuzmite Rafiq Al Muslim odmah",
    },
    prayer: { title: "Vrijeme namaza", more: "Više", method: "Metoda", next: "Sljedeći namaz" },
    articles: { recent: "Najnoviji članci", mostRead: "Najčitanije", viewMore: "Prikaži više" },
    qibla: {
      before: "Saznajte ",
      highlight: "smjer kible",
      after: " gdje god bili, na različite načine",
      methods: { compass: "kompas", sunMoon: "sunce i mjesec", shadow: "sjena", map: "karta" },
    },
    about: {
      title: "Sve što muslimanu treba, u jednoj besplatnoj aplikaciji",
      body: "Rafiq Al Muslim podsjeća vas na vremena namaza, pomaže vam da spominjete Allaha, povezuje vas s Kur'anom i potiče vas da činite više dobra. Suputnik svakog muslimana.",
      stats: [
        { value: "9", label: "Zbirki hadisa" },
        { value: "66", label: "Jezika" },
        { value: "Bez oglasa", label: "Zauvijek besplatno" },
      ],
    },
    reviews: {
      title: "Mišljenja naših korisnika",
      body: "Rafiq Al Muslim podsjeća vas na vremena namaza, pomaže vam da spominjete Allaha i povezuje vas s Kur'anom.",
      write: "Napišite recenziju",
    },
    contact: {
      title: "Kontaktirajte nas",
      body: "Pitanja, prijedlozi ili problem? Pišite nam — čitamo svaku poruku.",
      message: "Rado ćemo vas čuti",
      send: "Pošalji",
    },
  },
  mk: {
    strip: { tagline: "Вашиот придружник во ибадетот", sub: "Куран · Хадис · Зикрови · Намаз — бесплатно, без реклами" },
    hero: {
      slides: [
        { before: "Дознајте ги ", highlight: "времињата на намазот", after: " според вашата локација, за денот и месецот, целосно точно", body: "Дознајте ги точните времиња на намазот за вашиот град, со езан за секој намаз — со Rafiq Al Muslim." },
        { before: "Прегледајте ги веродостојните ", highlight: "зикрови и дови", after: " од Куранот и Сунетот што му се потребни на секој муслиман", body: "Утрински и вечерни зикрови, Хиснул-муслим и тесбих, со звук и бројач." },
        { before: "Читајте го Куранот во ", highlight: "Мединскиот Мусхаф", after: ", со тефсир, превод и учење", body: "Секоја страница онака како што е печатена во Медина, со значењето на ајетите на вашиот јазик." },
        { before: "Пронајдете ја ", highlight: "киблата", after: " и слушајте го езанот каде и да сте", body: "Компас, сонце и месечина и мапа — и езан на цел екран во секое време на намаз." },
      ],
      getApp: "Преземете го Rafiq Al Muslim сега",
    },
    prayer: { title: "Време на намаз", more: "Повеќе", method: "Метод", next: "Следен намаз" },
    articles: { recent: "Најнови статии", mostRead: "Најчитани", viewMore: "Види повеќе" },
    qibla: {
      before: "Дознајте го ",
      highlight: "правецот на киблата",
      after: " каде и да сте, на различни начини",
      methods: { compass: "компас", sunMoon: "сонце и месечина", shadow: "сенка", map: "мапа" },
    },
    about: {
      title: "Сè што му треба на муслиманот, во една бесплатна апликација",
      body: "Rafiq Al Muslim ве потсетува на времињата на намазот, ви помага да го спомнувате Аллах, ве поврзува со Куранот и ве поттикнува да правите повеќе добро. Придружник на секој муслиман.",
      stats: [
        { value: "9", label: "Збирки хадиси" },
        { value: "66", label: "Јазици" },
        { value: "Без реклами", label: "Засекогаш бесплатно" },
      ],
    },
    reviews: {
      title: "Мислењата на нашите корисници",
      body: "Rafiq Al Muslim ве потсетува на времињата на намазот, ви помага да го спомнувате Аллах и ве поврзува со Куранот.",
      write: "Напишете рецензија",
    },
    contact: {
      title: "Контактирајте нè",
      body: "Прашања, предлози или проблем? Пишете ни — ја читаме секоја порака.",
      message: "Со радост ќе ве слушнеме",
      send: "Испрати",
    },
  },
  lt: {
    strip: { tagline: "Jūsų palydovas garbinime", sub: "Koranas · Hadisai · Zikrai · Malda — nemokamai, be reklamų" },
    hero: {
      slides: [
        { before: "Sužinokite ", highlight: "maldų laikus", after: " pagal savo vietą, dienai ir mėnesiui, visiškai tiksliai", body: "Sužinokite tikslius savo miesto maldų laikus su azanu kiekvienai maldai — su Rafiq Al Muslim." },
        { before: "Naršykite patikimus ", highlight: "zikrus ir dua", after: " iš Korano ir sunos, kurių reikia kiekvienam musulmonui", body: "Rytiniai ir vakariniai zikrai, Hisn al-Muslim ir tasbihas, su garsu ir skaitikliu." },
        { before: "Skaitykite Koraną ", highlight: "Medinos mushafe", after: ", su tafsyru, vertimu ir recitacija", body: "Kiekvienas puslapis toks, koks išspausdintas Medinoje, su ajų reikšmėmis jūsų kalba." },
        { before: "Raskite ", highlight: "kiblą", after: " ir klausykitės azano, kad ir kur būtumėte", body: "Kompasas, saulė ir mėnulis bei žemėlapis — ir azanas per visą ekraną kiekvienu maldos laiku." },
      ],
      getApp: "Gaukite Rafiq Al Muslim dabar",
    },
    prayer: { title: "Maldos laikas", more: "Daugiau", method: "Metodas", next: "Kita malda" },
    articles: { recent: "Naujausi straipsniai", mostRead: "Skaitomiausi", viewMore: "Rodyti daugiau" },
    qibla: {
      before: "Sužinokite ",
      highlight: "kiblos kryptį",
      after: ", kad ir kur būtumėte, įvairiais būdais",
      methods: { compass: "kompasas", sunMoon: "saulė ir mėnulis", shadow: "šešėlis", map: "žemėlapis" },
    },
    about: {
      title: "Viskas, ko reikia musulmonui, vienoje nemokamoje programėlėje",
      body: "Rafiq Al Muslim primena maldų laikus, padeda minėti Allahą, sieja jus su Koranu ir skatina daryti daugiau gero. Kiekvieno musulmono palydovas.",
      stats: [
        { value: "9", label: "Hadisų knygos" },
        { value: "66", label: "Kalbos" },
        { value: "Be reklamų", label: "Visada nemokamai" },
      ],
    },
    reviews: {
      title: "Mūsų naudotojų nuomonės",
      body: "Rafiq Al Muslim primena maldų laikus, padeda minėti Allahą ir sieja jus su Koranu.",
      write: "Parašykite atsiliepimą",
    },
    contact: {
      title: "Susisiekite su mumis",
      body: "Klausimai, pasiūlymai ar problema? Parašykite mums — skaitome kiekvieną žinutę.",
      message: "Mielai jus išgirsime",
      send: "Siųsti",
    },
  },
  ka: {
    strip: { tagline: "თქვენი თანამგზავრი ღვთისმსახურებაში", sub: "ყურანი · ჰადისი · ზიქრები · ლოცვა — უფასოდ, რეკლამის გარეშე" },
    hero: {
      slides: [
        { before: "გაიგეთ ", highlight: "ლოცვის დროები", after: " თქვენი მდებარეობის მიხედვით, დღისა და თვისთვის, სრული სიზუსტით", body: "გაიგეთ თქვენი ქალაქის ლოცვის ზუსტი დროები, აზანით ყოველ ლოცვაზე — Rafiq Al Muslim-ით." },
        { before: "დაათვალიერეთ ყურანიდან და სუნნადან სანდო ", highlight: "ზიქრები და დუები", after: ", რომლებიც ყველა მუსლიმს სჭირდება", body: "დილისა და საღამოს ზიქრები, ჰისნ ალ-მუსლიმ და თესბიჰი, ხმითა და მთვლელით." },
        { before: "წაიკითხეთ ყურანი ", highlight: "მედინურ მუსჰაფში", after: " — თაფსირით, თარგმანითა და კითხვით", body: "ყოველი გვერდი ისე, როგორც მედინაში დაიბეჭდა, აიათების მნიშვნელობით თქვენს ენაზე." },
        { before: "იპოვეთ ", highlight: "ყიბლა", after: " და მოისმინეთ აზანი, სადაც არ უნდა იყოთ", body: "კომპასი, მზე და მთვარე და რუკა — და სრულეკრანიანი აზანი ლოცვის ყოველ დროს." },
      ],
      getApp: "ჩამოტვირთეთ Rafiq Al Muslim ახლავე",
    },
    prayer: { title: "ლოცვის დრო", more: "მეტი", method: "მეთოდი", next: "შემდეგი ლოცვა" },
    articles: { recent: "ბოლო სტატიები", mostRead: "ყველაზე წაკითხული", viewMore: "მეტის ნახვა" },
    qibla: {
      before: "გაიგეთ ",
      highlight: "ყიბლის მიმართულება",
      after: ", სადაც არ უნდა იყოთ, სხვადასხვა მეთოდით",
      methods: { compass: "კომპასი", sunMoon: "მზე და მთვარე", shadow: "ჩრდილი", map: "რუკა" },
    },
    about: {
      title: "ყველაფერი, რაც მუსლიმს სჭირდება, ერთ უფასო აპში",
      body: "Rafiq Al Muslim შეგახსენებთ ლოცვის დროებს, დაგეხმარებათ ალლაჰის ხსენებაში, დაგაკავშირებთ ყურანთან და გაგამხნევებთ მეტი სიკეთის კეთებისკენ. ყველა მუსლიმის თანამგზავრი.",
      stats: [
        { value: "9", label: "ჰადისების წიგნი" },
        { value: "66", label: "ენა" },
        { value: "რეკლამის გარეშე", label: "სამუდამოდ უფასო" },
      ],
    },
    reviews: {
      title: "ჩვენი მომხმარებლების აზრი",
      body: "Rafiq Al Muslim შეგახსენებთ ლოცვის დროებს, დაგეხმარებათ ალლაჰის ხსენებაში და დაგაკავშირებთ ყურანთან.",
      write: "დაწერეთ შეფასება",
    },
    contact: {
      title: "დაგვიკავშირდით",
      body: "კითხვა, შემოთავაზება ან პრობლემა? მოგვწერეთ — ყველა შეტყობინებას ვკითხულობთ.",
      message: "სიამოვნებით მოგისმენთ",
      send: "გაგზავნა",
    },
  },
};
