# Trader-Übersicht

Stand: Mi 23.12. 10:21 Uhr ET (16:21 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mi 23.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 322 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51269633608)) |
| ORB-Scan | Mi 23.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 83 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51269633608)) |
| Labor live | Mi 23.12. 10:20 Uhr ET (16:20 Uhr MEZ) | OK – 1.292 Trades, 983 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/51269633608)) |
| Labor | Di 22.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 2 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/51072126571)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 21.12.2026

5.903 Aktien in der Liste · 5.903 Charts geladen · 1.366 liquide (ab 5 $ und 1.000.000 Aktien) · 1.364 gescannt · **322 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 182 | AMZN, AVGO, META, SHOP, PLTR, CSCO, ORCL, PANW |
| `bull_flag` | 15 | SHOP, MOD, BIIB, TKO, BAH, SMMT, VOD, LIND |
| `reclaim_ma20` | 69 | BAC, LNG, MPC, U, HPQ, DXCM, UPS, AMRZ |
| `oversold` | 53 | CRM, LEN, DHI, MTB, CAG, LYB, ADM, HUBS |
| `oversold_bounce` | 30 | GIS, LYB, DOW, OTIS, HUBS, FHB, OZK, EBC |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| AMZN | 269,62 $ | 60,9 | `breakout_20d` |
| AVGO | 399,79 $ | 69,4 | `breakout_20d` |
| META | 722,49 $ | 66,2 | `breakout_20d` |
| SHOP | 173,65 $ | 67,2 | `breakout_20d`, `bull_flag` |
| PLTR | 207,04 $ | 68,8 | `breakout_20d` |
| CSCO | 131,50 $ | 76,6 | `breakout_20d` |
| ORCL | 120,98 $ | 59,7 | `breakout_20d` |
| PANW | 493,26 $ | 70,9 | `breakout_20d` |
| APP | 496,16 $ | 72,8 | `breakout_20d` |
| NFLX | 63,07 $ | 56,8 | `breakout_20d` |
| ANET | 230,67 $ | 69,8 | `breakout_20d` |
| BAC | 46,90 $ | 46,6 | `reclaim_ma20` |
| CRM | 155,35 $ | 22,5 | `oversold` |
| NET | 398,00 $ | 65,0 | `breakout_20d` |
| ARM | 197,20 $ | 57,8 | `breakout_20d` |
| GM | 91,43 $ | 64,9 | `breakout_20d` |
| RKLB | 61,12 $ | 57,5 | `breakout_20d` |
| TMO | 721,57 $ | 59,7 | `breakout_20d` |
| GE | 349,22 $ | 59,3 | `breakout_20d` |
| VZ | 50,18 $ | 68,2 | `breakout_20d` |

Alle 322 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-23 10:10 ET

Quelle: Treffer des Morgen-Scans · 292 nutzbare Charts · **83 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ADTN | 7,13 $ | 6,81 $ – 7,12 $ | +0,14 % |
| 9:50 AM | AEHR | 52,15 $ | 50,50 $ – 52,00 $ | +0,30 % |
| 9:50 AM | AGLT | 17,49 $ | 16,01 $ – 17,23 $ | +1,52 % |
| 9:50 AM | ALGM | 33,25 $ | 32,72 $ – 33,10 $ | +0,45 % |
| 9:50 AM | ALLY | 37,72 $ | 37,25 $ – 37,63 $ | +0,23 % |
| 9:50 AM | AMPX | 8,40 $ | 8,22 $ – 8,38 $ | +0,24 % |
| 9:50 AM | ARM | 188,11 $ | 183,69 $ – 187,71 $ | +0,21 % |
| 9:50 AM | BKV | 10,95 $ | 10,70 $ – 10,93 $ | +0,14 % |
| 9:50 AM | BTU | 17,04 $ | 16,39 $ – 16,96 $ | +0,47 % |
| 9:50 AM | CHA | 14,34 $ | 14,11 $ – 14,33 $ | +0,07 % |
| 9:50 AM | CMC | 60,02 $ | 59,10 $ – 60,00 $ | +0,03 % |
| 9:50 AM | COMP | 10,48 $ | 10,38 $ – 10,48 $ | +0,05 % |
| 9:50 AM | CRMD | 6,13 $ | 5,90 $ – 6,09 $ | +0,66 % |
| 9:50 AM | CSTM | 21,68 $ | 21,52 $ – 21,67 $ | +0,05 % |
| 9:50 AM | CVNA | 81,57 $ | 80,61 $ – 81,51 $ | +0,07 % |
| 9:50 AM | DOW | 26,01 $ | 25,80 $ – 26,00 $ | +0,04 % |
| 9:50 AM | ECHO | 101,98 $ | 100,50 $ – 101,81 $ | +0,17 % |
| 9:50 AM | EMBJ | 20,01 $ | 19,77 $ – 19,97 $ | +0,20 % |
| 9:50 AM | FBP | 21,35 $ | 21,17 $ – 21,31 $ | +0,18 % |
| 9:50 AM | FLUT | 73,30 $ | 71,72 $ – 73,01 $ | +0,40 % |
| 9:50 AM | FPS | 23,83 $ | 23,35 $ – 23,75 $ | +0,34 % |
| 9:50 AM | GENI | 6,62 $ | 6,53 $ – 6,60 $ | +0,30 % |
| 9:50 AM | GME | 20,87 $ | 20,41 $ – 20,77 $ | +0,48 % |
| 9:50 AM | HPE | 49,65 $ | 47,96 $ – 49,54 $ | +0,22 % |
| 9:50 AM | HRB | 47,29 $ | 46,85 $ – 47,17 $ | +0,25 % |
| 9:50 AM | INFQ | 9,56 $ | 9,22 $ – 9,53 $ | +0,26 % |
| 9:50 AM | IR | 84,89 $ | 84,32 $ – 84,81 $ | +0,09 % |
| 9:50 AM | IRM | 113,83 $ | 112,93 $ – 113,76 $ | +0,06 % |
| 9:50 AM | LBTYK | 12,22 $ | 12,10 $ – 12,21 $ | +0,08 % |
| 9:50 AM | LSCC | 188,97 $ | 184,00 $ – 187,68 $ | +0,69 % |

… und 53 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AMZN +1,19 % · APP +0,29 % · AVGO -2,71 % · CSCO -0,67 % · META +1,32 % · NFLX +0,21 % · ORCL -2,41 % · PANW -0,08 % · PLTR -0,62 % · SHOP +1,36 %

- 23.12. 07:20 Uhr ET · **PLTR** · [1 Monster Artificial Intelligence (AI) Stock to Buy Hand Over Fist Before It Soars 21%, According to Dan Ives](https://www.fool.com/investing/2026/12/23/1-monster-artificial-intelligence-ai-stock-to-buy-hand-over-fist-before-it-soars-21-according-to-dan-ives/?.tsrc=rss)
- 23.12. 07:18 Uhr ET · **APP** · [AppLovin to Acquire Criteo in $1.5 Billion All-Cash Deal](https://finance.yahoo.com/media-advertising/articles/applovin-acquire-criteo-1-5-121814702.html?.tsrc=rss) · deal
- 23.12. 07:13 Uhr ET · **PLTR** · [Josh Brown Just Bought Palantir Stock and Sees a “Fresh High” Within Days](https://247wallst.com/investing/2026/12/23/josh-brown-just-bought-palantir-stock-and-sees-a-fresh-high-within-days/?.tsrc=rss)
- 23.12. 07:07 Uhr ET · **AVGO** · [Erste upgrades Broadcom, SpaceX and Inditex, sees positive 2027 for stocks](https://finance.yahoo.com/markets/stocks/articles/erste-upgrades-broadcom-spacex-inditex-120750584.html?.tsrc=rss) · analyst
- 23.12. 07:07 Uhr ET · **AVGO** · [Own an S&P 500 Index Fund? Nvidia Stock Alone Was More Than Half of Your Loss on Dec. 22](https://247wallst.com/investing/2026/12/23/own-an-sp-500-index-fund-nvidia-stock-alone-was-more-than-half-of-your-loss-on-dec-22/?.tsrc=rss)
- 23.12. 07:03 Uhr ET · **CSCO** · [Jim Cramer says 2 must-own tech stocks offer investors a double win](https://www.thestreet.com/investing/stocks/cisco-systems-arista-networks-jim-cramer-must-own-2-stocks-dual-opportunity-ai-cybersecurity?.tsrc=rss)
- 23.12. 06:55 Uhr ET · **AMZN** · [YieldMax® ETFs Announces Weekly Distributions for Group 2 ETFs](https://finance.yahoo.com/markets/options/articles/yieldmax-etfs-announces-weekly-distributions-115500928.html?.tsrc=rss)
- 23.12. 06:37 Uhr ET · **AVGO** · [This Week In AI Chips - Diamond Tech Revolutionizes AI Chip Cooling Solutions](https://finance.yahoo.com/technology/ai/articles/week-ai-chips-diamond-tech-113735344.html?.tsrc=rss)
- 23.12. 06:21 Uhr ET · **AMZN** · [AI Agents Now Use 79% of OpenRouter’s Tokens. So Where Does That Leave Alphabet and Anthropic?](https://www.tikr.com/blog/ai-agents-now-use-79-of-openrouters-tokens-so-where-does-that-leave-alphabet-and-anthropic?ref=yahoofinance&tlnk=yf-261223-2jjxpm74&.tsrc=rss)
- 23.12. 06:20 Uhr ET · **AVGO** · [Elon Musk sends strong signal to SpaceX stock investors](https://finance.yahoo.com/markets/stocks/articles/elon-musk-sends-strong-signal-112045160.html?.tsrc=rss)
- 23.12. 06:20 Uhr ET · **META** · [Oracle Targets $30 Billion in Cash Flow as Stock Trades at Discount](https://finance.yahoo.com/markets/stocks/articles/oracle-targets-30-billion-cash-112021070.html?.tsrc=rss)
- 23.12. 06:20 Uhr ET · **AMZN** · [Cathie Wood Dumps Nearly $49 Million in Nvidia Stock](https://finance.yahoo.com/markets/stocks/articles/cathie-wood-dumps-nearly-49-112009494.html?.tsrc=rss)
- 23.12. 06:18 Uhr ET · **AMZN** · [Amazon Makes Major Nuclear Power Move to Fuel AI](https://finance.yahoo.com/energy/articles/amazon-makes-major-nuclear-power-111839981.html?.tsrc=rss)
- 23.12. 06:18 Uhr ET · **META** · [Meta's $16.8 Billion Settlement Sparks Fresh Debate](https://finance.yahoo.com/media-advertising/articles/metas-16-8-billion-settlement-111835115.html?.tsrc=rss)
- 23.12. 06:08 Uhr ET · **CSCO** · [Stock Futures Mixed Ahead Of Key Inflation Data — NVDA, PLTR, ANT, CSCO In Focus](https://stocktwits.com/news-articles/markets/equity/stock-futures-mixed-ahead-of-key-inflation-data-nvda-pltr-ant-csco-in-focus/cNdKle0Raef?.tsrc=rss) · macro
- 23.12. 06:00 Uhr ET · **AMZN** · [Google, Amazon, Nvidia — the companies other companies talked about the most this year](https://finance.yahoo.com/technology/article/google-amazon-nvidia--the-companies-other-companies-talked-about-the-most-this-year-110000493.html?.tsrc=rss)
- 23.12. 05:21 Uhr ET · **PLTR** · [Look Out Below: 2 of the Stock Market's Hottest AI Application Stocks Can Plunge Up to 61% in the New Year, According to Select Wall Street Analysts](https://www.fool.com/investing/2026/12/23/look-out-below-2-stock-market-hottest-ai-stocks-plunge-up-to-61-new-year-according-to-wall-street-analysts/?.tsrc=rss)
- 23.12. 05:18 Uhr ET · **AMZN** · [Ranking the Best "Magnificent Seven" Stocks to Buy for 2027. Here's My No. 3.](https://www.fool.com/investing/2026/12/23/ranking-the-best-magnificent-seven-stocks-to-buy-for-2027-here-s-my-no-3/?.tsrc=rss)
- 23.12. 05:10 Uhr ET · **AVGO** · [Three Semis Drive “About 40% of Earnings Growth Next Year,” per Bryn Talkington. Micron, Nvidia and Broadcom Can’t Slip](https://www.tikr.com/blog/three-semis-drive-about-40-of-earnings-growth-next-year-per-bryn-talkington-micron-nvidia-and-broadcom-cant-slip?ref=yahoofinance&tlnk=yf-261223-pg692282&.tsrc=rss) · earnings
- 23.12. 04:30 Uhr ET · **META** · [Google, Meta, and Tesla are market leaders again, and Dan Niles says investors may have to chase the rally](https://finance.yahoo.com/markets/article/google-meta-and-tesla-are-market-leaders-again-and-dan-niles-says-investors-may-have-to-chase-the-rally-093000177.html?.tsrc=rss)
- 23.12. 04:26 Uhr ET · **PLTR** · [PLTR Stock Nears Record High — Palantir’s European AI Ambitions Reportedly Face A Trust Test](https://stocktwits.com/news-articles/markets/equity/pltr-stock-nears-record-high-palantir-s-european-ai-ambitions-reportedly-face-a-trust-test/cNdKKKBRaee?.tsrc=rss)
- 23.12. 04:10 Uhr ET · **PLTR** · [Palantir (PLTR) Stock Could Be 31% Overvalued As Defense AI News Builds](https://finance.yahoo.com/markets/stocks/articles/palantir-pltr-stock-could-31-091054893.html?.tsrc=rss)
- 23.12. 04:07 Uhr ET · **NFLX** · [Netflix Stock Has Lost About a Third of Its Value in 2026. Here's Where I Think It Finishes 2027.](https://www.fool.com/investing/2026/12/23/netflix-stock-has-lost-about-a-third-of-its-value-in-2026-here-s-where-i-think-it-finishes-2027/?.tsrc=rss) · earnings
- 23.12. 03:35 Uhr ET · **AMZN** · [The “Hellish Scenario” Is a Bad Earnings Report From Anthropic, per the FT’s Robert Armstrong](https://www.tikr.com/blog/the-hellish-scenario-is-a-bad-earnings-report-from-anthropic-per-the-fts-robert-armstrong?ref=yahoofinance&tlnk=yf-261223-g4pwc3qq&.tsrc=rss) · earnings
- 23.12. 03:09 Uhr ET · **CSCO** · [CSCO Stock Heads For Best Year Since 2003 — Cisco Product Chief Warns AI Agents Could Push Cybersecurity Into A ‘Larger Market Than Coding’](https://stocktwits.com/news-articles/markets/equity/csco-stock-cisco-ai-opportunity-cyberattack-post-quantum-cryptocragy-tokens/cNdKLLLRae5?.tsrc=rss)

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

## Labor live – Mi 23.12.2026, Stand 10:20 Uhr ET

430 Aktien beobachtet · 1.292 Spielgeld-Trades aller Varianten · 983 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -1,30 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | -1,30 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 1 | 1 | -1,50 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 10 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 7 | 3 | -0,91 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 35 | 35 | -15,15 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 2 | 2 | -2,03 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| CEG | Opening-Range-Ausbruch 30 Min | 10:10 282,63 $ | 277,72 $ | 292,45 $ | offen, Kurs 281,67 $ | -0,39 € |
| FTNT | Opening-Range-Ausbruch 30 Min | 10:10 199,47 $ | 195,44 $ | 207,54 $ | offen, Kurs 198,87 $ | -0,35 € |
| NRG | Opening-Range-Ausbruch 30 Min | 10:10 109,48 $ | 107,13 $ | 114,19 $ | offen, Kurs 109,30 $ | -0,22 € |
| WSE | Opening-Range-Ausbruch 30 Min | 10:10 12,36 $ | 12,27 $ | 12,54 $ | offen, Kurs 12,32 $ | -0,30 € |
| AMD | Opening-Range-Ausbruch 30 Min | 10:15 479,40 $ | 467,40 $ | 503,41 $ | offen, Kurs 474,82 $ | -1,00 € |
| ASML | Opening-Range-Ausbruch 30 Min | 10:15 1.352,98 $ | 1.333,73 $ | 1.391,47 $ | offen, Kurs 1.344,97 $ | -0,64 € |
| CAT | Opening-Range-Ausbruch 30 Min | 10:15 577,13 $ | 569,80 $ | 591,78 $ | offen, Kurs 575,03 $ | -0,41 € |
| CSCO | Opening-Range-Ausbruch 30 Min | 10:15 132,36 $ | 129,90 $ | 137,27 $ | offen, Kurs 131,65 $ | -0,58 € |
| ECHO | Opening-Range-Ausbruch 30 Min | 10:15 102,80 $ | 100,50 $ | 107,40 $ | offen, Kurs 102,61 $ | -0,24 € |
| GE | Opening-Range-Ausbruch 30 Min | 10:15 352,23 $ | 348,86 $ | 358,96 $ | offen, Kurs 351,38 $ | -0,29 € |
| KLAC | Opening-Range-Ausbruch 30 Min | 10:15 137,52 $ | 135,12 $ | 142,32 $ | offen, Kurs 135,86 $ | -1,26 € |
| QQQ | Opening-Range-Ausbruch 30 Min | 10:15 673,40 $ | 666,39 $ | 687,40 $ | offen, Kurs 670,20 $ | -0,53 € |
| QQQ | Ausbruch 30 Min | 10:15 673,40 $ | 666,39 $ | 683,90 $ | offen, Kurs 670,20 $ | -0,53 € |
| SUI | Opening-Range-Ausbruch 30 Min | 10:15 123,74 $ | 121,86 $ | 127,48 $ | offen, Kurs 123,68 $ | -0,10 € |
| VST | Opening-Range-Ausbruch 30 Min | 10:15 151,43 $ | 147,50 $ | 159,28 $ | offen, Kurs 151,10 $ | -0,27 € |
| DPC | Opening-Range-Ausbruch 30 Min | 10:20 36,63 $ | 35,00 $ | 39,88 $ | offen, Kurs 36,61 $ | -0,10 € |
| PAA | Opening-Range-Ausbruch 30 Min | 10:20 24,49 $ | 24,25 $ | 24,96 $ | offen, Kurs 24,48 $ | -0,10 € |
| QMCO | Opening-Range-Ausbruch 30 Min | 10:20 19,25 $ | 18,59 $ | 20,59 $ | offen, Kurs 19,25 $ | -0,10 € |
| TRP | Opening-Range-Ausbruch 30 Min | 10:20 68,12 $ | 67,40 $ | 69,57 $ | offen, Kurs 68,09 $ | -0,10 € |
| WELL | Opening-Range-Ausbruch 30 Min | 10:20 260,63 $ | 258,38 $ | 265,13 $ | offen, Kurs 260,50 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.712 Aktien · 102 Handelstage · Lerntage Do 30.07.2026 bis Di 03.11.2026 · **Prüftage Mi 04.11.2026 bis Di 22.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 32 | 47 % | +0,33 % | 10,70 € | -53,30 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 32 | 47 % | +0,09 % | 2,79 € | -61,21 € | möglich | **ja** |
| 3 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.532 | 48 % | +0,22 % | 343,92 € | -2.720,08 € | unwahrscheinlich | nein |
| 4 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.698 | 48 % | +0,22 % | 373,31 € | -3.022,69 € | unwahrscheinlich | nein |
| 5 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.698 | 54 % | +0,14 % | 231,10 € | -3.164,90 € | möglich | nein |
| 6 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.698 | 42 % | +0,13 % | 220,05 € | -3.175,95 € | unwahrscheinlich | nein |
| 7 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 1R | 1.698 | 52 % | +0,04 % | 65,02 € | -3.330,97 € | möglich | nein |
| 8 | Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 2.002 | 45 % | -0,03 % | -49,74 € | -4.053,74 € | möglich | nein |
| 9 | Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 1,5R | 2.002 | 45 % | -0,03 % | -62,76 € | -4.066,76 € | möglich | nein |
| 10 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 167 | 48 % | -0,04 % | -5,98 € | -339,98 € | möglich | nein |
| 11 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 167 | 48 % | -0,04 % | -6,54 € | -340,54 € | möglich | nein |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 262 | 48 % | -0,05 % | -13,64 € | -537,64 € | möglich | nein |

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
