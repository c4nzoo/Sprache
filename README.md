# Konuş – Türkisch & Deutsch lernen

Kostenlose, spielerische Lern-Webseite für **Türkisch** (für Deutschsprachige) und **Deutsch** (für Türkischsprachige).

## Was drin ist
- 18 Einheiten: Begrüßung, Zahlen (0–9999), Ich & du, Familie, Farben, Essen, Tage & Zeit, Fragen, Körper, Tiere, Zuhause, Stadt, Wetter, Gefühle, Verben, Nützliche Sätze, Monate, Schule & Arbeit
- Übungen: Auswahl, Hören, Tippen (mit ç ğ ı ş ö ü / ä ö ü ß-Tasten), Paare finden, Sätze bauen, Zahlen hören/schreiben
- Grammatik-Tipps pro Einheit, neue Wörter mit Aussprache (Sprachausgabe des Geräts)
- Wiederholung nach dem Lernkarten-Prinzip (Spaced Repetition), damit nichts vergessen wird
- XP, Level, Tage-Serie 🔥, Tagesziel, Spiele: **Zahlen-Sprint** und **Wort-Blitz**
- Läuft offline, Fortschritt wird lokal im Browser gespeichert

## Handy vs. PC
- **Handy:** Die Seite zeigt im Browser nur eine Anleitung „Zum Home-Bildschirm hinzufügen“. Erst als App gestartet, läuft Konuş.
- **PC / Tablet:** öffnet ganz normal im Browser.
- Zum Testen auf dem Handy im Browser: `?web` an die Adresse hängen (z. B. `…github.io/konus/?web`).

## Auf GitHub Pages veröffentlichen
1. Neues Repository anlegen, z. B. `konus`
2. Alle Dateien (inkl. Ordner `icons`) hochladen
3. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save
4. Nach 1–2 Minuten erreichbar unter `https://DEINNAME.github.io/konus/`

## Updates
Nach Änderungen in `sw.js` die Zeile `const CACHE = 'konus-v1';` hochzählen (v2, v3 …), sonst zeigen installierte Handys die alte Version.

## Inhalte erweitern
Alle Wörter und Sätze stehen in `data.js` – einfach neue Einträge `['Deutsch', 'Türkisch']` hinzufügen.
