# Trader-Übersicht

Stand: Do 17.12. 11:31 Uhr ET (17:31 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 17.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 564 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49969597155)) |
| ORB-Scan | Do 17.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 272 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50012475435)) |
| Labor live | Do 17.12. 11:30 Uhr ET (17:30 Uhr MEZ) | OK – 5.355 Trades, 4.509 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/50012475435)) |
| Labor | Mi 16.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 9 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/49798873703)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mi 16.12.2026

5.907 Aktien in der Liste · 5.907 Charts geladen · 1.639 liquide (ab 5 $ und 1.000.000 Aktien) · 1.635 gescannt · **564 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 79 | MU, AVGO, WDC, LITE, ANET, JBL, BSX, LSCC |
| `bull_flag` | 96 | CSCO, PLTR, APP, IBM, CRWD, ADI, FTNT, MOD |
| `reclaim_ma20` | 122 | AMD, SNDK, CRWV, NFLX, GEV, STX, BE, SKHY |
| `oversold` | 232 | MSFT, JPM, XOM, BAC, MSTR, CRM, UBER, CVX |
| `oversold_bounce` | 164 | NVDA, MSFT, JPM, XOM, BAC, UBER, CVX, BA |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| NVDA | 123,28 $ | 33,0 | `oversold_bounce` |
| MU | 801,79 $ | 55,8 | `breakout_20d` |
| AMD | 454,45 $ | 49,7 | `reclaim_ma20` |
| AVGO | 360,68 $ | 60,3 | `breakout_20d` |
| MSFT | 422,29 $ | 27,8 | `oversold`, `oversold_bounce` |
| SNDK | 92,01 $ | 44,7 | `reclaim_ma20` |
| CSCO | 120,15 $ | 67,8 | `bull_flag` |
| CRWV | 47,16 $ | 48,8 | `reclaim_ma20` |
| JPM | 292,01 $ | 25,9 | `oversold`, `oversold_bounce` |
| PLTR | 182,96 $ | 55,7 | `bull_flag` |
| NFLX | 59,60 $ | 45,2 | `reclaim_ma20` |
| GEV | 767,07 $ | 50,1 | `reclaim_ma20` |
| XOM | 146,90 $ | 25,5 | `oversold`, `oversold_bounce` |
| APP | 448,21 $ | 64,5 | `bull_flag` |
| WDC | 347,80 $ | 58,2 | `breakout_20d` |
| BAC | 44,78 $ | 28,2 | `oversold`, `oversold_bounce` |
| IBM | 267,77 $ | 56,8 | `bull_flag` |
| MSTR | 53,63 $ | 24,8 | `oversold` |
| STX | 567,56 $ | 53,1 | `reclaim_ma20` |
| CRM | 156,77 $ | 20,7 | `oversold` |

Alle 564 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-17 10:10 ET

Quelle: Treffer des Morgen-Scans · 498 nutzbare Charts · **272 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABCB | 69,31 $ | 68,86 $ – 69,14 $ | +0,25 % |
| 9:50 AM | ACIW | 43,44 $ | 42,99 $ – 43,42 $ | +0,06 % |
| 9:50 AM | ADEA | 17,12 $ | 16,89 $ – 17,11 $ | +0,03 % |
| 9:50 AM | ADI | 353,55 $ | 346,58 $ – 353,45 $ | +0,03 % |
| 9:50 AM | AFL | 113,28 $ | 111,95 $ – 113,11 $ | +0,15 % |
| 9:50 AM | AIG | 73,72 $ | 73,22 $ – 73,67 $ | +0,07 % |
| 9:50 AM | ALHC | 6,77 $ | 6,55 $ – 6,74 $ | +0,45 % |
| 9:50 AM | AMBA | 34,15 $ | 33,57 $ – 34,09 $ | +0,18 % |
| 9:50 AM | AMD | 485,43 $ | 471,96 $ – 484,79 $ | +0,13 % |
| 9:50 AM | APPS | 7,89 $ | 7,59 $ – 7,81 $ | +1,02 % |
| 9:50 AM | ARM | 190,70 $ | 181,22 $ – 190,50 $ | +0,10 % |
| 9:50 AM | ASB | 25,50 $ | 25,26 $ – 25,40 $ | +0,41 % |
| 9:50 AM | ASML | 1.390,67 $ | 1.376,80 $ – 1.390,40 $ | +0,02 % |
| 9:50 AM | ATO | 161,27 $ | 160,59 $ – 161,23 $ | +0,02 % |
| 9:50 AM | AVGO | 376,81 $ | 368,00 $ – 374,73 $ | +0,56 % |
| 9:50 AM | BA | 152,12 $ | 150,00 $ – 151,98 $ | +0,09 % |
| 9:50 AM | BANC | 14,47 $ | 14,27 $ – 14,39 $ | +0,56 % |
| 9:50 AM | BBT | 27,19 $ | 26,71 $ – 26,99 $ | +0,74 % |
| 9:50 AM | BCS | 20,08 $ | 19,97 $ – 20,05 $ | +0,18 % |
| 9:50 AM | BEAM | 28,57 $ | 27,58 $ – 28,25 $ | +1,12 % |
| 9:50 AM | BHP | 72,36 $ | 71,90 $ – 72,33 $ | +0,03 % |
| 9:50 AM | BLSH | 23,60 $ | 22,87 $ – 23,55 $ | +0,23 % |
| 9:50 AM | BMNR | 11,70 $ | 11,33 $ – 11,63 $ | +0,60 % |
| 9:50 AM | BUSE | 24,50 $ | 24,22 $ – 24,44 $ | +0,23 % |
| 9:50 AM | CBSH | 45,74 $ | 45,15 $ – 45,64 $ | +0,23 % |
| 9:50 AM | CCJ | 66,97 $ | 65,87 $ – 66,79 $ | +0,27 % |
| 9:50 AM | CD | 5,45 $ | 5,16 $ – 5,42 $ | +0,56 % |
| 9:50 AM | CFG | 54,25 $ | 53,73 $ – 54,15 $ | +0,18 % |
| 9:50 AM | CIFR | 7,93 $ | 6,87 $ – 7,83 $ | +1,28 % |
| 9:50 AM | CLBK | 9,92 $ | 9,77 $ – 9,91 $ | +0,10 % |

… und 242 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **AMD +9,30 %** · **AVGO +3,07 %** · **CRWV +14,35 %** · CSCO +1,44 % · JPM +0,55 % · MSFT +0,00 % · **MU +7,87 %** · **NVDA +3,41 %** · PLTR +2,81 % · **SNDK +11,87 %**

- 17.12. 07:26 Uhr ET · **NVDA** · [Lutnick to tout 'augmented and enhanced' export controls in opening remarks to the Senate](https://finance.yahoo.com/markets/article/lutnick-to-tout-augmented-and-enhanced-export-controls-in-opening-remarks-to-the-senate-122659946.html?.tsrc=rss) · capital
- 17.12. 07:17 Uhr ET · **MU** · [Dow Jones Futures Rise With Micron Earnings, Lutnick Testimony Due; Seven New Buys](https://finance.yahoo.com/m/2b3ea87e-8660-3ccb-bb2f-48b8b6b3efc3/dow-jones-futures-rise-with.html?.tsrc=rss) · earnings, macro
- 17.12. 07:16 Uhr ET · **AMD** · [Top Bank Names AMD, Broadcom and Micron Its Top Chip Stocks for 2027](https://finance.yahoo.com/technology/articles/top-bank-names-amd-broadcom-121609989.html?.tsrc=rss)
- 17.12. 07:15 Uhr ET · **AVGO** · [Elon Musk Says SpaceX-Broadcom AI Chip Partnership Report Is 'Not True'](https://finance.yahoo.com/technology/ai/articles/elon-musk-says-spacex-broadcom-121500589.html?.tsrc=rss) · deal
- 17.12. 07:13 Uhr ET · **AMD** · [AMD Stock Is Still 30% Off Its High After a 9% Day. Don’t Chase It Yet](https://247wallst.com/investing/2026/12/17/amd-stock-is-still-30-off-its-high-after-a-9-day-dont-chase-it-yet/?.tsrc=rss)
- 17.12. 07:10 Uhr ET · **JPM** · [Edwards Lifesciences to Present at the J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/edwards-lifesciences-present-j-p-121000826.html?.tsrc=rss)
- 17.12. 07:07 Uhr ET · **AMD** · [Wells Fargo lists 8 chips stocks to buy for 2027](https://finance.yahoo.com/markets/stocks/articles/wells-fargo-lists-8-chips-120742769.html?.tsrc=rss)
- 17.12. 07:05 Uhr ET · **MU** · [Micron's Wild Ride Tests the Case for Buying High](https://www.fool.com/investing/2026/12/17/micron-s-wild-ride-tests-the-case-for-buying-high/?.tsrc=rss)
- 17.12. 07:04 Uhr ET · **MSFT** · [What Amazon and Microsoft Signing the White House Superintelligence Accord Commits Them To](https://247wallst.com/investing/2026/12/17/what-amazon-and-microsoft-signing-the-white-house-superintelligence-accord-commits-them-to/?.tsrc=rss)
- 17.12. 07:01 Uhr ET · **MU** · [Tech Rebound, AI Deals Buoy US Futures Premarket Thursday](https://finance.yahoo.com/markets/stocks/articles/tech-rebound-ai-deals-buoy-120140205.html?.tsrc=rss) · macro
- 17.12. 07:00 Uhr ET · **AVGO** · [Why Wall Street can't fund AI's $1.8 trillion bill: Apollo's Reed Rayman](https://finance.yahoo.com/video/why-wall-street-cant-fund-120000478.html?.tsrc=rss) · deal
- 17.12. 07:00 Uhr ET · **JPM** · [Marengo Therapeutics to Present at 45th Annual J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/marengo-therapeutics-present-45th-annual-120000853.html?.tsrc=rss) · regulatory
- 17.12. 07:00 Uhr ET · **NVDA** · [Lutnick hearing live updates: Commerce Secretary  to face bipartisan grilling over Nvidia chip scandal](https://finance.yahoo.com/technology/live/lutnick-hearing-live-updates-commerce-secretary-to-face-bipartisan-grilling-over-nvidia-chip-scandal-120000792.html?.tsrc=rss)
- 17.12. 07:00 Uhr ET · **NVDA** · [Solid Raises $6M Seed to Deliver Autonomous Business Operations](https://finance.yahoo.com/technology/ai/articles/solid-raises-6m-seed-deliver-120000442.html?.tsrc=rss) · people
- 17.12. 06:59 Uhr ET · **JPM** · [Viatris to Present at the 45th Annual J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/viatris-present-45th-annual-j-115900586.html?.tsrc=rss)
- 17.12. 06:57 Uhr ET · **AMD** · [Nvidia Has Lost Half Its Value -- Wall Street Still Expects 73% Revenue Growth](https://finance.yahoo.com/markets/stocks/articles/nvidia-lost-half-value-wall-115720307.html?.tsrc=rss) · legal
- 17.12. 06:52 Uhr ET · **NVDA** · [Nvidia's $118 Billion Backstop Says a Lot About Who's Really Paying for AI](https://www.fool.com/investing/2026/12/17/nvidia-s-usd118-billion-backstop-says-a-lot-about-who-s-really-paying-for-ai/?.tsrc=rss)
- 17.12. 06:52 Uhr ET · **NVDA** · [Anthropic Joins the Nasdaq-100 Before the End of the Year. History Says This Is What Happens Next.](https://www.fool.com/investing/2026/12/17/anthropic-joins-the-nasdaq-100-before-the-end-of-the-year-history-says-this-is-what-happens-next/?.tsrc=rss)
- 17.12. 06:48 Uhr ET · **AVGO** · [Elon Musk Denies the SpaceX and Broadcom Chip Report but Broadcom Stock Is Rising Anyway](https://247wallst.com/investing/2026/12/17/elon-musk-denies-the-spacex-and-broadcom-chip-report-but-broadcom-stock-is-rising-anyway/?.tsrc=rss)
- 17.12. 06:45 Uhr ET · **NVDA** · [Is Nvidia Stock Worth Buying Right Now?](https://www.fool.com/investing/2026/12/17/is-nvidia-stock-worth-buying-right-now/?.tsrc=rss)
- 17.12. 06:43 Uhr ET · **CSCO** · [AI spending could keep growing and stocks could still get crushed, Goldman Sachs warns](https://finance.yahoo.com/markets/article/ai-spending-could-keep-growing-and-stocks-could-still-get-crushed-goldman-sachs-warns-114316989.html?.tsrc=rss)
- 17.12. 06:40 Uhr ET · **NVDA** · [Terray Therapeutics raises $157m to expand drug discovery platform](https://www.pharmaceutical-technology.com/news/terray-therapeutics-157m-drug-discovery-platform/?.tsrc=rss)
- 17.12. 06:40 Uhr ET · **NVDA** · [$1,000 Invested in Walmart at Its IPO Is Worth This Much Today](https://www.fool.com/investing/2026/12/17/1000-invested-in-walmart-at-its-ipo-is-worth-this-much-today/?.tsrc=rss)
- 17.12. 06:40 Uhr ET · **NVDA** · [How Much Would You Need to Invest in USA Rare Earth Today to Reach $10,000 by 2030?](https://www.fool.com/investing/2026/12/17/how-much-would-you-need-to-invest-in-usa-rare-earth-today-to-reach-usd10-000-by-2030/?.tsrc=rss)
- 17.12. 06:38 Uhr ET · **NVDA** · [Cathie Wood Dumps $42 Million in Nvidia Stock, Buys 2 Others](https://finance.yahoo.com/markets/stocks/articles/cathie-wood-dumps-42-million-113858914.html?.tsrc=rss)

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

## Labor live – Do 17.12.2026, Stand 11:30 Uhr ET

417 Aktien beobachtet · 5.355 Spielgeld-Trades aller Varianten · 4.509 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -0,06 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | -0,06 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 3 | 6,98 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 28 | 28 | 0,56 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 18 | 7 | 10,40 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 263 | 224 | 18,64 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 45 | 44 | 17,38 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 10 | 10 | 7,64 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| BMNR | Ausbruch 30 Min | 11:10 12,04 $ | 11,33 $ | 13,45 $ | offen, Kurs 12,04 $ | -0,04 € |
| COLB | Opening-Range-Ausbruch 30 Min | 11:10 25,59 $ | 25,44 $ | 25,89 $ | offen, Kurs 25,62 $ | 0,08 € |
| CRWV | Opening-Range-Ausbruch 30 Min | 11:10 52,40 $ | 51,09 $ | 55,01 $ | offen, Kurs 52,23 $ | -0,38 € |
| KTOS | Erholung: Lücke nach unten ≥ 3 % | 11:10 32,05 $ | 31,51 $ | 33,12 $ | offen, Kurs 32,34 $ | 0,87 € |
| NIO | Opening-Range-Ausbruch 30 Min | 11:10 2,57 $ | 2,54 $ | 2,62 $ | offen, Kurs 2,58 $ | 0,48 € |
| STT | Erholung: Lücke nach unten ≥ 3 % | 11:10 153,84 $ | 151,73 $ | 158,05 $ | offen, Kurs 154,27 $ | 0,23 € |
| ANET | Opening-Range-Ausbruch 30 Min | 11:15 214,54 $ | 211,01 $ | 221,59 $ | offen, Kurs 215,34 $ | 0,32 € |
| DLTR | Opening-Range-Ausbruch 30 Min | 11:15 146,71 $ | 144,85 $ | 150,44 $ | offen, Kurs 147,05 $ | 0,18 € |
| NTAP | Opening-Range-Ausbruch 30 Min | 11:15 191,44 $ | 186,46 $ | 201,38 $ | offen, Kurs 191,37 $ | -0,08 € |
| PLTR | Opening-Range-Ausbruch 30 Min | 11:15 190,91 $ | 188,76 $ | 195,21 $ | offen, Kurs 190,98 $ | -0,01 € |
| MGNI | Opening-Range-Ausbruch 30 Min | 11:20 32,09 $ | 31,70 $ | 32,88 $ | offen, Kurs 31,97 $ | -0,43 € |
| SMTC | Opening-Range-Ausbruch 30 Min | 11:20 125,29 $ | 123,37 $ | 129,14 $ | offen, Kurs 125,03 $ | -0,26 € |
| TER | Opening-Range-Ausbruch 30 Min | 11:20 254,47 $ | 250,96 $ | 261,50 $ | offen, Kurs 255,56 $ | 0,38 € |
| WDAY | Opening-Range-Ausbruch 30 Min | 11:20 160,82 $ | 158,03 $ | 166,40 $ | offen, Kurs 161,59 $ | 0,43 € |
| LCID | Opening-Range-Ausbruch 30 Min | 11:25 2,87 $ | 2,81 $ | 2,97 $ | offen, Kurs 2,87 $ | -0,10 € |
| MO | Opening-Range-Ausbruch 30 Min | 11:25 75,09 $ | 74,61 $ | 76,04 $ | offen, Kurs 75,05 $ | -0,11 € |
| NVDA | Opening-Range-Ausbruch 30 Min | 11:25 135,42 $ | 133,32 $ | 139,62 $ | offen, Kurs 135,50 $ | 0,01 € |
| AMAT | Opening-Range-Ausbruch 30 Min | 11:30 325,20 $ | 321,31 $ | 332,99 $ | offen, Kurs 325,04 $ | -0,10 € |
| IBM | Opening-Range-Ausbruch 30 Min | 11:30 270,24 $ | 267,36 $ | 276,00 $ | offen, Kurs 270,10 $ | -0,10 € |
| OTIS | Opening-Range-Ausbruch 30 Min | 11:30 68,54 $ | 68,03 $ | 69,54 $ | offen, Kurs 68,50 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.637 Aktien · 98 Handelstage · Lerntage Do 30.07.2026 bis Do 29.10.2026 · **Prüftage Fr 30.10.2026 bis Mi 16.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 32 | 53 % | +0,73 % | 23,27 € | -40,73 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 32 | 53 % | +0,48 % | 15,36 € | -48,64 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 160 | 49 % | +0,18 % | 28,98 € | -291,02 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 160 | 49 % | +0,17 % | 28,07 € | -291,93 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 160 | 49 % | +0,16 % | 25,40 € | -294,60 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 258 | 46 % | +0,07 % | 17,50 € | -498,50 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 258 | 46 % | +0,05 % | 13,56 € | -502,44 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 258 | 46 % | +0,04 % | 9,99 € | -506,00 € | möglich | **ja** |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.530 | 43 % | +0,02 % | 34,91 € | -3.025,09 € | möglich | **ja** |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.689 | 44 % | +0,04 % | 60,03 € | -3.317,97 € | möglich | nein |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 501 | 45 % | -0,01 % | -5,26 € | -1.007,26 € | möglich | nein |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 501 | 46 % | -0,03 % | -13,05 € | -1.015,05 € | möglich | nein |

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
