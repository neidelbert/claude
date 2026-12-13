# Dienstplan → Apple-Kalender

Foto vom Dienstplan oder Zeitnachweis machen, Claude liest die Dienste, sie landen im Apple-Kalender „Dienst“.
TimeTree zeigt den Kalender an (externe Kalender → „iCloud“ → „Dienst“) und übernimmt Änderungen automatisch.

**Seite:** https://claude.ai/artifact/WzVWYYkjxfDuq5oYgXXP78 (Claude-Artifact, `index.html`)

## Dateien
- `index.html` – die Seite: Name, Foto, „Plan lesen“ (Claude liest das Foto), Liste prüfen, „Datei senden“ / „Stattdessen kopieren“ / `.ics`.
- `dienstplan-scriptable.js` – Skript für die App Scriptable: liest die Datei (Teilen-Menü „Run Script“) oder die Zwischenablage und trägt ein.
- `tests/seiten-test.js` – Seite mit nachgestellter Claude-Antwort (Playwright).
- `tests/skript-test.js` – Skript mit nachgestellten iPhone-Funktionen.

## Regeln beim Eintragen
- Jeder Termin beginnt mit dem Namen („Lilly Arbeit“, „Lilly Arbeit + Lernzeit“, „Lilly Urlaub“).
- Ersetzt werden nur Termine mit diesem Namen vorne und nur an Tagen, die im neuen Plan stehen (auch „dienstfrei“). Alle anderen Termine bleiben.
- Blöcke eines Tages werden zu einem Termin zusammengefasst (frühester Beginn bis spätestes Ende, Blöcke in den Notizen).
- Urlaub, Berufsschule, Krank und Feiertage werden ganztägig; dienstfreie Tage werden nicht eingetragen (einstellbar).

## Austauschformat (Seite → Skript/Kurzbefehl)
```json
{"name":"Lilly","tage":[{"von":"2026-12-07 00:00","bis":"2026-12-07 23:59"}],
 "termine":[{"titel":"Lilly Arbeit","start":"2026-12-07 10:00","ende":"2026-12-07 14:30","notiz":""}],
 "ganztags":[{"titel":"Lilly Urlaub","start":"2026-12-09 00:00","ende":"2026-12-09 23:59","notiz":""}]}
```

## Tests
```bash
node dienstplan/tests/seiten-test.js
node dienstplan/tests/skript-test.js
```

## Offen (nur am iPhone prüfbar)
- Erkennung echter Fotos durch Claude in der Claude-App.
- „Run Script“ im Teilen-Menü, Kalender-Zugriff von Scriptable.
- Kurzbefehl-Variante mit „Modell verwenden“ (Apple Intelligence).
