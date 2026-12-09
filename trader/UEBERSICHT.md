# Trader-Übersicht

Stand: Mi 09.12. 12:01 Uhr ET (18:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mi 09.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 310 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48239712754)) |
| ORB-Scan | Mi 09.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 136 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48239712754)) |
| Labor live | Mi 09.12. 12:00 Uhr ET (18:00 Uhr MEZ) | OK – 3.287 Trades, 2.246 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/48283587123)) |
| Labor | Di 08.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 17 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/48084392638)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Di 08.12.2026

5.913 Aktien in der Liste · 5.913 Charts geladen · 1.379 liquide (ab 5 $ und 1.000.000 Aktien) · 1.378 gescannt · **310 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 133 | META, APP, PANW, CSCO, PLTR, IBM, V, FTNT |
| `bull_flag` | 37 | PLTR, DIS, MRNA, TTWO, INSM, ATI, ROIV, GH |
| `reclaim_ma20` | 81 | AAPL, AMZN, APP, SNOW, SKHY, XOM, KO, ABBV |
| `oversold` | 55 | MSTR, COF, ROST, BMNR, HBAN, WSM, CTVA, FHN |
| `oversold_bounce` | 34 | NOW, CRM, CRCL, TEAM, FIVE, BNS, UMBF, BKV |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| AAPL | 354,05 $ | 55,8 | `reclaim_ma20` |
| META | 660,62 $ | 57,5 | `breakout_20d` |
| AMZN | 259,43 $ | 51,8 | `reclaim_ma20` |
| APP | 433,38 $ | 64,3 | `breakout_20d`, `reclaim_ma20` |
| PANW | 471,11 $ | 72,9 | `breakout_20d` |
| CSCO | 117,01 $ | 69,7 | `breakout_20d` |
| PLTR | 184,42 $ | 58,4 | `breakout_20d`, `bull_flag` |
| IBM | 286,19 $ | 73,0 | `breakout_20d` |
| MSTR | 64,40 $ | 25,6 | `oversold` |
| V | 437,47 $ | 64,5 | `breakout_20d` |
| FTNT | 184,56 $ | 70,7 | `breakout_20d` |
| SNOW | 298,28 $ | 52,8 | `reclaim_ma20` |
| SKHY | 127,75 $ | 47,6 | `reclaim_ma20` |
| DIS | 133,07 $ | 74,9 | `breakout_20d`, `bull_flag` |
| XOM | 162,74 $ | 45,7 | `reclaim_ma20` |
| KO | 97,05 $ | 56,4 | `reclaim_ma20` |
| ABBV | 290,91 $ | 53,5 | `reclaim_ma20` |
| CMCSA | 27,31 $ | 69,0 | `breakout_20d` |
| SCHW | 94,17 $ | 55,0 | `breakout_20d`, `reclaim_ma20` |
| DDOG | 188,88 $ | 49,4 | `reclaim_ma20` |

Alle 310 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-09 10:10 ET

Quelle: Treffer des Morgen-Scans · 286 nutzbare Charts · **136 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABBV | 291,30 $ | 287,27 $ – 290,94 $ | +0,12 % |
| 9:50 AM | ACM | 85,79 $ | 83,83 $ – 85,43 $ | +0,42 % |
| 9:50 AM | ADPT | 32,08 $ | 31,30 $ – 31,86 $ | +0,66 % |
| 9:50 AM | APLE | 20,47 $ | 20,16 $ – 20,46 $ | +0,02 % |
| 9:50 AM | ARLO | 14,27 $ | 14,02 $ – 14,26 $ | +0,11 % |
| 9:50 AM | ASST | 11,13 $ | 10,53 $ – 11,07 $ | +0,57 % |
| 9:50 AM | AUB | 35,07 $ | 34,65 $ – 35,06 $ | +0,03 % |
| 9:50 AM | AVAV | 132,65 $ | 121,05 $ – 132,63 $ | +0,02 % |
| 9:50 AM | BAH | 110,20 $ | 108,79 $ – 110,18 $ | +0,02 % |
| 9:50 AM | BBIO | 89,75 $ | 88,36 $ – 89,02 $ | +0,82 % |
| 9:50 AM | BILI | 12,54 $ | 12,39 $ – 12,52 $ | +0,12 % |
| 9:50 AM | BKD | 9,80 $ | 9,56 $ – 9,75 $ | +0,51 % |
| 9:50 AM | BLBD | 41,19 $ | 40,25 $ – 41,00 $ | +0,47 % |
| 9:50 AM | BMNR | 12,45 $ | 12,08 $ – 12,36 $ | +0,73 % |
| 9:50 AM | BMRN | 66,24 $ | 64,30 $ – 65,89 $ | +0,54 % |
| 9:50 AM | BR | 196,45 $ | 194,13 $ – 196,00 $ | +0,23 % |
| 9:50 AM | CAI | 18,74 $ | 17,92 $ – 18,51 $ | +1,24 % |
| 9:50 AM | CBOE | 390,78 $ | 384,00 $ – 389,88 $ | +0,23 % |
| 9:50 AM | CCEP | 122,83 $ | 121,87 $ – 122,63 $ | +0,16 % |
| 9:50 AM | CCL | 29,26 $ | 28,77 $ – 29,19 $ | +0,26 % |
| 9:50 AM | CDW | 185,24 $ | 182,43 $ – 185,19 $ | +0,03 % |
| 9:50 AM | CHTR | 179,50 $ | 173,40 $ – 179,21 $ | +0,16 % |
| 9:50 AM | CL | 99,33 $ | 98,37 $ – 99,19 $ | +0,14 % |
| 9:50 AM | COR | 363,91 $ | 358,23 $ – 362,81 $ | +0,30 % |
| 9:50 AM | CZR | 29,56 $ | 29,50 $ – 29,55 $ | +0,03 % |
| 9:50 AM | DRS | 36,83 $ | 36,02 $ – 36,79 $ | +0,11 % |
| 9:50 AM | ECHO | 95,24 $ | 93,80 $ – 95,18 $ | +0,06 % |
| 9:50 AM | ELAN | 28,49 $ | 28,06 $ – 28,48 $ | +0,04 % |
| 9:50 AM | EMBJ | 20,24 $ | 19,77 $ – 20,12 $ | +0,60 % |
| 9:50 AM | ETOR | 19,08 $ | 18,50 $ – 19,07 $ | +0,05 % |

… und 106 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AAPL +1,31 % · AMZN +1,63 % · **APP +11,40 %** · **CSCO +5,76 %** · **IBM +6,76 %** · META +1,54 % · MSTR -1,03 % · **PANW +3,51 %** · **PLTR +3,86 %** · V +0,90 %

- 09.12. 07:24 Uhr ET · **PLTR** · [Dow Jones Futures Fall; Trump Makes This Demand With Fed Rate Hike Ahead](https://finance.yahoo.com/m/07fba4a0-6912-3eae-ac22-c1448333b503/dow-jones-futures-fall%3B-trump.html?.tsrc=rss) · macro
- 09.12. 07:22 Uhr ET · **META** · [The Billionaire Behind the Avis Windfall: Karthik Sarma’s Top 5 Stocks](https://finance.yahoo.com/markets/stocks/articles/billionaire-behind-avis-windfall-karthik-122256649.html?.tsrc=rss)
- 09.12. 07:15 Uhr ET · **AMZN** · [Synopsys Shed 10% in 2026: 50%+ Gains Lie Ahead According to This Analyst](https://247wallst.com/investing/2026/12/09/synopsys-shed-10-in-2026-50-gains-lie-ahead-according-to-this-analyst/?.tsrc=rss)
- 09.12. 07:06 Uhr ET · **PANW** · [Is PANW Stock Paying You Enough For The Swings?](https://www.trefis.com/stock/panw/articles/632407/is-panw-stock-paying-you-enough-for-the-swings/2026-12-09?.tsrc=rss)
- 09.12. 07:04 Uhr ET · **AAPL** · [How Much Upside Is Left In Apple Stock Now?](https://www.trefis.com/stock/aapl/articles/632402/how-much-upside-is-left-in-apple-stock-now/2026-12-09?.tsrc=rss)
- 09.12. 07:02 Uhr ET · **AAPL** · [The SEC Wants to Let Your Stockbroker Hold Actual Bitcoin](https://thewolfden.substack.com/p/the-sec-wants-to-let-your-stockbroker?.tsrc=rss)
- 09.12. 07:00 Uhr ET · **AAPL** · [Railtown AI Announces the Agent Continuity Kit(TM) to Enable Cross-Device and Distributed AI Agent Execution Across Apple's Ecosystem](https://finance.yahoo.com/technology/ai/articles/railtown-ai-announces-agent-continuity-120000895.html?.tsrc=rss)
- 09.12. 07:00 Uhr ET · **AMZN** · [Jeff Bezos, in 2018, predicted Amazon will eventually 'go bankrupt' — and he gave a date](https://finance.yahoo.com/markets/stocks/articles/jeff-bezos-2018-predicted-amazon-120000126.html?.tsrc=rss) · risk
- 09.12. 07:00 Uhr ET · **AMZN** · [AI found one answer to eight of math's hardest problems](https://finance.yahoo.com/video/ai-found-one-answer-eight-120000324.html?.tsrc=rss) · earnings
- 09.12. 06:55 Uhr ET · **AAPL** · [YieldMax® ETFs Announces Weekly Distributions for Group 2 ETFs](https://finance.yahoo.com/news/yieldmax-etfs-announces-weekly-distributions-115500610.html?.tsrc=rss)
- 09.12. 06:47 Uhr ET · **AAPL** · [Apple's Next Big AI Device Could Have a Robotic Arm by 2027](https://finance.yahoo.com/technology/ai/articles/apples-next-big-ai-device-114759610.html?.tsrc=rss)
- 09.12. 06:34 Uhr ET · **AMZN** · [Meta Up 6%, Chipmakers Down 4%. AI Spending Slowing?](https://www.trefis.com/stock/meta/articles/632283/meta-up-6-chipmakers-down-4-ai-spending-slowing/2026-12-09?.tsrc=rss) · macro
- 09.12. 06:32 Uhr ET · **IBM** · [How Far Could IBM Stock Fall Next Year?](https://www.trefis.com/stock/ibm/articles/632425/how-far-could-ibm-stock-fall-next-year/2026-12-09?.tsrc=rss) · earnings
- 09.12. 06:20 Uhr ET · **META** · [Axios Co-Founder: “97% of the Country Right Now Doesn’t Pay a Penny for AI.” That’s Microsoft’s Real Problem](https://www.tikr.com/blog/axios-co-founder-97-of-the-country-right-now-doesnt-pay-a-penny-for-ai-thats-microsofts-real-problem?ref=yahoofinance&tlnk=yf-261209-jrmv9prc&.tsrc=rss)
- 09.12. 06:15 Uhr ET · **AMZN** · [Is Oracle Stock Worth More Than Its Rivals?](https://www.trefis.com/stock/orcl/articles/632330/is-oracle-stock-worth-more-than-its-rivals/2026-12-09?.tsrc=rss) · earnings
- 09.12. 06:11 Uhr ET · **APP** · [Should AppLovin Stock's Jump Change Your View?](https://www.trefis.com/stock/app/articles/632377/should-applovin-stock-s-jump-change-your-view/2026-12-09?.tsrc=rss) · earnings
- 09.12. 06:10 Uhr ET · **AMZN** · [Why 1 Wall Street Analyst Sees Amazon as a Top Stock Pick With Over 40% Upside](https://www.fool.com/investing/2026/12/09/why-wall-street-analyst-amazon-top-stock-pick-over-40-upside/?.tsrc=rss) · analyst
- 09.12. 06:07 Uhr ET · **AMZN** · [What Could Lift Vistra Stock Now?](https://www.trefis.com/stock/vst/articles/632183/what-could-lift-vistra-stock-now/2026-12-08?.tsrc=rss)
- 09.12. 06:03 Uhr ET · **AMZN** · [Meet Hercules, Proteus and Robin, the robots powering Amazon's holiday rush](https://www.tennessean.com/story/money/tech/2026/12/09/amazon-middle-tennessee-robots-holiday-shopping/93036813007/?.tsrc=rss)
- 09.12. 06:00 Uhr ET · **AMZN** · [Big Tech AI spending on track to top $1 trillion, rivaling dot-com telecom boom: Chart of the Day](https://finance.yahoo.com/markets/article/big-tech-ai-spending-on-track-to-top-1-trillion-rivaling-dot-com-telecom-boom-chart-of-the-day-110000293.html?.tsrc=rss)
- 09.12. 05:38 Uhr ET · **AMZN** · [Synopsys Reports Strong Demand for Its AI Chip Design Tools](https://finance.yahoo.com/m/c7b02441-fb7c-33ff-9ab9-b32d885760c8/synopsys-reports-strong.html?.tsrc=rss)
- 09.12. 05:30 Uhr ET · **META** · [Update: Meta Platforms Loses EU Court Challenge to Ban on Behavioral Advertising](https://finance.yahoo.com/media-advertising/articles/meta-platforms-loses-eu-court-103012372.html?.tsrc=rss) · legal
- 09.12. 05:28 Uhr ET · **AMZN** · [Companies laying off staff this year include Spotify, Meta, and Amazon — see the list](https://www.businessinsider.com/recent-company-layoffs-laying-off-workers-2026?.tsrc=rss)
- 09.12. 05:26 Uhr ET · **META** · [President Donald Trump's Investment Team Is Piling Into 2 of Wall Street's Hottest Stock-Split Stocks](https://www.fool.com/investing/2026/12/09/president-donald-trump-investment-team-is-piling-into-2-wall-street-hottest-stock-split-stocks/?.tsrc=rss)
- 09.12. 05:15 Uhr ET · **AAPL** · [Ranking the "Magnificent Seven" for 2027: Here's My No. 1 Pick (Hint: It's Not Nvidia)](https://www.fool.com/investing/2026/12/09/ranking-magnificent-seven-2027-no-1-pick-hint-not-nvidia-alphabet/?.tsrc=rss)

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

## Labor live – Mi 09.12.2026, Stand 12:00 Uhr ET

433 Aktien beobachtet · 3.287 Spielgeld-Trades aller Varianten · 2.246 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 4,20 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 4,20 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 2 | 6,92 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 19 | 18 | -9,62 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 2 | 2 | 1,69 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 16 | 15 | -18,01 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 2× normal | 8 | 8 | -6,02 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 10 % ATR · Ziel 2R | 15 | 0 | 0,27 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| TGTX | Erholung: Lücke nach unten ≥ 3 % | 10:15 69,13 $ | 67,00 $ | 73,39 $ | offen, Kurs 68,76 $ | -0,58 € |
| CMG | Opening-Range-Ausbruch 30 Min | 10:20 40,08 $ | 38,76 $ | 42,72 $ | offen, Kurs 40,43 $ | 0,82 € |
| CMG | Ausbruch 30 Min | 10:20 40,08 $ | 38,76 $ | 42,72 $ | offen, Kurs 40,43 $ | 0,82 € |
| HSIC | Erholung: Lücke nach unten ≥ 3 % | 10:25 86,64 $ | 85,62 $ | 88,69 $ | offen, Kurs 85,89 $ | -0,93 € |
| CRTO | Ausbruch 30 Min | 10:30 24,72 $ | 24,02 $ | 26,13 $ | offen, Kurs 24,48 $ | -1,03 € |
| HBAN | Erholung: Lücke nach unten ≥ 3 % | 10:30 14,24 $ | 13,97 $ | 14,79 $ | offen, Kurs 14,08 $ | -1,19 € |
| ROST | Erholung: Lücke nach unten ≥ 3 % | 10:30 194,17 $ | 192,82 $ | 196,88 $ | offen, Kurs 194,18 $ | -0,05 € |
| ST | Erholung: Lücke nach unten ≥ 3 % | 10:30 38,75 $ | 38,41 $ | 39,44 $ | offen, Kurs 38,55 $ | -0,55 € |
| WYNN | Erholung: Lücke nach unten ≥ 3 % | 10:30 85,55 $ | 83,58 $ | 89,51 $ | offen, Kurs 85,16 $ | -0,51 € |
| ATEN | Erholung: Lücke nach unten ≥ 3 % | 10:45 37,67 $ | 36,16 $ | 40,70 $ | offen, Kurs 37,69 $ | -0,02 € |
| CHWY | Opening-Range-Ausbruch 30 Min | 10:50 26,55 $ | 24,40 $ | 30,86 $ | offen, Kurs 26,53 $ | -0,14 € |
| CHWY | Ausbruch 30 Min | 10:50 26,55 $ | 24,40 $ | 30,86 $ | offen, Kurs 26,53 $ | -0,14 € |
| CHWY | Ausbruch 30 Min | 10:50 26,55 $ | 24,40 $ | 30,86 $ | offen, Kurs 26,53 $ | -0,14 € |
| GME | Opening-Range-Ausbruch 30 Min | 10:50 26,34 $ | 24,70 $ | 29,63 $ | offen, Kurs 25,43 $ | -3,52 € |
| GME | Ausbruch 30 Min | 10:50 26,34 $ | 24,70 $ | 29,63 $ | offen, Kurs 25,43 $ | -3,52 € |
| NET | Erholung: Lücke nach unten ≥ 3 % | 10:50 362,47 $ | 354,95 $ | 377,51 $ | offen, Kurs 356,98 $ | -1,56 € |
| CRWD | Erholung: Lücke nach unten ≥ 3 % | 10:55 250,55 $ | 246,00 $ | 259,65 $ | offen, Kurs 250,75 $ | 0,03 € |
| ZS | Erholung: Lücke nach unten ≥ 3 % | 10:55 278,96 $ | 274,72 $ | 287,44 $ | offen, Kurs 279,34 $ | 0,09 € |
| ESTC | Erholung: Lücke nach unten ≥ 3 % | 11:10 83,49 $ | 82,01 $ | 86,46 $ | offen, Kurs 83,20 $ | -0,40 € |
| HPQ | Erholung: Lücke nach unten ≥ 3 % | 11:40 30,40 $ | 30,04 $ | 31,12 $ | offen, Kurs 30,26 $ | -0,49 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.484 Aktien · 92 Handelstage · Lerntage Do 30.07.2026 bis Fr 23.10.2026 · **Prüftage Mo 26.10.2026 bis Di 08.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 30 | 63 % | +1,40 % | 41,97 € | -18,03 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 30 | 63 % | +1,29 % | 38,57 € | -21,43 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 155 | 54 % | +0,56 % | 86,78 € | -223,22 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 155 | 54 % | +0,50 % | 77,77 € | -232,23 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 155 | 54 % | +0,50 % | 77,21 € | -232,79 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 245 | 50 % | +0,28 % | 67,59 € | -422,41 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 245 | 49 % | +0,25 % | 61,93 € | -428,07 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 245 | 50 % | +0,24 % | 58,10 € | -431,90 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 438 | 48 % | +0,13 % | 57,17 € | -818,83 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 476 | 48 % | +0,13 % | 61,97 € | -890,02 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 476 | 48 % | +0,11 % | 51,35 € | -900,65 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 476 | 48 % | +0,11 % | 51,35 € | -900,65 € | möglich | **ja** |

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
