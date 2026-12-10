# Trader-Übersicht

Stand: Do 10.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 10.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 376 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48518123084)) |
| ORB-Scan | Mi 09.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 136 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48239712754)) |
| Labor live | Do 10.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 391 Trades, 327 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/48518123084)) |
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

## Labor live – Do 10.12.2026, Stand 10:00 Uhr ET

432 Aktien beobachtet · 391 Spielgeld-Trades aller Varianten · 327 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 1,44 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 1,44 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | 1,44 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 13 | 3 | 1,75 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| AAL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 11,99 $ | 11,88 $ | 12,20 $ | Ziel 10:00 Uhr | 1,75 € |
| AVGO | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 337,17 $ | 323,50 $ | 364,51 $ | offen, Kurs 342,21 $ | 1,44 € |
| AVGO | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 337,17 $ | 323,50 $ | 378,17 $ | offen, Kurs 342,21 $ | 1,44 € |
| AVGO | News-Sprung: Lücke ≥ 4 % | 9:40 337,17 $ | 323,50 $ | 364,51 $ | offen, Kurs 342,21 $ | 1,44 € |
| AVGO | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 333,72 $ | 329,92 $ | 341,32 $ | Ziel 9:50 Uhr | 2,23 € |
| COST | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 1.080,77 $ | 1.077,08 $ | 1.088,16 $ | Stopp 9:45 Uhr | -0,39 € |
| CTAS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 223,26 $ | 222,26 $ | 225,25 $ | Stopp 9:50 Uhr | -0,50 € |
| GOOGL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 280,34 $ | 277,98 $ | 285,05 $ | offen, Kurs 280,80 $ | 0,11 € |
| PEP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 135,41 $ | 134,86 $ | 136,51 $ | Stopp 9:45 Uhr | -0,46 € |
| RIVN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 11,06 $ | 10,92 $ | 11,33 $ | Ziel 9:45 Uhr | 2,47 € |
| TCOM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 43,52 $ | 43,24 $ | 44,08 $ | Stopp 9:50 Uhr | -0,69 € |
| U | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 55,32 $ | 54,73 $ | 56,49 $ | offen, Kurs 55,54 $ | 0,35 € |
| WAL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 64,65 $ | 64,25 $ | 65,46 $ | Stopp 9:50 Uhr | -0,67 € |
| OZK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 45,22 $ | 45,01 $ | 45,64 $ | Stopp 9:50 Uhr | -0,51 € |
| PATH | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 9,80 $ | 9,68 $ | 10,04 $ | offen, Kurs 9,71 $ | -1,07 € |
| ITT | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:00 228,15 $ | 226,63 $ | 231,19 $ | Stopp 10:00 Uhr | -0,87 € |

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
