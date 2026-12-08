/* Konuş – Türkisch & Deutsch spielerisch lernen
 * Reines HTML/CSS/JS, läuft auf GitHub Pages. Fortschritt wird lokal im Browser gespeichert.
 */
'use strict';
(function () {
  const UNITS = window.KONUS_UNITS;
  const UNIT = {};
  UNITS.forEach(u => (UNIT[u.id] = u));
  const app = document.getElementById('app');
  const VERSION = '1.0.0';

  /* ---------------- Helfer ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  const DAY = 864e5;
  const dKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayKey = () => dKey(new Date());
  const dayOffset = n => { const d = new Date(); d.setDate(d.getDate() + n); return dKey(d); };
  const alts = s => String(s).split('|');
  const first = s => alts(s)[0];
  const disp = s => alts(s).join(' / ');
  const clean = s => first(s).replace(/\([^)]*\)/g, '').trim();

  /* ---------------- Geräte-Erkennung & Home-Bildschirm-Pflicht ---------------- */
  const UA = navigator.userAgent;
  const IS_IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_ANDROID = /Android/i.test(UA);
  const IS_PHONE = /iPhone|iPod/.test(UA) || (IS_ANDROID && /Mobile/i.test(UA)) ||
    (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600);
  const IS_STANDALONE = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches ||
    matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true;
  const IN_APP = /Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance|Snapchat|Line\//i.test(UA);
  const BYPASS = new URLSearchParams(location.search).has('web'); // nur zum Testen: ?web
  const GATED = IS_PHONE && !IS_STANDALONE && !BYPASS;
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; if (GATED) renderInstall(); });
  window.addEventListener('appinstalled', () => { if (GATED) renderInstall(true); });

  /* ---------------- Speicher ---------------- */
  const STORE = 'konus.v1';
  const newCourse = () => ({ xp: 0, done: {}, srs: {}, best: {}, right: 0, total: 0 });
  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(STORE)); } catch (e) { /* leer */ }
    const d = { course: null, goal: 40, sound: true, rate: 0.9, days: {}, streak: { n: 0, last: null }, c: { tr: newCourse(), de: newCourse() } };
    if (!s) return d;
    const out = Object.assign(d, s);
    out.c = { tr: Object.assign(newCourse(), s.c && s.c.tr), de: Object.assign(newCourse(), s.c && s.c.de) };
    const cut = dayOffset(-90);
    Object.keys(out.days).forEach(k => { if (k < cut) delete out.days[k]; });
    return out;
  }
  let S = load();
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* voll */ } };
  const C = () => S.c[S.course];
  const TG = () => S.course;                       // Zielsprache
  const BS = () => (S.course === 'tr' ? 'de' : 'tr'); // Ausgangssprache = Oberflächensprache

  /* ---------------- Texte ---------------- */
  const T = {
    de: {
      nav_learn: 'Lernen', nav_practice: 'Üben', nav_profile: 'Profil',
      hello: 'Merhaba! 👋', heroSub: 'Schön, dass du da bist. Bleib am Ball – ein paar Minuten am Tag reichen.',
      goal: 'Tagesziel', goalDone: 'Tagesziel geschafft! 🎉',
      cont: 'Weiter lernen', allDone: 'Alles geschafft! Zeit für eine Meister-Runde 👑',
      review: 'Wiederholen', due: n => (n === 1 ? '1 Wort wartet auf dich' : `${n} Wörter warten auf dich`),
      units: 'Einheiten', lesson: 'Lektion', lessons: 'Lektionen', sentences: 'Sätze', master: 'Meister-Runde', masterD: 'Alles aus dieser Einheit gemischt',
      tip: 'Wusstest du?', wordlist: 'Wortliste', sentList: 'Beispielsätze',
      check: 'Prüfen', next: 'Weiter',
      praise: ['Super!', 'Richtig!', 'Klasse!', 'Stark! 💪', 'Perfekt!', 'Genau so!', 'Läuft bei dir!'],
      wrong: 'Nicht ganz …', solution: 'Richtig ist:', almost: 'Fast perfekt! Achte auf die Schreibweise:', typo: 'Kleiner Tippfehler – richtig ist:', article: 'Denk an den Artikel:',
      exPick: 'Wähle die richtige Übersetzung', exMeans: 'Was bedeutet das?', exListen: 'Was hörst du?', exType: 'Übersetze ins Türkische',
      exBuild: 'Bilde den Satz auf Türkisch', exMatch: 'Finde die Paare', exNumPick: 'Wie sagt man diese Zahl auf Türkisch?',
      exNumType: 'Welche Zahl ist das?', exNumListen: 'Hör zu und tippe die Zahl', exNumWrite: 'Schreib die Zahl auf Türkisch',
      newWord: 'Neues Wort', typeHere: 'Hier eintippen …', numHere: 'Zahl eingeben …', slow: 'Langsam', tapHear: 'Tippe zum Anhören', numbersTitle: 'Die neuen Zahlen',
      done: 'Lektion geschafft!', perfect: 'Perfekt – ohne einen Fehler!', xp: 'XP', acc: 'Genauigkeit', combo: 'Beste Serie',
      streakMsg: n => `🔥 ${n} ${n === 1 ? 'Tag' : 'Tage'} in Folge!`,
      quit: 'Wirklich aufhören? Der Fortschritt dieser Lektion geht verloren.',
      games: 'Spiele', sprint: 'Zahlen-Sprint', sprintD: 'Wie viele Zahlen erkennst du in 60 Sekunden?',
      blitz: 'Wort-Blitz', blitzD: '60 Sekunden Vokabeln. Jeder Fehler kostet 3 Sekunden!',
      weak: 'Schwache Wörter', weakD: 'Übe gezielt die Wörter, die dir schwerfallen.', reviewD: 'Wiederhole Wörter, bevor du sie vergisst.',
      chooseLevel: 'Wähle deinen Level', easy: 'Leicht', mid: 'Mittel', hard: 'Schwer', record: 'Rekord', points: 'Punkte',
      timeUp: 'Zeit um!', newRecord: 'Neuer Rekord! 🏆', playAgain: 'Nochmal', back: 'Zurück', skip: 'Überspringen', prev: 'Eben:',
      level: 'Level', totalXp: 'XP gesamt', learned: 'Wörter gelernt', streak: 'Tage-Serie', accAll: 'Trefferquote', last7: 'Letzte 7 Tage',
      settings: 'Einstellungen', sfx: 'Soundeffekte', rate: 'Sprechtempo', goalSet: 'Tagesziel', switchC: 'Kurs wechseln', switchTo: 'Almanca öğren 🇩🇪',
      reset: 'Fortschritt zurücksetzen', resetQ: 'Wirklich den gesamten Fortschritt im Türkisch-Kurs löschen?', on: 'An', off: 'Aus',
      goals: [['Locker', 20], ['Normal', 40], ['Ernsthaft', 70], ['Krass', 120]],
      noWords: 'Mach zuerst ein paar Lektionen – dann kannst du hier üben 🙂',
      nothingDue: 'Gerade ist nichts fällig – dein Kopf ist auf dem neuesten Stand! Übe doch schwache Wörter oder spiel eine Runde.',
      noVoice: 'Auf diesem Gerät gibt es keine türkische Stimme – Hörübungen werden übersprungen.',
      weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
      courseName: 'Türkisch', flag: '🇹🇷', unitsDone: 'Einheiten fertig', toNext: n => `noch ${n} XP bis zum nächsten Level`,
      goalPick: 'Wie viel möchtest du am Tag lernen?', letsGo: 'Los geht’s!', minPerDay: m => `ca. ${m} Min. pro Tag`,
      footer: 'Dein Fortschritt wird nur auf diesem Gerät gespeichert.'
    },
    tr: {
      nav_learn: 'Öğren', nav_practice: 'Pratik', nav_profile: 'Profil',
      hello: 'Hallo! 👋', heroSub: 'Hoş geldin! Günde birkaç dakika yeter – bırakma, devam et.',
      goal: 'Günlük hedef', goalDone: 'Günlük hedef tamam! 🎉',
      cont: 'Öğrenmeye devam', allDone: 'Hepsi bitti! Usta turu zamanı 👑',
      review: 'Tekrar et', due: n => `${n} kelime seni bekliyor`,
      units: 'Üniteler', lesson: 'Ders', lessons: 'Ders', sentences: 'Cümleler', master: 'Usta turu', masterD: 'Bu ünitedeki her şey karışık',
      tip: 'Biliyor muydun?', wordlist: 'Kelime listesi', sentList: 'Örnek cümleler',
      check: 'Kontrol et', next: 'Devam',
      praise: ['Süper!', 'Doğru!', 'Harika!', 'Müthiş! 💪', 'Mükemmel!', 'Aynen öyle!', 'Çok iyi gidiyorsun!'],
      wrong: 'Tam değil …', solution: 'Doğrusu:', almost: 'Neredeyse! Yazılışa dikkat:', typo: 'Küçük bir yazım hatası – doğrusu:', article: 'Artikeli unutma:',
      exPick: 'Doğru çeviriyi seç', exMeans: 'Bu ne demek?', exListen: 'Ne duyuyorsun?', exType: 'Almancaya çevir',
      exBuild: 'Cümleyi Almanca kur', exMatch: 'Eşleri bul', exNumPick: 'Bu sayı Almanca nasıl söylenir?',
      exNumType: 'Bu hangi sayı?', exNumListen: 'Dinle ve sayıyı yaz', exNumWrite: 'Sayıyı Almanca yazıyla yaz',
      newWord: 'Yeni kelime', typeHere: 'Buraya yaz …', numHere: 'Sayıyı gir …', slow: 'Yavaş', tapHear: 'Dinlemek için dokun', numbersTitle: 'Yeni sayılar',
      done: 'Ders tamamlandı!', perfect: 'Mükemmel – hiç hata yok!', xp: 'XP', acc: 'Doğruluk', combo: 'En iyi seri',
      streakMsg: n => `🔥 ${n} gündür aralıksız!`,
      quit: 'Gerçekten çıkmak istiyor musun? Bu dersteki ilerlemen kaybolacak.',
      games: 'Oyunlar', sprint: 'Sayı koşusu', sprintD: '60 saniyede kaç sayı bilebilirsin?',
      blitz: 'Kelime yıldırımı', blitzD: '60 saniye kelime. Her hata 3 saniye götürür!',
      weak: 'Zayıf kelimeler', weakD: 'Zorlandığın kelimeleri hedefli çalış.', reviewD: 'Kelimeleri unutmadan önce tekrar et.',
      chooseLevel: 'Seviyeni seç', easy: 'Kolay', mid: 'Orta', hard: 'Zor', record: 'Rekor', points: 'Puan',
      timeUp: 'Süre doldu!', newRecord: 'Yeni rekor! 🏆', playAgain: 'Tekrar oyna', back: 'Geri', skip: 'Atla', prev: 'Az önce:',
      level: 'Seviye', totalXp: 'Toplam XP', learned: 'Öğrenilen kelime', streak: 'Günlük seri', accAll: 'İsabet oranı', last7: 'Son 7 gün',
      settings: 'Ayarlar', sfx: 'Ses efektleri', rate: 'Konuşma hızı', goalSet: 'Günlük hedef', switchC: 'Kursu değiştir', switchTo: 'Türkisch lernen 🇹🇷',
      reset: 'İlerlemeyi sıfırla', resetQ: 'Almanca kursundaki tüm ilerleme silinsin mi?', on: 'Açık', off: 'Kapalı',
      goals: [['Rahat', 20], ['Normal', 40], ['Ciddi', 70], ['Çılgın', 120]],
      noWords: 'Önce birkaç ders yap – sonra burada pratik yapabilirsin 🙂',
      nothingDue: 'Şu an tekrar edilecek bir şey yok – her şey aklında! Zayıf kelimeleri çalışabilir ya da bir oyun oynayabilirsin.',
      noVoice: 'Bu cihazda Almanca ses yok – dinleme alıştırmaları atlanacak.',
      weekdays: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
      courseName: 'Almanca', flag: '🇩🇪', unitsDone: 'ünite bitti', toNext: n => `sonraki seviyeye ${n} XP kaldı`,
      goalPick: 'Günde ne kadar öğrenmek istiyorsun?', letsGo: 'Hadi başlayalım!', minPerDay: m => `günde yaklaşık ${m} dk.`,
      footer: 'İlerlemen sadece bu cihazda kaydedilir.'
    }
  };
  const INST = {
    de: {
      title: 'Hol dir Konuş aufs Handy',
      sub: 'Auf dem Handy läuft Konuş als App vom Home-Bildschirm – im Vollbild, offline und ohne Browserleiste. Dauert nur 10 Sekunden:',
      ios: ['Tippe in Safari auf <b>Teilen</b> <span class="share-ic"></span> (unten oder oben in der Leiste)', 'Scrolle runter und wähle <b>„Zum Home-Bildschirm“</b>', 'Tippe auf <b>„Hinzufügen“</b>', 'Öffne Konuş über das neue Icon 🎉'],
      android: ['Tippe oben rechts auf <b>⋮</b> (Menü)', 'Wähle <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b>', 'Bestätige mit <b>„Installieren“</b>', 'Öffne Konuş über das neue Icon 🎉'],
      btn: 'Jetzt installieren', done: 'Installiert! 🎉 Öffne Konuş jetzt über das Icon auf deinem Home-Bildschirm.',
      inapp: 'Du bist im Browser einer App (z. B. TikTok oder Instagram). Tippe auf <b>•••</b> und wähle <b>„Im Browser öffnen“</b> – dann klappt’s.',
      safari: 'Am besten klappt es in <b>Safari</b>.', why: 'Warum? Als App startest du schneller, hast mehr Platz und bleibst leichter am Ball.', other: 'Türkçe'
    },
    tr: {
      title: 'Konuş’u telefonuna ekle',
      sub: 'Telefonda Konuş, ana ekrandan bir uygulama gibi açılır – tam ekran, çevrimdışı ve tarayıcı çubuğu olmadan. Sadece 10 saniye sürer:',
      ios: ['Safari’de <b>Paylaş</b> simgesine dokun <span class="share-ic"></span> (alttaki veya üstteki çubukta)', 'Aşağı kaydır ve <b>„Ana Ekrana Ekle“</b>yi seç', '<b>„Ekle“</b>ye dokun', 'Yeni simgeden Konuş’u aç 🎉'],
      android: ['Sağ üstteki <b>⋮</b> menüsüne dokun', '<b>„Uygulamayı yükle“</b> veya <b>„Ana ekrana ekle“</b>yi seç', '<b>„Yükle“</b> ile onayla', 'Yeni simgeden Konuş’u aç 🎉'],
      btn: 'Şimdi yükle', done: 'Yüklendi! 🎉 Şimdi Konuş’u ana ekrandaki simgeden aç.',
      inapp: 'Bir uygulamanın tarayıcısındasın (ör. TikTok veya Instagram). <b>•••</b> simgesine dokun ve <b>„Tarayıcıda aç“</b>ı seç.',
      safari: 'En iyi <b>Safari</b>’de çalışır.', why: 'Neden? Uygulama olarak daha hızlı açılır, daha çok yer kalır ve düzenli çalışmak kolaylaşır.', other: 'Deutsch'
    }
  };
  let LANG0 = (navigator.language || 'de').toLowerCase().startsWith('tr') ? 'tr' : 'de';
  const uiLang = () => (S.course ? BS() : LANG0);
  function t(k, ...a) { const v = T[uiLang()][k]; if (v == null) return k; return typeof v === 'function' ? v(...a) : v; }
  const uTitle = u => u.title[uiLang()];

  /* ---------------- Sprachausgabe ---------------- */
  let VOICES = [];
  const hasTTS = 'speechSynthesis' in window;
  function loadVoices() { if (hasTTS) VOICES = speechSynthesis.getVoices() || []; }
  loadVoices();
  if (hasTTS) speechSynthesis.onvoiceschanged = loadVoices;
  function voiceFor(lang) {
    const vs = VOICES.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(lang));
    return vs.find(v => /premium|enhanced|natural|neural|google/i.test(v.name)) || vs.find(v => v.localService) || vs[0] || null;
  }
  const canSpeak = lang => hasTTS && !!voiceFor(lang);
  function speak(text, lang = TG(), slow = false) {
    if (!hasTTS || text == null) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean(text));
      u.lang = lang === 'tr' ? 'tr-TR' : 'de-DE';
      const v = voiceFor(lang); if (v) u.voice = v;
      u.rate = (slow ? 0.6 : 1) * S.rate;
      speechSynthesis.speak(u);
    } catch (e) { /* egal */ }
  }
  const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/><path d="M14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  const spk = (text, lang, cls = '') => (canSpeak(lang) ? `<button class="spk ${cls}" data-say="${esc(text)}" data-lang="${lang}" aria-label="anhören">${SPK}</button>` : '');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) { e.stopPropagation(); speak(b.dataset.say, b.dataset.lang, !!b.dataset.slow); }
  }, true);

  /* ---------------- Sounds ---------------- */
  let AC = null;
  function beep(notes) {
    if (!S.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      const t0 = AC.currentTime;
      notes.forEach(([f, st, du, type = 'sine', vol = 0.14]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + st);
        g.gain.exponentialRampToValueAtTime(vol, t0 + st + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + st + du);
        o.connect(g).connect(AC.destination); o.start(t0 + st); o.stop(t0 + st + du + 0.05);
      });
    } catch (e) { /* egal */ }
  }
  const SFX = {
    ok: () => beep([[660, 0, 0.12], [990, 0.09, 0.2]]),
    bad: () => { beep([[200, 0, 0.28, 'triangle', 0.18]]); if (navigator.vibrate) navigator.vibrate(60); },
    tap: () => beep([[520, 0, 0.05, 'sine', 0.05]]),
    win: () => beep([[523, 0, 0.14], [659, 0.12, 0.14], [784, 0.24, 0.14], [1047, 0.36, 0.4]])
  };

  /* ---------------- Antworten prüfen ---------------- */
  function norm(s, lang) {
    s = String(s).replace(/\([^)]*\)/g, ' ').replace(/[’'`´]/g, '');
    s = lang === 'tr' ? s.toLocaleLowerCase('tr-TR') : s.toLocaleLowerCase('de-DE');
    return s.replace(/[.,!?¡¿;:"“”„«»…\-–—/]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function fold(s, lang) {
    let x = s.replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/i̇/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's')
      .replace(/ü/g, 'u').replace(/ä/g, 'a').replace(/ß/g, 'ss').replace(/[âà]/g, 'a').replace(/[îì]/g, 'i').replace(/[ûù]/g, 'u').replace(/é/g, 'e');
    if (lang === 'de') x = x.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
    return x.replace(/\s/g, '');
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = range(0, n + 1), cur = [];
    for (let i = 1; i <= m; i++) {
      cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function checkText(input, answer, lang) {
    const u = norm(input, lang);
    if (!u) return { ok: false };
    const vars = [];
    alts(answer).forEach(a => {
      const v = norm(a, lang);
      vars.push({ v, art: false });
      const m = lang === 'de' && v.match(/^(der|die|das) (.+)$/);
      if (m) vars.push({ v: m[2], art: true });
    });
    for (const x of vars) if (x.v === u) return { ok: true, note: x.art ? 'article' : null };
    const fu = fold(u, lang);
    for (const x of vars) if (fold(x.v, lang) === fu) return { ok: true, note: x.art ? 'article' : 'almost' };
    for (const x of vars) {
      const fv = fold(x.v, lang);
      const tol = fv.length >= 14 ? 2 : fv.length >= 5 ? 1 : 0;
      if (tol && lev(fv, fu) <= tol) return { ok: true, note: 'typo' };
    }
    return { ok: false };
  }
  const sameish = (a, b, lang) => { const A = alts(a).map(x => norm(x, lang)); return alts(b).some(x => A.includes(norm(x, lang))); };

  /* ---------------- Zahlen ---------------- */
  const TO = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TT = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  function trNum(n) {
    if (n === 0) return 'sıfır';
    const p = [];
    if (n >= 1000) { const th = Math.floor(n / 1000); if (th > 1) p.push(trNum(th)); p.push('bin'); n %= 1000; }
    if (n >= 100) { const h = Math.floor(n / 100); if (h > 1) p.push(TO[h]); p.push('yüz'); n %= 100; }
    if (n >= 10) { p.push(TT[Math.floor(n / 10)]); n %= 10; }
    if (n > 0) p.push(TO[n]);
    return p.join(' ');
  }
  const DO = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const DT = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function de99(n) { if (n < 20) return DO[n]; const t = Math.floor(n / 10), o = n % 10; return o ? (o === 1 ? 'ein' : DO[o]) + 'und' + DT[t] : DT[t]; }
  function deNum(n) {
    if (n === 0) return ['null'];
    const th = Math.floor(n / 1000), h = Math.floor((n % 1000) / 100), r = n % 100;
    const thO = th === 0 ? [''] : th === 1 ? ['tausend', 'eintausend'] : [de99(th) + 'tausend'];
    const hO = h === 0 ? [''] : h === 1 ? (th ? ['einhundert', 'hundert'] : ['hundert', 'einhundert']) : [DO[h] + 'hundert'];
    const rs = r ? de99(r) : '';
    const out = [];
    thO.forEach(a => hO.forEach(b => { const s = a + b + rs; if (!out.includes(s)) out.push(s); }));
    return out;
  }
  const numAns = n => (TG() === 'tr' ? trNum(n) : deNum(n).join('|'));
  function numGen(li) {
    switch (li) {
      case 0: return rnd(11);
      case 1: return 11 + rnd(10);
      case 2: return 10 * (1 + rnd(10));
      case 3: return 21 + rnd(79);
      case 4: return 100 + rnd(900);
      case 5: return Math.random() < 0.35 ? 1950 + rnd(80) : 1000 + rnd(9000);
      default: return pick([() => rnd(21), () => 21 + rnd(79), () => 100 + rnd(900), () => 1000 + rnd(9000)])();
    }
  }
  function nearNums(n, li, k) {
    const s = new Set([n]); let g = 0;
    while (s.size < k + 1 && g++ < 300) {
      let m; const r = Math.random();
      if (r < 0.3 && n >= 12) m = +String(n).split('').reverse().join('');
      else if (r < 0.7) m = n + pick([-1, 1, -2, 2, 10, -10, 100, -100, 1000, -1000].filter(d => Math.abs(d) <= Math.max(2, n)));
      else m = numGen(li);
      if (m >= 0 && m <= 9999) s.add(m);
    }
    return [...s].slice(1);
  }

  /* ---------------- Inhalte & Fortschritt ---------------- */
  function entry(key) {
    const [uid, rest] = key.split(':');
    const u = UNIT[uid]; if (!u || rest == null) return null;
    const isS = rest[0] === 's';
    const i = +(isS ? rest.slice(1) : rest);
    const p = isS ? (u.sentences || [])[i] : (u.words || [])[i];
    if (!p) return null;
    return { key, uid, isS, de: p[0], tr: p[1] };
  }
  const sentIdx = u => (u.sentences || []).map((s, i) => (!s[2] || s[2] === TG() ? i : -1)).filter(i => i >= 0);
  function chunks(n) {
    const L = Math.ceil(n / 5), base = Math.floor(n / L), extra = n % L, res = []; let s = 0;
    for (let i = 0; i < L; i++) { const sz = base + (i < extra ? 1 : 0); res.push(range(s, s + sz)); s += sz; }
    return res;
  }
  function unitLessons(u) {
    if (u.special === 'numbers') return u.lessons.map((l, i) => ({ kind: 'num', li: i, def: l }));
    const out = chunks(u.words.length).map(idx => ({ kind: 'words', idx }));
    if (sentIdx(u).length) out.push({ kind: 'sent' });
    return out;
  }
  const doneOf = u => Math.min(C().done[u.id] || 0, unitLessons(u).length);
  function lessonName(u, l, i) {
    if (l.kind === 'num') return `${t('lesson')} ${i + 1} · ${l.def.label[uiLang()]}`;
    if (l.kind === 'sent') return `${t('lesson')} ${i + 1} · ${t('sentences')}`;
    return `${t('lesson')} ${i + 1}`;
  }
  function lessonDesc(u, l) {
    if (l.kind === 'num') return l.def.intro.slice(0, 4).map(n => (TG() === 'tr' ? trNum(n) : deNum(n)[0])).join(', ') + ' …';
    if (l.kind === 'sent') return clean(u.sentences[sentIdx(u)[0]][TG() === 'tr' ? 1 : 0]) + ' …';
    return l.idx.slice(0, 3).map(i => clean(u.words[i][TG() === 'tr' ? 1 : 0])).join(', ') + ' …';
  }
  function nextLesson() {
    for (const u of UNITS) { const ls = unitLessons(u), d = doneOf(u); if (d < ls.length) return { u, i: d }; }
    return null;
  }

  const INT = [0, 1, 2, 4, 7, 15, 30, 60];
  function srsMark(key, ok) {
    const s = C().srs, e = s[key] || { b: 0, d: 0, w: 0 }, today = todayKey();
    if (ok) {
      if (e.l !== today || e.b === 0) { e.b = Math.min(e.b + 1, 7); e.l = today; e.d = Date.now() + INT[e.b] * DAY - 3 * 3600e3; }
    } else {
      e.b = Math.max(1, e.b - 2); e.d = Date.now() + 10 * 60e3; e.w = (e.w || 0) + 1; e.l = today;
    }
    s[key] = e;
  }
  const dueKeys = () => Object.entries(C().srs).filter(([k, v]) => v.d <= Date.now() && entry(k)).sort((a, b) => a[1].d - b[1].d).map(x => x[0]);
  const learnedCount = () => Object.entries(C().srs).filter(([k, v]) => v.b >= 1 && !k.includes(':s')).length;

  function addXP(n) { if (n <= 0) return; C().xp += n; const k = todayKey(); S.days[k] = (S.days[k] || 0) + n; }
  function bumpStreak() {
    const k = todayKey(); if (S.streak.last === k) return;
    S.streak.n = S.streak.last === dayOffset(-1) ? S.streak.n + 1 : 1; S.streak.last = k;
  }
  const streakNow = () => (S.streak.last === todayKey() || S.streak.last === dayOffset(-1) ? S.streak.n : 0);
  const todayXP = () => S.days[todayKey()] || 0;
  const levelOf = xp => Math.floor(Math.sqrt(xp / 40)) + 1;

  /* ---------------- Rendering: Grundgerüst ---------------- */
  let TAB = 'learn';
  function render() {
    closeModal();
    if (GATED) return renderInstall();
    if (!S.course) return renderOnboard();
    document.documentElement.lang = BS();
    renderShell();
  }

  function ring(v, g) {
    const p = Math.min(1, v / g), R = 15, CI = 2 * Math.PI * R;
    return `<span class="ring ${p >= 1 ? 'full' : ''}" title="${t('goal')}"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${R}" class="rb"/><circle cx="18" cy="18" r="${R}" class="rf" stroke-dasharray="${CI}" stroke-dashoffset="${CI * (1 - p)}"/></svg><b>${p >= 1 ? '✓' : Math.round(p * 100)}</b></span>`;
  }

  function renderShell() {
    const c = C();
    app.innerHTML = `<div class="shell">
      <nav class="nav">
        <div class="brand"><img src="icons/icon-192.png" alt=""><span>Konuş</span></div>
        ${[['learn', '🏠'], ['practice', '🎯'], ['profile', '👤']].map(([k, i]) => `<button class="nav-b ${TAB === k ? 'on' : ''}" data-tab="${k}"><span class="ni">${i}</span><span>${t('nav_' + k)}</span></button>`).join('')}
      </nav>
      <main class="main">
        <div class="top">
          <button class="chip flag" data-tab="profile">${t('flag')} <span>${t('courseName')}</span></button>
          <div class="sp"></div>
          <span class="chip fire ${streakNow() ? '' : 'off'}">🔥 ${streakNow()}</span>
          <span class="chip star">⭐ ${c.xp}</span>
          ${ring(todayXP(), S.goal)}
        </div>
        <div class="content" id="content"></div>
      </main>
    </div>`;
    $$('[data-tab]').forEach(b => (b.onclick = () => { TAB = b.dataset.tab; SFX.tap(); renderShell(); window.scrollTo(0, 0); }));
    const el = $('#content');
    if (TAB === 'learn') renderLearn(el);
    else if (TAB === 'practice') renderPractice(el);
    else renderProfile(el);
  }

  function renderLearn(el) {
    const nx = nextLesson(), due = dueKeys().length, tx = todayXP(), pct = Math.min(100, Math.round((100 * tx) / S.goal));
    el.innerHTML = `
      <section class="hero">
        <div class="hero-txt">
          <h1>${t('hello')}</h1>
          <p>${t('heroSub')}</p>
          <div class="goalbar">
            <div class="gl"><span>${tx >= S.goal ? t('goalDone') : t('goal')}</span><b>${Math.min(tx, S.goal)} / ${S.goal} XP</b></div>
            <div class="pbar"><i style="width:${pct}%"></i></div>
          </div>
        </div>
        <button class="btn big cta" id="cont">${nx ? `<span>${t('cont')}</span><small>${nx.u.icon} ${esc(uTitle(nx.u))} · ${t('lesson')} ${nx.i + 1}</small>` : `<span>${t('allDone')}</span>`}</button>
      </section>
      ${due ? `<button class="card rowcard review" id="rev"><span class="bigic">🧠</span><div><b>${t('review')}</b><small>${t('due', due)}</small></div><span class="go">›</span></button>` : ''}
      <h2 class="sec">${t('units')}</h2>
      <div class="units">${UNITS.map(u => {
        const ls = unitLessons(u).length, d = doneOf(u), p = Math.round((100 * d) / ls);
        return `<button class="unit ${d >= ls ? 'complete' : ''}" data-u="${u.id}" style="--uc:${u.color}">
          <span class="uic">${u.icon}</span>
          <b>${esc(uTitle(u))}</b>
          <small>${d >= ls ? '👑 ' : ''}${d}/${ls} ${t('lessons')}</small>
          <span class="pbar thin"><i style="width:${p}%"></i></span>
        </button>`;
      }).join('')}</div>`;
    $('#cont').onclick = () => {
      if (nx) return startUnitLesson(nx.u, nx.i);
      startMaster(pick(UNITS));
    };
    if (due) $('#rev').onclick = startReview;
    $$('.unit', el).forEach(b => (b.onclick = () => { SFX.tap(); openUnit(UNIT[b.dataset.u]); }));
  }

  /* ---------------- Modal ---------------- */
  function closeModal() { $$('.modal').forEach(m => m.remove()); }
  function modal(html) {
    closeModal();
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="sheet">${html}</div>`;
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); });
    document.body.appendChild(m);
    requestAnimationFrame(() => m.classList.add('open'));
    return m;
  }

  function openUnit(u) {
    const ls = unitLessons(u), d = doneOf(u), tgI = TG() === 'tr' ? 1 : 0, bsI = 1 - tgI;
    const m = modal(`
      <div class="sheet-head" style="--uc:${u.color}">
        <span class="uic">${u.icon}</span>
        <div><h2>${esc(uTitle(u))}</h2><small>${d}/${ls.length} ${t('lessons')}</small></div>
        <button class="x" data-close aria-label="schließen">✕</button>
      </div>
      <div class="tipbox"><b>💡 ${t('tip')}</b><p>${esc(u.tip[TG()])}</p></div>
      <div class="lessons">
        ${ls.map((l, i) => `<button class="lrow ${i < d ? 'done' : ''} ${i === d ? 'cur' : ''}" data-l="${i}" ${i > d ? 'disabled' : ''}>
          <span class="ln">${i < d ? '✓' : i > d ? '🔒' : i + 1}</span>
          <div><b>${lessonName(u, l, i)}</b><small>${esc(lessonDesc(u, l))}</small></div>
          <span class="go">›</span></button>`).join('')}
        <button class="lrow master ${d >= ls.length ? '' : 'dim'}" data-l="m" ${d >= ls.length ? '' : 'disabled'}>
          <span class="ln">👑</span><div><b>${t('master')}</b><small>${t('masterD')}</small></div><span class="go">›</span></button>
      </div>
      ${u.words ? `<details class="wl"><summary>📖 ${t('wordlist')} (${u.words.length})</summary><ul>${u.words.map(w => `<li><span class="w-t">${esc(disp(w[tgI]))}</span><span class="w-b">${esc(disp(w[bsI]))}</span>${spk(w[tgI], TG(), 'sm')}</li>`).join('')}</ul></details>` : ''}
      ${sentIdx(u).length ? `<details class="wl"><summary>💬 ${t('sentList')}</summary><ul>${sentIdx(u).map(i => { const s = u.sentences[i]; return `<li class="sl"><span class="w-t">${esc(disp(s[tgI]))}</span><span class="w-b">${esc(disp(s[bsI]))}</span>${spk(s[tgI], TG(), 'sm')}</li>`; }).join('')}</ul></details>` : ''}
    `);
    $$('.lrow', m).forEach(b => (b.onclick = () => {
      if (b.disabled) return;
      closeModal();
      b.dataset.l === 'm' ? startMaster(u) : startUnitLesson(u, +b.dataset.l);
    }));
  }

  /* ---------------- Lektionen bauen ---------------- */
  function distractors(e, lang, n) {
    const oth = lang === 'de' ? 'tr' : 'de', li = lang === 'de' ? 0 : 1, pool = [];
    const add = p => {
      if (p[2] && p[2] !== TG()) return;
      const val = p[li], other = p[1 - li];
      if (sameish(val, e[lang], lang) || sameish(other, e[oth], oth)) return;
      if (pool.some(x => sameish(x, val, lang))) return;
      pool.push(val);
    };
    const u = UNIT[e.uid];
    shuffle(e.isS ? u.sentences || [] : u.words || []).forEach(add);
    if (pool.length < n) shuffle(UNITS).forEach(x => shuffle(e.isS ? x.sentences || [] : x.words || []).forEach(add));
    return pool.slice(0, n);
  }

  function startUnitLesson(u, i) {
    const ls = unitLessons(u), l = ls[i];
    const finish = () => { C().done[u.id] = Math.max(C().done[u.id] || 0, i + 1); };
    if (l.kind === 'num') return startNumLesson(u, l, i, finish);
    const intro = [];
    if (i === 0) intro.push({ kind: 'tip', text: u.tip[TG()] });
    let queue;
    if (l.kind === 'words') {
      const keys = l.idx.map(j => `${u.id}:${j}`);
      const prev = ls.slice(0, i).filter(x => x.kind === 'words').flatMap(x => x.idx).map(j => `${u.id}:${j}`);
      keys.filter(k => !C().srs[k]).forEach(k => intro.push({ kind: 'word', key: k }));
      const q = shuffle(keys).map(k => ({ type: 'mc', key: k }));
      const rest = keys.map((k, j) => ({ type: j % 2 ? 'type' : pick(['mcRev', 'listen']), key: k }));
      const mk = keys.concat(shuffle(prev)).slice(0, 5);
      if (mk.length >= 3) rest.push({ type: 'match', keys: mk });
      shuffle(prev).slice(0, 2).forEach(k => rest.push({ type: pick(['type', 'mcRev']), key: k }));
      const si = sentIdx(u);
      if (si.length && prev.length) rest.push({ type: 'build', key: `${u.id}:s${pick(si)}` });
      queue = q.concat(shuffle(rest));
    } else {
      const si = sentIdx(u), sk = si.map(j => `${u.id}:s${j}`);
      queue = shuffle(sk).map(k => ({ type: 'build', key: k }));
      shuffle(sk).slice(0, 2).forEach(k => queue.push({ type: pick(['mc', 'mcRev']), key: k }));
      const shortest = sk.slice().sort((a, b) => clean(entry(a)[TG()]).length - clean(entry(b)[TG()]).length)[0];
      queue.push({ type: 'type', key: shortest });
      queue = [queue[0]].concat(shuffle(queue.slice(1)));
    }
    startSession({ title: uTitle(u), intro, queue, onFinish: finish });
  }

  function startNumLesson(u, l, i, finish) {
    const intro = [{ kind: 'tip', text: l.def.tip[TG()] }, { kind: 'nums', nums: l.def.intro }];
    const types = ['nMC', 'nMC', 'nType', 'nListen', 'nMC', 'nWrite', 'nType', 'nListen', 'nMC', 'nWrite'];
    const used = new Set(); const queue = [];
    types.forEach((ty, j) => {
      let n, g = 0;
      do { n = j < 3 && l.def.intro.length ? pick(l.def.intro) : numGen(i); } while (used.has(n) && g++ < 40);
      used.add(n); queue.push({ type: ty, n, li: i });
    });
    startSession({ title: uTitle(u), intro, queue: [queue[0], queue[1]].concat(shuffle(queue.slice(2))), onFinish: finish });
  }

  function startMaster(u) {
    let queue = [];
    if (u.special === 'numbers') {
      queue = range(0, 12).map(() => ({ type: pick(['nMC', 'nType', 'nListen', 'nWrite']), n: numGen(9), li: 9 }));
    } else {
      const wk = u.words.map((_, j) => `${u.id}:${j}`), sk = sentIdx(u).map(j => `${u.id}:s${j}`);
      shuffle(wk).slice(0, 8).forEach(k => queue.push({ type: pick(['mc', 'mcRev', 'type', 'listen', 'type']), key: k }));
      queue.push({ type: 'match', keys: shuffle(wk).slice(0, 5) });
      shuffle(sk).slice(0, 3).forEach(k => queue.push({ type: 'build', key: k }));
      queue = shuffle(queue);
    }
    startSession({ title: `${t('master')} · ${uTitle(u)}`, intro: [], queue });
  }

  function keyToEx(k) {
    const e = entry(k);
    if (e.isS) return { type: pick(['build', 'build', 'mc']), key: k };
    return { type: pick(['mc', 'mcRev', 'type', 'listen', 'type']), key: k };
  }
  function startReview() {
    const keys = dueKeys().slice(0, 12);
    if (!keys.length) return startWeak();
    startSession({ title: t('review'), intro: [], queue: keys.map(keyToEx) });
  }
  function startWeak() {
    const all = Object.entries(C().srs).filter(([k]) => entry(k));
    if (all.length < 3) return toast(t('noWords'));
    const keys = all.sort((a, b) => (a[1].b - b[1].b) || ((b[1].w || 0) - (a[1].w || 0))).slice(0, 12).map(x => x[0]);
    const q = shuffle(keys).map(keyToEx);
    const wk = keys.filter(k => !k.includes(':s'));
    if (wk.length >= 4) q.splice(4, 0, { type: 'match', keys: wk.slice(0, 5) });
    startSession({ title: t('weak'), intro: [], queue: q });
  }

  /* ---------------- Lektion abspielen ---------------- */
  let L = null;
  function startSession(o) {
    L = Object.assign({ i: 0, introI: 0, right: 0, answered: 0, combo: 0, bestCombo: 0, xp: 0, locked: false }, o);
    L.phase = L.intro.length ? 'intro' : 'ex';
    app.innerHTML = `<div class="lesson">
      <header class="l-head">
        <button class="x" id="lx" aria-label="schließen">✕</button>
        <div class="pbar big"><i id="lp"></i></div>
        <span class="combo" id="lc"></span>
      </header>
      <section class="l-body" id="lb"></section>
      <footer class="l-foot" id="lf"><div class="fb" id="fb"></div><button class="btn big" id="go"></button></footer>
    </div>`;
    $('#lx').onclick = () => {
      if (L.answered === 0 || confirm(t('quit'))) { if (hasTTS) speechSynthesis.cancel(); L = null; render(); }
    };
    $('#go').onclick = onGo;
    step();
  }
  function setReady(v) { const b = $('#go'); if (b && L && !L.locked) b.disabled = !v; }
  function updateProgress() {
    if (!L) return;
    const tot = L.queue.length, done = L.i + (L.mode === 'fb' ? 1 : 0);
    $('#lp').style.width = (L.phase === 'intro' ? 0 : Math.round((100 * done) / tot)) + '%';
    const lc = $('#lc');
    lc.textContent = L.combo >= 3 ? `🔥 ${L.combo}` : '';
    lc.classList.toggle('hot', L.combo >= 3);
  }
  function step() {
    L.locked = false;
    $('#lf').className = 'l-foot';
    $('#fb').innerHTML = '';
    const go = $('#go'), body = $('#lb');
    body.scrollTop = 0;
    body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
    go.style.visibility = '';
    if (L.phase === 'intro') {
      L.mode = 'intro';
      renderIntro(L.intro[L.introI], body);
      go.textContent = t('next'); go.disabled = false;
    } else {
      L.mode = 'ex';
      const ex = L.queue[L.i];
      go.textContent = t('check'); go.disabled = true;
      L.ctrl = EX[ex.type](ex, body);
      if (L.ctrl.auto) go.style.visibility = 'hidden';
    }
    updateProgress();
  }
  function onGo() {
    if (!L) return;
    if (L.mode === 'intro') { L.introI++; if (L.introI >= L.intro.length) L.phase = 'ex'; return step(); }
    if (L.mode === 'ex') { if ($('#go').disabled || !L.ctrl.check) return; return feedback(L.ctrl.check()); }
    if (L.mode === 'fb') { L.i++; if (L.i >= L.queue.length) return finishSession(); step(); }
  }
  function feedback(r) {
    L.locked = true; L.mode = 'fb'; L.answered++;
    const ex = L.queue[L.i];
    if (r.ok) {
      L.right++; L.combo++; L.bestCombo = Math.max(L.bestCombo, L.combo); L.xp += 2;
      if (L.combo % 5 === 0) L.xp += 5;
      SFX.ok();
    } else {
      L.combo = 0; SFX.bad();
      if (!ex.retry) L.queue.push(Object.assign({}, ex, { retry: true }));
    }
    if (ex.key) srsMark(ex.key, r.ok);
    C().total++; if (r.ok) C().right++;
    $('#lf').className = 'l-foot ' + (r.ok ? 'ok' : 'bad');
    let h = `<div class="fb-t">${r.ok ? pick(t('praise')) : t('wrong')}</div>`;
    if (r.ok && r.note) h += `<div class="fb-n">${t(r.note)} <b>${esc(disp(r.answer))}</b></div>`;
    else if (!r.ok && r.answer != null) h += `<div class="fb-n">${t('solution')} <b>${esc(disp(r.answer))}</b> ${r.lang ? spk(r.answer, r.lang, 'sm') : ''}</div>`;
    $('#fb').innerHTML = h;
    const go = $('#go'); go.textContent = t('next'); go.disabled = false; go.style.visibility = '';
    if (r.say && canSpeak(TG())) setTimeout(() => speak(r.say, TG()), 150);
    updateProgress(); save();
  }
  function finishSession() {
    const acc = L.answered ? Math.round((100 * L.right) / L.answered) : 100;
    const perfect = L.right === L.answered;
    const xp = L.xp + 10 + (perfect ? 5 : 0);
    addXP(xp); bumpStreak();
    if (L.onFinish) L.onFinish();
    save(); SFX.win(); confetti();
    const tx = todayXP(), pct = Math.min(100, Math.round((100 * tx) / S.goal));
    app.innerHTML = `<div class="result">
      <div class="res-emoji">${perfect ? '🏆' : acc >= 70 ? '🎉' : '💪'}</div>
      <h1>${t('done')}</h1>
      <p class="mute">${perfect ? t('perfect') : esc(L.title)}</p>
      <div class="stats">
        <div class="stat gold"><small>${t('xp')}</small><b>+${xp}</b></div>
        <div class="stat green"><small>${t('acc')}</small><b>${acc}%</b></div>
        <div class="stat blue"><small>${t('combo')}</small><b>🔥 ${L.bestCombo}</b></div>
      </div>
      <p class="streakmsg">${t('streakMsg', streakNow())}</p>
      <div class="goalbar wide"><div class="gl"><span>${tx >= S.goal ? t('goalDone') : t('goal')}</span><b>${Math.min(tx, S.goal)} / ${S.goal} XP</b></div><div class="pbar"><i style="width:${pct}%"></i></div></div>
      <button class="btn big" id="rd">${t('next')}</button>
    </div>`;
    L = null;
    $('#rd').onclick = () => { TAB = 'learn'; render(); };
  }

  function renderIntro(it, b) {
    if (it.kind === 'tip') {
      b.innerHTML = `<div class="intro tipcard"><div class="big-emoji">💡</div><h2>${t('tip')}</h2><p>${esc(it.text)}</p></div>`;
    } else if (it.kind === 'word') {
      const e = entry(it.key);
      b.innerHTML = `<div class="intro"><span class="badge">✨ ${t('newWord')}</span>
        <div class="iw">${esc(disp(e[TG()]))}</div>
        ${spk(e[TG()], TG(), 'big')}
        <div class="ib">${esc(disp(e[BS()]))}</div></div>`;
      setTimeout(() => speak(e[TG()]), 250);
    } else if (it.kind === 'nums') {
      b.innerHTML = `<div class="intro"><span class="badge">🔢 ${t('numbersTitle')}</span>
        <p class="mute">${canSpeak(TG()) ? t('tapHear') : ''}</p>
        <div class="numgrid">${it.nums.map(n => { const w = TG() === 'tr' ? trNum(n) : deNum(n)[0]; return `<button class="numtile" data-say="${esc(w)}" data-lang="${TG()}"><b>${n}</b><span>${esc(w)}</span></button>`; }).join('')}</div></div>`;
    }
  }

  /* ---------------- Übungstypen ---------------- */
  function choiceCtrl(b, opts, correct, speakLang) {
    let sel = -1;
    $$('.opt', b).forEach(btn => (btn.onclick = () => {
      if (L.locked) return;
      sel = +btn.dataset.i;
      $$('.opt', b).forEach(x => x.classList.toggle('sel', x === btn));
      if (speakLang && canSpeak(speakLang)) speak(opts[sel], speakLang); else SFX.tap();
      setReady(true);
    }));
    return {
      check() {
        const ok = opts[sel] === correct;
        $$('.opt', b).forEach((x, i) => { if (opts[i] === correct) x.classList.add('right'); else if (i === sel) x.classList.add('wrong'); x.disabled = true; });
        return { ok, answer: correct, lang: speakLang === TG() ? TG() : null };
      }
    };
  }
  const optsHTML = (opts, col) => `<div class="opts ${col ? 'col' : ''}">${opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(disp(o))}</span></button>`).join('')}</div>`;

  function exChoice(ex, b, rev) {
    const e = entry(ex.key), pl = rev ? TG() : BS(), ol = rev ? BS() : TG();
    const correct = e[ol], opts = shuffle([correct].concat(distractors(e, ol, 3)));
    b.innerHTML = `<p class="ex-t">${rev ? t('exMeans') : t('exPick')}</p>
      <div class="prompt ${e.isS ? 'sent' : ''}">${pl === TG() ? spk(e[pl], TG()) : ''}<span>${esc(disp(e[pl]))}</span></div>
      ${optsHTML(opts, e.isS)}`;
    if (pl === TG()) setTimeout(() => speak(e[pl]), 200);
    const c = choiceCtrl(b, opts, correct, ol === TG() ? TG() : null);
    const chk = c.check;
    c.check = () => { const r = chk(); r.answer = correct; r.lang = ol === TG() ? TG() : null; return r; };
    return c;
  }

  const EX = {
    mc: (ex, b) => exChoice(ex, b, false),
    mcRev: (ex, b) => exChoice(ex, b, true),
    listen(ex, b) {
      if (!canSpeak(TG())) return exChoice(ex, b, true);
      const e = entry(ex.key), correct = e[TG()], opts = shuffle([correct].concat(distractors(e, TG(), 3)));
      b.innerHTML = `<p class="ex-t">${t('exListen')}</p>
        <div class="listen">${spk(correct, TG(), 'huge')}<button class="spk slow" data-say="${esc(correct)}" data-lang="${TG()}" data-slow="1">🐢 ${t('slow')}</button></div>
        ${optsHTML(opts, e.isS)}`;
      setTimeout(() => speak(correct), 300);
      const c = choiceCtrl(b, opts, correct, null);
      const chk = c.check;
      c.check = () => Object.assign(chk(), { lang: TG() });
      return c;
    },
    type(ex, b) {
      const e = entry(ex.key), ans = e[TG()];
      b.innerHTML = `<p class="ex-t">${t('exType')}</p>
        <div class="prompt ${e.isS ? 'sent' : ''}"><span>${esc(disp(e[BS()]))}</span></div>
        ${typeBox()}`;
      const inp = bindTypeBox(b);
      return {
        check() { const r = checkText(inp.value, ans, TG()); inp.disabled = true; inp.classList.add(r.ok ? 'right' : 'wrong'); return { ok: r.ok, note: r.note, answer: ans, lang: TG(), say: ans }; }
      };
    },
    build(ex, b) {
      const e = entry(ex.key), ans = e[TG()];
      const toks = tokens(first(ans));
      const have = new Set(toks.map(x => norm(x, TG())));
      const extra = [];
      shuffle(UNITS).forEach(u => sentIdx(u).forEach(j => tokens(first(u.sentences[j][TG() === 'tr' ? 1 : 0])).forEach(w => {
        const n = norm(w, TG()); if (!have.has(n) && extra.length < 3 && Math.random() < 0.3) { have.add(n); extra.push(w); }
      })));
      const bank = shuffle(toks.concat(extra.slice(0, toks.length > 5 ? 3 : 2)));
      b.innerHTML = `<p class="ex-t">${t('exBuild')}</p>
        <div class="prompt sent"><span>${esc(disp(e[BS()]))}</span></div>
        <div class="ans-line" id="al"></div><div class="bank" id="bk"></div>`;
      const chosen = [];
      const draw = () => {
        $('#al', b).innerHTML = chosen.map((id, p) => `<button class="tile" data-p="${p}">${esc(bank[id])}</button>`).join('');
        $('#bk', b).innerHTML = bank.map((w, id) => `<button class="tile ${chosen.includes(id) ? 'ghost' : ''}" data-id="${id}">${esc(w)}</button>`).join('');
        $$('#al .tile', b).forEach(x => (x.onclick = () => { if (L.locked) return; chosen.splice(+x.dataset.p, 1); SFX.tap(); draw(); setReady(chosen.length > 0); }));
        $$('#bk .tile', b).forEach(x => (x.onclick = () => {
          if (L.locked || x.classList.contains('ghost')) return;
          chosen.push(+x.dataset.id); if (canSpeak(TG())) speak(bank[+x.dataset.id]); else SFX.tap();
          draw(); setReady(true);
        }));
      };
      draw();
      return {
        check() {
          const s = chosen.map(id => bank[id]).join(' ');
          const ok = alts(ans).some(a => norm(a, TG()) === norm(s, TG()));
          $('#al', b).classList.add(ok ? 'right' : 'wrong');
          return { ok, answer: ans, lang: TG(), say: ans };
        }
      };
    },
    match(ex, b) {
      const es = ex.keys.map(entry).filter(Boolean);
      const Ls = shuffle(es), Rs = shuffle(es);
      b.innerHTML = `<p class="ex-t">${t('exMatch')}</p>
        <div class="match"><div class="mcol">${Ls.map(e => `<button class="opt m" data-k="${e.key}" data-s="l">${esc(disp(e[BS()]))}</button>`).join('')}</div>
        <div class="mcol">${Rs.map(e => `<button class="opt m" data-k="${e.key}" data-s="r">${esc(disp(e[TG()]))}</button>`).join('')}</div></div>`;
      let sl = null, sr = null, miss = 0, left = es.length;
      $$('.m', b).forEach(btn => (btn.onclick = () => {
        if (L.locked || btn.classList.contains('done')) return;
        if (btn.dataset.s === 'l') { sl = btn; $$('[data-s="l"]', b).forEach(x => x.classList.toggle('sel', x === btn)); SFX.tap(); }
        else { sr = btn; $$('[data-s="r"]', b).forEach(x => x.classList.toggle('sel', x === btn)); if (canSpeak(TG())) speak(entry(btn.dataset.k)[TG()]); }
        if (sl && sr) {
          const a = sl, c = sr; sl = sr = null;
          a.classList.remove('sel'); c.classList.remove('sel');
          if (a.dataset.k === c.dataset.k) {
            a.classList.add('done'); c.classList.add('done'); left--;
            if (!left) setTimeout(() => feedback({ ok: miss <= 1, answer: null }), 350);
          } else {
            miss++; a.classList.add('shake'); c.classList.add('shake'); beep([[220, 0, 0.15, 'triangle', 0.1]]);
            setTimeout(() => { a.classList.remove('shake'); c.classList.remove('shake'); }, 450);
          }
        }
      }));
      return { auto: true };
    },
    nMC(ex, b) {
      const correct = numAns(ex.n);
      const opts = shuffle([correct].concat(nearNums(ex.n, ex.li, 3).map(numAns)));
      b.innerHTML = `<p class="ex-t">${t('exNumPick')}</p><div class="bignum">${ex.n}</div>${optsHTML(opts, true)}`;
      return choiceCtrl(b, opts, correct, TG());
    },
    nType(ex, b) {
      const w = numAns(ex.n);
      b.innerHTML = `<p class="ex-t">${t('exNumType')}</p>
        <div class="prompt">${spk(w, TG())}<span>${esc(first(w))}</span></div>
        <input class="tin num" id="ti" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="${t('numHere')}">`;
      if (canSpeak(TG())) setTimeout(() => speak(w), 200);
      return numInput(b, ex.n, w);
    },
    nListen(ex, b) {
      if (!canSpeak(TG())) return EX.nType(ex, b);
      const w = numAns(ex.n);
      b.innerHTML = `<p class="ex-t">${t('exNumListen')}</p>
        <div class="listen">${spk(w, TG(), 'huge')}<button class="spk slow" data-say="${esc(w)}" data-lang="${TG()}" data-slow="1">🐢 ${t('slow')}</button></div>
        <input class="tin num" id="ti" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="${t('numHere')}">`;
      setTimeout(() => speak(w), 300);
      return numInput(b, ex.n, w);
    },
    nWrite(ex, b) {
      const w = numAns(ex.n);
      b.innerHTML = `<p class="ex-t">${t('exNumWrite')}</p><div class="bignum">${ex.n}</div>${typeBox()}`;
      const inp = bindTypeBox(b);
      return {
        check() { const r = checkText(inp.value, w, TG()); inp.disabled = true; inp.classList.add(r.ok ? 'right' : 'wrong'); return { ok: r.ok, note: r.note, answer: first(w), lang: TG(), say: w }; }
      };
    }
  };

  function numInput(b, n, w) {
    const inp = $('#ti', b);
    inp.oninput = () => setReady(inp.value.replace(/\D/g, '').length > 0);
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); onGo(); } };
    if (!IS_PHONE) setTimeout(() => inp.focus(), 60);
    return {
      check() {
        const ok = inp.value.replace(/\D/g, '') === String(n);
        inp.disabled = true; inp.classList.add(ok ? 'right' : 'wrong');
        return { ok, answer: `${n} = ${first(w)}`, lang: null };
      }
    };
  }
  const tokens = s => s.replace(/[.,!?¿¡;:]/g, '').split(/\s+/).filter(Boolean);
  function typeBox() {
    const keys = TG() === 'tr' ? ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'] : ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];
    return `<input class="tin" id="ti" type="text" lang="${TG()}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${t('typeHere')}">
      <div class="keys">${keys.map(k => `<button class="key" data-k="${k}" tabindex="-1">${k}</button>`).join('')}</div>`;
  }
  function bindTypeBox(b) {
    const inp = $('#ti', b);
    inp.oninput = () => setReady(inp.value.trim().length > 0);
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); onGo(); } };
    $$('.key', b).forEach(k => {
      k.addEventListener('pointerdown', e => e.preventDefault());
      k.onclick = () => {
        if (inp.disabled) return;
        const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, s) + k.dataset.k + inp.value.slice(en);
        inp.focus(); inp.setSelectionRange(s + 1, s + 1); setReady(true);
      };
    });
    if (!IS_PHONE) setTimeout(() => inp.focus(), 60);
    return inp;
  }

  /* Tastatur-Steuerung am PC */
  document.addEventListener('keydown', e => {
    if (!L || !$('.lesson')) return;
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'Enter') { e.preventDefault(); if (!$('#go').disabled && $('#go').style.visibility !== 'hidden') onGo(); }
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9) { const o = $$('#lb .opts .opt')[n - 1]; if (o) o.click(); }
  });

  /* ---------------- Üben-Tab & Spiele ---------------- */
  function renderPractice(el) {
    const due = dueKeys().length, c = C();
    const bs = k => c.best[k] || 0;
    el.innerHTML = `
      <h2 class="sec">🧠 ${t('review')}</h2>
      <button class="card rowcard" id="p-rev"><span class="bigic">🔁</span><div><b>${t('review')}</b><small>${due ? t('due', due) : t('reviewD')}</small></div><span class="go">›</span></button>
      <button class="card rowcard" id="p-weak"><span class="bigic">🎯</span><div><b>${t('weak')}</b><small>${t('weakD')}</small></div><span class="go">›</span></button>
      <h2 class="sec">🎮 ${t('games')}</h2>
      <div class="games">
        <button class="game-card" id="g-sprint" style="--uc:#4F7CFF"><span class="gic">⏱️</span><b>${t('sprint')}</b><small>${t('sprintD')}</small><span class="rec">🏆 ${Math.max(bs('sprint0'), bs('sprint1'), bs('sprint2'))}</span></button>
        <button class="game-card" id="g-blitz" style="--uc:#FF5A4E"><span class="gic">⚡</span><b>${t('blitz')}</b><small>${t('blitzD')}</small><span class="rec">🏆 ${bs('blitz')}</span></button>
      </div>`;
    $('#p-rev').onclick = () => (due ? startReview() : toast(t('nothingDue')));
    $('#p-weak').onclick = startWeak;
    $('#g-sprint').onclick = openSprint;
    $('#g-blitz').onclick = startBlitz;
  }

  function toast(msg) {
    $$('.toast').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => d.classList.add('show'), 10);
    setTimeout(() => { d.classList.remove('show'); setTimeout(() => d.remove(), 300); }, 3200);
  }

  function openSprint() {
    const c = C();
    const m = modal(`<div class="sheet-head" style="--uc:#4F7CFF"><span class="uic">⏱️</span><div><h2>${t('sprint')}</h2><small>${t('chooseLevel')}</small></div><button class="x" data-close>✕</button></div>
      <div class="lessons">${[['easy', '0 – 20'], ['mid', '0 – 100'], ['hard', '0 – 9999']].map(([k, r], i) => `<button class="lrow" data-lv="${i}"><span class="ln">${['🟢', '🟡', '🔴'][i]}</span><div><b>${t(k)}</b><small>${r} · 🏆 ${c.best['sprint' + i] || 0}</small></div><span class="go">›</span></button>`).join('')}</div>`);
    $$('[data-lv]', m).forEach(b => (b.onclick = () => { closeModal(); startSprint(+b.dataset.lv); }));
  }

  function gameFrame(extra) {
    app.innerHTML = `<div class="game">
      <header class="l-head"><button class="x" id="gx">✕</button><div class="pbar big time"><i id="gt" style="width:100%"></i></div><span class="chip star" id="gs">0</span></header>
      <div class="g-body" id="gb">${extra}</div></div>`;
  }
  let GAME = null;
  function stopGame() { if (GAME) { clearInterval(GAME.timer); GAME = null; } }

  function startSprint(lv) {
    stopGame();
    const gen = [() => rnd(21), () => rnd(101), () => pick([() => rnd(100), () => 100 + rnd(900), () => 1000 + rnd(9000)])()][lv];
    gameFrame(`<p class="ex-t">${t('exNumType')}</p>
      <div class="g-word" id="gw"></div>
      ${canSpeak(TG()) ? `<button class="spk" id="gsay">${SPK}</button>` : ''}
      <input class="tin num" id="gi" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="${t('numHere')}">
      <button class="btn ghost" id="gskip">${t('skip')}</button>
      <div class="g-prev" id="gp"></div>`);
    const G = GAME = { score: 0, end: Date.now() + 60000, n: 0 };
    const inp = $('#gi');
    const next = () => { let n; do { n = gen(); } while (n === G.n); G.n = n; $('#gw').textContent = first(numAns(n)); inp.value = ''; };
    inp.oninput = () => {
      if (inp.value.replace(/\D/g, '') === String(G.n)) {
        G.score++; $('#gs').textContent = G.score; SFX.ok();
        $('#gp').innerHTML = `✓ ${G.n} = ${esc(first(numAns(G.n)))}`; $('#gp').className = 'g-prev ok';
        $('#gw').classList.remove('pop'); void $('#gw').offsetWidth; $('#gw').classList.add('pop');
        next();
      }
    };
    $('#gskip').onclick = () => { $('#gp').innerHTML = `↷ ${G.n} = ${esc(first(numAns(G.n)))}`; $('#gp').className = 'g-prev'; next(); inp.focus(); };
    if ($('#gsay')) $('#gsay').onclick = () => { speak(numAns(G.n)); inp.focus(); };
    $('#gx').onclick = () => { stopGame(); render(); };
    next(); setTimeout(() => inp.focus(), 80);
    G.timer = setInterval(() => {
      const left = G.end - Date.now();
      $('#gt').style.width = Math.max(0, (left / 60000) * 100) + '%';
      if (left <= 0) gameOver('sprint' + lv, G.score, () => startSprint(lv));
    }, 100);
  }

  function startBlitz() {
    stopGame();
    let keys = Object.keys(C().srs).filter(k => !k.includes(':s') && entry(k));
    if (keys.length < 8) keys = UNITS.filter(u => u.words).slice(0, 3).flatMap(u => u.words.map((_, j) => `${u.id}:${j}`));
    gameFrame(`<p class="ex-t">${t('exPick')}</p><div class="prompt" id="bp"></div><div id="bo"></div>`);
    const G = GAME = { score: 0, end: Date.now() + 60000, combo: 0, lock: false };
    const next = () => {
      const e = entry(pick(keys)), correct = e[TG()], opts = shuffle([correct].concat(distractors(e, TG(), 3)));
      $('#bp').innerHTML = `<span>${esc(disp(e[BS()]))}</span>`;
      $('#bo').innerHTML = optsHTML(opts, false);
      G.lock = false;
      $$('#bo .opt').forEach(btn => (btn.onclick = () => {
        if (G.lock) return; G.lock = true;
        const i = +btn.dataset.i;
        if (opts[i] === correct) {
          G.score++; G.combo++; btn.classList.add('right'); SFX.ok(); $('#gs').textContent = G.score;
          setTimeout(next, 220);
        } else {
          G.combo = 0; G.end -= 3000; btn.classList.add('wrong'); SFX.bad();
          $$('#bo .opt').forEach((x, j) => { if (opts[j] === correct) x.classList.add('right'); });
          const gt = $('#gt'); gt.parentElement.classList.add('hit'); setTimeout(() => gt.parentElement.classList.remove('hit'), 400);
          setTimeout(next, 800);
        }
      }));
    };
    $('#gx').onclick = () => { stopGame(); render(); };
    next();
    G.timer = setInterval(() => {
      const left = G.end - Date.now();
      $('#gt').style.width = Math.max(0, (left / 60000) * 100) + '%';
      if (left <= 0) gameOver('blitz', G.score, startBlitz);
    }, 100);
  }

  function gameOver(key, score, again) {
    stopGame();
    const c = C(), rec = score > (c.best[key] || 0);
    if (rec) c.best[key] = score;
    const xp = Math.min(score, 30);
    addXP(xp); if (score > 0) bumpStreak(); save();
    if (rec && score > 0) { SFX.win(); confetti(); } else SFX.tap();
    app.innerHTML = `<div class="result">
      <div class="res-emoji">${rec && score > 0 ? '🏆' : '⏰'}</div>
      <h1>${t('timeUp')}</h1>
      <p class="mute">${rec && score > 0 ? t('newRecord') : `${t('record')}: ${c.best[key] || 0}`}</p>
      <div class="stats"><div class="stat blue"><small>${t('points')}</small><b>${score}</b></div><div class="stat gold"><small>${t('xp')}</small><b>+${xp}</b></div></div>
      <button class="btn big" id="ga">${t('playAgain')}</button>
      <button class="btn ghost" id="gbk">${t('back')}</button>
    </div>`;
    $('#ga').onclick = again;
    $('#gbk').onclick = () => { TAB = 'practice'; render(); };
  }

  /* ---------------- Profil ---------------- */
  function renderProfile(el) {
    const c = C(), lv = levelOf(c.xp), nextXp = lv * lv * 40, prevXp = (lv - 1) * (lv - 1) * 40;
    const lp = Math.round((100 * (c.xp - prevXp)) / (nextXp - prevXp));
    const acc = c.total ? Math.round((100 * c.right) / c.total) : 0;
    const days = range(-6, 1).map(o => { const d = new Date(); d.setDate(d.getDate() + o); return { k: dKey(d), wd: t('weekdays')[d.getDay()], v: S.days[dKey(d)] || 0 }; });
    const max = Math.max(S.goal, ...days.map(d => d.v));
    const udone = UNITS.filter(u => doneOf(u) >= unitLessons(u).length).length;
    el.innerHTML = `
      <section class="card level">
        <div class="lvbadge">${lv}</div>
        <div class="lvinfo"><b>${t('level')} ${lv}</b><div class="pbar"><i style="width:${lp}%"></i></div><small>${t('toNext', nextXp - c.xp)}</small></div>
      </section>
      <div class="stats grid4">
        <div class="stat"><small>${t('streak')}</small><b>🔥 ${streakNow()}</b></div>
        <div class="stat"><small>${t('totalXp')}</small><b>⭐ ${c.xp}</b></div>
        <div class="stat"><small>${t('learned')}</small><b>📚 ${learnedCount()}</b></div>
        <div class="stat"><small>${t('accAll')}</small><b>🎯 ${acc}%</b></div>
      </div>
      <section class="card">
        <h3>${t('last7')} <small class="mute">· ${udone}/${UNITS.length} ${t('unitsDone')}</small></h3>
        <div class="chart">${days.map(d => `<div class="col ${d.v >= S.goal ? 'hit' : ''}"><span class="v">${d.v || ''}</span><i style="height:${Math.max(4, (100 * d.v) / max)}%"></i><small>${d.wd}</small></div>`).join('')}
          <div class="goal-line" style="bottom:calc(${(100 * S.goal) / max}% * .78 + 22px)"></div></div>
      </section>
      <section class="card settings">
        <h3>⚙️ ${t('settings')}</h3>
        <div class="set"><span>${t('goalSet')}</span><div class="seg">${t('goals').map(([n, v]) => `<button data-goal="${v}" class="${S.goal === v ? 'on' : ''}">${n}<small>${v} XP</small></button>`).join('')}</div></div>
        <div class="set"><span>${t('sfx')}</span><div class="seg"><button data-sfx="1" class="${S.sound ? 'on' : ''}">${t('on')}</button><button data-sfx="0" class="${S.sound ? '' : 'on'}">${t('off')}</button></div></div>
        <div class="set"><span>${t('rate')}</span><div class="seg">${[[0.7, '🐢'], [0.9, '🙂'], [1.1, '🐇']].map(([v, l]) => `<button data-rate="${v}" class="${S.rate === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        ${canSpeak(TG()) ? '' : `<p class="warn">🔇 ${t('noVoice')}</p>`}
        <button class="btn alt" id="sw">${t('switchC')}: ${t('switchTo')}</button>
        <button class="btn ghost danger" id="rs">${t('reset')}</button>
      </section>
      <p class="foot mute">Konuş v${VERSION} · ${t('footer')}</p>`;
    $$('[data-goal]', el).forEach(b => (b.onclick = () => { S.goal = +b.dataset.goal; save(); renderShell(); }));
    $$('[data-sfx]', el).forEach(b => (b.onclick = () => { S.sound = b.dataset.sfx === '1'; save(); SFX.tap(); renderShell(); }));
    $$('[data-rate]', el).forEach(b => (b.onclick = () => { S.rate = +b.dataset.rate; save(); speak(TG() === 'tr' ? 'Merhaba, nasılsın?' : 'Hallo, wie geht es dir?'); renderShell(); }));
    $('#sw').onclick = () => { S.course = S.course === 'tr' ? 'de' : 'tr'; save(); TAB = 'learn'; render(); };
    $('#rs').onclick = () => { if (confirm(t('resetQ'))) { S.c[S.course] = newCourse(); save(); render(); } };
  }

  /* ---------------- Onboarding ---------------- */
  function renderOnboard() {
    app.innerHTML = `<div class="onboard">
      <img class="ob-logo" src="icons/icon-192.png" alt="">
      <h1>Konuş</h1>
      <p class="mute">Türkisch & Deutsch – spielerisch, kostenlos, jeden Tag ein bisschen.<br>Türkçe & Almanca – eğlenceli, ücretsiz, her gün biraz.</p>
      <h2>Was möchtest du lernen? · Ne öğrenmek istiyorsun?</h2>
      <div class="ob-choices">
        <button class="ob-c" data-c="tr"><span class="ob-f">🇹🇷</span><b>Türkisch lernen</b><small>für Deutschsprachige</small></button>
        <button class="ob-c" data-c="de"><span class="ob-f">🇩🇪</span><b>Almanca öğren</b><small>Türkçe konuşanlar için</small></button>
      </div>
    </div>`;
    $$('.ob-c').forEach(b => (b.onclick = () => { SFX.tap(); S.course = b.dataset.c; renderGoalPick(); }));
  }
  function renderGoalPick() {
    app.innerHTML = `<div class="onboard">
      <div class="big-emoji">🎯</div>
      <h2>${t('goalPick')}</h2>
      <div class="ob-goals">${t('goals').map(([n, v], i) => `<button class="lrow ${v === 40 ? 'cur' : ''}" data-g="${v}"><span class="ln">${['🌱', '🙂', '🔥', '🚀'][i]}</span><div><b>${n}</b><small>${v} XP · ${t('minPerDay', [5, 10, 15, 25][i])}</small></div><span class="go">›</span></button>`).join('')}</div>
    </div>`;
    $$('[data-g]').forEach(b => (b.onclick = () => { S.goal = +b.dataset.g; save(); TAB = 'learn'; render(); }));
  }

  /* ---------------- Installations-Hinweis (nur Handy im Browser) ---------------- */
  function renderInstall(installed) {
    const I = INST[LANG0];
    const steps = IS_IOS ? I.ios : I.android;
    app.innerHTML = `<div class="install">
      <img class="ob-logo" src="icons/icon-192.png" alt="">
      <h1>${I.title}</h1>
      ${installed ? `<p class="okbox">${I.done}</p>` : `
        ${IN_APP ? `<p class="warnbox">${I.inapp}</p>` : ''}
        <p class="mute">${I.sub}</p>
        ${deferredPrompt && !IS_IOS ? `<button class="btn big" id="inst">📲 ${I.btn}</button>` : ''}
        <ol class="steps">${steps.map(s => `<li><span>${s}</span></li>`).join('')}</ol>
        ${IS_IOS && /CriOS|FxiOS|EdgiOS/.test(UA) ? `<p class="mute small">${I.safari}</p>` : ''}
        <p class="mute small">${I.why}</p>`}
      <button class="linkbtn" id="ll">${I.other}</button>
      ${IS_IOS && !installed ? '<div class="arrow-hint">⬇</div>' : ''}
    </div>`;
    $('#ll').onclick = () => { LANG0 = LANG0 === 'tr' ? 'de' : 'tr'; renderInstall(installed); };
    const ib = $('#inst');
    if (ib) ib.onclick = async () => {
      deferredPrompt.prompt();
      const r = await deferredPrompt.userChoice.catch(() => null);
      deferredPrompt = null;
      renderInstall(r && r.outcome === 'accepted');
    };
  }

  /* ---------------- Konfetti ---------------- */
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = document.createElement('canvas'); cv.className = 'confetti'; document.body.appendChild(cv);
    const dpr = window.devicePixelRatio || 1, W = (cv.width = innerWidth * dpr), H = (cv.height = innerHeight * dpr), ctx = cv.getContext('2d');
    const cols = ['#FF5A4E', '#FFB703', '#14B8A6', '#4F7CFF', '#A855F7', '#22C55E'];
    const ps = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.4, y: H * 0.3, vx: (Math.random() - 0.5) * W * 0.022, vy: -Math.random() * H * 0.022 - H * 0.006, r: (5 + Math.random() * 6) * dpr, c: pick(cols), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
    let f = 0;
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(p => { p.vy += H * 0.0007; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (++f < 170) requestAnimationFrame(loop); else cv.remove();
    })();
  }

  /* ---------------- Start ---------------- */
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  matchMedia('(display-mode: standalone)').addEventListener?.('change', e => { if (e.matches) location.reload(); });
  render();
  // Stimmen laden bei manchen Browsern verzögert → Oberfläche einmal auffrischen
  if (hasTTS && !VOICES.length) setTimeout(() => { loadVoices(); if (!L && !GAME && !GATED && S.course && $('.shell')) renderShell(); }, 800);

  window.KONUS_DEBUG = { trNum, deNum, checkText, norm };
})();
