# Trader-Übersicht

Stand: Mi 09.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mi 09.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 310 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48239712754)) |
| ORB-Scan | Di 08.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 68 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48031850250)) |
| Labor live | Mi 09.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 1.700 Trades, 1.591 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/48239712754)) |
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

## ORB-Scan – 2026-12-08 10:10 ET

Quelle: Treffer des Morgen-Scans · 213 nutzbare Charts · **68 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABNB | 186,57 $ | 183,57 $ – 186,21 $ | +0,19 % |
| 9:50 AM | ALH | 26,09 $ | 25,50 $ – 26,00 $ | +0,35 % |
| 9:50 AM | APPS | 7,45 $ | 7,21 $ – 7,36 $ | +1,18 % |
| 9:50 AM | ATEN | 38,51 $ | 36,35 $ – 38,12 $ | +1,04 % |
| 9:50 AM | AXON | 394,50 $ | 382,58 $ – 390,85 $ | +0,93 % |
| 9:50 AM | BAH | 109,92 $ | 107,00 $ – 108,82 $ | +1,01 % |
| 9:50 AM | BR | 193,33 $ | 188,32 $ – 192,56 $ | +0,40 % |
| 9:50 AM | CRM | 185,33 $ | 181,03 $ – 185,10 $ | +0,12 % |
| 9:50 AM | CRTO | 23,20 $ | 22,30 $ – 23,00 $ | +0,89 % |
| 9:50 AM | CSCO | 115,11 $ | 111,70 $ – 114,34 $ | +0,67 % |
| 9:50 AM | DBX | 39,14 $ | 37,87 $ – 38,94 $ | +0,52 % |
| 9:50 AM | GDYN | 14,96 $ | 14,79 $ – 14,91 $ | +0,34 % |
| 9:50 AM | GTN | 7,01 $ | 6,93 $ – 7,00 $ | +0,21 % |
| 9:50 AM | LBTYA | 11,10 $ | 10,84 $ – 11,06 $ | +0,32 % |
| 9:50 AM | LBTYK | 10,99 $ | 10,66 $ – 10,98 $ | +0,18 % |
| 9:50 AM | LIFE | 38,12 $ | 36,13 $ – 37,95 $ | +0,43 % |
| 9:50 AM | MSFT | 474,02 $ | 460,69 $ – 473,16 $ | +0,18 % |
| 9:50 AM | NOMD | 12,40 $ | 12,25 $ – 12,33 $ | +0,57 % |
| 9:50 AM | NOW | 86,18 $ | 83,39 $ – 85,88 $ | +0,35 % |
| 9:50 AM | NTNX | 48,00 $ | 46,21 $ – 47,76 $ | +0,50 % |
| 9:50 AM | PAGS | 7,94 $ | 7,83 $ – 7,93 $ | +0,13 % |
| 9:50 AM | PD | 17,40 $ | 16,65 $ – 17,27 $ | +0,73 % |
| 9:50 AM | RBLX | 66,81 $ | 64,31 $ – 66,52 $ | +0,44 % |
| 9:50 AM | RSKD | 10,70 $ | 10,32 $ – 10,67 $ | +0,28 % |
| 9:50 AM | S | 33,66 $ | 32,16 $ – 33,37 $ | +0,87 % |
| 9:50 AM | SHOO | 33,88 $ | 33,30 $ – 33,76 $ | +0,37 % |
| 9:50 AM | SMWB | 8,45 $ | 8,05 $ – 8,30 $ | +1,81 % |
| 9:50 AM | SOLV | 88,40 $ | 87,72 $ – 88,32 $ | +0,09 % |
| 9:50 AM | TEAM | 141,59 $ | 133,52 $ – 140,24 $ | +0,96 % |
| 9:50 AM | TKO | 212,40 $ | 209,24 $ – 211,71 $ | +0,33 % |

… und 38 weitere in [orb.json](orb.json).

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

## Labor live – Mi 09.12.2026, Stand 10:00 Uhr ET

433 Aktien beobachtet · 1.700 Spielgeld-Trades aller Varianten · 1.591 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 3,01 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 3,01 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 3 | 3,80 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 2× normal | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 10 % ATR · Ziel 2R | 15 | 3 | -0,18 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| ATEN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 37,76 $ | 37,53 $ | 38,22 $ | Stopp 9:45 Uhr | -0,65 € |
| CHWY | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 25,45 $ | 24,40 $ | 27,55 $ | offen, Kurs 26,23 $ | 3,01 € |
| CHWY | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 25,45 $ | 24,40 $ | 28,59 $ | offen, Kurs 26,23 $ | 3,01 € |
| CHWY | News-Sprung: Lücke ≥ 4 % | 9:40 25,45 $ | 24,40 $ | 27,55 $ | offen, Kurs 26,23 $ | 3,01 € |
| CHWY | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 25,35 $ | 25,27 $ | 25,51 $ | Ziel 9:45 Uhr | 0,57 € |
| GME | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 25,24 $ | 25,15 $ | 25,44 $ | Ziel 9:45 Uhr | 0,72 € |
| GRND | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 15,56 $ | 15,48 $ | 15,71 $ | Ziel 9:45 Uhr | 1,51 € |
| MOD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 253,35 $ | 251,82 $ | 256,40 $ | offen, Kurs 252,25 $ | -0,48 € |
| NDAQ | News-Sprung: Lücke ≥ 4 % | 9:40 116,73 $ | 116,02 $ | 118,14 $ | offen, Kurs 117,63 $ | 0,72 € |
| NDAQ | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 116,65 $ | 116,40 $ | 117,15 $ | Stopp 9:45 Uhr | -0,27 € |
| OC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 133,07 $ | 132,56 $ | 134,08 $ | Stopp 9:45 Uhr | -0,43 € |
| U | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 53,73 $ | 53,43 $ | 54,31 $ | Stopp 9:45 Uhr | -0,60 € |
| ARXS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 56,33 $ | 56,06 $ | 56,86 $ | Stopp 9:50 Uhr | -0,53 € |
| AXP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 315,16 $ | 314,44 $ | 316,59 $ | Stopp 9:50 Uhr | -0,28 € |
| IVZ | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 28,99 $ | 28,88 $ | 29,22 $ | Stopp 9:50 Uhr | -0,44 € |
| AVAV | News-Sprung: Lücke ≥ 4 % | 9:50 132,72 $ | 121,05 $ | 156,05 $ | offen, Kurs 132,87 $ | 0,07 € |
| AVAV | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 132,70 $ | 132,00 $ | 134,09 $ | Stopp 9:55 Uhr | -0,58 € |
| CMG | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 39,64 $ | 39,53 $ | 39,86 $ | Ziel 9:55 Uhr | 0,50 € |
| MSTR | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 69,35 $ | 68,57 $ | 70,90 $ | offen, Kurs 70,04 $ | 0,95 € |
| LYFT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 15,44 $ | 15,34 $ | 15,62 $ | offen, Kurs 15,42 $ | -0,17 € |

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
