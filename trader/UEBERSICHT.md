# Trader-Übersicht

Stand: Mi 02.12. 10:12 Uhr ET (16:12 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mi 02.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 391 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46804345090)) |
| ORB-Scan | Mi 02.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 243 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46873515980)) |
| Labor live | Mi 02.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 3.169 Trades, 2.906 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/46873515980)) |
| Labor | Di 01.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 15 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/46648506578)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Di 01.12.2026

5.922 Aktien in der Liste · 5.922 Charts geladen · 1.559 liquide (ab 5 $ und 1.000.000 Aktien) · 1.553 gescannt · **391 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 162 | TSLA, GOOGL, META, BE, GOOG, INTC, PLTR, SN |
| `bull_flag` | 11 | INSM, VIK, BILL, LQDA, CBRL, MBGL, TU, ENR |
| `reclaim_ma20` | 187 | MU, AVGO, MRVL, TSM, DELL, LITE, SKHY, GEV |
| `oversold` | 30 | SNDK, WSM, CTVA, NTNX, HALO, ACIW, CAI, HWC |
| `oversold_bounce` | 24 | MSTR, INTU, CRCL, CTVA, NTNX, BHF, AMBA, HWC |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| MU | 731,58 $ | 48,1 | `reclaim_ma20` |
| TSLA | 424,46 $ | 62,6 | `breakout_20d` |
| SNDK | 94,39 $ | 29,5 | `oversold` |
| GOOGL | 299,98 $ | 53,7 | `breakout_20d` |
| META | 647,97 $ | 55,0 | `breakout_20d` |
| BE | 227,22 $ | 59,1 | `breakout_20d` |
| GOOG | 296,60 $ | 53,5 | `breakout_20d` |
| AVGO | 341,86 $ | 53,7 | `reclaim_ma20` |
| MRVL | 153,67 $ | 45,4 | `reclaim_ma20` |
| INTC | 62,54 $ | 46,7 | `breakout_20d` |
| TSM | 378,32 $ | 49,2 | `reclaim_ma20` |
| PLTR | 180,55 $ | 56,8 | `breakout_20d` |
| SN | 240,42 $ | 66,5 | `breakout_20d` |
| CBRS | 116,77 $ | 55,7 | `breakout_20d` |
| DELL | 353,01 $ | 48,0 | `reclaim_ma20` |
| LITE | 580,35 $ | 46,0 | `reclaim_ma20` |
| SKHY | 133,98 $ | 51,1 | `reclaim_ma20` |
| GEV | 802,72 $ | 50,1 | `reclaim_ma20` |
| COHR | 265,86 $ | 60,3 | `breakout_20d` |
| CRWV | 51,03 $ | 48,7 | `reclaim_ma20` |

Alle 391 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-02 10:10 ET

Quelle: Treffer des Morgen-Scans · 363 nutzbare Charts · **243 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABCL | 11,96 $ | 11,50 $ – 11,89 $ | +0,59 % |
| 9:50 AM | AEP | 129,26 $ | 128,20 $ – 128,86 $ | +0,31 % |
| 9:50 AM | AESI | 6,24 $ | 5,82 $ – 6,19 $ | +0,73 % |
| 9:50 AM | AEVA | 10,80 $ | 10,30 $ – 10,72 $ | +0,74 % |
| 9:50 AM | AFRM | 66,69 $ | 64,72 $ – 65,84 $ | +1,30 % |
| 9:50 AM | AGEN | 7,51 $ | 7,07 $ – 7,42 $ | +1,15 % |
| 9:50 AM | ALGM | 31,28 $ | 30,70 $ – 31,22 $ | +0,19 % |
| 9:50 AM | ALH | 26,23 $ | 25,90 $ – 26,11 $ | +0,44 % |
| 9:50 AM | ALMR | 31,75 $ | 30,20 $ – 31,50 $ | +0,78 % |
| 9:50 AM | APG | 47,41 $ | 46,81 $ – 47,38 $ | +0,07 % |
| 9:50 AM | APLD | 15,31 $ | 14,82 $ – 15,18 $ | +0,86 % |
| 9:50 AM | ASX | 34,40 $ | 33,85 $ – 34,39 $ | +0,03 % |
| 9:50 AM | ATI | 195,45 $ | 193,65 $ – 195,00 $ | +0,23 % |
| 9:50 AM | AVT | 79,70 $ | 78,76 $ – 79,59 $ | +0,14 % |
| 9:50 AM | AXTA | 37,76 $ | 37,54 $ – 37,74 $ | +0,04 % |
| 9:50 AM | AYA | 23,10 $ | 22,47 $ – 23,05 $ | +0,22 % |
| 9:50 AM | BAM | 55,11 $ | 54,50 $ – 55,09 $ | +0,04 % |
| 9:50 AM | BE | 222,97 $ | 214,55 $ – 221,63 $ | +0,60 % |
| 9:50 AM | BEKE | 18,84 $ | 18,65 $ – 18,78 $ | +0,32 % |
| 9:50 AM | BFLY | 6,38 $ | 6,12 $ – 6,30 $ | +1,19 % |
| 9:50 AM | BLZE | 8,43 $ | 8,06 $ – 8,30 $ | +1,51 % |
| 9:50 AM | BNTX | 95,64 $ | 94,26 $ – 95,37 $ | +0,29 % |
| 9:50 AM | BNY | 152,54 $ | 150,99 $ – 152,29 $ | +0,16 % |
| 9:50 AM | BRCB | 12,37 $ | 11,95 $ – 12,05 $ | +2,66 % |
| 9:50 AM | BWA | 52,51 $ | 51,49 $ – 52,19 $ | +0,60 % |
| 9:50 AM | BWXT | 124,95 $ | 123,00 $ – 124,14 $ | +0,65 % |
| 9:50 AM | CAI | 18,44 $ | 17,65 $ – 18,24 $ | +1,12 % |
| 9:50 AM | CAVA | 59,38 $ | 57,22 $ – 58,63 $ | +1,28 % |
| 9:50 AM | CBRS | 120,12 $ | 113,23 $ – 118,37 $ | +1,48 % |
| 9:50 AM | CCL | 29,57 $ | 28,94 $ – 29,52 $ | +0,15 % |

… und 213 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **AVGO +5,41 %** · **BE +18,09 %** · GOOG +1,65 % · GOOGL +1,63 % · **INTC +5,64 %** · META +2,29 % · **MRVL +6,03 %** · **MU +5,96 %** · **SNDK +4,50 %** · TSLA +2,59 %

- 02.12. 07:26 Uhr ET · **GOOG** · [Ranking the "Magnificent Seven" From Most to Least Attractive, Based on Future Cash Flow](https://www.fool.com/investing/2026/12/02/ranking-the-magnificent-seven-from-most-to-least-attractive-based-on-future-cash-flow/?.tsrc=rss)
- 02.12. 07:17 Uhr ET · **META** · [If You Invest $1,000 in Meta Today, Here’s What It Could Be Worth by 2029](https://247wallst.com/investing/2026/12/02/if-you-invest-1000-in-meta-today-heres-what-it-could-be-worth-by-2029/?.tsrc=rss)
- 02.12. 07:17 Uhr ET · **GOOG** · [Zoom Just Declared Its First-Ever Dividend and Joins 3 Other Tech Dividend Newcomers](https://247wallst.com/investing/2026/12/02/zoom-just-declared-its-first-ever-dividend-and-joins-3-other-tech-dividend-newcomers/?.tsrc=rss) · capital
- 02.12. 07:15 Uhr ET · **AVGO** · [Broadcom Is Building OpenAI’s Secret Answer to Nvidia So I Can’t Stop Buying](https://247wallst.com/investing/2026/12/02/broadcom-is-building-openais-secret-answer-to-nvidia-so-i-cant-stop-buying/?.tsrc=rss)
- 02.12. 07:15 Uhr ET · **GOOG** · [This Tech Company Is Quietly Growing Its AI Business. And No, It’s Not Alphabet or Amazon.](https://www.fool.com/investing/2026/12/02/this-tech-company-is-quietly-growing-its-ai-business-and-no-it-s-not-alphabet-or-amazon/?.tsrc=rss)
- 02.12. 07:15 Uhr ET · **TSLA** · [Musk Says Joining Tesla and SpaceX Is “A Good Idea”—The Hidden Clue Is What Comes First](https://247wallst.com/investing/2026/12/02/musk-says-joining-tesla-and-spacex-is-a-good-idea-the-hidden-clue-is-what-comes-first/?.tsrc=rss) · deal
- 02.12. 07:13 Uhr ET · **MRVL** · [Marvell Stock Slides Despite Forecasting Data Center Sales to Double](https://finance.yahoo.com/markets/stocks/articles/marvell-stock-slides-despite-forecasting-121303366.html?.tsrc=rss)
- 02.12. 07:10 Uhr ET · **MRVL** · [Lumentum (LITE) Stock Gets Fair Value Trim As Marvell Deal Splits Analyst Views](https://finance.yahoo.com/markets/stocks/articles/lumentum-lite-stock-gets-fair-121023532.html?.tsrc=rss) · analyst, deal
- 02.12. 07:09 Uhr ET · **BE** · [Dow Jones Futures Rise, Techs Fall As Lawmakers Rip Nvidia CEO Jensen Huang; Warren Buffett Dies At 96](https://finance.yahoo.com/m/df13f027-81bb-32fa-b436-f6b13b69925c/dow-jones-futures-rise%2C-techs.html?.tsrc=rss) · earnings, people, macro
- 02.12. 07:06 Uhr ET · **MRVL** · [Astera Labs Soars 18% in a Week. Is Amazon Selling Trainium to Outsiders Really That Good?](https://www.tikr.com/blog/astera-labs-soars-18-in-a-week-is-amazon-selling-trainium-to-outsiders-really-that-good?ref=yahoofinance&tlnk=yf-261202-f38mj4w6&.tsrc=rss)
- 02.12. 07:05 Uhr ET · **GOOG** · [Business Leaders Pay Tributes to Warren Buffett Following Billionaire Investor's Death](https://finance.yahoo.com/markets/stocks/articles/business-leaders-pay-tributes-warren-120540965.html?.tsrc=rss)
- 02.12. 07:05 Uhr ET · **TSLA** · [Tesla's $29,990 Cybercab Raises a Big Question: Who Will Own the Robotaxi Fleet?](https://www.fool.com/investing/2026/12/02/tesla-s-usd29-990-cybercab-raises-a-big-question-who-will-own-the-robotaxi-fleet/?.tsrc=rss)
- 02.12. 07:03 Uhr ET · **TSLA** · [Tesla says FSD V15 is 25x safer, but there's a catch](https://www.thestreet.com/automotive/tesla-says-fsd-v15-is-25x-safer-but-theres-a-catch?.tsrc=rss)
- 02.12. 07:02 Uhr ET · **MRVL** · [Marvell Stock Falls Even as Its CEO Sees “Over $22 Billion” in Fiscal 2028 Sales](https://247wallst.com/investing/2026/12/02/marvell-stock-falls-even-as-its-ceo-sees-over-22-billion-in-fiscal-2028-sales/?.tsrc=rss) · deal, people
- 02.12. 07:00 Uhr ET · **GOOG** · [How Google went from an AI slump to number two](https://finance.yahoo.com/video/google-went-ai-slump-number-120000112.html?.tsrc=rss)
- 02.12. 06:55 Uhr ET · **TSLA** · [YieldMax® ETFs Announces Weekly Distributions for Group 2 ETFs](https://finance.yahoo.com/news/yieldmax-etfs-announces-weekly-distributions-115500889.html?.tsrc=rss)
- 02.12. 06:50 Uhr ET · **GOOG** · [Cathie Wood Just Bought $6.1 Million of This Tumbling Crypto Stock](https://finance.yahoo.com/markets/stocks/articles/cathie-wood-just-bought-6-115010767.html?.tsrc=rss)
- 02.12. 06:50 Uhr ET · **TSLA** · [How Much Could SpaceX Pay for Tesla Stock in a Merger?](https://finance.yahoo.com/m/6701be20-74f1-3a0f-a4b4-96abe43748cd/how-much-could-spacex-pay-for.html?.tsrc=rss) · deal
- 02.12. 06:47 Uhr ET · **MRVL** · [Marvell Shares Fall 7% as Lumentum Acquisition Concerns Overshadow Record Revenue and Improved Outlook](https://investorshub.advfn.com/market-news/article/41085/marvell-shares-fall-7-as-lumentum-acquisition-concerns-overshadow-record-revenue-and-improved-outlook?.tsrc=rss) · earnings, deal
- 02.12. 06:37 Uhr ET · **BE** · [SpaceX's $24 Billion AI Supercomputer Plan Sends Space Stocks Higher](https://finance.yahoo.com/markets/stocks/articles/spacexs-24-billion-ai-supercomputer-113759613.html?.tsrc=rss)
- 02.12. 06:37 Uhr ET · **AVGO** · [AI Chips Today - AI-Driven Market Boom Expected in Data Center Growth](https://finance.yahoo.com/technology/ai/articles/ai-chips-today-ai-driven-113727590.html?.tsrc=rss)
- 02.12. 06:36 Uhr ET · **AVGO** · [Jim Cramer: “Anthropic Is Very Much the Key, Not Nvidia.” Its Stock Is Back Above $100](https://www.tikr.com/blog/jim-cramer-anthropic-is-very-much-the-key-not-nvidia-its-stock-is-back-above-100?ref=yahoofinance&tlnk=yf-261202-ccm293qq&.tsrc=rss)
- 02.12. 06:30 Uhr ET · **TSLA** · [Texas Is a Capitalist Paradise. What Happens Now?](https://finance.yahoo.com/m/f2cdcaab-084c-3cbe-8e01-b9689b8f2116/texas-is-a-capitalist.html?.tsrc=rss)
- 02.12. 06:24 Uhr ET · **MRVL** · [Marvell CEO delivers a massive $22 billion AI forecast](https://finance.yahoo.com/technology/ai/articles/marvell-ceo-delivers-massive-22-112424949.html?.tsrc=rss) · earnings, people
- 02.12. 06:14 Uhr ET · **AVGO** · [OpenAI Reportedly in Talks to Deploy 300 MW of Custom AI Chips at SB Energy’s Texas Data Centre](https://investorshub.advfn.com/market-news/article/41061/openai-reportedly-in-talks-to-deploy-300-mw-of-custom-ai-chips-at-sb-energys-texas-data-centre?.tsrc=rss)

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

## Labor live – Mi 02.12.2026, Stand 10:12 Uhr ET

425 Aktien beobachtet · 3.169 Spielgeld-Trades aller Varianten · 2.906 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 2 | 4,62 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 3 | 2 | 4,62 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 3 | 2 | 4,62 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 4× normal | 3 | 3 | -0,05 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 3 | 3 | -0,05 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 13 | 13 | -1,87 € |
| Stocks in Play (Studie): Top 10 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 8 | 3 | 1,50 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -0,99 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| NTAP | Stocks in Play (Studie): Top 10 nach Startvolumen | 9:50 172,75 $ | 170,54 $ | 177,19 $ | offen, Kurs 173,83 $ | 0,57 € |
| AEG | Ausbruch 30 Min | 10:05 8,81 $ | 8,72 $ | 9,00 $ | offen, Kurs 8,80 $ | -0,23 € |
| CLMT | Ausbruch 30 Min | 10:05 31,64 $ | 29,43 $ | 36,05 $ | offen, Kurs 31,77 $ | 0,37 € |
| DD | Opening-Range-Ausbruch 30 Min | 10:05 158,73 $ | 156,96 $ | 162,27 $ | offen, Kurs 158,75 $ | -0,04 € |
| DD | Ausbruch 30 Min | 10:05 158,73 $ | 156,96 $ | 162,27 $ | offen, Kurs 158,75 $ | -0,04 € |
| DD | Ausbruch 30 Min | 10:05 158,73 $ | 156,96 $ | 162,27 $ | offen, Kurs 158,75 $ | -0,04 € |
| EL | Ausbruch 30 Min | 10:05 118,29 $ | 116,06 $ | 122,74 $ | offen, Kurs 117,69 $ | -0,55 € |
| FCEL | Ausbruch 30 Min | 10:05 10,62 $ | 9,81 $ | 12,23 $ | offen, Kurs 10,67 $ | 0,47 € |
| HONA | Ausbruch 30 Min | 10:05 175,38 $ | 170,70 $ | 184,73 $ | offen, Kurs 174,66 $ | -0,46 € |
| IRWD | Opening-Range-Ausbruch 30 Min | 10:05 6,18 $ | 5,60 $ | 7,35 $ | offen, Kurs 6,26 $ | 1,19 € |
| IRWD | Ausbruch 30 Min | 10:05 6,18 $ | 5,60 $ | 7,35 $ | offen, Kurs 6,26 $ | 1,19 € |
| IRWD | Ausbruch 30 Min | 10:05 6,18 $ | 5,60 $ | 7,35 $ | offen, Kurs 6,26 $ | 1,19 € |
| LNG | Ausbruch 30 Min | 10:05 328,97 $ | 321,95 $ | 343,01 $ | offen, Kurs 328,37 $ | -0,23 € |
| MWH | Ausbruch 30 Min | 10:05 30,37 $ | 27,85 $ | 35,42 $ | offen, Kurs 30,38 $ | -0,03 € |
| NOC | Ausbruch 30 Min | 10:05 565,84 $ | 557,96 $ | 581,61 $ | offen, Kurs 565,70 $ | -0,07 € |
| OKTA | Opening-Range-Ausbruch 30 Min | 10:05 210,76 $ | 190,00 $ | 252,28 $ | offen, Kurs 208,33 $ | -1,20 € |
| OKTA | Ausbruch 30 Min | 10:05 210,76 $ | 190,00 $ | 252,28 $ | offen, Kurs 208,33 $ | -1,20 € |
| OKTA | Ausbruch 30 Min | 10:05 210,76 $ | 190,00 $ | 252,28 $ | offen, Kurs 208,33 $ | -1,20 € |
| ROIV | Ausbruch 30 Min | 10:05 46,19 $ | 45,18 $ | 48,22 $ | offen, Kurs 46,15 $ | -0,14 € |
| SN | Ausbruch 30 Min | 10:05 250,02 $ | 239,01 $ | 272,05 $ | offen, Kurs 247,78 $ | -0,95 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.270 Aktien · 87 Handelstage · Lerntage Do 30.07.2026 bis Di 20.10.2026 · **Prüftage Mi 21.10.2026 bis Di 01.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 114 | 55 % | +0,59 % | 67,20 € | -160,80 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 114 | 54 % | +0,56 % | 63,79 € | -164,21 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 114 | 55 % | +0,44 % | 50,19 € | -177,81 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 182 | 51 % | +0,28 % | 50,09 € | -313,91 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 182 | 50 % | +0,27 % | 48,70 € | -315,30 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 182 | 51 % | +0,19 % | 34,11 € | -329,89 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 331 | 49 % | +0,06 % | 18,29 € | -643,71 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 2× · Ziel 2R | 185 | 49 % | +0,04 % | 7,37 € | -362,63 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 363 | 48 % | +0,04 % | 14,23 € | -711,77 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 363 | 49 % | +0,04 % | 13,20 € | -712,80 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 363 | 49 % | +0,04 % | 13,20 € | -712,80 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 2× · Ziel 3R | 185 | 48 % | +0,03 % | 5,90 € | -364,10 € | möglich | **ja** |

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
