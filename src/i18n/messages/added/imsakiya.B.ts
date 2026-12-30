import type { ImsakiyaMsg } from "../imsakiya";
import type { LocaleB } from "../../config";

export const imsakiyaMsgB: Record<LocaleB, ImsakiyaMsg> = {
  ln: {
    description:
      "Imsakiya ya Ramadan mpo na engumba na yo: Imsak, Fajr, Dhuhr, Asr, Maghrib (Iftar) mpe Isha mpo na mokolo moko na moko ya Ramadan, ebongami mpo na kobimisa na papye.",
    theme: "Langi",
    themes: { night: "Butu", sunset: "Kolala ya moi", day: "Moi" },
    imsakNote: "Imsak emonisami miniti 10 liboso ya Fajr, mpo na komibatela; kokila bilei ebandaka na Fajr.",
    daysLeft: "Ramadan ekobanda na mikolo {{n}}",
    started: "Ramadan Mubarak",
  },
  as: {
    description:
      "আপোনাৰ চহৰৰ বাবে ৰমজানৰ ইমছাকিয়া: ৰমজানৰ প্ৰতিটো দিনৰ ইমছাক, ফজৰ, যোহৰ, আছৰ, মাগৰিব (ইফতাৰ) আৰু এশা, প্ৰিণ্ট কৰিবলৈ সাজু।",
    theme: "ৰং",
    themes: { night: "ৰাতি", sunset: "সূৰ্যাস্ত", day: "দিন" },
    imsakNote: "সাৱধানতাৰ বাবে ইমছাক ফজৰৰ 10 মিনিট আগত দেখুওৱা হয়; ৰোজা ফজৰৰ পৰা আৰম্ভ হয়।",
    daysLeft: "ৰমজান আৰম্ভ হ'বলৈ {{n}} দিন বাকী",
    started: "ৰমজান মোবাৰক",
  },
  te: {
    description:
      "మీ నగరానికి రమదాన్ ఇమ్సాకియా: రమదాన్‌లోని ప్రతి రోజుకు ఇమ్సాక్, ఫజ్ర్, జుహ్ర్, అస్ర్, మగ్రిబ్ (ఇఫ్తార్) మరియు ఇషా, ప్రింట్ చేయడానికి సిద్ధంగా.",
    theme: "రంగు",
    themes: { night: "రాత్రి", sunset: "సూర్యాస్తమయం", day: "పగలు" },
    imsakNote: "జాగ్రత్త కోసం ఇమ్సాక్ ఫజ్ర్‌కు 10 నిమిషాల ముందు చూపబడుతుంది; ఉపవాసం ఫజ్ర్‌తో ప్రారంభమవుతుంది.",
    daysLeft: "రమదాన్ {{n}} రోజుల్లో ప్రారంభమవుతుంది",
    started: "రమదాన్ ముబారక్",
  },
  kn: {
    description:
      "ನಿಮ್ಮ ನಗರಕ್ಕಾಗಿ ರಮಝಾನ್ ಇಮ್ಸಾಕಿಯ್ಯಾ: ರಮಝಾನ್‌ನ ಪ್ರತಿದಿನದ ಇಮ್ಸಾಕ್, ಫಜ್ರ್, ಝುಹ್ರ್, ಅಸ್ರ್, ಮಗ್ರಿಬ್ (ಇಫ್ತಾರ್) ಮತ್ತು ಇಶಾ, ಮುದ್ರಿಸಲು ಸಿದ್ಧ.",
    theme: "ಬಣ್ಣ",
    themes: { night: "ರಾತ್ರಿ", sunset: "ಸೂರ್ಯಾಸ್ತ", day: "ಹಗಲು" },
    imsakNote: "ಎಚ್ಚರಿಕೆಗಾಗಿ ಇಮ್ಸಾಕ್ ಅನ್ನು ಫಜ್ರ್‌ಗಿಂತ 10 ನಿಮಿಷ ಮೊದಲು ತೋರಿಸಲಾಗುತ್ತದೆ; ಉಪವಾಸ ಫಜ್ರ್‌ನಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.",
    daysLeft: "ರಮಝಾನ್ {{n}} ದಿನಗಳಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ",
    started: "ರಮಝಾನ್ ಮುಬಾರಕ್",
  },
  si: {
    description:
      "ඔබේ නගරය සඳහා රමළාන් ඉම්සාකියා: රමළාන් සෑම දිනකම ඉම්සාක්, ෆජ්ර්, ළුහ්ර්, අසර්, මග්රිබ් (ඉෆ්තාර්) සහ ඉෂා, මුද්‍රණය කිරීමට සූදානම්.",
    theme: "වර්ණය",
    themes: { night: "රාත්‍රිය", sunset: "හිරු බැසීම", day: "දිවා කාලය" },
    imsakNote: "පූර්වාරක්ෂාවක් ලෙස ඉම්සාක් ෆජ්ර්ට මිනිත්තු 10කට පෙර පෙන්වයි; උපවාසය ෆජ්ර් සමඟ ආරම්භ වේ.",
    daysLeft: "රමළාන් දින {{n}}කින් ආරම්භ වේ",
    started: "රමළාන් මුබාරක්",
  },
  mdh: {
    description:
      "Imsakiya nu Ramadan para sa inged nengka: Imsak, Subuh, Lohor, Asar, Magrib (Iftar) endu Isha sa uman i gay nu Ramadan, nakatalutu den a i-print.",
    theme: "Kulay",
    themes: { night: "Magabi", sunset: "Kaselep nu senang", day: "Malamag" },
    imsakNote: "Su Imsak na ipaylay sa 10 minuto sa unan nu Subuh, para sa kapagingat; su kapuasa na mapukas sa Subuh.",
    daysLeft: "Mapukas su Ramadan sa {{n}} a gay",
    started: "Ramadan Mubarak",
  },
  ceb: {
    description:
      "Imsakiya sa Ramadan para sa imong siyudad: Imsak, Fajr, Dhuhr, Asr, Maghrib (Iftar) ug Isha sa matag adlaw sa Ramadan, andam na i-print.",
    theme: "Kolor",
    themes: { night: "Gabii", sunset: "Pagsalop sa adlaw", day: "Adlaw" },
    imsakNote: "Ang Imsak gipakita 10 ka minuto sa wala pa ang Fajr, isip pag-amping; ang pagpuasa magsugod sa Fajr.",
    daysLeft: "Magsugod ang Ramadan sulod sa {{n}} ka adlaw",
    started: "Ramadan Mubarak",
  },
  km: {
    description:
      "តារាងម៉ោងបួសខែរ៉ម៉ាហ្ទនសម្រាប់ទីក្រុងរបស់អ្នក៖ អ៊ិមសាក់ ហ្វាជរី ហ្ស៊ូហ៊ូរ អាស៊ើរ ម៉ាហ្គ្រិប (បើកបួស) និងអ៊ីស្ហា សម្រាប់គ្រប់ថ្ងៃនៃខែរ៉ម៉ាហ្ទន រួចរាល់សម្រាប់បោះពុម្ព។",
    theme: "ពណ៌",
    themes: { night: "យប់", sunset: "ថ្ងៃលិច", day: "ថ្ងៃ" },
    imsakNote: "អ៊ិមសាក់ត្រូវបានបង្ហាញ 10 នាទីមុនហ្វាជរី ដើម្បីប្រុងប្រយ័ត្ន; ការតមអាហារចាប់ផ្តើមនៅពេលហ្វាជរី។",
    daysLeft: "ខែរ៉ម៉ាហ្ទនចាប់ផ្តើមក្នុងរយៈពេល {{n}} ថ្ងៃទៀត",
    started: "រ៉ម៉ាហ្ទនមូបារ៉ក់",
  },
  vi: {
    description:
      "Lịch Imsakiyah Ramadan cho thành phố của bạn: Imsak, Fajr, Dhuhr, Asr, Maghrib (Iftar) và Isha cho mỗi ngày của Ramadan, sẵn sàng để in.",
    theme: "Màu",
    themes: { night: "Đêm", sunset: "Hoàng hôn", day: "Ngày" },
    imsakNote: "Imsak được hiển thị 10 phút trước Fajr để thận trọng; nhịn chay bắt đầu từ Fajr.",
    daysLeft: "Ramadan bắt đầu sau {{n}} ngày",
    started: "Ramadan Mubarak",
  },
  ja: {
    description:
      "あなたの街のラマダーン・イムサーキーヤ：ラマダーンの毎日のイムサーク、ファジュル、ズフル、アスル、マグリブ（イフタール）、イシャー。印刷にも対応。",
    theme: "カラー",
    themes: { night: "夜", sunset: "夕暮れ", day: "昼" },
    imsakNote: "イムサークは念のためファジュルの10分前に表示されます。断食はファジュルから始まります。",
    daysLeft: "ラマダーン開始まであと{{n}}日",
    started: "ラマダーン・ムバーラク",
  },
  sv: {
    description:
      "Ramadans imsakiya för din stad: imsak, fajr, dhuhr, asr, maghrib (iftar) och isha för varje dag i ramadan, redo att skriva ut.",
    theme: "Färg",
    themes: { night: "Natt", sunset: "Solnedgång", day: "Dag" },
    imsakNote: "Imsak visas 10 minuter före fajr, som en försiktighetsåtgärd; fastan börjar vid fajr.",
    daysLeft: "Ramadan börjar om {{n}} dagar",
    started: "Ramadan Mubarak",
  },
  ro: {
    description:
      "Imsakiya de Ramadan pentru orașul tău: Imsak, Fajr, Dhuhr, Asr, Maghrib (iftar) și Isha pentru fiecare zi din Ramadan, gata de tipărit.",
    theme: "Culoare",
    themes: { night: "Noapte", sunset: "Apus", day: "Zi" },
    imsakNote: "Imsak este afișat cu 10 minute înainte de Fajr, din precauție; postul începe la Fajr.",
    daysLeft: "Ramadanul începe în {{n}} zile",
    started: "Ramadan Mubarak",
  },
  sr: {
    description:
      "Рамазанска имсакија за ваш град: имсак, сабах, подне, икиндија, акшам (ифтар) и јација за сваки дан рамазана, спремна за штампу.",
    theme: "Боја",
    themes: { night: "Ноћ", sunset: "Залазак сунца", day: "Дан" },
    imsakNote: "Имсак се приказује 10 минута пре сабаха, из предострожности; пост почиње са сабахом.",
    daysLeft: "Рамазан почиње за {{n}} дана",
    started: "Рамазан шериф мубарек олсун",
  },
  hr: {
    description:
      "Ramazanska imsakija za vaš grad: imsak, sabah, podne, ikindija, akšam (iftar) i jacija za svaki dan ramazana, spremna za ispis.",
    theme: "Boja",
    themes: { night: "Noć", sunset: "Zalazak sunca", day: "Dan" },
    imsakNote: "Imsak se prikazuje 10 minuta prije sabaha, iz opreza; post počinje sa sabahom.",
    daysLeft: "Ramazan počinje za {{n}} dana",
    started: "Ramazan šerif mubarek olsun",
  },
  mk: {
    description:
      "Рамазанска имсакија за вашиот град: имсак, сабах, пладне, икиндија, акшам (ифтар) и јација за секој ден од рамазанот, подготвена за печатење.",
    theme: "Боја",
    themes: { night: "Ноќ", sunset: "Зајдисонце", day: "Ден" },
    imsakNote: "Имсакот се прикажува 10 минути пред сабах, од претпазливост; постот почнува со сабахот.",
    daysLeft: "Рамазанот почнува за {{n}} дена",
    started: "Рамазан шериф мубарек олсун",
  },
  lt: {
    description:
      "Ramadano imsakija jūsų miestui: imsakas, fadžr, zuhr, asr, magrib (iftaras) ir iša kiekvienai Ramadano dienai, paruošta spausdinti.",
    theme: "Spalva",
    themes: { night: "Naktis", sunset: "Saulėlydis", day: "Diena" },
    imsakNote: "Imsakas rodomas 10 minučių prieš fadžr, dėl atsargumo; pasninkas prasideda nuo fadžr.",
    daysLeft: "Ramadanas prasidės po {{n}} d.",
    started: "Ramadan Mubarak",
  },
  ka: {
    description:
      "რამადანის იმსაქია თქვენი ქალაქისთვის: იმსაქი, ფაჯრი, ზუჰრი, ასრი, მაღრიბი (იფთარი) და იშა რამადანის ყოველი დღისთვის, დასაბეჭდად მზად.",
    theme: "ფერი",
    themes: { night: "ღამე", sunset: "მზის ჩასვლა", day: "დღე" },
    imsakNote: "იმსაქი ნაჩვენებია ფაჯრამდე 10 წუთით ადრე, სიფრთხილისთვის; მარხვა ფაჯრიდან იწყება.",
    daysLeft: "რამადანი დაიწყება {{n}} დღეში",
    started: "რამადან მუბარაქ",
  },
};
