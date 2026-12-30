# Trader-Übersicht

Stand: Mi 30.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mi 30.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 223 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52672887760)) |
| ORB-Scan | Di 29.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 45 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52474820990)) |
| Labor live | Mi 30.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 801 Trades, 705 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/52713855850)) |
| Labor | Di 29.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 3 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/52522698217)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Di 29.12.2026

5.893 Aktien in der Liste · 5.893 Charts geladen · 1.178 liquide (ab 5 $ und 1.000.000 Aktien) · 1.175 gescannt · **223 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 84 | CSCO, PANW, PLTR, BRK.B, FTNT, MP, SNOW, VLO |
| `bull_flag` | 87 | SPCX, META, AVGO, AMD, CSCO, ORCL, PLTR, MRVL |
| `reclaim_ma20` | 44 | IONQ, MRNA, LNG, ROST, WDAY, FANG, EXE, WCN |
| `oversold` | 16 | CRM, FIVE, LEN, WSM, FIG, RH, BBWI, DLB |
| `oversold_bounce` | 2 | CRM, CVI |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 154,50 $ | 61,3 | `bull_flag` |
| META | 722,07 $ | 62,9 | `bull_flag` |
| AVGO | 397,98 $ | 64,6 | `bull_flag` |
| AMD | 476,95 $ | 50,9 | `bull_flag` |
| CSCO | 134,95 $ | 76,3 | `breakout_20d`, `bull_flag` |
| PANW | 507,71 $ | 73,1 | `breakout_20d` |
| ORCL | 115,26 $ | 52,3 | `bull_flag` |
| PLTR | 208,53 $ | 68,2 | `breakout_20d`, `bull_flag` |
| IONQ | 32,05 $ | 52,4 | `reclaim_ma20` |
| MRNA | 251,00 $ | 56,0 | `reclaim_ma20` |
| MRVL | 159,62 $ | 48,7 | `bull_flag` |
| LITE | 626,93 $ | 50,4 | `bull_flag` |
| STX | 602,76 $ | 54,5 | `bull_flag` |
| GEV | 809,29 $ | 54,1 | `bull_flag` |
| APP | 493,94 $ | 68,7 | `bull_flag` |
| BRK.B | 590,88 $ | 66,5 | `breakout_20d` |
| WDC | 350,88 $ | 54,1 | `bull_flag` |
| ANET | 232,72 $ | 67,6 | `bull_flag` |
| CRM | 156,29 $ | 27,1 | `oversold`, `oversold_bounce` |
| SHOP | 177,28 $ | 65,9 | `bull_flag` |

Alle 223 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-29 10:10 ET

Quelle: Treffer des Morgen-Scans · 172 nutzbare Charts · **45 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | BIP | 51,72 $ | 50,94 $ – 51,50 $ | +0,43 % |
| 9:50 AM | CEG | 277,86 $ | 271,66 $ – 277,20 $ | +0,24 % |
| 9:50 AM | DHT | 25,06 $ | 24,47 $ – 24,92 $ | +0,56 % |
| 9:50 AM | EMBJ | 20,19 $ | 20,07 $ – 20,16 $ | +0,15 % |
| 9:50 AM | FRO | 53,28 $ | 52,29 $ – 53,09 $ | +0,36 % |
| 9:50 AM | HONA | 174,44 $ | 173,03 $ – 174,23 $ | +0,12 % |
| 9:50 AM | MCD | 288,46 $ | 286,90 $ – 288,33 $ | +0,05 % |
| 9:50 AM | MMM | 189,69 $ | 188,81 $ – 189,61 $ | +0,04 % |
| 9:50 AM | NAT | 7,97 $ | 7,83 $ – 7,96 $ | +0,13 % |
| 9:50 AM | NFE | 6,33 $ | 5,50 $ – 6,09 $ | +3,94 % |
| 9:50 AM | OLLI | 102,28 $ | 101,01 $ – 102,26 $ | +0,01 % |
| 9:50 AM | OTF | 8,76 $ | 8,69 $ – 8,74 $ | +0,26 % |
| 9:50 AM | PPC | 30,71 $ | 30,18 $ – 30,69 $ | +0,05 % |
| 9:50 AM | S | 35,49 $ | 34,82 $ – 35,47 $ | +0,06 % |
| 9:50 AM | SHOP | 176,47 $ | 173,12 $ – 176,40 $ | +0,04 % |
| 9:50 AM | TLS | 12,38 $ | 12,15 $ – 12,32 $ | +0,45 % |
| 9:50 AM | TRMD | 40,20 $ | 39,64 $ – 40,03 $ | +0,42 % |
| 9:50 AM | TSN | 64,07 $ | 63,76 $ – 63,99 $ | +0,13 % |
| 9:55 AM | ALOY | 6,01 $ | 5,10 $ – 5,95 $ | +1,01 % |
| 9:55 AM | AMT | 202,85 $ | 201,59 $ – 202,84 $ | +0,00 % |
| 9:55 AM | CHTR | 186,38 $ | 183,61 $ – 186,19 $ | +0,10 % |
| 9:55 AM | CSCO | 133,89 $ | 131,81 $ – 133,85 $ | +0,03 % |
| 9:55 AM | LADR | 9,47 $ | 9,39 $ – 9,46 $ | +0,07 % |
| 9:55 AM | NEXT | 6,97 $ | 6,85 $ – 6,96 $ | +0,13 % |
| 9:55 AM | ORLY | 90,77 $ | 90,34 $ – 90,73 $ | +0,04 % |
| 9:55 AM | PSX | 257,29 $ | 254,61 $ – 256,89 $ | +0,15 % |
| 9:55 AM | RUN | 8,56 $ | 8,27 $ – 8,55 $ | +0,18 % |
| 9:55 AM | SVC | 5,30 $ | 5,21 $ – 5,30 $ | +0,09 % |
| 9:55 AM | USAR | 7,78 $ | 7,03 $ – 7,63 $ | +1,90 % |
| 10:00 AM | CLF | 13,81 $ | 13,60 $ – 13,80 $ | +0,09 % |

… und 15 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AMD -1,48 % · AVGO -1,52 % · CSCO +2,08 % · **IONQ +8,39 %** · META -0,97 % · **MRNA +6,89 %** · ORCL -2,08 % · PANW +1,52 % · PLTR +0,83 % · SPCX +0,02 %

- 30.12. 07:17 Uhr ET · **AVGO** · [These 3 Tech Giants Keep Raising Their Dividends and One Has Done It for 23 Straight Years](https://247wallst.com/investing/2026/12/30/these-3-tech-giants-keep-raising-their-dividends-and-one-has-done-it-for-23-straight-years/?.tsrc=rss)
- 30.12. 07:13 Uhr ET · **META** · [Musk, Altman, Zuckerberg, Pichai and Amodei Are Headed to Congress Together](https://247wallst.com/investing/2026/12/30/musk-altman-zuckerberg-pichai-and-amodei-are-headed-to-congress-together/?.tsrc=rss)
- 30.12. 07:09 Uhr ET · **MRNA** · [Moderna Stock Heads For Best Year On Record – Analysts Flag RCC Trial, Legal Developments](https://stocktwits.com/news-articles/markets/equity/moderna-stock-heads-for-best-year-on-record-analysts-flag-rcc-trial-legal-developments/cNdyzvTRaQQ?.tsrc=rss)
- 30.12. 07:06 Uhr ET · **META** · [Big AI Companies Are “Accumulating Power Like No One’s Ever Seen Before.” Alphabet and Meta Holders Should Expect Antitrust Heat](https://www.tikr.com/blog/big-ai-companies-are-accumulating-power-like-no-ones-ever-seen-before-alphabet-and-meta-holders-should-expect-antitrust-heat?ref=yahoofinance&tlnk=yf-261230-8r8666q5&.tsrc=rss) · legal
- 30.12. 07:01 Uhr ET · **PLTR** · [C3.ai Plummeted 52% Over The Last Month: This Boutique Investment Bank Predicts 230% Returns From Here](https://247wallst.com/investing/2026/12/30/c3-ai-plummeted-52-over-the-last-month-this-boutique-investment-bank-predicts-230-returns-from-here/?.tsrc=rss) · earnings
- 30.12. 07:00 Uhr ET · **MRNA** · [The Court Win Saved Moderna $3 A Share. The Stock Jumped $16](https://www.trefis.com/stock/mrna/articles/639957/the-court-win-saved-moderna-3-a-share-the-stock-jumped-16/2026-12-30?.tsrc=rss) · legal
- 30.12. 06:55 Uhr ET · **META** · [Jobs Fell 6,000. Sell Stocks If They Fall Again?](https://www.trefis.com/stock/spy/articles/638824/jobs-fell-6-000-sell-stocks-if-they-fall-again/2026-12-30?.tsrc=rss) · macro
- 30.12. 06:55 Uhr ET · **ORCL** · [Can DTE Energy Stock Jump 40% After Its Run?](https://www.trefis.com/stock/dte/articles/640225/can-dte-energy-stock-jump-40-after-its-run/2026-12-30?.tsrc=rss)
- 30.12. 06:54 Uhr ET · **SPCX** · [India Answers Elon Musk's Ambani Claim. Is SpaceX Finally Ready to Benefit?](https://beincrypto.com/elon-musk-starlink-india-launch-delay/?utm_source=yahoo&utm_medium=syndication&.tsrc=rss)
- 30.12. 06:50 Uhr ET · **PLTR** · [“Less Than 1% of All Corporations” Use AI Agents Yet, per Dan Niles. That’s a Long Runway for Microsoft](https://www.tikr.com/blog/less-than-1-of-all-corporations-use-ai-agents-yet-per-dan-niles-thats-a-long-runway-for-microsoft?ref=yahoofinance&tlnk=yf-261230-xxcfv675&.tsrc=rss)
- 30.12. 06:50 Uhr ET · **AVGO** · [What Next For Astera Labs Stock After The Drop?](https://www.trefis.com/stock/alab/articles/640309/what-next-for-astera-labs-stock-after-the-drop/2026-12-30?.tsrc=rss) · earnings
- 30.12. 06:40 Uhr ET · **PANW** · [Michael Burry Bet Against Palo Alto Stock. It Just Closed Above $500](https://finance.yahoo.com/markets/stocks/articles/michael-burry-bet-against-palo-114037803.html?.tsrc=rss)
- 30.12. 06:37 Uhr ET · **AVGO** · [This Week In AI Chips - Sangrix Invests Millions to Enhance AI Infrastructure Strategy](https://finance.yahoo.com/technology/ai/articles/week-ai-chips-sangrix-invests-113720379.html?.tsrc=rss)
- 30.12. 06:15 Uhr ET · **PANW** · [Oil Prices, Fed Minutes Cap Wall Street Pre-Bell; Asia, Europe Up](https://finance.yahoo.com/economy/policy/articles/oil-prices-fed-minutes-cap-111510919.html?.tsrc=rss) · macro
- 30.12. 06:14 Uhr ET · **MRNA** · [Update: Moderna Receives Favorable Federal Circuit Decision in Covid Vaccine Patent Case With Arbutus, Genevant Sciences](https://finance.yahoo.com/healthcare/articles/moderna-receives-favorable-federal-circuit-111441141.html?.tsrc=rss)
- 30.12. 06:09 Uhr ET · **AVGO** · [Custom AI Chip Stocks To Watch As Oracle Backs OpenAI Hardware Buildout](https://finance.yahoo.com/technology/ai/articles/custom-ai-chip-stocks-watch-110906118.html?.tsrc=rss)
- 30.12. 06:06 Uhr ET · **SPCX** · [Tesla’s Gains Since SpaceX Merger Talks Collapsed Signal Shift In Investor Focus, Says Baird – Flags Two Potential Catalysts For 2027](https://stocktwits.com/news-articles/markets/equity/tesla-gains-since-spacex-merger-talks-collapsed-signal-shift-in-investor-focus-says-baird-flags-two-potential-catalysts-for-2027/cNdyU4ERaQa?.tsrc=rss) · deal
- 30.12. 06:00 Uhr ET · **PANW** · [The Q-day threat became real this year. It might get even more real in 2027.](https://finance.yahoo.com/technology/article/the-q-day-threat-became-real-this-year-it-might-get-even-more-real-in-2027-110000565.html?.tsrc=rss)
- 30.12. 06:00 Uhr ET · **PANW** · [A stealth SaaSpocalypse is hammering Salesforce and ServiceNow: Chart of the Day](https://finance.yahoo.com/markets/article/a-stealth-saaspocalypse-is-hammering-salesforce-and-servicenow-chart-of-the-day-110000360.html?.tsrc=rss)
- 30.12. 05:58 Uhr ET · **AVGO** · [Oracle secures $16bn Broadcom loan for OpenAI chips](https://www.verdict.co.uk/oracle-16bn-broadcom-loan-openai/?.tsrc=rss)
- 30.12. 05:53 Uhr ET · **CSCO** · [Cisco Stock Passes HSBC's $133 Target. Where Does Growth Come From Now?](https://finance.yahoo.com/markets/stocks/articles/cisco-stock-passes-hsbcs-133-105302874.html?.tsrc=rss)
- 30.12. 05:26 Uhr ET · **AMD** · [Prediction: A $1,000 Investment in AMD Stock Will Be Worth This Much in 5 Years](https://www.fool.com/investing/2026/12/30/prediction-a-usd1-000-investment-in-amd-stock-will-be-worth-this-much-in-5-years/?.tsrc=rss)
- 30.12. 05:26 Uhr ET · **SPCX** · [Jim Cramer Just Called These 2 Artificial Intelligence (AI) Stocks "Generational Companies." Nvidia Wasn't One of Them.](https://www.fool.com/investing/2026/12/30/jim-cramer-just-called-these-2-artificial-intelligence-ai-stocks-generational-companies-nvidia-wasn-t-one-of-them/?.tsrc=rss)
- 30.12. 05:21 Uhr ET · **SPCX** · [Elon Musk Holds a Surprising Advantage Over Amazon](https://finance.yahoo.com/technology/articles/elon-musk-holds-surprising-advantage-102136893.html?.tsrc=rss)
- 30.12. 05:21 Uhr ET · **IONQ** · [Meet the Cornerstone Quantum Computing Stock Billionaires Have Piled Into for 2027 (It's Not IonQ, Rigetti Computing, or D-Wave Quantum!)](https://www.fool.com/investing/2026/12/30/meet-cornerstone-quantum-computing-stock-billionaires-piled-into-2027-not-ionq-rigetti-or-dwave-quantum/?.tsrc=rss)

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

## Labor live – Mi 30.12.2026, Stand 10:00 Uhr ET

360 Aktien beobachtet · 801 Spielgeld-Trades aller Varianten · 705 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 3 | 2 | -1,14 € |
| News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 6 | 5 | 0,88 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 2 | -1,14 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 17 | 6 | 7,27 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -1,06 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| RBRK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 158,67 $ | 157,19 $ | 161,63 $ | Ziel 9:45 Uhr | 1,82 € |
| RPD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 23,88 $ | 23,56 $ | 24,52 $ | Ziel 9:45 Uhr | 2,62 € |
| S | News-Sprung: Lücke ≥ 2 % | 9:40 39,05 $ | 37,50 $ | 41,37 $ | offen, Kurs 39,55 $ | 1,22 € |
| S | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 39,17 $ | 38,86 $ | 39,78 $ | Stopp 9:50 Uhr | -0,83 € |
| TENB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 62,03 $ | 61,47 $ | 63,16 $ | offen, Kurs 62,52 $ | 0,74 € |
| UAL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 111,28 $ | 110,50 $ | 112,85 $ | Ziel 9:50 Uhr | 1,36 € |
| ZS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 308,04 $ | 305,63 $ | 312,87 $ | offen, Kurs 310,16 $ | 0,64 € |
| AVAH | News-Sprung: Lücke ≥ 2 % | 9:45 13,61 $ | 13,51 $ | 13,75 $ | Stopp 9:50 Uhr | -0,77 € |
| AVAH | News-Sprung: Lücke ≥ 4 % | 9:45 13,61 $ | 13,51 $ | 13,75 $ | Stopp 9:50 Uhr | -0,77 € |
| AVAH | News-Sprung: Lücke ≥ 4 % | 9:45 13,61 $ | 13,51 $ | 13,80 $ | Stopp 9:50 Uhr | -0,77 € |
| AVPT | News-Sprung: Lücke ≥ 2 % | 9:45 20,81 $ | 19,98 $ | 22,04 $ | offen, Kurs 20,81 $ | -0,03 € |
| AVPT | News-Sprung: Lücke ≥ 4 % | 9:45 20,81 $ | 19,98 $ | 22,04 $ | offen, Kurs 20,81 $ | -0,03 € |
| AVPT | News-Sprung: Lücke ≥ 4 % | 9:45 20,81 $ | 19,98 $ | 22,46 $ | offen, Kurs 20,81 $ | -0,03 € |
| AVPT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 20,75 $ | 20,60 $ | 21,04 $ | offen, Kurs 20,81 $ | 0,24 € |
| DPC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 35,64 $ | 35,17 $ | 36,57 $ | offen, Kurs 35,93 $ | 0,77 € |
| DRS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 37,89 $ | 37,65 $ | 38,38 $ | offen, Kurs 38,03 $ | 0,31 € |
| TLS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 12,84 $ | 12,70 $ | 13,12 $ | Stopp 10:00 Uhr | -1,14 € |
| DRS | News-Sprung: Lücke ≥ 2 % | 9:50 38,14 $ | 37,60 $ | 38,95 $ | offen, Kurs 38,03 $ | -0,34 € |
| DRS | News-Sprung: Lücke ≥ 4 % | 9:50 38,14 $ | 37,60 $ | 38,95 $ | offen, Kurs 38,03 $ | -0,34 € |
| DRS | News-Sprung: Lücke ≥ 4 % | 9:50 38,14 $ | 37,60 $ | 39,22 $ | offen, Kurs 38,03 $ | -0,34 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.778 Aktien · 106 Handelstage · Lerntage Do 30.07.2026 bis Fr 06.11.2026 · **Prüftage Mo 09.11.2026 bis Di 29.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 134 | 52 % | +0,30 % | 40,35 € | -227,65 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 197 | 50 % | +0,17 % | 33,74 € | -360,26 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 134 | 50 % | +0,03 % | 4,54 € | -263,46 € | möglich | **ja** |
| 4 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.426 | 50 % | +0,42 % | 599,67 € | -2.252,33 € | unwahrscheinlich | nein |
| 5 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.590 | 50 % | +0,41 % | 658,16 € | -2.521,84 € | unwahrscheinlich | nein |
| 6 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.590 | 57 % | +0,33 % | 516,19 € | -2.663,81 € | unwahrscheinlich | nein |
| 7 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.590 | 46 % | +0,26 % | 406,14 € | -2.773,86 € | unwahrscheinlich | nein |
| 8 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 1R | 1.590 | 56 % | +0,12 % | 194,66 € | -2.985,34 € | unwahrscheinlich | nein |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 100 | 46 % | +0,12 % | 11,45 € | -188,55 € | möglich | nein |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 2× normal | 240 | 45 % | +0,05 % | 12,31 € | -467,69 € | möglich | nein |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 366 | 47 % | -0,01 % | -4,76 € | -736,76 € | möglich | nein |
| 12 | Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 494 | 39 % | -0,01 % | -7,40 € | -995,40 € | möglich | nein |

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
