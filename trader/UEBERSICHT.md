# Trader-Übersicht

Stand: Fr 11.12. 10:11 Uhr ET (16:11 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Fr 11.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 189 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48728572690)) |
| ORB-Scan | Fr 11.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 30 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48768417332)) |
| Labor live | Fr 11.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 1.329 Trades, 1.093 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/48768417332)) |
| Labor | Do 10.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 15 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/48537789609)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Do 10.12.2026

5.907 Aktien in der Liste · 5.906 Charts geladen · 1.464 liquide (ab 5 $ und 1.000.000 Aktien) · 1.462 gescannt · **189 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 32 | APP, MOD, VKTX, BAH, SPHR, MBX, LDOS, VNDA |
| `bull_flag` | 36 | HUM, INSM, RKT, PINS, ALNY, ITT, P, LDOS |
| `reclaim_ma20` | 19 | CPRT, PL, GKOS, LHX, TSN, NLY, SKYD, ET |
| `oversold` | 103 | BAC, MSTR, CRM, NOW, COF, UBER, EBAY, USB |
| `oversold_bounce` | 4 | OXM, CVI, GSBD, WB |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| APP | 438,37 $ | 65,1 | `breakout_20d` |
| BAC | 45,32 $ | 25,3 | `oversold` |
| MOD | 253,00 $ | 81,8 | `breakout_20d` |
| MSTR | 64,33 $ | 29,3 | `oversold` |
| CRM | 169,42 $ | 26,0 | `oversold` |
| NOW | 79,95 $ | 25,3 | `oversold` |
| COF | 170,00 $ | 23,7 | `oversold` |
| UBER | 60,55 $ | 28,7 | `oversold` |
| HUM | 425,25 $ | 53,0 | `bull_flag` |
| INSM | 170,40 $ | 81,2 | `bull_flag` |
| VKTX | 40,39 $ | 72,1 | `breakout_20d` |
| RKT | 14,87 $ | 55,3 | `bull_flag` |
| EBAY | 101,42 $ | 28,0 | `oversold` |
| CPRT | 31,95 $ | 57,1 | `reclaim_ma20` |
| USB | 53,42 $ | 27,8 | `oversold` |
| ROST | 189,96 $ | 27,1 | `oversold` |
| MET | 91,56 $ | 28,7 | `oversold` |
| BIRK | 25,01 $ | 23,1 | `oversold` |
| RF | 25,00 $ | 25,9 | `oversold` |
| PNC | 200,75 $ | 25,6 | `oversold` |

Alle 189 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-11 10:10 ET

Quelle: Treffer des Morgen-Scans · 172 nutzbare Charts · **30 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AMBA | 31,40 $ | 30,78 $ – 31,26 $ | +0,42 % |
| 9:50 AM | EYE | 19,22 $ | 18,81 $ – 19,20 $ | +0,08 % |
| 9:50 AM | GKOS | 257,05 $ | 249,90 $ – 256,56 $ | +0,19 % |
| 9:50 AM | MOD | 253,41 $ | 252,75 $ – 253,33 $ | +0,03 % |
| 9:50 AM | VSTM | 8,54 $ | 8,22 $ – 8,52 $ | +0,23 % |
| 9:55 AM | EMBJ | 19,53 $ | 19,33 $ – 19,45 $ | +0,39 % |
| 9:55 AM | EVLV | 5,14 $ | 5,06 $ – 5,13 $ | +0,20 % |
| 9:55 AM | FG | 18,53 $ | 18,28 $ – 18,46 $ | +0,38 % |
| 9:55 AM | LOVE | 6,30 $ | 5,75 $ – 6,22 $ | +1,20 % |
| 9:55 AM | LPLA | 250,68 $ | 248,05 $ – 250,34 $ | +0,14 % |
| 9:55 AM | MAMA | 8,92 $ | 8,60 $ – 8,89 $ | +0,34 % |
| 9:55 AM | MNRO | 6,27 $ | 6,09 $ – 6,23 $ | +0,64 % |
| 9:55 AM | RKT | 15,47 $ | 15,09 $ – 15,40 $ | +0,45 % |
| 9:55 AM | ROST | 192,50 $ | 189,96 $ – 192,38 $ | +0,06 % |
| 9:55 AM | SKYD | 7,09 $ | 6,95 $ – 7,08 $ | +0,07 % |
| 9:55 AM | VKTX | 41,15 $ | 38,61 $ – 41,10 $ | +0,11 % |
| 10:00 AM | BFAM | 46,36 $ | 45,81 $ – 46,30 $ | +0,13 % |
| 10:00 AM | BIRK | 25,83 $ | 24,25 $ – 25,63 $ | +0,76 % |
| 10:00 AM | OXM | 24,90 $ | 22,85 $ – 24,88 $ | +0,08 % |
| 10:00 AM | SNY | 52,59 $ | 52,39 $ – 52,57 $ | +0,04 % |
| 10:00 AM | SPWR | 8,62 $ | 6,91 $ – 8,55 $ | +0,85 % |
| 10:00 AM | VSTS | 15,91 $ | 15,78 $ – 15,89 $ | +0,16 % |
| 10:05 AM | BAC | 45,44 $ | 45,03 $ – 45,43 $ | +0,03 % |
| 10:05 AM | BIP | 48,28 $ | 47,36 $ – 48,21 $ | +0,13 % |
| 10:05 AM | DAKT | 14,88 $ | 14,25 $ – 14,78 $ | +0,68 % |
| 10:05 AM | GNL | 6,01 $ | 5,85 $ – 6,01 $ | +0,00 % |
| 10:05 AM | LHX | 265,30 $ | 263,78 $ – 264,89 $ | +0,15 % |
| 10:05 AM | OXLC | 5,31 $ | 5,10 $ – 5,30 $ | +0,19 % |
| 10:05 AM | VSNT | 38,26 $ | 37,54 $ – 38,21 $ | +0,14 % |
| 10:10 AM | PWP | 10,65 $ | 10,31 $ – 10,62 $ | +0,24 % |

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: APP +0,31 % · BAC -2,41 % · COF -2,11 % · **CRM -3,06 %** · HUM +0,29 % · INSM +0,08 % · MOD +0,80 % · **MSTR -8,23 %** · **NOW -4,80 %** · UBER -1,66 %

- 11.12. 07:15 Uhr ET · **BAC** · [JPMorgan and Wall Street Get Capital Relief](https://finance.yahoo.com/economy/policy/articles/jpmorgan-wall-street-capital-relief-121545298.html?.tsrc=rss)
- 11.12. 06:47 Uhr ET · **UBER** · [UBER Stock Nears Two-Year Low As Wells Fargo Warns Of Waymo, Tesla Competition — Downgrades Lyft](https://stocktwits.com/news-articles/markets/equity/uber-stock-nears-two-year-low-as-wells-fargo-warns-of-waymo-tesla-competition-downgrades-lyft/cN58eKQR9y9?.tsrc=rss) · analyst
- 11.12. 06:36 Uhr ET · **NOW** · [Can ServiceNow Stock Jump 50%?](https://www.trefis.com/stock/now/articles/634088/can-servicenow-stock-jump-50-2/2026-12-11?.tsrc=rss)
- 11.12. 06:21 Uhr ET · **CRM** · [Down A Third, What Could Still Derail Salesforce Stock?](https://www.trefis.com/stock/crm/articles/634027/down-a-third-what-could-still-derail-salesforce-stock/2026-12-11?.tsrc=rss)
- 11.12. 06:11 Uhr ET · **MSTR** · [Bitcoin Drops 4% as Fed Warning Sends Crypto Stocks Tumbling](https://finance.yahoo.com/markets/crypto/articles/bitcoin-drops-4-fed-warning-111111117.html?.tsrc=rss) · macro
- 11.12. 05:18 Uhr ET · **UBER** · [Costco Reports Robust Membership Growth, Same-Store Sales Ahead of Holidays](https://finance.yahoo.com/m/e47d7376-36f6-3c66-b83a-df6e745321ea/costco-reports-robust.html?.tsrc=rss)
- 11.12. 05:05 Uhr ET · **UBER** · [Buying a Car That Can’t Drive Itself Will Feel Like Buying One “Without a Steering Wheel,” Says Rivian’s CEO](https://www.tikr.com/blog/buying-a-car-that-cant-drive-itself-will-feel-like-buying-one-without-a-steering-wheel-says-rivians-ceo?ref=yahoofinance&tlnk=yf-261211-frc8x22x&.tsrc=rss) · people
- 11.12. 03:50 Uhr ET · **UBER** · [Wall Street Wrap: Roblox And Ulta Win Analysts While Birkenstock, Adobe And Uber Face Doubts](https://stocktwits.com/news-articles/markets/equity/wall-street-wrap-roblox-and-ulta-win-analysts-while-birkenstock-adobe-and-uber-face-doubts/cN582AvR9yG?.tsrc=rss)
- 11.12. 03:26 Uhr ET · **UBER** · [Shots Fired: Tesla’s Miami Cybercab Rides Are “Currently $5.” That’s a Problem for Uber](https://www.tikr.com/blog/shots-fired-teslas-miami-cybercab-rides-are-currently-5-thats-a-problem-for-uber?ref=yahoofinance&tlnk=yf-261211-r84244hj&.tsrc=rss)
- 11.12. 01:20 Uhr ET · **CRM** · [What Salesforce (CRM) AI Partnerships Mean For Shareholders](https://finance.yahoo.com/markets/stocks/articles/salesforce-crm-ai-partnerships-mean-062030615.html?.tsrc=rss)
- 10.12. 23:59 Uhr ET · **BAC** · [JPMorgan Just Dropped 11% in a Month, but Its CFO Calls It “Good Volatile.” Time to Load Up?](https://www.tikr.com/blog/jpmorgan-just-dropped-11-in-a-month-but-its-cfo-calls-it-good-volatile-time-to-load-up?ref=yahoofinance&tlnk=yf-261211-qj2j6j6h&.tsrc=rss) · people, macro
- 10.12. 23:35 Uhr ET · **MSTR** · [Strategy Is Down 58% in 2026 and Trades Below Its Bitcoin: Dead Money, or Due for a Bounce?](https://www.tikr.com/blog/strategy-is-down-58-in-2026-and-trades-below-its-bitcoin-dead-money-or-due-for-a-bounce?ref=yahoofinance&tlnk=yf-261211-4xm34jr2&.tsrc=rss)
- 10.12. 23:26 Uhr ET · **UBER** · [Uber (UBER) Stock Gets Fair Value Trim As Analysts Weigh Growth And AV Risks](https://finance.yahoo.com/markets/stocks/articles/uber-uber-stock-gets-fair-042656839.html?.tsrc=rss)
- 10.12. 23:17 Uhr ET · **BAC** · [Bank of America warns Nike stock has 30% more downside](https://www.thestreet.com/investing/stocks/bank-of-america-warns-nike-stock-has-30-more-downside?.tsrc=rss)
- 10.12. 22:49 Uhr ET · **BAC** · [SOFI Stock On Track To Post 2nd Week Of Decline – Here’s Why This Analyst Softened Its Bearish Stance](https://stocktwits.com/news-articles/markets/equity/sofi-stock-on-track-to-post-2nd-week-of-decline-here-s-why-this-analyst-softened-its-bearish-stance/cN5FwptR9Un?.tsrc=rss) · analyst
- 10.12. 22:13 Uhr ET · **MSTR** · [Strive Inc. (ASST) Investors Head for the Exits. What’s Happening?](https://finance.yahoo.com/markets/stocks/articles/strive-inc-asst-investors-head-031351426.html?.tsrc=rss)
- 10.12. 21:52 Uhr ET · **BAC** · [BofA names two European paper and packaging stocks to buy for 2027](https://finance.yahoo.com/markets/stocks/articles/bofa-names-two-european-paper-025221393.html?.tsrc=rss) · earnings, analyst, capital
- 10.12. 20:37 Uhr ET · **BAC** · [Bank of America warns a 5-year S&P 500 buying wave is running out of steam](https://www.thestreet.com/investing/stocks/bank-of-america-sp-500-buying-wave-warning?.tsrc=rss)
- 10.12. 20:19 Uhr ET · **BAC** · [Karat Packaging (KRT) Stock Gets Fair Value Boost After Analyst Target Increases](https://finance.yahoo.com/markets/stocks/articles/karat-packaging-krt-stock-gets-011958151.html?.tsrc=rss) · analyst
- 10.12. 18:07 Uhr ET · **UBER** · [Rivian's $50 monthly bet sends a strong message to Tesla](https://www.thestreet.com/automotive/rivians-50-monthly-bet-sends-a-strong-message-to-tesla?.tsrc=rss)
- 10.12. 16:45 Uhr ET · **UBER** · [Uber Technologies (UBER) Stock Moves -1.64%: What You Should Know](https://finance.yahoo.com/markets/stocks/articles/uber-technologies-uber-stock-moves-214504269.html?.tsrc=rss)
- 10.12. 16:12 Uhr ET · **UBER** · [RIVN Stock Rebounds After AI Day Selloff: Citi Sees ‘Big Year’ Ahead On R2 Ramp, RAP1 Chip, D2 Robotaxi](https://stocktwits.com/news-articles/markets/equity/rivn-stock-rebounds-after-ai-day-selloff-citi-sees-big-year-ahead-on-r2-ramp-rap-1-chip-d2-robotaxi/cN5NLidR9Ue?.tsrc=rss)
- 10.12. 16:06 Uhr ET · **UBER** · [Tesla Turned $1,000 Into $28,738 in 10 Years, Even After Falling 30% Since Last December](https://www.tikr.com/blog/tesla-turned-1000-into-33859-in-10-years-even-after-falling-16-since-last-december?ref=yahoofinance&tlnk=yf-261210-pchg3rmj&.tsrc=rss)
- 10.12. 15:55 Uhr ET · **CRM** · [Salesforce vs ServiceNow valuation: which stock offers better value now](https://finance.yahoo.com/markets/stocks/articles/salesforce-vs-servicenow-valuation-stock-205527195.html?.tsrc=rss) · earnings
- 10.12. 15:46 Uhr ET · **MSTR** · [Strategy Sinks 8% as Hawkish Fed Erases Bitcoin’s Quantum Rally: Gundlach Says Bitcoin Would “Go to Zero”](https://www.tikr.com/blog/strategy-sinks-8-as-hawkish-fed-erases-bitcoins-quantum-rally-gundlach-says-bitcoin-would-go-to-zero?ref=yahoofinance&tlnk=yf-261210-qr5chj4x&.tsrc=rss) · macro

## Pelosi-Tracker (pelosi)

Keine neue Meldung seit dem letzten Lauf.

Meldungen kommen Tage bis Wochen nach dem Handel und nennen nur Betragsspannen.

## Ticker-Analyse: AAPL

- Einstiegsregel (Opening-Range-Ausbruch): **abgelaufen**
- Eröffnungsspanne: 344,60 $ bis 347,28 $
- Grund (Originaltext): no close above the range high $347.28 by 15:30, the last time for a new entry
- 22.10. 18:27 Uhr ET · [Dow Jones Futures: Moderna Crashes, Meta Fuels AI Meltdown, But Warren Buffett Market Thriving](https://finance.yahoo.com/m/47e878bb-824d-3243-a8e9-b86b1c3f85d3/dow-jones-futures%3A-moderna.html?.tsrc=rss)
- 22.10. 16:44 Uhr ET · [Meta Eyes an Early Equity Deal for Its AI War Chest—and Berkshire Could Be a Buyer](https://finance.yahoo.com/m/640c88c4-a539-3735-a0ee-746427e88883/meta-eyes-an-early-equity.html?.tsrc=rss)
- 22.10. 16:34 Uhr ET · [Apple’s foldable iPhone has a $2,000 app problem](https://finance.yahoo.com/video/apples-foldable-iphone-has-a-2000-app-problem-203418718.html?.tsrc=rss)
- 22.10. 16:33 Uhr ET · [Here Are 4 ETFs That Run an Entire Retirement Portfolio for Less Than $50 a Year on $100,000](https://247wallst.com/investing/etf/2026/10/22/here-are-4-etfs-that-run-an-entire-retirement-portfolio-for-less-than-50-a-year-on-100000/?.tsrc=rss)
- 22.10. 16:32 Uhr ET · [Apple Reportedly Raised Its iPhone Duo Target 44%. Here’s What November 2 Has to Show](https://www.tikr.com/blog/apple-reportedly-raised-its-iphone-duo-target-44-heres-what-november-2-has-to-show?ref=yahoofinance&.tsrc=rss)
- 22.10. 16:20 Uhr ET · [What Intel, Boeing, Nike Have In Common With Each Other — And Apple](https://finance.yahoo.com/m/901193fa-8922-3df6-9417-b947a80babdc/what-intel%2C-boeing%2C-nike-have.html?.tsrc=rss)
- 22.10. 16:11 Uhr ET · [Resideo Announces Expected Q1 Software Update to Honeywell Home Smart Thermostats for Compatibility with Apple HomeView](https://finance.yahoo.com/technology/articles/resideo-announces-expected-q1-software-201100727.html?.tsrc=rss)
- 22.10. 15:51 Uhr ET · [How much Apple stock does CEO John Ternus actually own?](https://www.thestreet.com/personalities/how-much-apple-stock-does-john-ternus-own?.tsrc=rss)

## Labor live – Fr 11.12.2026, Stand 10:10 Uhr ET

343 Aktien beobachtet · 1.329 Spielgeld-Trades aller Varianten · 1.093 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 0,22 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 0,22 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 3 | -3,08 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 21 | 21 | -2,02 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 2× normal | 3 | 3 | -0,19 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 4 | 4 | -0,20 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 15 | 4 | -4,05 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 2 | 2 | -0,28 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| PFG | Erholung: Lücke nach unten ≥ 3 % | 10:05 93,07 $ | 90,53 $ | 98,15 $ | offen, Kurs 92,23 $ | -0,95 € |
| PNC | Erholung: Lücke nach unten ≥ 3 % | 10:05 199,46 $ | 198,07 $ | 202,24 $ | offen, Kurs 199,82 $ | 0,13 € |
| UMBF | Erholung: Lücke nach unten ≥ 3 % | 10:05 117,84 $ | 116,98 $ | 119,56 $ | offen, Kurs 118,00 $ | 0,09 € |
| VKTX | Opening-Range-Ausbruch 30 Min | 10:05 41,29 $ | 38,61 $ | 46,64 $ | offen, Kurs 41,23 $ | -0,18 € |
| VKTX | Ausbruch 30 Min | 10:05 41,29 $ | 38,61 $ | 46,64 $ | offen, Kurs 41,23 $ | -0,18 € |
| VKTX | Ausbruch 30 Min | 10:05 41,29 $ | 38,61 $ | 45,30 $ | offen, Kurs 41,23 $ | -0,18 € |
| CFG | Erholung: Lücke nach unten ≥ 3 % | 10:10 55,41 $ | 54,87 $ | 56,48 $ | offen, Kurs 55,38 $ | -0,10 € |
| GME | Opening-Range-Ausbruch 30 Min | 10:10 22,70 $ | 21,62 $ | 24,86 $ | offen, Kurs 22,69 $ | -0,10 € |
| GME | Ausbruch 30 Min | 10:10 22,70 $ | 21,62 $ | 24,86 $ | offen, Kurs 22,69 $ | -0,10 € |
| GME | Ausbruch 30 Min | 10:10 22,70 $ | 21,62 $ | 24,32 $ | offen, Kurs 22,69 $ | -0,10 € |
| IONS | Erholung: Lücke nach unten ≥ 3 % | 10:10 29,32 $ | 28,94 $ | 30,09 $ | offen, Kurs 29,31 $ | -0,10 € |
| KEY | Erholung: Lücke nach unten ≥ 3 % | 10:10 18,15 $ | 17,98 $ | 18,50 $ | offen, Kurs 18,14 $ | -0,10 € |
| NEO | Erholung: Lücke nach unten ≥ 3 % | 10:10 17,08 $ | 16,74 $ | 17,77 $ | offen, Kurs 17,07 $ | -0,10 € |
| RF | Erholung: Lücke nach unten ≥ 3 % | 10:10 24,84 $ | 24,64 $ | 25,25 $ | offen, Kurs 24,83 $ | -0,10 € |
| SBCF | Erholung: Lücke nach unten ≥ 3 % | 10:10 28,70 $ | 28,54 $ | 29,03 $ | offen, Kurs 28,69 $ | -0,10 € |
| SLB | Erholung: Lücke nach unten ≥ 3 % | 10:10 44,78 $ | 44,30 $ | 45,74 $ | offen, Kurs 44,76 $ | -0,10 € |
| SYF | Erholung: Lücke nach unten ≥ 3 % | 10:10 63,36 $ | 62,93 $ | 64,21 $ | offen, Kurs 63,33 $ | -0,10 € |
| TFC | Erholung: Lücke nach unten ≥ 3 % | 10:10 42,72 $ | 42,35 $ | 43,45 $ | offen, Kurs 42,70 $ | -0,10 € |
| USB | Erholung: Lücke nach unten ≥ 3 % | 10:10 53,17 $ | 52,81 $ | 53,89 $ | offen, Kurs 53,15 $ | -0,10 € |
| VLY | Erholung: Lücke nach unten ≥ 3 % | 10:10 12,34 $ | 12,20 $ | 12,62 $ | offen, Kurs 12,34 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.543 Aktien · 94 Handelstage · Lerntage Do 30.07.2026 bis Di 27.10.2026 · **Prüftage Mi 28.10.2026 bis Do 10.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 30 | 60 % | +1,33 % | 40,05 € | -19,95 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 30 | 60 % | +1,22 % | 36,64 € | -23,36 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 165 | 52 % | +0,41 % | 67,11 € | -262,89 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 165 | 52 % | +0,38 % | 62,34 € | -267,67 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 165 | 52 % | +0,35 % | 58,04 € | -271,96 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 256 | 48 % | +0,19 % | 47,78 € | -464,22 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 256 | 48 % | +0,18 % | 45,18 € | -466,82 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 256 | 48 % | +0,15 % | 39,46 € | -472,54 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 4× normal | 231 | 48 % | +0,11 % | 25,97 € | -436,03 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 490 | 46 % | +0,08 % | 41,38 € | -938,62 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 453 | 47 % | +0,07 % | 29,91 € | -876,09 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 490 | 46 % | +0,05 % | 25,86 € | -954,14 € | möglich | **ja** |

So liest du das: Ein Trade ist ein Kauf und Verkauf am selben Tag. „Treffer“ ist der Anteil der Trades mit Plus. „€ bei 100 €/Trade“ ist die Summe, wenn jeder Trade mit 100 € gemacht worden wäre. „Zufall möglich“ heißt: zu wenige oder zu schwankende Trades, das Ergebnis kann Glück sein.

- **Beste Signale: Aus allen News-Sprüngen des Tages (Lücke ≥ 2 %, viel Startvolumen) zählt nur der erste, der zu den gelernten Mustern passt (sehr viel Volumen, starke Schwankung, Einstieg bis 10:30 Uhr ET). Höchstens 1 Trade am Tag – so bleiben die Gebühren klein.**
- **Opening-Range-Ausbruch: Die ersten 15 oder 30 Minuten bilden eine Spanne. Schließt eine 5-Minuten-Kerze über ihrem Hoch, wird gekauft.**
- **News-Sprung: Die Aktie öffnet deutlich über dem Vortag (meist wegen einer Nachricht) und mit viel Umsatz. Gekauft wird, wenn sie über das Hoch der ersten 5 Minuten steigt.**
- **Stocks in Play (nach der Studie von Zarattini, Barbon und Aziz, 2024): Nur Aktien mit ungewöhnlich viel Umsatz in den ersten 5 Minuten. Ist die erste 5-Minuten-Kerze grün, wird über ihrem Hoch gekauft. Der Stopp liegt eng (10 oder 20 % der durchschnittlichen Tagesschwankung ATR), verkauft wird spätestens zum Schluss. Die Studie handelte auch Leerverkäufe und mit Hebel – hier nur Kauf, ohne Hebel.**
- **Ausbruch mit Markt-Filter: der beste 30-Minuten-Ausbruch, aber nur, wenn der Gesamtmarkt (SPY) zur Signal-Kerze über seinem Eröffnungskurs steht. Profis kaufen ungern gegen einen fallenden Markt.**
- **Ausbruch mit Volumen-Rangliste: wie der 30-Minuten-Ausbruch, aber nur bei den 10 oder 20 Aktien mit dem ungewöhnlichsten Volumen in den ersten 30 Minuten – so wählen Profis ihre „Stocks in Play“.**
- **Erholung: Eine stark gefallene Aktie (RSI unter 30 oder Lücke nach unten) steigt wieder über ihren Tagesdurchschnittspreis (VWAP).**

## Preisalarme

Keine Alarme angelegt. Eine Ticker-Analyse mit „Alarme setzen“ legt Stopp, Ziel und „flat by close“ aus dem Plan an.

## Bedienung

- **Manuell starten:** GitHub → Actions → „Trader-System“ → „Run workflow“ → Teil wählen (bei „ticker“ den Ticker eintragen). Oder Claude im Chat bitten.
- **Push aufs iPhone:** App „ntfy“, Kanal aus `trader/system.json` abonnieren.
- **Einstellungen:** `trader/system.json`.

## Regeln (Legende)

- `breakout_20d`: Schlusskurs über jedem Schlusskurs der 20 Tage davor
- `bull_flag`: über 10 % gestiegen, dann 5 Tage in einer 5-%-Spanne
- `reclaim_ma20`: gestern unter, heute über dem 20-Tage-Schnitt
- `oversold`: RSI 14 unter 30
- `oversold_bounce`: RSI gestern unter 30, heute im Plus geschlossen
- `orb`: 5-Minuten-Kerze schließt über dem Hoch der ersten 15 Minuten

---

Eine Liste von Charts, die zu einer Regel passen, ist keine Kaufliste. Kostenlose Yahoo-Daten, verzögert und inoffiziell, nicht in Echtzeit. Ein Treffer ist veraltet, sobald der Kurs weitergelaufen ist. Das System platziert keine Orders und gibt keine Kaufempfehlung.
