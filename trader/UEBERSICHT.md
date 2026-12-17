# Trader-Übersicht

Stand: Do 17.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 17.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 564 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49969597155)) |
| ORB-Scan | Mi 16.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 42 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49764720903)) |
| Labor live | Do 17.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 1.681 Trades, 1.588 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/50012475435)) |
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

## ORB-Scan – 2026-12-16 10:10 ET

Quelle: Treffer des Morgen-Scans · 338 nutzbare Charts · **42 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AMGN | 463,77 $ | 459,44 $ – 463,36 $ | +0,09 % |
| 9:50 AM | AVTR | 13,04 $ | 12,94 $ – 13,02 $ | +0,12 % |
| 9:50 AM | BIIB | 297,17 $ | 288,32 $ – 295,82 $ | +0,46 % |
| 9:50 AM | CRK | 10,01 $ | 9,87 $ – 9,99 $ | +0,15 % |
| 9:50 AM | ETD | 14,00 $ | 13,77 $ – 13,95 $ | +0,36 % |
| 9:50 AM | GNW | 6,84 $ | 6,77 $ – 6,82 $ | +0,15 % |
| 9:50 AM | GRND | 17,57 $ | 17,36 $ – 17,57 $ | +0,03 % |
| 9:50 AM | ICLR | 201,99 $ | 198,07 $ – 201,24 $ | +0,37 % |
| 9:50 AM | LOVE | 6,18 $ | 5,81 $ – 6,10 $ | +1,31 % |
| 9:50 AM | M | 17,70 $ | 17,34 $ – 17,57 $ | +0,74 % |
| 9:50 AM | NHP | 16,06 $ | 15,61 $ – 16,05 $ | +0,04 % |
| 9:50 AM | RSI | 13,02 $ | 12,78 $ – 12,98 $ | +0,35 % |
| 9:55 AM | BTSG | 66,82 $ | 64,75 $ – 66,22 $ | +0,91 % |
| 9:55 AM | CHTR | 174,07 $ | 171,04 $ – 173,70 $ | +0,22 % |
| 9:55 AM | CI | 247,80 $ | 242,75 $ – 247,57 $ | +0,09 % |
| 9:55 AM | KOD | 126,03 $ | 116,69 $ – 124,86 $ | +0,94 % |
| 9:55 AM | ORKA | 113,65 $ | 105,00 $ – 112,00 $ | +1,48 % |
| 9:55 AM | OVV | 53,00 $ | 52,39 $ – 52,95 $ | +0,09 % |
| 9:55 AM | RH | 59,40 $ | 57,60 $ – 59,25 $ | +0,24 % |
| 9:55 AM | RKT | 15,26 $ | 14,97 $ – 15,23 $ | +0,23 % |
| 9:55 AM | TJX | 137,70 $ | 135,14 $ – 137,51 $ | +0,13 % |
| 10:00 AM | CORT | 77,14 $ | 75,83 $ – 76,99 $ | +0,19 % |
| 10:00 AM | GRFS | 6,41 $ | 6,31 $ – 6,39 $ | +0,31 % |
| 10:00 AM | MLKN | 16,72 $ | 16,29 $ – 16,69 $ | +0,15 % |
| 10:00 AM | SYRE | 106,22 $ | 104,07 $ – 105,85 $ | +0,35 % |
| 10:00 AM | VRDN | 40,27 $ | 39,35 $ – 40,19 $ | +0,21 % |
| 10:00 AM | WEN | 9,37 $ | 9,24 $ – 9,34 $ | +0,32 % |
| 10:05 AM | ALKT | 11,77 $ | 11,54 $ – 11,66 $ | +0,90 % |
| 10:05 AM | EVRG | 80,42 $ | 80,00 $ – 80,40 $ | +0,02 % |
| 10:05 AM | FOXA | 69,22 $ | 68,34 $ – 69,10 $ | +0,18 % |

… und 12 weitere in [orb.json](orb.json).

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

## Labor live – Do 17.12.2026, Stand 10:00 Uhr ET

417 Aktien beobachtet · 1.681 Spielgeld-Trades aller Varianten · 1.588 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -0,29 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | -0,29 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | -0,10 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 17 | 10 | 3,15 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| ARM | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 190,38 $ | 181,22 $ | 208,69 $ | offen, Kurs 189,91 $ | -0,29 € |
| ARM | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 190,38 $ | 181,22 $ | 217,84 $ | offen, Kurs 189,91 $ | -0,29 € |
| ARM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 187,79 $ | 185,52 $ | 192,34 $ | offen, Kurs 189,91 $ | 1,08 € |
| CIFR | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 7,53 $ | 7,36 $ | 7,88 $ | Ziel 9:50 Uhr | 4,51 € |
| CVX | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 195,53 $ | 194,67 $ | 197,25 $ | offen, Kurs 195,24 $ | -0,20 € |
| EQH | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 48,54 $ | 48,21 $ | 49,21 $ | Ziel 9:45 Uhr | 1,33 € |
| FRVO | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 17,58 $ | 17,34 $ | 18,06 $ | offen, Kurs 17,73 $ | 0,81 € |
| JBL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 297,13 $ | 294,35 $ | 302,69 $ | Stopp 9:40 Uhr | -1,47 € |
| PL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 12,45 $ | 12,26 $ | 12,82 $ | Stopp 9:50 Uhr | -1,55 € |
| RMBS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 94,41 $ | 93,20 $ | 96,82 $ | offen, Kurs 94,92 $ | 0,49 € |
| UGI | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 31,45 $ | 31,30 $ | 31,75 $ | Stopp 9:50 Uhr | -0,52 € |
| ZION | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 54,72 $ | 54,43 $ | 55,29 $ | offen, Kurs 55,09 $ | 0,63 € |
| GIS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 30,81 $ | 30,56 $ | 31,30 $ | Stopp 9:50 Uhr | -0,85 € |
| HOG | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 28,85 $ | 28,60 $ | 29,36 $ | Stopp 9:50 Uhr | -0,92 € |
| COF | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 165,83 $ | 164,93 $ | 167,64 $ | offen, Kurs 165,87 $ | -0,03 € |
| UNP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 276,80 $ | 275,68 $ | 279,04 $ | offen, Kurs 277,29 $ | 0,13 € |
| PENN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 17,93 $ | 17,80 $ | 18,18 $ | offen, Kurs 17,89 $ | -0,27 € |
| JBL | News-Sprung: Lücke ≥ 4 % | 10:00 299,41 $ | 288,02 $ | 322,19 $ | offen, Kurs 299,26 $ | -0,10 € |
| PPL | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:00 32,55 $ | 32,43 $ | 32,79 $ | offen, Kurs 32,59 $ | 0,08 € |
| WMT | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:00 119,05 $ | 118,55 $ | 120,06 $ | offen, Kurs 118,99 $ | -0,10 € |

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
