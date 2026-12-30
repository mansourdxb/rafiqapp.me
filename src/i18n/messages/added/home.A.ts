import type { Home } from "../home";
import type { LocaleA } from "../../config";

export const homeA: Record<LocaleA, Home> = {
  bs: {
    strip: { tagline: "Vaš saputnik u ibadetu", sub: "Kur'an · Hadis · Zikrovi · Namaz — besplatno, bez reklama" },
    hero: {
      slides: [
        { before: "Saznajte ", highlight: "namaska vremena", after: " prema svojoj lokaciji, za dan i mjesec, potpuno tačno", body: "Saznajte tačna namaska vremena za svoj grad, uz ezan za svaki namaz — uz Rafiq Al Muslim." },
        { before: "Pregledajte vjerodostojne ", highlight: "zikrove i dove", after: " iz Kur'ana i sunneta koje treba svaki musliman", body: "Jutarnji i večernji zikrovi, Hisnul-muslim i tespih, sa zvukom i brojačem." },
        { before: "Čitajte Kur'an u ", highlight: "Medinskom mushafu", after: ", s tefsirom, prijevodom i učenjem", body: "Svaka stranica kao u medinskom izdanju, sa značenjima ajeta na vašem jeziku." },
        { before: "Pronađite ", highlight: "kiblu", after: " i slušajte ezan gdje god da ste", body: "Kompas, sunce i mjesec i mapa — i ezan preko cijelog ekrana za svaki namaz." },
      ],
      getApp: "Preuzmite Rafiq Al Muslim odmah",
    },
    prayer: { title: "Vrijeme namaza", more: "Više", method: "Metoda", next: "Sljedeći namaz" },
    articles: { recent: "Najnoviji članci", mostRead: "Najčitanije", viewMore: "Prikaži više" },
    qibla: {
      before: "Saznajte ",
      highlight: "smjer kible",
      after: " gdje god da ste, na različite načine",
      methods: { compass: "kompas", sunMoon: "sunce i mjesec", shadow: "sjena", map: "mapa" },
    },
    about: {
      title: "Sve što musliman treba, u jednoj besplatnoj aplikaciji",
      body: "Rafiq Al Muslim vas podsjeća na namaska vremena, pomaže vam da spominjete Allaha, povezuje vas s Kur'anom i podstiče vas na više dobra. Saputnik svakog muslimana.",
      stats: [
        { value: "9", label: "Zbirki hadisa" },
        { value: "66", label: "Jezika" },
        { value: "Bez reklama", label: "Zauvijek besplatno" },
      ],
    },
    reviews: {
      title: "Mišljenja naših korisnika",
      body: "Rafiq Al Muslim vas podsjeća na namaska vremena, pomaže vam da spominjete Allaha i povezuje vas s Kur'anom.",
      write: "Napišite svoju recenziju",
    },
    contact: {
      title: "Kontaktirajte nas",
      body: "Pitanje, prijedlog ili problem? Pišite nam — čitamo svaku poruku.",
      message: "Radujemo se vašoj poruci",
      send: "Pošalji",
    },
  },
  sq: {
    strip: { tagline: "Shoqëruesi juaj në adhurim", sub: "Kur'ani · Hadithi · Dhikrat · Namazi — falas, pa reklama" },
    hero: {
      slides: [
        { before: "Mësoni ", highlight: "kohët e namazit", after: " sipas vendndodhjes suaj, për ditën dhe muajin, me saktësi të plotë", body: "Mësoni kohët e sakta të namazit për qytetin tuaj, me ezan për çdo namaz — me Rafiq Al Muslim." },
        { before: "Shfletoni ", highlight: "dhikrat dhe lutjet", after: " e sakta nga Kur'ani dhe Syneti që i duhen çdo muslimani", body: "Dhikrat e mëngjesit dhe të mbrëmjes, Hisnul Muslim dhe tesbihu, me audio dhe numërues." },
        { before: "Lexoni Kur'anin në ", highlight: "Mus'hafin e Medinës", after: ", me tefsir, përkthim dhe recitim", body: "Çdo faqe ashtu siç është shtypur në Medinë, me kuptimet e ajeteve në gjuhën tuaj." },
        { before: "Gjeni ", highlight: "kiblën", after: " dhe dëgjoni ezanin kudo që të jeni", body: "Busulla, dielli dhe hëna dhe harta — dhe ezan në ekran të plotë në çdo kohë namazi." },
      ],
      getApp: "Shkarko Rafiq Al Muslim tani",
    },
    prayer: { title: "Koha e namazit", more: "Më shumë", method: "Metoda", next: "Namazi i radhës" },
    articles: { recent: "Artikujt më të rinj", mostRead: "Më të lexuarat", viewMore: "Shiko më shumë" },
    qibla: {
      before: "Mësoni ",
      highlight: "drejtimin e kiblës",
      after: " kudo që të jeni, me metoda të ndryshme",
      methods: { compass: "busulla", sunMoon: "dielli dhe hëna", shadow: "hija", map: "harta" },
    },
    about: {
      title: "Gjithçka që i duhet një muslimani, në një aplikacion falas",
      body: "Rafiq Al Muslim ju kujton kohët e namazit, ju ndihmon të përmendni Allahun, ju lidh me Kur'anin dhe ju nxit të bëni më shumë mirë. Shoqëruesi i çdo muslimani.",
      stats: [
        { value: "9", label: "Libra hadithi" },
        { value: "66", label: "Gjuhë" },
        { value: "Pa reklama", label: "Falas përgjithmonë" },
      ],
    },
    reviews: {
      title: "Mendimet e përdoruesve tanë",
      body: "Rafiq Al Muslim ju kujton kohët e namazit, ju ndihmon të përmendni Allahun dhe ju lidh me Kur'anin.",
      write: "Shkruani vlerësimin tuaj",
    },
    contact: {
      title: "Na kontaktoni",
      body: "Pyetje, sugjerime apo një problem? Na shkruani — e lexojmë çdo mesazh.",
      message: "Na gëzon të dëgjojmë nga ju",
      send: "Dërgo",
    },
  },
  pt: {
    strip: { tagline: "Seu companheiro na adoração", sub: "Alcorão · Hadith · Adhkar · Oração — grátis, sem anúncios" },
    hero: {
      slides: [
        { before: "Saiba os ", highlight: "horários de oração", after: " de acordo com sua localização, para o dia e o mês, com total precisão", body: "Saiba os horários exatos de oração da sua cidade, com o adhan em cada oração — com o Rafiq Al Muslim." },
        { before: "Explore ", highlight: "adhkar e duas", after: " autênticos do Alcorão e da Sunnah de que todo muçulmano precisa", body: "Adhkar da manhã e da noite, Hisn Al-Muslim e o tasbih, com áudio e contador." },
        { before: "Leia o Alcorão no ", highlight: "Mushaf de Medina", after: ", com tafsir, tradução e recitação", body: "Cada página como foi impressa em Medina, com os significados dos versículos no seu idioma." },
        { before: "Encontre a ", highlight: "Qibla", after: " e ouça o adhan onde você estiver", body: "Bússola, sol e lua e mapa — e um adhan em tela cheia em cada horário de oração." },
      ],
      getApp: "Baixe o Rafiq Al Muslim agora",
    },
    prayer: { title: "Horário de oração", more: "Mais", method: "Método", next: "Próxima oração" },
    articles: { recent: "Artigos recentes", mostRead: "Mais lidos", viewMore: "Ver mais" },
    qibla: {
      before: "Saiba a ",
      highlight: "direção da Qibla",
      after: " onde você estiver, com diferentes métodos",
      methods: { compass: "bússola", sunMoon: "sol e lua", shadow: "sombra", map: "mapa" },
    },
    about: {
      title: "Tudo o que um muçulmano precisa, em um app gratuito",
      body: "O Rafiq Al Muslim lembra você dos horários de oração, ajuda você a recordar Allah, conecta você ao Alcorão e incentiva você a fazer mais o bem. O companheiro de todo muçulmano.",
      stats: [
        { value: "9", label: "Livros de hadith" },
        { value: "66", label: "Idiomas" },
        { value: "Sem anúncios", label: "Grátis para sempre" },
      ],
    },
    reviews: {
      title: "A opinião dos nossos usuários",
      body: "O Rafiq Al Muslim lembra você dos horários de oração, ajuda você a recordar Allah e conecta você ao Alcorão.",
      write: "Escreva sua avaliação",
    },
    contact: {
      title: "Fale conosco",
      body: "Dúvidas, sugestões ou algum problema? Escreva para nós — lemos todas as mensagens.",
      message: "Ficamos felizes em ouvir você",
      send: "Enviar",
    },
  },
  yo: {
    strip: { tagline: "Alábàárìn yín nínú ìjọsìn", sub: "Al-Ƙur'ān · Hadīth · Adhkār · Ìrun — ọ̀fẹ́, láìsí ìpolówó" },
    hero: {
      slides: [
        { before: "Ẹ mọ ", highlight: "àsìkò ìrun", after: " gẹ́gẹ́ bí ibi tí ẹ wà, fún ọjọ́ àti oṣù, pẹ̀lú ìpéye pátápátá", body: "Ẹ mọ àsìkò ìrun gangan fún ìlú yín, pẹ̀lú ìpè ìrun ní gbogbo ìrun — pẹ̀lú Rafiq Al Muslim." },
        { before: "Ẹ wo ", highlight: "adhkār àti àdúà", after: " tó fìdí múlẹ̀ láti inú Al-Ƙur'ān àti Sunnah tí gbogbo Mùsùlùmí nílò", body: "Adhkār òwúrọ̀ àti ìrọ̀lẹ́, Hisn Al-Muslim àti tasbīh, pẹ̀lú ohùn àti oníkàyè." },
        { before: "Ẹ ka Al-Ƙur'ān nínú ", highlight: "Mushaf Madīnah", after: ", pẹ̀lú tafsīr, ìtúmọ̀ àti kíké", body: "Gbogbo ojú ewé bí wọ́n ṣe tẹ̀ ẹ́ ní Madīnah, pẹ̀lú ìtumọ̀ àwọn āyah ní èdè yín." },
        { before: "Ẹ wá ", highlight: "Kiblah", after: " kí ẹ sì gbọ́ ìpè ìrun níbikíbi tí ẹ bá wà", body: "Kọ́ńpáàsì, oòrùn àti òṣùpá àti àwòrán ilẹ̀ — àti ìpè ìrun ní ojú ìbòjú kíkún ní gbogbo àsìkò ìrun." },
      ],
      getApp: "Ẹ gba Rafiq Al Muslim báyìí",
    },
    prayer: { title: "Àsìkò ìrun", more: "Síwájú sí i", method: "Ọ̀nà ìṣirò", next: "Ìrun tó kàn" },
    articles: { recent: "Àwọn àpilẹ̀kọ tuntun", mostRead: "Èyí tí wọ́n kà jù", viewMore: "Wo síwájú sí i" },
    qibla: {
      before: "Ẹ mọ ",
      highlight: "ìdojúkọ Kiblah",
      after: " níbikíbi tí ẹ bá wà, pẹ̀lú onírúurú ọ̀nà",
      methods: { compass: "kọ́ńpáàsì", sunMoon: "oòrùn àti òṣùpá", shadow: "òjìji", map: "àwòrán ilẹ̀" },
    },
    about: {
      title: "Gbogbo ohun tí Mùsùlùmí nílò, nínú áàpù ọ̀fẹ́ kan",
      body: "Rafiq Al Muslim ń rán yín létí àsìkò ìrun, ń ràn yín lọ́wọ́ láti rántí Allāhu, ń so yín pọ̀ mọ́ Al-Ƙur'ān, ó sì ń gbà yín níyànjú láti ṣe rere sí i. Alábàárìn gbogbo Mùsùlùmí.",
      stats: [
        { value: "9", label: "Ìwé hadīth" },
        { value: "66", label: "Èdè" },
        { value: "Láìsí ìpolówó", label: "Ọ̀fẹ́ títí láé" },
      ],
    },
    reviews: {
      title: "Èrò àwọn olùlò wa",
      body: "Rafiq Al Muslim ń rán yín létí àsìkò ìrun, ń ràn yín lọ́wọ́ láti rántí Allāhu, ó sì ń so yín pọ̀ mọ́ Al-Ƙur'ān.",
      write: "Kọ èrò yín",
    },
    contact: {
      title: "Ẹ kàn sí wa",
      body: "Ìbéèrè, àbá tàbí ìṣòro? Ẹ kọ̀wé sí wa — a máa ń ka gbogbo ìfiránṣẹ́.",
      message: "Inú wa dùn láti gbọ́ láti ọ̀dọ̀ yín",
      send: "Fi ránṣẹ́",
    },
  },
  tg: {
    strip: { tagline: "Ҳамроҳи шумо дар ибодат", sub: "Қуръон · Ҳадис · Азкор · Намоз — ройгон, бе реклама" },
    hero: {
      slides: [
        { before: "", highlight: "Вақтҳои намоз", after: "-ро мувофиқи макони худ барои рӯз ва моҳ бо дақиқии комил донед", body: "Вақтҳои дақиқи намози шаҳри худро донед, бо азон дар ҳар намоз — бо Rafiq Al Muslim." },
        { before: "", highlight: "Азкор ва дуоҳои", after: " саҳеҳи Қуръон ва суннатро, ки ҳар мусулмон ба онҳо ниёз дорад, мутолиа кунед", body: "Азкори субҳу шом, Ҳисну-л-муслим ва тасбеҳ, бо овоз ва ҳисобкунак." },
        { before: "Қуръонро дар ", highlight: "Мусҳафи Мадина", after: " хонед, бо тафсир, тарҷума ва тиловат", body: "Ҳар саҳифа ҳамон тавре ки дар Мадина чоп шудааст, бо маънои оятҳо бо забони шумо." },
        { before: "Ҳар куҷо бошед, ", highlight: "қибла", after: "-ро ёбед ва азонро бишнавед", body: "Қутбнамо, офтоб ва моҳ ва харита — ва азон дар тамоми экран дар ҳар вақти намоз." },
      ],
      getApp: "Rafiq Al Muslim-ро ҳозир боргирӣ кунед",
    },
    prayer: { title: "Вақти намоз", more: "Бештар", method: "Усули ҳисоб", next: "Намози навбатӣ" },
    articles: { recent: "Мақолаҳои нав", mostRead: "Бештар хондашуда", viewMore: "Бештар дидан" },
    qibla: {
      before: "Ҳар куҷо бошед, ",
      highlight: "самти қибла",
      after: "-ро бо усулҳои гуногун донед",
      methods: { compass: "қутбнамо", sunMoon: "офтоб ва моҳ", shadow: "соя", map: "харита" },
    },
    about: {
      title: "Ҳар он чи мусулмон лозим дорад, дар як барномаи ройгон",
      body: "Rafiq Al Muslim вақтҳои намозро ба шумо хотиррасон мекунад, дар зикри Аллоҳ ёрӣ медиҳад, шуморо бо Қуръон мепайвандад ва ба корҳои неки бештар ташвиқ мекунад. Ҳамроҳи ҳар мусулмон.",
      stats: [
        { value: "9", label: "Китоби ҳадис" },
        { value: "66", label: "Забон" },
        { value: "Бе реклама", label: "Ҳамеша ройгон" },
      ],
    },
    reviews: {
      title: "Андешаи корбарони мо",
      body: "Rafiq Al Muslim вақтҳои намозро ба шумо хотиррасон мекунад, дар зикри Аллоҳ ёрӣ медиҳад ва шуморо бо Қуръон мепайвандад.",
      write: "Назари худро нависед",
    },
    contact: {
      title: "Тамос бо мо",
      body: "Савол, пешниҳод ё мушкил доред? Ба мо нависед — мо ҳар паёмро мехонем.",
      message: "Аз шунидани паёми шумо шодем",
      send: "Фиристодан",
    },
  },
  ky: {
    strip: { tagline: "Ибадаттагы жардамчыңыз", sub: "Куран · Хадис · Зикирлер · Намаз — акысыз, жарнамасыз" },
    hero: {
      slides: [
        { before: "Жайгашкан жериңизге жараша күндүк жана айлык ", highlight: "намаз убактыларын", after: " так билиңиз", body: "Шаарыңыздын так намаз убактыларын ар бир намазда азан менен билиңиз — Rafiq Al Muslim менен." },
        { before: "Ар бир мусулманга керектүү Куран жана сүннөттөгү ишенимдүү ", highlight: "зикирлер жана дубалар", after: "", body: "Эртең мененки жана кечки зикирлер, Хисну-л-Муслим жана тасбих, үн жана эсептегич менен." },
        { before: "Куранды ", highlight: "Медина Мусхафында", after: " окуңуз, тафсир, котормо жана кыраат менен", body: "Ар бир бет Мединада басылгандай, аяттардын маанилери өз тилиңизде." },
        { before: "Кайда болбоңуз ", highlight: "кыбыланы", after: " таап, азанды угуңуз", body: "Компас, күн жана ай, карта — жана ар бир намаз убактысында толук экрандуу азан." },
      ],
      getApp: "Rafiq Al Muslim колдонмосун азыр жүктөп алыңыз",
    },
    prayer: { title: "Намаз убактысы", more: "Дагы", method: "Эсептөө ыкмасы", next: "Кийинки намаз" },
    articles: { recent: "Акыркы макалалар", mostRead: "Эң көп окулгандар", viewMore: "Дагы көрүү" },
    qibla: {
      before: "Кайда болбоңуз, ар кандай ыкмалар менен ",
      highlight: "кыбыла багытын",
      after: " билиңиз",
      methods: { compass: "компас", sunMoon: "күн жана ай", shadow: "көлөкө", map: "карта" },
    },
    about: {
      title: "Мусулманга керектүүнүн баары бир акысыз колдонмодо",
      body: "Rafiq Al Muslim сизге намаз убактыларын эскертет, Аллахты зикир кылууга жардам берет, Куран менен байланыштырат жана көбүрөөк жакшылык кылууга үндөйт. Ар бир мусулмандын жардамчысы.",
      stats: [
        { value: "9", label: "Хадис китеби" },
        { value: "66", label: "Тил" },
        { value: "Жарнамасыз", label: "Түбөлүк акысыз" },
      ],
    },
    reviews: {
      title: "Колдонуучуларыбыздын пикирлери",
      body: "Rafiq Al Muslim сизге намаз убактыларын эскертет, Аллахты зикир кылууга жардам берет жана Куран менен байланыштырат.",
      write: "Пикириңизди жазыңыз",
    },
    contact: {
      title: "Биз менен байланышуу",
      body: "Суроо, сунуш же көйгөй барбы? Бизге жазыңыз — ар бир катты окуйбуз.",
      message: "Сизден кабар алганыбызга кубанычтабыз",
      send: "Жөнөтүү",
    },
  },
  tl: {
    strip: { tagline: "Ang iyong kasama sa pagsamba", sub: "Qur'an · Hadith · Adhkar · Dasal — libre, walang ads" },
    hero: {
      slides: [
        { before: "Alamin ang ", highlight: "oras ng dasal", after: " ayon sa iyong lokasyon, para sa araw at buwan, nang buong katumpakan", body: "Alamin ang eksaktong oras ng dasal sa iyong lungsod, kasama ang adhan sa bawat dasal — kasama ang Rafiq Al Muslim." },
        { before: "Tingnan ang mga tunay na ", highlight: "adhkar at du'a", after: " mula sa Qur'an at Sunnah na kailangan ng bawat Muslim", body: "Adhkar sa umaga at gabi, Hisn Al-Muslim at ang tasbih, may audio at counter." },
        { before: "Basahin ang Qur'an sa ", highlight: "Mushaf ng Madinah", after: ", may tafsir, salin at pagbigkas", body: "Bawat pahina gaya ng pagkakalimbag sa Madinah, kasama ang kahulugan ng mga talata sa iyong wika." },
        { before: "Hanapin ang ", highlight: "Qibla", after: " at pakinggan ang adhan saanman ka naroroon", body: "Compass, araw at buwan at mapa — at full-screen na adhan sa bawat oras ng dasal." },
      ],
      getApp: "Kunin ang Rafiq Al Muslim ngayon",
    },
    prayer: { title: "Oras ng dasal", more: "Higit pa", method: "Paraan", next: "Susunod na dasal" },
    articles: { recent: "Mga bagong artikulo", mostRead: "Pinakabinabasa", viewMore: "Tingnan pa" },
    qibla: {
      before: "Alamin ang ",
      highlight: "direksyon ng Qibla",
      after: " saanman ka naroroon, sa iba't ibang paraan",
      methods: { compass: "compass", sunMoon: "araw at buwan", shadow: "anino", map: "mapa" },
    },
    about: {
      title: "Lahat ng kailangan ng isang Muslim, sa isang libreng app",
      body: "Pinapaalala sa iyo ng Rafiq Al Muslim ang oras ng dasal, tinutulungan kang alalahanin si Allāh, iniuugnay ka sa Qur'an at hinihikayat kang gumawa ng mas maraming kabutihan. Ang kasama ng bawat Muslim.",
      stats: [
        { value: "9", label: "Aklat ng hadith" },
        { value: "66", label: "Wika" },
        { value: "Walang ads", label: "Libre magpakailanman" },
      ],
    },
    reviews: {
      title: "Opinyon ng aming mga user",
      body: "Pinapaalala sa iyo ng Rafiq Al Muslim ang oras ng dasal, tinutulungan kang alalahanin si Allāh at iniuugnay ka sa Qur'an.",
      write: "Isulat ang iyong review",
    },
    contact: {
      title: "Makipag-ugnayan sa Amin",
      body: "May tanong, mungkahi o problema? Sumulat sa amin — binabasa namin ang bawat mensahe.",
      message: "Masaya kaming marinig ka",
      send: "Ipadala",
    },
  },
  ug: {
    strip: { tagline: "ئىبادەتتىكى ھەمراھىڭىز", sub: "قۇرئان · ھەدىس · زىكىرلەر · ناماز — ھەقسىز، ئېلانسىز" },
    hero: {
      slides: [
        { before: "ئورنىڭىزغا ئاساسەن كۈنلۈك ۋە ئايلىق ", highlight: "ناماز ۋاقىتلىرىنى", after: " تولۇق ئېنىقلىقتا بىلىڭ", body: "شەھىرىڭىزنىڭ ئېنىق ناماز ۋاقىتلىرىنى ھەر نامازدا ئەزان بىلەن بىلىڭ — Rafiq Al Muslim بىلەن." },
        { before: "ھەر بىر مۇسۇلمانغا كېرەكلىك قۇرئان ۋە سۈننەتتىكى سەھىھ ", highlight: "زىكىر ۋە دۇئالارنى", after: " كۆرۈڭ", body: "ئەتىگەنلىك ۋە ئاخشاملىق زىكىرلەر، ھىسنۇل مۇسلىم ۋە تەسبىھ، ئاۋاز ۋە ساناق بىلەن." },
        { before: "قۇرئاننى ", highlight: "مەدىنە مۇسھەپىدە", after: " ئوقۇڭ، تەپسىر، تەرجىمە ۋە تىلاۋەت بىلەن", body: "ھەر بىر بەت مەدىنىدە بېسىلغاندەك، ئايەتلەرنىڭ مەنىسى ئۆز تىلىڭىزدا." },
        { before: "قەيەردە بولۇشىڭىزدىن قەتئىينەزەر ", highlight: "قىبلىنى", after: " تېپىڭ ۋە ئەزان ئاڭلاڭ", body: "كومپاس، قۇياش ۋە ئاي ۋە خەرىتە — ۋە ھەر ناماز ۋاقتىدا پۈتۈن ئېكرانلىق ئەزان." },
      ],
      getApp: "Rafiq Al Muslim نى ھازىرلا چۈشۈرۈڭ",
    },
    prayer: { title: "ناماز ۋاقتى", more: "تېخىمۇ كۆپ", method: "ھېسابلاش ئۇسۇلى", next: "كېيىنكى ناماز" },
    articles: { recent: "يېڭى ماقالىلەر", mostRead: "ئەڭ كۆپ ئوقۇلغانلار", viewMore: "تېخىمۇ كۆپ كۆرۈش" },
    qibla: {
      before: "قەيەردە بولۇشىڭىزدىن قەتئىينەزەر، ئوخشىمىغان ئۇسۇللار بىلەن ",
      highlight: "قىبلە يۆنىلىشىنى",
      after: " بىلىڭ",
      methods: { compass: "كومپاس", sunMoon: "قۇياش ۋە ئاي", shadow: "سايە", map: "خەرىتە" },
    },
    about: {
      title: "مۇسۇلمانغا كېرەكلىك ھەممە نەرسە بىر ھەقسىز ئەپتە",
      body: "Rafiq Al Muslim سىزگە ناماز ۋاقىتلىرىنى ئەسكەرتىدۇ، ئاللاھنى زىكىر قىلىشىڭىزغا ياردەم بېرىدۇ، سىزنى قۇرئان بىلەن باغلايدۇ ۋە تېخىمۇ كۆپ ياخشىلىق قىلىشقا رىغبەتلەندۈرىدۇ. ھەر بىر مۇسۇلماننىڭ ھەمراھى.",
      stats: [
        { value: "9", label: "ھەدىس كىتابى" },
        { value: "66", label: "تىل" },
        { value: "ئېلانسىز", label: "مەڭگۈ ھەقسىز" },
      ],
    },
    reviews: {
      title: "ئىشلەتكۈچىلىرىمىزنىڭ پىكىرلىرى",
      body: "Rafiq Al Muslim سىزگە ناماز ۋاقىتلىرىنى ئەسكەرتىدۇ، ئاللاھنى زىكىر قىلىشىڭىزغا ياردەم بېرىدۇ ۋە سىزنى قۇرئان بىلەن باغلايدۇ.",
      write: "پىكرىڭىزنى يېزىڭ",
    },
    contact: {
      title: "بىز بىلەن ئالاقىلىشىڭ",
      body: "سوئال، تەكلىپ ياكى مەسىلە بارمۇ؟ بىزگە يېزىڭ — ھەر بىر ئۇچۇرنى ئوقۇيمىز.",
      message: "سىزدىن خەۋەر ئالغىنىمىزدىن خۇشالمىز",
      send: "ئەۋەتىش",
    },
  },
  th: {
    strip: { tagline: "เพื่อนคู่ใจในการทำอิบาดะฮ์", sub: "อัลกุรอาน · หะดีษ · อัซการ · ละหมาด — ฟรี ไม่มีโฆษณา" },
    hero: {
      slides: [
        { before: "รู้", highlight: "เวลาละหมาด", after: "ตามตำแหน่งของคุณ ทั้งรายวันและรายเดือน อย่างแม่นยำ", body: "รู้เวลาละหมาดที่แม่นยำของเมืองคุณ พร้อมอะซานทุกเวลาละหมาด — กับ Rafiq Al Muslim" },
        { before: "เปิดดู", highlight: "อัซการและดุอาอ์", after: "ที่ถูกต้องจากอัลกุรอานและซุนนะฮ์ที่มุสลิมทุกคนต้องการ", body: "อัซการยามเช้าและยามเย็น ฮิศนุลมุสลิม และตัสบีห์ พร้อมเสียงและตัวนับ" },
        { before: "อ่านอัลกุรอานใน", highlight: "มุศหัฟมะดีนะฮ์", after: " พร้อมตัฟซีร คำแปล และการอ่าน", body: "ทุกหน้าเหมือนฉบับพิมพ์ที่มะดีนะฮ์ พร้อมความหมายของอายะฮ์ในภาษาของคุณ" },
        { before: "หา", highlight: "กิบลัต", after: "และฟังอะซานได้ทุกที่", body: "เข็มทิศ ดวงอาทิตย์และดวงจันทร์ และแผนที่ — พร้อมอะซานเต็มหน้าจอทุกเวลาละหมาด" },
      ],
      getApp: "ดาวน์โหลด Rafiq Al Muslim เลย",
    },
    prayer: { title: "เวลาละหมาด", more: "เพิ่มเติม", method: "วิธีคำนวณ", next: "ละหมาดถัดไป" },
    articles: { recent: "บทความล่าสุด", mostRead: "อ่านมากที่สุด", viewMore: "ดูเพิ่มเติม" },
    qibla: {
      before: "รู้",
      highlight: "ทิศกิบลัต",
      after: "ได้ทุกที่ ด้วยวิธีที่หลากหลาย",
      methods: { compass: "เข็มทิศ", sunMoon: "ดวงอาทิตย์และดวงจันทร์", shadow: "เงา", map: "แผนที่" },
    },
    about: {
      title: "ทุกสิ่งที่มุสลิมต้องการ ในแอปฟรีเพียงแอปเดียว",
      body: "Rafiq Al Muslim เตือนคุณเรื่องเวลาละหมาด ช่วยให้คุณรำลึกถึงอัลลอฮ์ เชื่อมคุณกับอัลกุรอาน และส่งเสริมให้คุณทำความดีมากขึ้น เพื่อนคู่ใจของมุสลิมทุกคน",
      stats: [
        { value: "9", label: "หนังสือหะดีษ" },
        { value: "66", label: "ภาษา" },
        { value: "ไม่มีโฆษณา", label: "ฟรีตลอดไป" },
      ],
    },
    reviews: {
      title: "ความคิดเห็นของผู้ใช้เรา",
      body: "Rafiq Al Muslim เตือนคุณเรื่องเวลาละหมาด ช่วยให้คุณรำลึกถึงอัลลอฮ์ และเชื่อมคุณกับอัลกุรอาน",
      write: "เขียนรีวิวของคุณ",
    },
    contact: {
      title: "ติดต่อเรา",
      body: "มีคำถาม ข้อเสนอแนะ หรือปัญหาใช่ไหม เขียนถึงเรา — เราอ่านทุกข้อความ",
      message: "ยินดีที่ได้รับข้อความจากคุณ",
      send: "ส่ง",
    },
  },
  nl: {
    strip: { tagline: "Jouw metgezel in aanbidding", sub: "Koran · Hadith · Adhkaar · Gebed — gratis, zonder advertenties" },
    hero: {
      slides: [
        { before: "Ken de ", highlight: "gebedstijden", after: " voor jouw locatie, voor de dag en de maand, heel nauwkeurig", body: "Ken de exacte gebedstijden voor jouw stad, met de adhan bij elk gebed — met Rafiq Al Muslim." },
        { before: "Bekijk authentieke ", highlight: "adhkaar en smeekbeden", after: " uit de Koran en de Soennah die elke moslim nodig heeft", body: "Ochtend- en avondadhkaar, Hisn al-Muslim en de tasbih, met audio en een teller." },
        { before: "Lees de Koran in de ", highlight: "Medina-mushaf", after: ", met tafsir, vertaling en recitatie", body: "Elke pagina zoals gedrukt in Medina, met de betekenissen van de verzen in jouw taal." },
        { before: "Vind de ", highlight: "qibla", after: " en hoor de adhan waar je ook bent", body: "Kompas, zon en maan en kaart — en een adhan op volledig scherm bij elke gebedstijd." },
      ],
      getApp: "Download Rafiq Al Muslim nu",
    },
    prayer: { title: "Gebedstijd", more: "Meer", method: "Methode", next: "Volgend gebed" },
    articles: { recent: "Recente artikelen", mostRead: "Meest gelezen", viewMore: "Meer bekijken" },
    qibla: {
      before: "Ken de ",
      highlight: "qibla-richting",
      after: " waar je ook bent, met verschillende methoden",
      methods: { compass: "kompas", sunMoon: "zon en maan", shadow: "schaduw", map: "kaart" },
    },
    about: {
      title: "Alles wat een moslim nodig heeft, in één gratis app",
      body: "Rafiq Al Muslim herinnert je aan de gebedstijden, helpt je Allah te gedenken, verbindt je met de Koran en moedigt je aan meer goed te doen. De metgezel van elke moslim.",
      stats: [
        { value: "9", label: "Hadithboeken" },
        { value: "66", label: "Talen" },
        { value: "Geen advertenties", label: "Voor altijd gratis" },
      ],
    },
    reviews: {
      title: "Wat onze gebruikers zeggen",
      body: "Rafiq Al Muslim herinnert je aan de gebedstijden, helpt je Allah te gedenken en verbindt je met de Koran.",
      write: "Schrijf je beoordeling",
    },
    contact: {
      title: "Contact",
      body: "Vragen, suggesties of een probleem? Schrijf ons — we lezen elk bericht.",
      message: "We horen graag van je",
      send: "Versturen",
    },
  },
  ff: {
    strip: { tagline: "Gonndiiɗo maa e rewrude Alla", sub: "Alqur'aana · Hadiis · Zikri · Juulde — ko ɓuuɓɗum, alaa piiji" },
    hero: {
      slides: [
        { before: "Andu ", highlight: "waktuuji juulde", after: " fawaade e nokku maa, ngam ñalnde e lewru, no feewiri non", body: "Andu waktuuji juulde goonga e wuro maa, e noddaango juulde e kala juulde — e Rafiq Al Muslim." },
        { before: "Yiy ", highlight: "zikri e duwaawuuji", after: " goonga iwɗi e Alqur'aana e Sunna ɗi kala juulɗo hatojini", body: "Zikri subaka e kikiiɗe, Hisnul Muslim e tasbiih, e sawtu e limoowo." },
        { before: "Janngu Alqur'aana e ", highlight: "Mushaf Madiina", after: ", e firo, firo ɗemngal e janngugol", body: "Kala hello no muulaa non e Madiina, e firooji aayeeje ɗee e ɗemngal maa." },
        { before: "Yiytu ", highlight: "qibla", after: " heɗaa noddaango juulde kala ɗo ngonɗaa", body: "Busol, naange e lewru e karte — e noddaango juulde e yaynirde fof e kala waktu juulde." },
      ],
      getApp: "Aawto Rafiq Al Muslim jonta",
    },
    prayer: { title: "Waktu juulde", more: "Ko ɓeydii", method: "Laawol limoore", next: "Juulde garoowo" },
    articles: { recent: "Binndanɗe kesɗe", mostRead: "Ɓurɗe janngeede", viewMore: "Yiy ko ɓeydii" },
    qibla: {
      before: "Andu ",
      highlight: "fannu qibla",
      after: " kala ɗo ngonɗaa, e laabi ceertuɗi",
      methods: { compass: "busol", sunMoon: "naange e lewru", shadow: "ɗowdi", map: "karte" },
    },
    about: {
      title: "Kala ko juulɗo hatojini, e jaaɓnirgal gootal ko ɓuuɓɗum",
      body: "Rafiq Al Muslim ina siftina ma waktuuji juulde, ina wallita ma jantaade Alla, ina jokkondira ma e Alqur'aana, ina wakkilina ma waɗde moƴƴere ɓurnde. Gonndiiɗo kala juulɗo.",
      stats: [
        { value: "9", label: "Defte hadiis" },
        { value: "66", label: "Ɗemɗe" },
        { value: "Alaa piiji", label: "Ko ɓuuɓɗum haa abada" },
      ],
    },
    reviews: {
      title: "Miijooji huutorɓe amen",
      body: "Rafiq Al Muslim ina siftina ma waktuuji juulde, ina wallita ma jantaade Alla, ina jokkondira ma e Alqur'aana.",
      write: "Winndu miijo maa",
    },
    contact: {
      title: "Jokkondir e amen",
      body: "Ɗamal, miijo walla caɗeele? Winndan min — men njanngan kala mesaas.",
      message: "Ina weli min nanude ma",
      send: "Neldu",
    },
  },
  bm: {
    strip: { tagline: "I tɔɲɔgɔn Ala batoli la", sub: "Kurana · Hadisi · Zikiriw · Seli — fu, reklamu tɛ" },
    hero: {
      slides: [
        { before: "", highlight: "Seli waatiw", after: " dɔn i sigiyɔrɔ ma, tile ni kalo kama, ka a ɲɛ kosɛbɛ", body: "I ka dugu seli waatiw dɔn ka a ɲɛ, ni seli weleli ye seli bɛɛ la — ni Rafiq Al Muslim ye." },
        { before: "", highlight: "Zikiriw ni duwaw", after: " tiɲɛnenw lajɛ minnu bɔra Kurana ni sunna la, silame bɛɛ mago bɛ minnu na", body: "Sɔgɔma ni wula zikiriw, Hisn Al-Muslim ani Tasibiyu, ni kumakan ni jatelan ye." },
        { before: "Kurana kalan ", highlight: "Madina Mushaf", after: " kɔnɔ, ni tafisiri ni bayɛlɛmani ni kalanni ye", body: "Ɲɛ bɛɛ i n'a fɔ a gasira cogo min na Madina, ni aya kɔrɔw ye i ka kan na." },
        { before: "", highlight: "Qibla", after: " sɔrɔ ka seli weleli lamɛn i mana kɛ yɔrɔ o yɔrɔ", body: "Kompasi, tile ni kalo ani karti — ani seli weleli ɛkaran bɛɛ kan seli waati bɛɛ la." },
      ],
      getApp: "Rafiq Al Muslim jigin sisan",
    },
    prayer: { title: "Seli waati", more: "Fɛn wɛrɛw", method: "Jatebɔcogo", next: "Seli nata" },
    articles: { recent: "Sɛbɛn kuraw", mostRead: "Minnu kalanna ka tɛmɛ", viewMore: "Wɛrɛw lajɛ" },
    qibla: {
      before: "",
      highlight: "Qibla sira",
      after: " dɔn i mana kɛ yɔrɔ o yɔrɔ, ni fɛɛrɛ suguya caman ye",
      methods: { compass: "kompasi", sunMoon: "tile ni kalo", shadow: "suma", map: "karti" },
    },
    about: {
      title: "Silame mago bɛ fɛn o fɛn na, porogaramu fu kelen kɔnɔ",
      body: "Rafiq Al Muslim bɛ seli waatiw hakili jigin i la, ka i dɛmɛ ka Ala hakili jigin, ka i ni Kurana jɛ, ka i lafiya ka ko ɲuman caman kɛ. Silame bɛɛ tɔɲɔgɔn.",
      stats: [
        { value: "9", label: "Hadisi gafew" },
        { value: "66", label: "Kanw" },
        { value: "Reklamu tɛ", label: "Fu fo abada" },
      ],
    },
    reviews: {
      title: "An ka porogaramu labaarabagaw ka miiriliw",
      body: "Rafiq Al Muslim bɛ seli waatiw hakili jigin i la, ka i dɛmɛ ka Ala hakili jigin, ka i ni Kurana jɛ.",
      write: "I ka miiriya sɛbɛn",
    },
    contact: {
      title: "An wele",
      body: "Ɲininkali, laadili walima gɛlɛya dɔ bɛ i la? An ma sɛbɛn — an bɛ cikan bɛɛ kalan.",
      message: "An nisɔndiyara ka i lamɛn",
      send: "A ci",
    },
  },
  mos: {
    strip: { tagline: "Fo zoa Wẽnd tʋʋmd pʋgẽ", sub: "Alkʋrãan · Hadiis · Zikrã · Pʋʋsgo — zaalem, piblisite ka be" },
    hero: {
      slides: [
        { before: "Bãng ", highlight: "pʋʋsg wakatã", after: " f sẽn be zĩigã, rasem la kiuug yĩnga, tɩ yaa sɩd sɩda", body: "Bãng f tẽngã pʋʋsg wakat sɩda, ne azaan pʋʋsg fãa — ne Rafiq Al Muslim." },
        { before: "Ges ", highlight: "zikrã la dʋʋwa", after: " sẽn yaa sɩd sẽn yi Alkʋrãan la sunna, muslim fãa sẽn tar-b tʋlsem", body: "Beoog la zaabr zikrã, Hisn Al-Muslim la Tasbiih, ne koɛɛg la sõdbo." },
        { before: "Karem Alkʋrãan ", highlight: "Madiina Mushaf", after: " pʋgẽ, ne tafsiir, lebgre la karengo", body: "Sɛb-neng fãa wa b sẽn gʋls-a Madiina to-to, ne aaya-rãmbã võor f goamã pʋgẽ." },
        { before: "Bao ", highlight: "Qibla", after: " la f kelg azaan zĩig fãa f sẽn be", body: "Boussole, wĩntoog la kiuugu la karte — la azaan sẽn pids ekraŋ fãa pʋʋsg wakat fãa." },
      ],
      getApp: "Tʋg Rafiq Al Muslim n sigl masã",
    },
    prayer: { title: "Pʋʋsg wakato", more: "Sẽn paase", method: "Sõdg sore", next: "Pʋʋsg sẽn wate" },
    articles: { recent: "Sɛb-paalse", mostRead: "B sẽn karemd wʋsgo", viewMore: "Ges sẽn paase" },
    qibla: {
      before: "Bãng ",
      highlight: "Qibla sore",
      after: " zĩig fãa f sẽn be, ne sor toor-toore",
      methods: { compass: "boussole", sunMoon: "wĩntoog la kiuugu", shadow: "masa", map: "karte" },
    },
    about: {
      title: "Bũmb fãa muslim sẽn tar tʋlsem, app a ye pʋgẽ sẽn yaa zaalem",
      body: "Rafiq Al Muslim tẽegd-f pʋʋsg wakatã, sõngd-f tɩ f tẽeg Wẽnde, lagemd-f ne Alkʋrãan la a keengd-f tɩ f maan sõng n paase. Muslim fãa zoa.",
      stats: [
        { value: "9", label: "Hadiis sɛba" },
        { value: "66", label: "Goama" },
        { value: "Piblisite ka be", label: "Zaalem wakat fãa" },
      ],
    },
    reviews: {
      title: "Tõnd tʋmtʋmdbã tagsgo",
      body: "Rafiq Al Muslim tẽegd-f pʋʋsg wakatã, sõngd-f tɩ f tẽeg Wẽnde la a lagemd-f ne Alkʋrãan.",
      write: "Gʋls f tagsgo",
    },
    contact: {
      title: "Gom ne tõnd",
      body: "Sogsgo, saglg bɩ zu-loeesgo? Gʋls tõnd — d karemda gʋlsg fãa.",
      message: "D sũur yaa noog n wʋm f koɛɛga",
      send: "Tʋm-a",
    },
  },
  aa: {
    strip: { tagline: "Yallih qibaadal kuk rafiiq", sub: "Qhuraan · Xadiis · Dikrooca · Salat — gatih mali, iclaan mali" },
    hero: {
      slides: [
        { before: "Kuk arac kak ", highlight: "salat waqdi", after: " ayroh kee alsah, nummah aaxig", body: "Kuk magaalah salat waqdi nummah aaxig, salat inkih adaan luk — Rafiq Al Muslim luk." },
        { before: "Qhuraan kee Sunnak yemeete, Muslim inkih faxa nummah ", highlight: "dikrooca kee duqaa", after: " ubul", body: "Saaku kee carra dikrooca, Hisn Al-Muslim kee Tasbiix, xongoloo kee lowwo luk." },
        { before: "Qhuraan ", highlight: "Madiina Musxafal", after: " akri, tafsiir, targuma kee akriyah luk", body: "Gitat inkih Madiinal maxxagime innal, aayootih maqna kuk afal." },
        { before: "Atu tanim inkih ", highlight: "Qibla", after: " gey kee adaan oobbiy", body: "Kompaas, ayroo kee alsa kee kaarta — kee salat waqdi inkih iskiriinih inkih adaan." },
      ],
      getApp: "Rafiq Al Muslim away culus",
    },
    prayer: { title: "Salat waqdi", more: "Kaadu", method: "Lowwoh gita", next: "Tan ixxa salat" },
    articles: { recent: "Qusba maqaalooca", mostRead: "Lakqo akrimte", viewMore: "Kaadu ubul" },
    qibla: {
      before: "Atu tanim inkih, gitoota mangal ",
      highlight: "Qiblah gexo",
      after: " aaxig",
      methods: { compass: "kompaas", sunMoon: "ayroo kee alsa", shadow: "xaxa", map: "kaarta" },
    },
    about: {
      title: "Muslim faxa inkih, gatih mali inki app addal",
      body: "Rafiq Al Muslim salat waqdi kok cusassa, Yalli cusissaanam kok catta, Qhuraan luk kok ayyaaqa, kaadu meqe abtam kok saxxaga. Muslim inkih rafiiq.",
      stats: [
        { value: "9", label: "Xadiis kitaabooca" },
        { value: "66", label: "Afoofi" },
        { value: "Iclaan mali", label: "Abadah gatih mali" },
      ],
    },
    reviews: {
      title: "Ni xoqoysiisoh ableeyiihi",
      body: "Rafiq Al Muslim salat waqdi kok cusassa, Yalli cusissaanam kok catta, Qhuraan luk kok ayyaaqa.",
      write: "Kuk abla lih",
    },
    contact: {
      title: "Nee luk yab",
      body: "Esserô, kaxxa kee rakaakaay? Neh lih — farmoyta inkih nakriya.",
      message: "Kok oobbiyam nee ayyuuqisa",
      send: "Ruub",
    },
  },
  rw: {
    strip: { tagline: "Umugenzi wawe mu gusenga", sub: "Qur’an · Hadithi · Adhkar · Iswala — ni ubuntu, nta matangazo" },
    hero: {
      slides: [
        { before: "Menya ", highlight: "ibihe by’iswala", after: " bijyanye n’aho uri, by’umunsi n’ukwezi, mu buryo bunoze", body: "Menya ibihe nyabyo by’iswala mu mujyi wawe, hamwe na Adhana kuri buri swala — hamwe na Rafiq Al Muslim." },
        { before: "Reba ", highlight: "adhkar n’amasengesho", after: " nyakuri yo muri Qur’an na Sunna buri Muyisilamu akeneye", body: "Adhkar zo mu gitondo n’izo ku mugoroba, Hisn Al-Muslim na Tasbih, hamwe n’amajwi na konteri." },
        { before: "Soma Qur’an muri ", highlight: "Mushaf ya Madina", after: ", hamwe na tafsir, ubusobanuro n’isomwa", body: "Buri paji nk’uko yacapwe i Madina, hamwe n’ibisobanuro by’imirongo mu rurimi rwawe." },
        { before: "Shaka ", highlight: "Qibla", after: " kandi wumve Adhana aho uri hose", body: "Busole, izuba n’ukwezi n’ikarita — na Adhana yuzuye ecran kuri buri gihe cy’iswala." },
      ],
      getApp: "Kuramo Rafiq Al Muslim ubu",
    },
    prayer: { title: "Igihe cy’iswala", more: "Ibindi", method: "Uburyo", next: "Iswala ikurikira" },
    articles: { recent: "Inyandiko nshya", mostRead: "Izisomwa cyane", viewMore: "Reba ibindi" },
    qibla: {
      before: "Menya ",
      highlight: "icyerekezo cya Qibla",
      after: " aho uri hose, ukoresheje uburyo butandukanye",
      methods: { compass: "busole", sunMoon: "izuba n’ukwezi", shadow: "igicucu", map: "ikarita" },
    },
    about: {
      title: "Ibyo Umuyisilamu akeneye byose, muri porogaramu imwe y’ubuntu",
      body: "Rafiq Al Muslim ikwibutsa ibihe by’iswala, ikagufasha gusingiza Allah, ikaguhuza na Qur’an kandi ikagushishikariza gukora ibyiza byinshi. Umugenzi wa buri Muyisilamu.",
      stats: [
        { value: "9", label: "Ibitabo bya hadithi" },
        { value: "66", label: "Indimi" },
        { value: "Nta matangazo", label: "Ni ubuntu iteka" },
      ],
    },
    reviews: {
      title: "Ibitekerezo by’abakoresha bacu",
      body: "Rafiq Al Muslim ikwibutsa ibihe by’iswala, ikagufasha gusingiza Allah kandi ikaguhuza na Qur’an.",
      write: "Andika igitekerezo cyawe",
    },
    contact: {
      title: "Twandikire",
      body: "Ufite ikibazo, igitekerezo cyangwa ikibazo cya tekiniki? Twandikire — dusoma ubutumwa bwose.",
      message: "Twishimiye kumva ibitekerezo byawe",
      send: "Ohereza",
    },
  },
  rn: {
    strip: { tagline: "Umugenzi wawe mu gusenga", sub: "Qor’ani · Hadithi · Adhkar · Isengesho — ku buntu, nta matangazo" },
    hero: {
      slides: [
        { before: "Menya ", highlight: "ibihe vy’isengesho", after: " vujanye n’aho uri, vy’umusi n’ukwezi, mu buryo butomoye", body: "Menya ibihe nyavyo vy’isengesho mu gisagara cawe, hamwe na Adhana kuri buri sengesho — hamwe na Rafiq Al Muslim." },
        { before: "Raba ", highlight: "adhkar n’amasengesho", after: " nyakuri yo muri Qor’ani n’Isunna buri Muyisilamu akeneye", body: "Adhkar zo mu gitondo n’izo ku mugoroba, Hisn Al-Muslim na Tasbih, hamwe n’amajwi n’igiharuro." },
        { before: "Soma Qor’ani muri ", highlight: "Mushaf ya Madina", after: ", hamwe na tafsir, insobanuro n’isomwa", body: "Buri rupapuro nk’uko rwacapwe i Madina, hamwe n’insobanuro z’imirongo mu rurimi rwawe." },
        { before: "Rondera ", highlight: "Qibla", after: " kandi wumvirize Adhana aho uri hose", body: "Busole, izuba n’ukwezi n’ikarata — na Adhana yuzuye ikirahure kuri buri gihe c’isengesho." },
      ],
      getApp: "Ronka Rafiq Al Muslim ubu",
    },
    prayer: { title: "Igihe c’isengesho", more: "Ibindi", method: "Uburyo", next: "Isengesho rikurikira" },
    articles: { recent: "Ivyanditswe bishasha", mostRead: "Ivyasomwe cane", viewMore: "Raba ibindi" },
    qibla: {
      before: "Menya ",
      highlight: "icerekezo ca Qibla",
      after: " aho uri hose, ukoresheje uburyo butandukanye",
      methods: { compass: "busole", sunMoon: "izuba n’ukwezi", shadow: "igitutu", map: "ikarata" },
    },
    about: {
      title: "Ivyo Umuyisilamu akeneye vyose, muri porogaramu imwe y’ubuntu",
      body: "Rafiq Al Muslim ikwibutsa ibihe vy’isengesho, ikagufasha kwibuka Allah, ikaguhuza na Qor’ani kandi ikakuremesha gukora ivyiza vyinshi. Umugenzi wa buri Muyisilamu.",
      stats: [
        { value: "9", label: "Ibitabu vya hadithi" },
        { value: "66", label: "Indimi" },
        { value: "Nta matangazo", label: "Ku buntu ibihe vyose" },
      ],
    },
    reviews: {
      title: "Ivyiyumviro vy’abakoresha bacu",
      body: "Rafiq Al Muslim ikwibutsa ibihe vy’isengesho, ikagufasha kwibuka Allah kandi ikaguhuza na Qor’ani.",
      write: "Andika iciyumviro cawe",
    },
    contact: {
      title: "Twandikire",
      body: "Ufise ikibazo, iciyumviro canke ingorane? Twandikire — dusoma ubutumwa bwose.",
      message: "Turanezerewe kukwumva",
      send: "Rungika",
    },
  },
  ak: {
    strip: { tagline: "Wo yɔnko wɔ Nyamesom mu", sub: "Qur’aan · Hadith · Adhkar · Nyamefrɛ — kwa, adwadeɛ nni mu" },
    hero: {
      slides: [
        { before: "Hu ", highlight: "nyamefrɛ berɛ", after: " sɛdeɛ wo beaeɛ teɛ, ma da no ne bosome no, a ɛyɛ pɛpɛɛpɛ", body: "Hu wo kuro mu nyamefrɛ berɛ pɔtee, ne Adhan wɔ nyamefrɛ biara mu — ne Rafiq Al Muslim." },
        { before: "Hwɛ ", highlight: "adhkar ne mpaebɔ", after: " nokwafoɔ a efiri Qur’aan ne Sunnah mu a Muslimni biara hia", body: "Anɔpa ne anwummerɛ adhkar, Hisn Al-Muslim ne Tasbih, ne nne ne akontaabuo." },
        { before: "Kenkan Qur’aan wɔ ", highlight: "Madina Mushaf", after: " mu, ne tafsir, nkyerɛaseɛ ne akenkan", body: "Krataafa biara sɛdeɛ wɔtintimii wɔ Madina, ne nsɛmfua no ase wɔ wo kasa mu." },
        { before: "Hwehwɛ ", highlight: "Qibla", after: " na tie Adhan baabiara a wowɔ", body: "Kompas, owia ne ɔsrane ne asase mfonini — ne Adhan a ɛhyɛ screen no ma wɔ nyamefrɛ berɛ biara." },
      ],
      getApp: "Twe Rafiq Al Muslim seesei",
    },
    prayer: { title: "Nyamefrɛ berɛ", more: "Bi ka ho", method: "Kwan", next: "Nyamefrɛ a ɛdi so" },
    articles: { recent: "Nsɛm foforɔ", mostRead: "Deɛ wɔakenkan pii", viewMore: "Hwɛ bi ka ho" },
    qibla: {
      before: "Hu ",
      highlight: "Qibla kwan",
      after: " baabiara a wowɔ, ɛnam akwan ahodoɔ so",
      methods: { compass: "kompas", sunMoon: "owia ne ɔsrane", shadow: "sunsuma", map: "asase mfonini" },
    },
    about: {
      title: "Biribiara a Muslimni hia, wɔ app baako a ɛyɛ kwa mu",
      body: "Rafiq Al Muslim kae wo nyamefrɛ berɛ, ɛboa wo ma wokae Nyankopɔn, ɛde wo bata Qur’aan ho na ɛhyɛ wo nkuran ma woyɛ papa pii. Muslimni biara yɔnko.",
      stats: [
        { value: "9", label: "Hadith nhoma" },
        { value: "66", label: "Kasa" },
        { value: "Adwadeɛ nni mu", label: "Kwa daa" },
      ],
    },
    reviews: {
      title: "Yɛn dwumadifoɔ adwene",
      body: "Rafiq Al Muslim kae wo nyamefrɛ berɛ, ɛboa wo ma wokae Nyankopɔn na ɛde wo bata Qur’aan ho.",
      write: "Kyerɛw w’adwene",
    },
    contact: {
      title: "Ka kyerɛ yɛn",
      body: "Asɛmmisa, nyansahyɛ anaa ɔhaw bi? Kyerɛw kɔma yɛn — yɛkenkan nkra biara.",
      message: "Yɛn ani gye sɛ yɛbɛte wo nka",
      send: "Soma",
    },
  },
};
