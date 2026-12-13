# Übergabe – Trader-System (für jede neue Claude-Sitzung zuerst lesen)

Stand: 27.11.2026. Repo: `neidelbert/claude` (öffentlich), Branch `main`.

## Worum es geht
Lukas (Anfänger, programmiert nicht) baut mit Claude ein KI-gestütztes Daytrading-System für US-Aktien.
Phasen: **Testphase** (Spielgeld ohne Limit, alle Strategien) → **Simulator** (100 € wie echt, Grenzen
3/8/30 €, Gebühr 1 € je Order) → **echtes Geld** (erst nach 2 Simulator-Monaten am Stück im Plus und Lukas' Ja).
Den ganzen Plan enthält `docs/TRADER-PLAN.md`, das Interview mit Lukas ist dort eingearbeitet.

## Was läuft
| Teil | Wo | Wann |
|---|---|---|
| Steuerung | `tools/trader/system.py` (Teile: auto, morning, orb, live, lab, alerts, ticker, test, message, render) | – |
| Zeitplan | `.github/workflows/trader-system.yml`: **Kette rund um die Uhr** (`teil=schleife`): jeder Lauf bestellt zu Beginn per `workflow_dispatch` seinen Nachfolger (wartet in der Concurrency-Gruppe), arbeitet bis 5 Std. im 10-Min.-Takt (`system.py auto`, solange `system.py window` offen ist) und endet. Crons nur Ersatz, falls die Kette reißt (GitHub startete sie im Nov. erst gegen 20 Uhr UTC). Webseite über `tools/trader/seite.sh` | dauernd |
| Morgen-Scan | `scan.py` (Daily), `news.py`, `ptr.py` (Pelosi) | ab ca. 8:00 Uhr ET |
| ORB-Scan | `scan.py orb` | ab ca. 10:10 Uhr ET |
| **100-Tage-Experiment** | Start 23.10.2026 (`experiment` in `trader/system.json`). Jeder Handelstag: alle 76 Regeln mit je 100 € Tageskonto (20 € je Trade, mit/ohne 1 € Gebühr), ~300 Aktien der Watchlist. Nach Tag 100 hört `do_live` auf. `experiment_day`, `live_days`, `go_checks`, `close_report` in `system.py` | jeden Handelstag automatisch |
| Labor live | `lab.py live`: Spielgeld-Trades aller Varianten, jeder Trade mit Merkmalen (`features`) | alle 10 Min. im Handel |
| Push Börsenstart | „Tag X von 100 · Börse offen“ (kurz: Handel bis, Go-Ampel) | erster Live-Lauf nach 9:35 Uhr ET |
| Push Börsenschluss | „Tag X von 100 · Rückblick“ (`close_report`: Trades, Tageskonto, beste Regel, Muster, Go-Ampel); einmalig „GO für den Simulator“, wenn alle 6 Punkte grün | ca. 16:00–17:00 Uhr ET |
| Andere Pushes | aus (`push_*` in `trader/system.json`); nur Preisalarme und Fehler bleiben an | – |
| Labor-Rangliste | `lab.py fetch/run`: 58 Varianten an 60 Tagen 5-Min.-Kerzen, Lern-/Prüftage, Tageskonten der Top 10 (`accounts`), gelernte Muster (`patterns`, „hält“ ab 200 Prüf-Trades) | nach Börsenschluss |
| Wochen-Rückblick | `week_review` in `system.py` | letzter Handelstag der Woche |
| Simulator | `sim.py` (Vorschau = Backtest der Top-Variante; live ab `sim.start_date`) | in jeder Webseite |
| Webseite | `site/index.html` + `tools/trader/site.py` → Branch `gh-pages`. Tabs: Übersicht (Status, Tag X/100, Go-Ampel, Tageskonto-Balken, Summe mit/ohne Gebühr, Statistik, Muster), Labor, Mehr (Live heute, Trades, Konto, Muster, …). Diagramme nach Skill `dataviz` (Antippen zeigt Werte, Tabelle, geprüfte Farben `--s1`/`--s2`) | nach jedem Commit eines Laufs |
| Prüfungen | `pruefen.yml` (YAML, Python, Selbsttest bei jedem Push), `seite-pruefen.yml` (live, manuell) | – |

| KI-Zweitmeinung | `tools/trader/ai.py` (Claude Opus 5.5, Anthropic-SDK, strukturierte Ausgabe): ab `ai.start` (23.11.) und mit Secret `ANTHROPIC_API_KEY` bewertet Claude zum Börsenstart die News der Morgen-Kandidaten → `trader/lab/ai/<Tag>.json`; Rückblick vergleicht Ø-Ergebnis je Bewertung. Ohne Schlüssel: Erinnerung im Börsenstart-Push | Börsenstart |
| Verschlüsselung | `tools/trader/vault.py`: mit Secret `DATEN_SCHLUESSEL` werden `decisions.json`, `notes.json` und `lukas` in den Live-Dateien (`lukas_enc`) AES-GCM-verschlüsselt; `read_json`/`rj` entschlüsseln automatisch. Ohne Secret Klartext | jeder Lauf |
| Simulator-Start | Push „GO für den Simulator“ hat Ja/Nein (ID `SIMSTART`); Ja → `trader/lab/sim_start.json` (`sim.py` liest es) | nach grüner Go-Ampel |

| Beste Signale | Strategie `best` in `lab.py` (4 Varianten): News-Sprung-Kandidaten + gelernte Muster (`BEST_LEVELS`), je Tag nur der erste Kandidat (`first_per_day`) → höchstens 1 Trade/Tag | Labor + live |
| Walk-Forward | `walk_forward` in `lab.py`: jede Woche die bis dahin beste Regel (nur alte Daten), Ergebnis der neuen Woche; `results.json` → `walkforward`; 7. Punkt der Go-Ampel; Karte auf der Übersicht | nach Börsenschluss |
| Glückstest + Zeitmaschine | `luck_test` und `time_machine` in `lab.py` (Idee aus dem Skill `trader-timemachine`): Glückstest = Reality-Check über alle Regeln (1.000 Ziehungen der Prüftage), 8. Punkt der Go-Ampel; Zeitmaschine = 10.000 Monate (21 Tage) aus den echten Tageskonten der Top-Regel → Chance auf Plus mit/ohne Gebühr. `results.json` → `luck`, `timemachine`; Karte auf der Übersicht | nach Börsenschluss |
| Broker | `docs/BROKER.md` (Stand 18.11.: IBKR günstigste Option mit API, Lukas will mit 100 € starten) | – |

## Adressen und Kanäle
- **Webseite:** https://neidelbert.github.io/claude/. Die Daten sind verschlüsselt und lassen sich nur mit Lukas' Passwort öffnen.
  Das Passwort steht **nicht** im Repo, Lukas hat es aus dem Chat. Geht es verloren, muss ein neues
  Schlüsselpaar her: `trader/site_key.json` neu erzeugen (RSA-2048, privater Schlüssel mit PBKDF2-SHA256
  200.000 Runden + AES-GCM und `site_salt` aus `trader/system.json` verschlüsseln).
- **Artifact (Kopie ohne Ja/Nein):** https://claude.ai/artifact/E5sJZ36t6nHv8xSrW5Rsc1. Es wird Mo–Fr um 14:37, 18:37 und 22:37 Uhr
  (Berlin) von einer geplanten Aufgabe neu gebaut (`site.py artifact`).
- **Push (App ntfy, Server ntfy.sh):** Kanal `ntfy_topic` in `trader/system.json`. Ja/Nein und Notizen gehen an
  `ntfy_reply_topic`, den Lukas nicht abonnieren muss. Beide Namen stehen im öffentlichen Repo; die Secrets
  `NTFY_TOPIC`/`NTFY_REPLY_TOPIC` würden sie überschreiben (offene Frage an Lukas).
- **Daten im Repo:** `trader/` (watchlist, orb, status/, logs/, lab/results.json, lab/live/<tag>.json,
  lab/decisions.json, lab/notes.json, lab/changes.json, lab/weekly/). `trader/UEBERSICHT.md` ist die Übersicht
  als Markdown.

## Wichtige Regeln für Claude (aus Erfahrung)
1. **Die Claude-Sitzung hat kein freies Internet** (Yahoo, ntfy und github.io sind gesperrt). Alles, was Netz braucht, läuft auf
   GitHub Actions. Starten mit `mcp__github__actions_run_trigger` (`trader-system.yml`, Eingabe `teil`).
2. **Nachts oder zum Testen immer `leise: true`**, sonst bekommt Lukas einen Push.
3. **Vor jedem Push Workflow-YAML prüfen** (`python3 -c "import yaml; yaml.safe_load(open(...))"`). Ein Doppelpunkt
   in einem Schritt-Namen hat einmal den ganzen Zeitplan gestoppt.
4. **Keine Testdaten committen:** Vor dem Commit `trader/status/live.json`, `trader/lab/live/`, `decisions.json`,
   `notes.json`, `.cache/` und `_site/` prüfen. Offline testen mit `lab.py run --offline` / `live --offline --now`.
5. **Ablauf für Änderungen:** Branch `claude/<thema>` → Commit → PR → Merge (Lukas hat dem zugestimmt).
6. **Selbsttest:** `python3 tools/trader/lab.py selftest`. Browser-Test der Seite: Playwright mit
   `/opt/pw-browsers` (siehe frühere Tests: iPhone-13-Format, hell/dunkel, keine JS-Fehler, kein seitliches Scrollen).
7. **Ehrlich bleiben:** Spielgeld-Zahlen zeigen (erlaubt), aber nie Gewinne versprechen. Echtes Geld nur mit Lukas' Ja.

## Stand der Ergebnisse (23.10.2026, 17:10 UTC, Labor mit neuem Code)
- Labor: 397 Aktien, 61 Tage, 58 Varianten, **0 bestanden** (vorher 5; ein neuer Tag hat die Prüftage verschoben).
  Top-Regel: `bounce-gapdown3-daylow-2R`.
- Muster: 1 hält (Volumen der ersten 30 Min. über 4× normal, Ø +0,21 % je Trade an 606 Prüf-Trades); zu meiden u. a.
  Mittwoch, Freitag, Einstieg ab 12 Uhr ET, Stopp unter 0,5 %.
- Go-Ampel: 0–1 von 6 grün. Tag 1 des 100-Tage-Experiments läuft.
- Gebühren (1 € je Order) bleiben das größte Problem.

## Offen
- **Lukas' offene Fragen** stehen in `docs/AUSWERTUNG.md`: Simulator-Start, Broker und Gebühren, Push-Kanal privat,
  Push-Menge, SEC-Agent, KI-Zweitmeinung ab Monat 2, Datenschutz der Antworten.
- **Nächste Ideen** in `docs/VERBESSERUNGEN.md` (Punkte-Tabelle).
- **Pushes** auf Lukas' Wunsch nur zum Börsenstart (kurz) und Börsenschluss (Rückblick), nicht nachts.
- **Go-Ampel (8 Punkte):** ≥ 40 Live-Tage; Tageskonto der Top-Regel an ≥ 60 % der Tage im Plus; Zufallswert ≥ 2; nach Gebühr im Plus; Top-Regel ≥ 10 Tage dieselbe; Top-Regel hat Prüftage bestanden; Walk-Forward nach Gebühr im Plus (≥ 4 Wochen); Glückstest über alle Regeln p ≤ 5 %. Grün heißt nur: Simulator starten (Lukas entscheidet), nie echtes Geld.
- **Geplante Erinnerung dieser Sitzung:** 23.10. 14:50 UTC (Kontrolle des ersten Zeitplan-Tags). Eine neue Sitzung sieht sie mit `list_triggers`.

## Wie eine neue Sitzung weitermacht
1. Repo `neidelbert/claude` klonen bzw. holen, dann diese Datei, `CLAUDE.md`, `docs/TRADER-PLAN.md` und `docs/AUSWERTUNG.md` lesen.
2. Den Zustand prüfen: `trader/status/*.json`, die letzten Actions-Läufe (`mcp__github__actions_list`) und `docs/VERBESSERUNGEN.md`.
3. Lukas kurz auf Deutsch berichten und dann seine nächste Anweisung umsetzen.

## Änderungsprotokoll (jede Änderung hier ergänzen: Datum, PR, was, warum)
| Datum | PR | Änderung |
|---|---|---|
| 22.10. | #1 | CLAUDE.md: Antworten und Skill-Ausgaben auf Deutsch |
| 22.10. | #2 | Trader-System auf GitHub Actions (Netz in der Claude-Sitzung gesperrt), iPhone-Push über ntfy, Übersicht |
| 22.10. | #3 | Plan nach dem Interview, Labor-Kern (44 Varianten, Lern-/Prüftage) |
| 22.10. | #4 | Labor live: Spielgeld-Trades alle 10 Min., Pushes, Tagesbilanz |
| 22.10. | #5 | Ja/Nein-Buttons im Push, Spalte „Lukas“ |
| 22.10. | #6 | Webseite (iPhone-App, verschlüsselt) |
| 23.10. | #7 | Stocks in Play, Simulator (100 €, 3/8/30 €), Lernprotokoll, Wochen-Rückblick, Echtgeld-Prüfung, Tabs Heute/Konto/Trades/Labor/Mehr |
| 23.10. | #8 | Tagebuch über mehrere Tage, Varianten-Details, Ticker-Analyse, Einstellungen, Einführung |
| 23.10. | #9 | Auswertung der Nacht (docs/AUSWERTUNG.md) |
| 23.10. | #10–#12 | Versuche, Pages aus dem Workflow einzuschalten (geht nicht mit dem Workflow-Token) |
| 23.10. | #13 | Oberfläche zusätzlich als privates Artifact (+ geplante Aufgabe 14:37/18:37/22:37 Uhr) |
| 23.10. | #14 | Reparatur: Doppelpunkt im Schritt-Namen machte den Workflow ungültig |
| 23.10. | #15 | Volumen-Rangliste, Gebühren-Grenze je Variante, „Weg zum Ziel“, Prüf-Workflow |
| 23.10. | #16 | Push-Links vorübergehend auf GitHub-Übersicht |
| 23.10. | #17 | Webseite online ohne Secret: öffentlicher Schlüssel + Branch gh-pages |
| 23.10. | #18 | Workflow „Webseite prüfen“ (Live-Test) |
| 23.10. | #19 | Option „leise“, Liste der Verbesserungen |
| 23.10. | #20 | Markt-Filter (58 Varianten), Punkte-Tabelle |
| 23.10. | #21 | Notizen zu Trades; Fehler behoben: Ja/Nein-IDs wurden kleingeschrieben |
| 23.10. | #22, #24 | Protokoll: Unterbrechung durch Neustart, Notiz-Test |
| 23.10. | #23 | Test-Notiz im Prüf-Workflow |
| 23.10. | #25 | Test-Notiz entfernt, Auswertung aktualisiert |
| 23.10. | #26 | SQ durch XYZ ersetzt (keine Daten mehr) |
| 23.10. | #27 | Übergabe-Dokument, CLAUDE.md verweist darauf |
| 23.10. | #28 | Auswertung zum Börsenstart und Börsenschluss statt nachts (5:40-Erinnerung gelöscht); dieses Änderungsprotokoll |
| 23.10. | #29 | Schleife im Workflow: GitHub startete Zeitpläne nur alle 25–45 Min. (4 statt ~16 Läufe bis 10:50 ET) → ein Lauf arbeitet selbst im 10-Min.-Takt; `system.py window`, `seite.sh` |
| 23.10. | #30 | 100-Tage-Experiment (Lukas: „jeden Tag automatisch bis Tag 100“, 100 € je Tag, aus jedem Trade lernen, sicheres Go): Tageskonto je Regel, Trade-Merkmale und Muster-Suche, Go-Ampel, nur 2 Pushes am Tag (Start kurz, Schluss Rückblick), Übersicht mit Status, Diagrammen und Statistik; Diagramme nach Skill `dataviz` |
| 23.10. | #31 | Stand nach dem ersten Labor-Lauf mit neuem Code (0 bestanden, 1 Muster hält); Webseite live geprüft |
| 23.10. | #32 | Lukas' Antworten umgesetzt: Simulator-Start per Ja im GO-Push, Muster-Filter (76 Varianten; Volumen-Merkmal jetzt ohne Blick in die Zukunft), KI-Zweitmeinung ab 23.11. (aus ohne Schlüssel), Verschlüsselung von Ja/Nein und Notizen (Secret `DATEN_SCHLUESSEL`), Workflow installiert `cryptography` + `anthropic` |
| 18.11. | #33 | Reparatur: GitHub startete die Zeitplan-Läufe seit Ende Okt. erst gegen 20 Uhr UTC → Morgen-Scan seit 28.10. nicht gelaufen (Watchlist veraltet), 9.11. ganz ausgefallen, Live erst ab ca. 15 Uhr ET (Trades wurden aus den Tageskerzen nachgerechnet). Jetzt Kette mit selbst bestelltem Nachfolger; Morgen-Scan wird bis 15 Uhr ET nachgeholt |
| 18.11. | #34 | Lukas: „langsam zu echtem Geld“ → Beste-Signale-Regel (80 Varianten), Walk-Forward-Prüfung (7. Go-Punkt), Broker-Vergleich `docs/BROKER.md`; Startgeld später 100 € (Gebühren-Fix fürs Tageskonto bewusst nicht gewählt) |
| 20.11. | #35 | Fehler: Ein Lauf der Kette startete mit dem Stand von vor Stunden (beim Bestellen ausgecheckt) und wiederholte mittags den Morgen-Scan (Watchlist ersetzt, 19./20.11.). Jetzt holt die Schleife vor jedem Durchgang `origin/main` |
| 27.11. | #36 | Abgleich mit `Jakeschincariol/day-trader-skill` (Stand 20.10.): unsere Skripte sind identisch, nichts nachzuziehen. Verbessert mit dessen Zeitmaschinen-Idee: Glückstest über alle 80 Regeln (Auswahl der besten aus vielen täuscht sonst Können vor) als 8. Go-Punkt, Zeitmaschine „ein Monat“ auf der Übersicht. Erster Stand: mit 1 € Gebühr 0 % Chance auf einen Monat im Plus (Mitte −54,86 €), ohne Gebühr 81 % (+5,12 €) |
| 27.11. | #37 | Prüfung des ersten echten Laufs: Glückstest verlangte Zufallswert 12,7 (falsch). Regeln mit vielen Trades am selben Tag schwanken gemeinsam, der einfache Zufallswert unterschätzt das. Jetzt misst der Test jede Regel an ihrer eigenen Schwankung über die Ziehungen (Hansen 2005); Selbsttest prüft genau diesen Fall |
| 13.12. | #38 | Neues Nebenprojekt `dienstplan/` (kein Trader): Dienstplan-Foto → Apple-Kalender/TimeTree. Seite als Claude-Artifact, Scriptable-Skript, Tests; eigenes Repo ging nicht (keine Rechte), daher hier abgelegt. Details in `dienstplan/README.md` |
