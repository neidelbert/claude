# Trader-Übersicht

Stand: Do 10.12. 10:12 Uhr ET (16:12 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 10.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 376 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48518123084)) |
| ORB-Scan | Do 10.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 33 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48518123084)) |
| Labor live | Do 10.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 585 Trades, 458 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/48518123084)) |
| Labor | Mi 09.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 17 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/48339551790)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mi 09.12.2026

5.913 Aktien in der Liste · 5.913 Charts geladen · 1.476 liquide (ab 5 $ und 1.000.000 Aktien) · 1.475 gescannt · **376 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 114 | MOD, CSCO, PLTR, V, APP, DIS, GE, SHOP |
| `bull_flag` | 57 | PANW, MRNA, DIS, INSM, TTWO, LSCC, RKT, TGT |
| `reclaim_ma20` | 146 | MU, SPCX, MRVL, SNPS, LITE, HOOD, NU, HD |
| `oversold` | 56 | BAC, CRM, NOW, COF, ROST, HBAN, PATH, WSM |
| `oversold_bounce` | 21 | MSTR, BMNR, ROST, FHN, WSM, ASST, CTVA, RH |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| MU | 739,08 $ | 50,0 | `reclaim_ma20` |
| SPCX | 137,98 $ | 50,6 | `reclaim_ma20` |
| MOD | 251,00 $ | 81,6 | `breakout_20d` |
| PANW | 455,87 $ | 67,3 | `bull_flag` |
| CSCO | 120,57 $ | 72,6 | `breakout_20d` |
| PLTR | 188,41 $ | 60,9 | `breakout_20d` |
| MSTR | 70,10 $ | 32,0 | `oversold_bounce` |
| MRVL | 153,88 $ | 46,8 | `reclaim_ma20` |
| V | 439,72 $ | 65,8 | `breakout_20d` |
| BAC | 46,44 $ | 29,8 | `oversold` |
| APP | 437,00 $ | 64,9 | `breakout_20d` |
| SNPS | 457,33 $ | 56,9 | `reclaim_ma20` |
| LITE | 582,62 $ | 47,1 | `reclaim_ma20` |
| HOOD | 74,35 $ | 47,5 | `reclaim_ma20` |
| MRNA | 250,36 $ | 57,8 | `bull_flag` |
| NU | 13,03 $ | 55,2 | `reclaim_ma20` |
| DIS | 133,17 $ | 75,0 | `breakout_20d`, `bull_flag` |
| HD | 350,62 $ | 55,3 | `reclaim_ma20` |
| STX | 537,92 $ | 47,3 | `reclaim_ma20` |
| GE | 346,12 $ | 63,1 | `breakout_20d` |

Alle 376 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-10 10:10 ET

Quelle: Treffer des Morgen-Scans · 338 nutzbare Charts · **33 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | BXP | 63,58 $ | 62,87 $ – 63,58 $ | +0,00 % |
| 9:50 AM | BYND | 9,05 $ | 8,35 $ – 8,95 $ | +1,12 % |
| 9:50 AM | CUZ | 29,79 $ | 29,47 $ – 29,76 $ | +0,10 % |
| 9:50 AM | GDS | 13,01 $ | 12,77 $ – 13,00 $ | +0,10 % |
| 9:50 AM | GSBD | 7,03 $ | 6,80 $ – 7,00 $ | +0,43 % |
| 9:50 AM | HSAI | 13,06 $ | 12,90 $ – 13,03 $ | +0,23 % |
| 9:50 AM | MP | 38,61 $ | 37,66 $ – 38,60 $ | +0,03 % |
| 9:50 AM | NUS | 5,17 $ | 5,11 $ – 5,16 $ | +0,19 % |
| 9:50 AM | NYT | 74,24 $ | 73,67 $ – 74,24 $ | +0,01 % |
| 9:50 AM | SG | 13,37 $ | 12,86 $ – 13,31 $ | +0,45 % |
| 9:50 AM | TME | 10,46 $ | 10,31 $ – 10,45 $ | +0,05 % |
| 9:50 AM | ULCC | 8,50 $ | 8,31 $ – 8,48 $ | +0,24 % |
| 9:55 AM | CHTR | 182,27 $ | 179,50 $ – 181,63 $ | +0,35 % |
| 9:55 AM | CNK | 40,09 $ | 39,18 $ – 39,98 $ | +0,27 % |
| 9:55 AM | MAMA | 9,23 $ | 8,70 $ – 9,22 $ | +0,05 % |
| 9:55 AM | OXM | 20,49 $ | 18,34 $ – 20,31 $ | +0,89 % |
| 9:55 AM | QXO | 12,20 $ | 11,90 $ – 12,16 $ | +0,35 % |
| 9:55 AM | RIOT | 18,72 $ | 18,07 $ – 18,65 $ | +0,38 % |
| 9:55 AM | RVLV | 20,37 $ | 19,93 $ – 20,25 $ | +0,57 % |
| 9:55 AM | SHOO | 34,66 $ | 33,48 $ – 34,43 $ | +0,67 % |
| 9:55 AM | SPCX | 141,84 $ | 138,12 $ – 141,68 $ | +0,11 % |
| 9:55 AM | UMAC | 11,44 $ | 11,01 $ – 11,43 $ | +0,08 % |
| 9:55 AM | YOU | 55,61 $ | 54,21 $ – 55,56 $ | +0,09 % |
| 9:55 AM | ZTO | 20,97 $ | 20,80 $ – 20,95 $ | +0,07 % |
| 10:00 AM | AMPX | 7,65 $ | 7,31 $ – 7,64 $ | +0,19 % |
| 10:00 AM | APP | 450,86 $ | 431,50 $ – 448,70 $ | +0,48 % |
| 10:00 AM | COLB | 26,91 $ | 26,64 $ – 26,90 $ | +0,02 % |
| 10:00 AM | MFA | 6,43 $ | 6,26 $ – 6,42 $ | +0,16 % |
| 10:05 AM | SWIM | 8,86 $ | 8,73 $ – 8,85 $ | +0,16 % |
| 10:10 AM | FFIN | 27,17 $ | 26,82 $ – 27,16 $ | +0,04 % |

… und 3 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: BAC -0,21 % · **CSCO +3,04 %** · **MOD +22,70 %** · **MRVL +4,83 %** · **MSTR +8,85 %** · **MU +11,13 %** · **PANW -3,23 %** · PLTR +2,16 % · SPCX +2,11 % · V +0,51 %

- 10.12. 07:25 Uhr ET · **SPCX** · [Elon Musk says America's debt crisis is 'already here.' The numbers are ugly.](https://finance.yahoo.com/economy/article/elon-musk-says-americas-debt-crisis-is-already-here-the-numbers-are-ugly-122539279.html?.tsrc=rss)
- 10.12. 07:19 Uhr ET · **MU** · [Dow Jones Futures Fall After Nvidia 10-Q Filing, Strong Broadcom Earnings; CPI Inflation Due](https://finance.yahoo.com/m/e3fd8bc8-e33d-354f-938b-0eb574867919/dow-jones-futures-fall-after.html?.tsrc=rss) · earnings, macro
- 10.12. 07:18 Uhr ET · **SPCX** · [SpaceX’s CFO Says the Big Phone Carriers Are Ganging Up on Starlink Mobile](https://247wallst.com/investing/2026/12/10/spacexs-cfo-says-the-big-phone-carriers-are-ganging-up-on-starlink-mobile/?.tsrc=rss) · deal, people
- 10.12. 07:15 Uhr ET · **MSTR** · [Strategy Faces a $5.9B Debt Cliff While Riot Unlocks $9.8B in AI Deals in Early 2027—One Balance Sheet Is Built to Break](https://247wallst.com/investing/2026/12/10/strategy-faces-a-5-9b-debt-cliff-while-riot-unlocks-9-8b-in-ai-deals-in-early-2027-one-balance-sheet-is-built-to-break/?.tsrc=rss) · capital
- 10.12. 07:11 Uhr ET · **MOD** · [Modexus Solutions And 2 Other Top Growth Stocks To Watch](https://finance.yahoo.com/markets/stocks/articles/modexus-solutions-2-other-top-121120507.html?.tsrc=rss) · earnings
- 10.12. 07:10 Uhr ET · **MU** · [Retail investors have a lot of AI exposure](https://www.axios.com/2026/12/10/ai-stocks-retail-investors#utm_source=yahoo_finance&utm_medium=partner&utm_campaign=subs-partner-yahoo-finance-AI?.tsrc=rss)
- 10.12. 07:05 Uhr ET · **MRVL** · [Should You Be Worried About Marvell Stock?](https://www.trefis.com/stock/mrvl/articles/633521/should-you-be-worried-about-marvell-stock-2/2026-12-10?.tsrc=rss)
- 10.12. 07:04 Uhr ET · **V** · [EU seals deal on digital euro to cut dependence on US](https://finance.yahoo.com/markets/currencies/articles/eu-strikes-deal-digital-euro-060903968.html?.tsrc=rss) · deal
- 10.12. 06:59 Uhr ET · **PLTR** · [Palantir and Thinking Machines Lab Partner to Enable Commercial Customers to Train and Own Their AI Models](https://finance.yahoo.com/technology/ai/articles/palantir-thinking-machines-lab-partner-115900367.html?.tsrc=rss)
- 10.12. 06:50 Uhr ET · **PLTR** · [A New Surge of Customers Deliver Sovereign AI at Palantir AIPCon 12](https://finance.yahoo.com/technology/ai/articles/surge-customers-deliver-sovereign-ai-115000757.html?.tsrc=rss)
- 10.12. 06:43 Uhr ET · **MU** · [Social Buzz: Wallstreetbets Stocks Mostly Lower Pre-Bell Thursday; Broadcom to Advance, Adobe to Decline](https://finance.yahoo.com/markets/stocks/articles/social-buzz-wallstreetbets-stocks-mostly-114300156.html?.tsrc=rss)
- 10.12. 06:22 Uhr ET · **SPCX** · [Good News For SpaceX Stock Investors](https://finance.yahoo.com/markets/stocks/articles/good-news-spacex-stock-investors-112243522.html?.tsrc=rss)
- 10.12. 06:20 Uhr ET · **SPCX** · [The Dip Is Here: 2 AI Power Stocks Down More Than 45% That I'd Buy Before 2027](https://www.fool.com/investing/2026/12/10/dip-here-ai-power-stocks-down-that-id-buy-before-2027-vertiv-bloom-energy/?.tsrc=rss)
- 10.12. 06:11 Uhr ET · **SPCX** · [Space Exploration Technologies Heads These 3 Top Founder Led Stocks](https://finance.yahoo.com/markets/stocks/articles/space-exploration-technologies-heads-3-111129302.html?.tsrc=rss) · macro
- 10.12. 06:07 Uhr ET · **V** · [Digital Euro Moves Closer as Lagarde Welcomes EU Deal on Digital Payments and Cash](https://www.ccn.com/news/crypto/digital-euro-moves-closer-eu-deal-payments-cash/?.tsrc=rss) · deal
- 10.12. 05:54 Uhr ET · **SPCX** · [SpaceX Receives County Approval for Planned $50 Billion Supercomputing Campus in Arizona](https://investorshub.advfn.com/market-news/article/41618/spacex-receives-county-approval-for-planned-50-billion-supercomputing-campus-in-arizona?.tsrc=rss) · regulatory
- 10.12. 05:25 Uhr ET · **SPCX** · [Prediction: SpaceX Stock Will Be Worth This Much at the End of 2027](https://www.fool.com/investing/2026/12/10/prediction-spacex-stock-will-be-worth-this-much-end-of-2027/?.tsrc=rss)
- 10.12. 05:07 Uhr ET · **MU** · [Forget 90x Chip Stocks: Western Digital Is Growing Sales 64% at 11x](https://finance.yahoo.com/markets/stocks/articles/forget-90x-chip-stocks-western-100725525.html?.tsrc=rss)
- 10.12. 04:35 Uhr ET · **SPCX** · [SPCX Stock Edges Higher Premarket: SpaceX Wins Key Approval For $50B Arizona Supercomputer Campus](https://stocktwits.com/news-articles/markets/equity/spcx-stock-edges-higher-premarket-space-x-wins-key-approval-for-50-b-arizona-supercomputer-campus/cN5ZUMKR9xc?.tsrc=rss) · regulatory
- 10.12. 04:13 Uhr ET · **MU** · [More Competition For MU, SNDK, SKHY? Chinese Giant YMTC Reportedly Plans 4 New Factories](https://stocktwits.com/news-articles/markets/equity/more-competition-for-mu-sndk-skhy-chinese-giant-ymtc-reportedly-plans-4-new-factories/cN5ZUJFR9xR?.tsrc=rss)
- 10.12. 02:42 Uhr ET · **SPCX** · [Morgan Stanley Says SpaceX May Need $1T Lead For Tesla Merger Talks — Gary Black Sees ‘No Chance’ Musk Gives Up Shares](https://stocktwits.com/news-articles/markets/equity/morgan-stanley-spacex-lead-tesla-merger-talks-gary-black-no-chance-musk-shares/cN5ZHt1R9DU?.tsrc=rss) · deal
- 10.12. 02:38 Uhr ET · **MRVL** · [Morningstar Sees Value In AVGO, MRVL, AMAT Stocks: ‘Communication-Services And Technology Most Undervalued’](https://stocktwits.com/news-articles/markets/equity/morningstar-sees-value-in-avgo-mrvl-amat-stocks-communication-services-and-technology-most-undervalued/cN5ZHoVR9Dx?.tsrc=rss)
- 10.12. 02:28 Uhr ET · **SPCX** · [SpaceX Clears Key Hurdle Toward $50 Billion Arizona Data Center](https://finance.yahoo.com/technology/articles/spacex-clears-key-hurdle-toward-072823496.html?.tsrc=rss)
- 10.12. 02:26 Uhr ET · **V** · [EU agrees on deal to create a digital version of the euro](https://www.euronews.com/2026/12/10/eu-agrees-on-deal-to-create-a-digital-version-of-the-euro?.tsrc=rss) · deal
- 10.12. 02:19 Uhr ET · **BAC** · [BofA names top European tech stock picks for 2027](https://finance.yahoo.com/technology/articles/bofa-names-top-european-tech-071959851.html?.tsrc=rss) · earnings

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

## Labor live – Do 10.12.2026, Stand 10:11 Uhr ET

432 Aktien beobachtet · 585 Spielgeld-Trades aller Varianten · 458 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -1,11 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | -1,11 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | -1,11 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 6 | 6 | -0,60 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 8 | 8 | -1,77 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 14 | 3 | 1,17 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 1 | 1 | -0,10 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| WAL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 64,65 $ | 64,25 $ | 65,46 $ | Stopp 10:10 Uhr | -0,69 € |
| OZK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 45,22 $ | 45,01 $ | 45,64 $ | Stopp 9:50 Uhr | -0,51 € |
| PATH | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 9,80 $ | 9,68 $ | 10,04 $ | Stopp 10:05 Uhr | -1,27 € |
| ITT | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:00 228,15 $ | 226,63 $ | 231,19 $ | Stopp 10:00 Uhr | -0,87 € |
| YOU | Opening-Range-Ausbruch 30 Min | 10:05 56,32 $ | 54,21 $ | 60,53 $ | offen, Kurs 55,74 $ | -1,07 € |
| AAL | Opening-Range-Ausbruch 30 Min | 10:10 12,28 $ | 11,82 $ | 13,19 $ | offen, Kurs 12,28 $ | -0,10 € |
| ADBE | Opening-Range-Ausbruch 30 Min | 10:10 206,03 $ | 197,42 $ | 223,26 $ | offen, Kurs 205,93 $ | -0,10 € |
| ADBE | Ausbruch 30 Min | 10:10 206,03 $ | 197,42 $ | 218,95 $ | offen, Kurs 205,93 $ | -0,10 € |
| ADBE | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:10 205,10 $ | 203,32 $ | 208,67 $ | offen, Kurs 205,93 $ | 0,35 € |
| APP | Opening-Range-Ausbruch 30 Min | 10:10 452,43 $ | 431,50 $ | 494,29 $ | offen, Kurs 452,20 $ | -0,10 € |
| LSCC | Opening-Range-Ausbruch 30 Min | 10:10 141,16 $ | 136,48 $ | 150,52 $ | offen, Kurs 141,09 $ | -0,10 € |
| MTZ | Erholung: Lücke nach unten ≥ 3 % | 10:10 175,29 $ | 171,46 $ | 182,96 $ | offen, Kurs 175,21 $ | -0,10 € |
| NAVN | Erholung: Lücke nach unten ≥ 3 % | 10:10 32,73 $ | 31,50 $ | 35,18 $ | offen, Kurs 32,71 $ | -0,10 € |
| OCTV | Erholung: Lücke nach unten ≥ 3 % | 10:10 21,14 $ | 20,98 $ | 21,45 $ | offen, Kurs 21,13 $ | -0,10 € |
| ORC | Opening-Range-Ausbruch 30 Min | 10:10 5,09 $ | 5,01 $ | 5,25 $ | offen, Kurs 5,09 $ | -0,10 € |
| PINS | Opening-Range-Ausbruch 30 Min | 10:10 20,14 $ | 19,55 $ | 21,32 $ | offen, Kurs 20,13 $ | -0,10 € |
| RDW | Erholung: Lücke nach unten ≥ 3 % | 10:10 7,00 $ | 6,79 $ | 7,40 $ | offen, Kurs 6,99 $ | -0,10 € |
| SLDE | Opening-Range-Ausbruch 30 Min | 10:10 25,38 $ | 24,90 $ | 26,35 $ | offen, Kurs 25,37 $ | -0,10 € |
| SNAP | Erholung: Lücke nach unten ≥ 3 % | 10:10 5,23 $ | 5,14 $ | 5,42 $ | offen, Kurs 5,23 $ | -0,10 € |
| XNCR | Erholung: Lücke nach unten ≥ 3 % | 10:10 40,15 $ | 39,41 $ | 41,62 $ | offen, Kurs 40,12 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.522 Aktien · 93 Handelstage · Lerntage Do 30.07.2026 bis Mo 26.10.2026 · **Prüftage Di 27.10.2026 bis Mi 09.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 30 | 63 % | +1,61 % | 48,35 € | -11,65 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 30 | 63 % | +1,50 % | 44,95 € | -15,05 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 163 | 53 % | +0,42 % | 68,29 € | -257,71 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 163 | 53 % | +0,38 % | 61,30 € | -264,70 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 163 | 53 % | +0,36 % | 59,28 € | -266,72 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 256 | 49 % | +0,18 % | 44,97 € | -467,03 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 256 | 49 % | +0,17 % | 44,59 € | -467,41 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 256 | 49 % | +0,15 % | 38,93 € | -473,07 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 489 | 47 % | +0,11 % | 54,82 € | -923,18 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 452 | 48 % | +0,10 % | 43,28 € | -860,72 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 489 | 48 % | +0,08 % | 39,23 € | -938,77 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 489 | 48 % | +0,08 % | 39,23 € | -938,77 € | möglich | **ja** |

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
