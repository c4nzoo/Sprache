/* Konuş – Lerninhalte
 * Jedes Wort: [Deutsch, Türkisch]
 *  - "a|b"  = mehrere richtige Antworten (alle werden akzeptiert, angezeigt als "a / b")
 *  - "(…)"  = Hinweis, wird beim Prüfen und Vorlesen ignoriert
 * Sätze: [Deutsch, Türkisch, optional nur für Kurs "tr" oder "de"]
 * tip.tr = Tipp für Deutschsprachige, die Türkisch lernen
 * tip.de = Tipp für Türkischsprachige, die Deutsch lernen (auf Türkisch)
 */
window.KONUS_UNITS = [
  {
    id: 'gruss', icon: '👋', color: '#FF5A4E',
    title: { de: 'Begrüßung', tr: 'Selamlaşma' },
    tip: {
      tr: 'Im Türkischen gibt es zwei Arten, „Tschüss“ zu sagen: Wer geht, sagt „Hoşça kal“ – wer bleibt, antwortet „Güle güle“ (wörtlich: „lachend, lachend“). Auf „Hoş geldin“ (Willkommen) antwortet man mit „Hoş bulduk“.',
      de: 'Almancada „du“ (sen) ve „Sie“ (siz – resmi) var. Arkadaşlarla „Hallo, wie geht’s?“, resmi ortamda „Guten Tag, wie geht es Ihnen?“ dersin.'
    },
    words: [
      ['Hallo', 'Merhaba'],
      ['Guten Morgen', 'Günaydın'],
      ['Guten Tag', 'İyi günler'],
      ['Guten Abend', 'İyi akşamlar'],
      ['Gute Nacht', 'İyi geceler'],
      ['Tschüss|Bis dann', 'Görüşürüz'],
      ['Auf Wiedersehen (wenn du gehst)', 'Hoşça kal'],
      ['Danke', 'Teşekkürler|Sağ ol'],
      ['Vielen Dank', 'Çok teşekkür ederim|Çok teşekkürler'],
      ['Bitte (wenn man um etwas bittet)', 'Lütfen'],
      ['Gern geschehen', 'Rica ederim'],
      ['Ja', 'Evet'],
      ['Nein', 'Hayır'],
      ['Entschuldigung|Es tut mir leid', 'Özür dilerim'],
      ['Willkommen', 'Hoş geldin|Hoş geldiniz']
    ],
    sentences: [
      ['Hallo, wie geht es dir?', 'Merhaba, nasılsın?'],
      ['Mir geht es gut, danke.', 'İyiyim, teşekkürler.'],
      ['Mein Name ist Ali.', 'Benim adım Ali.'],
      ['Wie heißt du?', 'Senin adın ne?'],
      ['Schön, dich kennenzulernen.', 'Tanıştığımıza memnun oldum.'],
      ['Bis morgen!', 'Yarın görüşürüz!'],
      ['Vielen Dank für alles.', 'Her şey için çok teşekkürler.']
    ]
  },
  {
    id: 'zahlen', icon: '🔢', color: '#4F7CFF', special: 'numbers',
    title: { de: 'Zahlen', tr: 'Sayılar' },
    tip: {
      tr: 'Türkische Zahlen sind herrlich logisch: Man sagt sie genau so, wie man sie schreibt – erst Tausender, dann Hunderter, Zehner, Einer. 23 = yirmi üç („zwanzig drei“). Kein „und“, kein Verdrehen!',
      de: 'Almancada 13’ten 99’a kadar sayılarda önce birler, sonra onlar söylenir: 23 = drei-und-zwanzig („üç ve yirmi“). Sayılar bitişik yazılır: dreihundertfünfundvierzig.'
    },
    lessons: [
      { label: { de: '0 – 10', tr: '0 – 10' }, intro: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        tip: { tr: 'Die Basis: 0 bis 10. Merke dir besonders üç (3), dört (4) und beş (5) – die Sonderzeichen gehören dazu!',
               de: 'Temel sayılar: 0’dan 10’a. Dikkat: „eins“ (1) sayarken böyle, ama „ein Apfel“ derken „ein“ olur.' } },
      { label: { de: '11 – 20', tr: '11 – 20' }, intro: [11, 12, 13, 15, 17, 20],
        tip: { tr: 'Ab 11 einfach Zehn + Einer: on bir (11), on iki (12), on beş (15). Kein „elf“, kein „zwölf“ zum Auswendiglernen!',
               de: '13–19: birler + „zehn“: dreizehn, vierzehn … Ama dikkat: sechzehn (sechs değil!), siebzehn (sieben değil!). 11 = elf, 12 = zwölf özel.' } },
      { label: { de: 'Zehner', tr: 'Onluklar' }, intro: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
        tip: { tr: 'Die Zehner muss man lernen: on, yirmi, otuz, kırk, elli, altmış, yetmiş, seksen, doksan. Danach kommt yüz (100).',
               de: 'Onluklar genelde „-zig“ ile biter: zwanzig, vierzig, fünfzig … İstisna: dreißig (30)! Ve 100 = hundert.' } },
      { label: { de: '21 – 99', tr: '21 – 99' }, intro: [21, 34, 47, 58, 99],
        tip: { tr: 'Zehner + Einer, getrennt geschrieben: 34 = otuz dört, 47 = kırk yedi, 99 = doksan dokuz.',
               de: 'Önce birler, sonra „und“, sonra onlar – hepsi tek kelime: 34 = vierunddreißig, 47 = siebenundvierzig. 21’de „eins“ değil „ein“: einundzwanzig.' } },
      { label: { de: '100 – 999', tr: '100 – 999' }, intro: [100, 200, 350, 999],
        tip: { tr: '100 ist einfach yüz – nicht „bir yüz“! 200 = iki yüz, 350 = üç yüz elli, 999 = dokuz yüz doksan dokuz.',
               de: '100 = hundert (ya da einhundert). 350 = dreihundertfünfzig. 101 = hunderteins.' } },
      { label: { de: '1000 – 9999', tr: '1000 – 9999' }, intro: [1000, 2000, 1453, 2026],
        tip: { tr: '1000 = bin (auch ohne „bir“). 2026 = iki bin yirmi altı. Jahreszahlen liest man genauso: 1453 = bin dört yüz elli üç.',
               de: '1000 = tausend. 2026 = zweitausendsechsundzwanzig. Not: Yıllar konuşurken farklı okunur: 1990 = neunzehnhundertneunzig – ama burada normal sayı gibi yazıyoruz.' } }
    ]
  },
  {
    id: 'ich', icon: '🙋', color: '#14B8A6',
    title: { de: 'Ich & du', tr: 'Ben & sen' },
    tip: {
      tr: 'Im Türkischen wird „sein“ einfach angehängt: öğrenci (Schüler) → öğrenciyim (ich bin Schüler), öğrencisin (du bist …), öğrenciyiz (wir sind …). Das „ben/sen“ davor kann man meistens weglassen!',
      de: 'Almancada „sein“ (olmak) fiili çekimlenir: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie sind. Ich bin Schüler = Ben öğrenciyim.'
    },
    words: [
      ['ich', 'ben'],
      ['du', 'sen'],
      ['er|sie|es', 'o'],
      ['wir', 'biz'],
      ['ihr|Sie (höflich)', 'siz'],
      ['sie (Mehrzahl)', 'onlar'],
      ['der Mensch', 'insan'],
      ['der Mann', 'adam|erkek'],
      ['die Frau', 'kadın'],
      ['das Kind', 'çocuk'],
      ['der Freund|die Freundin', 'arkadaş'],
      ['der Name', 'ad|isim'],
      ['der Schüler|der Student', 'öğrenci'],
      ['das Land', 'ülke'],
      ['die Sprache', 'dil']
    ],
    sentences: [
      ['Ich bin Schüler.', 'Ben öğrenciyim.'],
      ['Du bist mein Freund.', 'Sen benim arkadaşımsın.'],
      ['Wir sind Freunde.', 'Biz arkadaşız.'],
      ['Er ist zu Hause.', 'O evde.'],
      ['Ich komme aus der Türkei.', 'Ben Türkiye’denim.'],
      ['Ich wohne in Deutschland.', 'Almanya’da yaşıyorum.'],
      ['Welche Sprachen sprichst du?', 'Hangi dilleri konuşuyorsun?']
    ]
  },
  {
    id: 'familie', icon: '👨‍👩‍👧', color: '#A855F7',
    title: { de: 'Familie', tr: 'Aile' },
    tip: {
      tr: 'Türkisch ist hier genauer als Deutsch: Onkel väterlicherseits = amca, mütterlicherseits = dayı. Tante: hala (Papas Seite) und teyze (Mamas Seite). Ältere Geschwister nennt man oft respektvoll abi und abla.',
      de: 'Almancada amca ve dayı aynı kelime: der Onkel. Hala ve teyze: die Tante. Her ismin bir artikeli var (der, die, das) – kelimeyi hep artikeliyle öğren!'
    },
    words: [
      ['die Familie', 'aile'],
      ['die Mutter', 'anne'],
      ['der Vater', 'baba'],
      ['die Eltern', 'anne baba|ebeveyn'],
      ['der Bruder', 'erkek kardeş'],
      ['die Schwester', 'kız kardeş'],
      ['der ältere Bruder', 'abi|ağabey'],
      ['die ältere Schwester', 'abla'],
      ['der Sohn', 'oğul'],
      ['die Tochter', 'kız'],
      ['die Großmutter|die Oma', 'büyükanne|nine'],
      ['der Großvater|der Opa', 'büyükbaba|dede'],
      ['der Onkel (Bruder vom Vater)', 'amca'],
      ['der Onkel (Bruder der Mutter)', 'dayı'],
      ['die Tante (Schwester vom Vater)', 'hala'],
      ['die Tante (Schwester der Mutter)', 'teyze'],
      ['das Baby', 'bebek'],
      ['der Cousin|die Cousine', 'kuzen'],
      ['der Ehemann|die Ehefrau', 'eş'],
      ['der Enkel|die Enkelin', 'torun']
    ],
    sentences: [
      ['Das ist meine Mutter.', 'Bu benim annem.'],
      ['Mein Vater arbeitet viel.', 'Babam çok çalışıyor.'],
      ['Ich habe zwei Schwestern.', 'İki kız kardeşim var.'],
      ['Meine Oma kocht sehr gut.', 'Ninem çok güzel yemek yapar.'],
      ['Wir sind eine große Familie.', 'Biz büyük bir aileyiz.'],
      ['Hast du Geschwister?', 'Kardeşin var mı?']
    ]
  },
  {
    id: 'farben', icon: '🎨', color: '#F59E0B',
    title: { de: 'Farben', tr: 'Renkler' },
    tip: {
      tr: 'Adjektive stehen vor dem Nomen und ändern sich nie: kırmızı araba (rotes Auto), kırmızı arabalar (rote Autos). Kein „-es“, kein „-en“ – herrlich einfach!',
      de: 'Almancada sıfat ismin önüne gelince ek alır: das rote Auto, ein rotes Auto. Ama cümle sonunda ek yok: Das Auto ist rot.'
    },
    words: [
      ['die Farbe', 'renk'],
      ['rot', 'kırmızı'],
      ['blau', 'mavi'],
      ['grün', 'yeşil'],
      ['gelb', 'sarı'],
      ['schwarz', 'siyah|kara'],
      ['weiß', 'beyaz'],
      ['orange', 'turuncu'],
      ['lila', 'mor'],
      ['rosa', 'pembe'],
      ['braun', 'kahverengi'],
      ['grau', 'gri'],
      ['hell', 'açık'],
      ['dunkel', 'koyu'],
      ['bunt', 'renkli|rengarenk']
    ],
    sentences: [
      ['Das Auto ist rot.', 'Araba kırmızı.'],
      ['Der Himmel ist blau.', 'Gökyüzü mavi.'],
      ['Meine Lieblingsfarbe ist grün.', 'En sevdiğim renk yeşil.'],
      ['Ich möchte das schwarze T-Shirt.', 'Siyah tişörtü istiyorum.'],
      ['Die Blumen sind bunt.', 'Çiçekler rengarenk.']
    ]
  },
  {
    id: 'essen', icon: '🍽️', color: '#EF4444',
    title: { de: 'Essen & Trinken', tr: 'Yeme & içme' },
    tip: {
      tr: 'Vor dem Essen: „Afiyet olsun!“ (Guten Appetit). Nach dem Essen sagt man zur Köchin oder zum Koch: „Elinize sağlık!“ – wörtlich: „Gesundheit für Ihre Hände!“',
      de: 'Yemekten önce: „Guten Appetit!“. Restoranda: „Die Rechnung, bitte.“ Artikeller: der Tee, die Milch, das Brot – kuralı az, o yüzden artikeliyle birlikte ezberle.'
    },
    words: [
      ['das Wasser', 'su'],
      ['das Brot', 'ekmek'],
      ['der Tee', 'çay'],
      ['der Kaffee', 'kahve'],
      ['die Milch', 'süt'],
      ['der Käse', 'peynir'],
      ['das Ei', 'yumurta'],
      ['das Fleisch', 'et'],
      ['das Hähnchen', 'tavuk'],
      ['der Fisch', 'balık'],
      ['der Reis', 'pirinç|pilav'],
      ['der Apfel', 'elma'],
      ['die Tomate', 'domates'],
      ['die Zwiebel', 'soğan'],
      ['der Zucker', 'şeker'],
      ['das Salz', 'tuz'],
      ['das Frühstück', 'kahvaltı'],
      ['das Abendessen', 'akşam yemeği'],
      ['lecker', 'lezzetli'],
      ['die Rechnung', 'hesap']
    ],
    sentences: [
      ['Einen Tee, bitte.', 'Bir çay, lütfen.'],
      ['Ich möchte Wasser.', 'Su istiyorum.'],
      ['Das Essen ist sehr lecker.', 'Yemek çok lezzetli.'],
      ['Die Rechnung, bitte.', 'Hesap, lütfen.'],
      ['Ich habe großen Hunger.', 'Çok acıktım.'],
      ['Ich trinke keinen Kaffee.', 'Kahve içmiyorum.'],
      ['Zum Frühstück esse ich Käse und Brot.', 'Kahvaltıda peynir ve ekmek yerim.']
    ]
  },
  {
    id: 'zeit', icon: '📅', color: '#0EA5E9',
    title: { de: 'Tage & Zeit', tr: 'Günler & zaman' },
    tip: {
      tr: 'Uhrzeit: „Saat kaç?“ = Wie spät ist es? – „Saat üç.“ = Es ist drei Uhr. Achtung: „üç buçuk“ = 3:30, also halb VIER! Und „pazar“ heißt Sonntag, aber auch Markt.',
      de: 'Saat sorusu: „Wie spät ist es?“ – „Es ist drei Uhr.“ Dikkat: „halb vier“ = 3:30 (üç buçuk)! Günler „der“ ile kullanılır: der Montag. „Pazartesi günü“ = „am Montag“.'
    },
    words: [
      ['der Montag', 'pazartesi'],
      ['der Dienstag', 'salı'],
      ['der Mittwoch', 'çarşamba'],
      ['der Donnerstag', 'perşembe'],
      ['der Freitag', 'cuma'],
      ['der Samstag', 'cumartesi'],
      ['der Sonntag', 'pazar'],
      ['heute', 'bugün'],
      ['morgen', 'yarın'],
      ['gestern', 'dün'],
      ['der Tag', 'gün'],
      ['die Woche', 'hafta'],
      ['das Wochenende', 'hafta sonu'],
      ['die Stunde|die Uhr', 'saat'],
      ['die Minute', 'dakika'],
      ['jetzt', 'şimdi'],
      ['später', 'sonra|daha sonra'],
      ['immer', 'her zaman|hep'],
      ['nie', 'asla|hiç'],
      ['manchmal', 'bazen']
    ],
    sentences: [
      ['Heute ist Montag.', 'Bugün pazartesi.'],
      ['Wie spät ist es?', 'Saat kaç?'],
      ['Ich habe keine Zeit.', 'Zamanım yok.'],
      ['Wir sehen uns am Wochenende.', 'Hafta sonu görüşürüz.'],
      ['Ich arbeite von Montag bis Freitag.', 'Pazartesiden cumaya kadar çalışıyorum.'],
      ['Bis später!', 'Sonra görüşürüz!']
    ]
  },
  {
    id: 'fragen', icon: '❓', color: '#8B5CF6',
    title: { de: 'Fragen', tr: 'Sorular' },
    tip: {
      tr: 'Das Fragewort ersetzt einfach die Info im Satz und steht meist direkt vor dem Verb: Yarın geliyorum (Ich komme morgen) → Ne zaman geliyorsun? (Wann kommst du?)',
      de: 'Almancada soru kelimesi başa, fiil hemen arkasına gelir: Wann kommst du? Wo wohnst du? Hepsi „W“ ile başladığı için bunlara „W-Fragen“ denir.'
    },
    words: [
      ['was?', 'ne?'],
      ['wer?', 'kim?'],
      ['wo?', 'nerede?'],
      ['wohin?', 'nereye?'],
      ['woher?', 'nereden?'],
      ['wann?', 'ne zaman?'],
      ['warum?', 'neden?|niye?'],
      ['wie?', 'nasıl?'],
      ['wie viele?', 'kaç?'],
      ['wie viel (Preis)?', 'ne kadar?'],
      ['welcher|welche|welches?', 'hangi?'],
      ['die Frage', 'soru'],
      ['die Antwort', 'cevap|yanıt']
    ],
    sentences: [
      ['Was ist das?', 'Bu ne?'],
      ['Wer ist das?', 'Bu kim?'],
      ['Wo wohnst du?', 'Nerede oturuyorsun?'],
      ['Wie viel kostet das?', 'Bu ne kadar?'],
      ['Wann kommst du?', 'Ne zaman geliyorsun?'],
      ['Warum lachst du?', 'Neden gülüyorsun?'],
      ['Wie alt bist du?', 'Kaç yaşındasın?']
    ]
  },
  {
    id: 'koerper', icon: '💪', color: '#EC4899',
    title: { de: 'Körper', tr: 'Vücut' },
    tip: {
      tr: '„Mein“ wird angehängt: baş (Kopf) → başım (mein Kopf), başın (dein Kopf). Endet das Wort auf Konsonant, kommt ein Vokal dazu: göz → gözüm (mein Auge). „… ağrıyor“ heißt „… tut weh“.',
      de: '„Benim başım“ = „mein Kopf“, „senin başın“ = „dein Kopf“. Ağrı için iki yol var: „Mein Kopf tut weh“ ya da „Ich habe Kopfschmerzen“.'
    },
    words: [
      ['der Kopf', 'baş|kafa'],
      ['das Auge', 'göz'],
      ['das Ohr', 'kulak'],
      ['die Nase', 'burun'],
      ['der Mund', 'ağız'],
      ['der Zahn', 'diş'],
      ['die Hand', 'el'],
      ['der Arm', 'kol'],
      ['das Bein', 'bacak'],
      ['der Fuß', 'ayak'],
      ['das Haar|die Haare', 'saç'],
      ['das Herz', 'kalp'],
      ['der Bauch', 'karın'],
      ['der Rücken', 'sırt'],
      ['der Finger', 'parmak']
    ],
    sentences: [
      ['Mein Kopf tut weh.', 'Başım ağrıyor.'],
      ['Ich habe Bauchschmerzen.', 'Karnım ağrıyor.'],
      ['Wasch deine Hände!', 'Ellerini yıka!'],
      ['Ihre Augen sind blau.', 'Gözleri mavi.'],
      ['Ich muss zum Arzt.', 'Doktora gitmem lazım.']
    ]
  },
  {
    id: 'tiere', icon: '🐾', color: '#84CC16',
    title: { de: 'Tiere', tr: 'Hayvanlar' },
    tip: {
      tr: 'Mehrzahl ist super einfach: -ler oder -lar. kedi → kediler, köpek → köpekler, kuş → kuşlar. Welche Endung? Schau auf den letzten Vokal: e, i, ö, ü → -ler; a, ı, o, u → -lar.',
      de: 'Almancada çoğul ekleri çok çeşitli: der Hund → die Hunde, die Katze → die Katzen, der Vogel → die Vögel. İyi haber: çoğulda artikel hep „die“!'
    },
    words: [
      ['das Tier', 'hayvan'],
      ['der Hund', 'köpek'],
      ['die Katze', 'kedi'],
      ['der Vogel', 'kuş'],
      ['das Pferd', 'at'],
      ['die Kuh', 'inek'],
      ['das Schaf', 'koyun'],
      ['die Maus', 'fare'],
      ['der Löwe', 'aslan'],
      ['der Bär', 'ayı'],
      ['der Affe', 'maymun'],
      ['der Elefant', 'fil'],
      ['die Schlange', 'yılan'],
      ['der Hahn', 'horoz'],
      ['die Biene', 'arı']
    ],
    sentences: [
      ['Ich habe einen Hund.', 'Bir köpeğim var.'],
      ['Die Katze schläft.', 'Kedi uyuyor.'],
      ['Der Vogel fliegt.', 'Kuş uçuyor.'],
      ['Ich mag Tiere.', 'Hayvanları severim.'],
      ['Der Löwe ist sehr stark.', 'Aslan çok güçlü.']
    ]
  },
  {
    id: 'zuhause', icon: '🏠', color: '#F97316',
    title: { de: 'Zuhause', tr: 'Ev' },
    tip: {
      tr: '„in / im“ wird angehängt: -de/-da (nach harten Konsonanten wie k, t, p, ç, ş: -te/-ta). ev → evde (im Haus), oda → odada (im Zimmer), mutfak → mutfakta (in der Küche).',
      de: '„-de/-da“ eki Almancada „in“ ile yapılır: im Haus (evde), in der Küche (mutfakta), im Zimmer (odada). „Evde“ = „zu Hause“.'
    },
    words: [
      ['das Haus', 'ev'],
      ['die Wohnung', 'daire'],
      ['das Zimmer', 'oda'],
      ['die Küche', 'mutfak'],
      ['das Bad', 'banyo'],
      ['die Tür', 'kapı'],
      ['das Fenster', 'pencere'],
      ['der Tisch', 'masa'],
      ['der Stuhl', 'sandalye'],
      ['das Bett', 'yatak'],
      ['der Schlüssel', 'anahtar'],
      ['das Sofa', 'kanepe'],
      ['der Kühlschrank', 'buzdolabı'],
      ['die Lampe', 'lamba'],
      ['der Garten', 'bahçe']
    ],
    sentences: [
      ['Ich bin jetzt zu Hause.', 'Şimdi evdeyim.'],
      ['Mach bitte das Fenster auf.', 'Lütfen pencereyi aç.'],
      ['Der Schlüssel ist auf dem Tisch.', 'Anahtar masanın üstünde.'],
      ['Meine Wohnung hat drei Zimmer.', 'Dairem üç odalı.'],
      ['Das Essen ist im Kühlschrank.', 'Yemek buzdolabında.']
    ]
  },
  {
    id: 'stadt', icon: '🏙️', color: '#06B6D4',
    title: { de: 'Stadt & Unterwegs', tr: 'Şehir & yol' },
    tip: {
      tr: 'Ja/Nein-Fragen bildest du mit mı/mi/mu/mü: Uzak. (Es ist weit.) → Uzak mı? (Ist es weit?). „Mit dem Bus“ = otobüsle – das „mit“ wird einfach angehängt: -le/-la.',
      de: 'Almancada evet/hayır sorusunda fiil başa gelir: Es ist weit. → Ist es weit? Ulaşım için „mit“: mit dem Bus (otobüsle), mit dem Zug (trenle).'
    },
    words: [
      ['die Stadt', 'şehir'],
      ['die Straße', 'sokak|cadde'],
      ['der Bahnhof', 'tren istasyonu|gar'],
      ['der Bus', 'otobüs'],
      ['das Auto', 'araba'],
      ['der Zug', 'tren'],
      ['das Flugzeug', 'uçak'],
      ['der Flughafen', 'havalimanı|havaalanı'],
      ['die Apotheke', 'eczane'],
      ['das Krankenhaus', 'hastane'],
      ['der Supermarkt', 'market|süpermarket'],
      ['die Schule', 'okul'],
      ['links', 'sol|solda'],
      ['rechts', 'sağ|sağda'],
      ['geradeaus', 'düz|dümdüz'],
      ['nah', 'yakın'],
      ['weit', 'uzak'],
      ['die Haltestelle', 'durak']
    ],
    sentences: [
      ['Wo ist der Bahnhof?', 'Tren istasyonu nerede?'],
      ['Gehen Sie geradeaus.', 'Düz gidin.'],
      ['Die Apotheke ist links.', 'Eczane solda.'],
      ['Ist es weit?', 'Uzak mı?'],
      ['Ich fahre mit dem Bus.', 'Otobüsle gidiyorum.'],
      ['Wo ist die nächste Haltestelle?', 'En yakın durak nerede?']
    ]
  },
  {
    id: 'wetter', icon: '☀️', color: '#EAB308',
    title: { de: 'Wetter & Natur', tr: 'Hava & doğa' },
    tip: {
      tr: 'Wetter = hava (heißt auch „Luft“). „Es regnet“ sagt man wörtlich „Regen regnet“: yağmur yağıyor. Genauso: kar yağıyor (es schneit).',
      de: 'Almancada hava durumu için „es“ kullanılır: Es regnet (yağmur yağıyor), es schneit (kar yağıyor), es ist kalt (hava soğuk).'
    },
    words: [
      ['das Wetter', 'hava'],
      ['die Sonne', 'güneş'],
      ['der Regen', 'yağmur'],
      ['der Schnee', 'kar'],
      ['der Wind', 'rüzgar|rüzgâr'],
      ['die Wolke', 'bulut'],
      ['heiß|warm', 'sıcak'],
      ['kalt', 'soğuk'],
      ['das Meer', 'deniz'],
      ['der Berg', 'dağ'],
      ['der Baum', 'ağaç'],
      ['die Blume', 'çiçek'],
      ['der Fluss', 'nehir'],
      ['der Himmel', 'gökyüzü|gök'],
      ['der Mond', 'ay'],
      ['der Stern', 'yıldız']
    ],
    sentences: [
      ['Heute ist das Wetter schön.', 'Bugün hava güzel.'],
      ['Es regnet.', 'Yağmur yağıyor.'],
      ['Es schneit.', 'Kar yağıyor.'],
      ['Es ist sehr heiß.', 'Hava çok sıcak.'],
      ['Lass uns ans Meer fahren!', 'Hadi denize gidelim!']
    ]
  },
  {
    id: 'gefuehle', icon: '😊', color: '#F43F5E',
    title: { de: 'Gefühle & Eigenschaften', tr: 'Duygular & sıfatlar' },
    tip: {
      tr: '„nicht“ bei Adjektiven = değil, und es steht dahinter: güzel değil (nicht schön), zor değil (nicht schwer). „sehr“ = çok.',
      de: '„değil“ Almancada „nicht“: Das ist nicht schwer. „Çok“ = „sehr“; bir şey fazlaysa „zu“: zu teuer (fazla pahalı).'
    },
    words: [
      ['glücklich', 'mutlu'],
      ['traurig', 'üzgün'],
      ['müde', 'yorgun'],
      ['wütend', 'kızgın'],
      ['krank', 'hasta'],
      ['gut', 'iyi'],
      ['schlecht', 'kötü'],
      ['schön', 'güzel'],
      ['groß', 'büyük'],
      ['klein', 'küçük'],
      ['neu', 'yeni'],
      ['alt (Dinge)', 'eski'],
      ['alt (Menschen)', 'yaşlı'],
      ['jung', 'genç'],
      ['schnell', 'hızlı'],
      ['langsam', 'yavaş'],
      ['teuer', 'pahalı'],
      ['billig', 'ucuz'],
      ['einfach|leicht', 'kolay'],
      ['schwer|schwierig', 'zor']
    ],
    sentences: [
      ['Ich bin heute sehr müde.', 'Bugün çok yorgunum.'],
      ['Bist du traurig?', 'Üzgün müsün?'],
      ['Das ist zu teuer.', 'Bu çok pahalı.'],
      ['Türkisch ist nicht schwer.', 'Türkçe zor değil.', 'tr'],
      ['Deutsch ist nicht schwer.', 'Almanca zor değil.', 'de'],
      ['Ich bin sehr glücklich.', 'Çok mutluyum.']
    ]
  },
  {
    id: 'verben', icon: '🏃', color: '#10B981',
    title: { de: 'Wichtige Verben', tr: 'Önemli fiiller' },
    tip: {
      tr: 'Die Grundform endet auf -mek/-mak. Für „ich … (gerade)“ nimmst du den Stamm + -iyorum: gel-mek → geliyorum (ich komme), yap-mak → yapıyorum (ich mache). Verneinung mit -m-: gelmiyorum (ich komme nicht).',
      de: 'Almancada çekimli fiil cümlenin hep 2. sırasındadır: Ich lerne heute Deutsch. → Heute lerne ich Deutsch. Mastar genelde -en ile biter: lernen, kommen, gehen.'
    },
    words: [
      ['gehen', 'gitmek'],
      ['kommen', 'gelmek'],
      ['essen', 'yemek'],
      ['trinken', 'içmek'],
      ['schlafen', 'uyumak'],
      ['arbeiten', 'çalışmak'],
      ['lernen', 'öğrenmek'],
      ['sprechen', 'konuşmak'],
      ['sehen', 'görmek'],
      ['hören', 'duymak|dinlemek'],
      ['machen', 'yapmak'],
      ['kaufen', 'almak|satın almak'],
      ['geben', 'vermek'],
      ['wissen', 'bilmek'],
      ['lieben', 'sevmek'],
      ['wollen', 'istemek'],
      ['lesen', 'okumak'],
      ['schreiben', 'yazmak'],
      ['warten', 'beklemek'],
      ['verstehen', 'anlamak']
    ],
    sentences: [
      ['Ich verstehe dich nicht.', 'Seni anlamıyorum.'],
      ['Kannst du mir helfen?', 'Bana yardım edebilir misin?'],
      ['Ich lerne Türkisch.', 'Türkçe öğreniyorum.', 'tr'],
      ['Ich lerne Deutsch.', 'Almanca öğreniyorum.', 'de'],
      ['Wir gehen nach Hause.', 'Eve gidiyoruz.'],
      ['Ich liebe dich.', 'Seni seviyorum.'],
      ['Was machst du gerade?', 'Şu an ne yapıyorsun?']
    ]
  },
  {
    id: 'saetze', icon: '💬', color: '#6366F1',
    title: { de: 'Nützliche Sätze', tr: 'Faydalı cümleler' },
    tip: {
      tr: '„Geçmiş olsun“ (wörtlich: „Möge es vorbei sein“) sagt man bei Krankheit, aber auch nach Pech oder Stress. „İyi ki doğdun“ heißt: „Gut, dass du geboren bist!“ – schöner als jeder Geburtstagsgruß.',
      de: '„Geçmiş olsun“un Almancası hastalıkta „Gute Besserung!“. Kötü bir olaydan sonra ise „Das tut mir leid.“ denir.'
    },
    words: [
      ['Ich verstehe.', 'Anlıyorum.'],
      ['Ich weiß nicht.', 'Bilmiyorum.'],
      ['Kein Problem.', 'Sorun değil.'],
      ['Natürlich!', 'Tabii ki!|Tabii!'],
      ['Viel Glück!', 'İyi şanslar!|Bol şans!'],
      ['Gute Besserung!', 'Geçmiş olsun!'],
      ['Herzlichen Glückwunsch!', 'Tebrikler!'],
      ['Alles Gute zum Geburtstag!', 'İyi ki doğdun!|Doğum günün kutlu olsun!'],
      ['Guten Appetit!', 'Afiyet olsun!'],
      ['Gute Reise!', 'İyi yolculuklar!'],
      ['Was bedeutet das?', 'Bu ne demek?'],
      ['Langsamer, bitte.', 'Daha yavaş, lütfen.'],
      ['Noch einmal, bitte.', 'Bir daha, lütfen.|Tekrar, lütfen.'],
      ['Ich habe es vergessen.', 'Unuttum.'],
      ['Lass uns gehen!', 'Hadi gidelim!']
    ],
    sentences: [
      ['Kannst du das bitte wiederholen?', 'Lütfen tekrar eder misin?'],
      ['Wie sagt man das auf Türkisch?', 'Bu Türkçe nasıl denir?', 'tr'],
      ['Wie sagt man das auf Deutsch?', 'Bu Almanca nasıl denir?', 'de'],
      ['Sprich bitte langsamer.', 'Lütfen daha yavaş konuş.'],
      ['Ich spreche ein bisschen Türkisch.', 'Biraz Türkçe konuşuyorum.', 'tr'],
      ['Ich spreche ein bisschen Deutsch.', 'Biraz Almanca konuşuyorum.', 'de'],
      ['Ich habe es nicht verstanden.', 'Anlamadım.']
    ]
  },
  {
    id: 'monate', icon: '🌸', color: '#D946EF',
    title: { de: 'Monate & Jahreszeiten', tr: 'Aylar & mevsimler' },
    tip: {
      tr: 'Lern die Monate in Dreiergruppen: ocak, şubat, mart – nisan, mayıs, haziran – temmuz, ağustos, eylül – ekim, kasım, aralık. „Im Mai“ = mayısta, „im Juni“ = haziranda. Und: yazın = im Sommer, kışın = im Winter.',
      de: 'Almancada aylar ve mevsimler „der“ ile kullanılır: der Mai, der Sommer. „Mayısta“ = „im Mai“, „yazın“ = „im Sommer“.'
    },
    words: [
      ['der Januar', 'ocak'],
      ['der Februar', 'şubat'],
      ['der März', 'mart'],
      ['der April', 'nisan'],
      ['der Mai', 'mayıs'],
      ['der Juni', 'haziran'],
      ['der Juli', 'temmuz'],
      ['der August', 'ağustos'],
      ['der September', 'eylül'],
      ['der Oktober', 'ekim'],
      ['der November', 'kasım'],
      ['der Dezember', 'aralık'],
      ['der Frühling', 'ilkbahar|bahar'],
      ['der Sommer', 'yaz'],
      ['der Herbst', 'sonbahar'],
      ['der Winter', 'kış'],
      ['der Monat', 'ay'],
      ['das Jahr', 'yıl|sene'],
      ['der Geburtstag', 'doğum günü'],
      ['der Urlaub', 'tatil']
    ],
    sentences: [
      ['Mein Geburtstag ist im Mai.', 'Doğum günüm mayıs ayında.'],
      ['Im Sommer ist es heiß.', 'Yazın hava sıcak.'],
      ['Im Winter schneit es.', 'Kışın kar yağar.'],
      ['Im August fahren wir in den Urlaub.', 'Ağustosta tatile gidiyoruz.'],
      ['Das Jahr hat zwölf Monate.', 'Bir yılda on iki ay var.']
    ]
  },
  {
    id: 'arbeit', icon: '💼', color: '#64748B',
    title: { de: 'Schule & Arbeit', tr: 'Okul & iş' },
    tip: {
      tr: '„haben“ gibt es nicht als Verb! Man sagt eher „mein Geld ist vorhanden“: Param var (ich habe Geld), param yok (ich habe kein Geld), sınavım var (ich habe eine Prüfung).',
      de: 'Türkçedeki „var/yok“ yerine Almancada „haben“ fiili kullanılır: Ich habe Geld (param var), ich habe kein Geld (param yok).'
    },
    words: [
      ['die Arbeit', 'iş'],
      ['der Lehrer|die Lehrerin', 'öğretmen'],
      ['das Buch', 'kitap'],
      ['der Stift', 'kalem'],
      ['das Heft', 'defter'],
      ['die Hausaufgabe', 'ödev'],
      ['der Arzt|die Ärztin', 'doktor|hekim'],
      ['die Firma', 'şirket|firma'],
      ['der Chef|die Chefin', 'patron|müdür'],
      ['das Geld', 'para'],
      ['der Computer', 'bilgisayar'],
      ['das Handy', 'cep telefonu|telefon'],
      ['die Pause', 'mola|teneffüs'],
      ['der Kollege|die Kollegin', 'iş arkadaşı'],
      ['die Prüfung', 'sınav']
    ],
    sentences: [
      ['Ich gehe zur Arbeit.', 'İşe gidiyorum.'],
      ['Ich habe kein Geld.', 'Param yok.'],
      ['Wo ist mein Handy?', 'Telefonum nerede?'],
      ['Morgen habe ich eine Prüfung.', 'Yarın sınavım var.'],
      ['Wir machen eine Pause.', 'Mola veriyoruz.']
    ]
  }
];
