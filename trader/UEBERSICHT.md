# Trader-Übersicht

Stand: Di 01.12. 11:21 Uhr ET (17:21 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 01.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 311 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46570311521)) |
| ORB-Scan | Di 01.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 113 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46621974889)) |
| Labor live | Di 01.12. 11:20 Uhr ET (17:20 Uhr MEZ) | OK – 3.717 Trades, 3.034 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/46621974889)) |
| Labor | Mo 30.11. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 7 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/46411502921)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 30.11.2026

5.922 Aktien in der Liste · 5.922 Charts geladen · 1.638 liquide (ab 5 $ und 1.000.000 Aktien) · 1.635 gescannt · **311 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 112 | TSLA, PANW, COHR, DIS, NET, INSM, ZS, TTWO |
| `bull_flag` | 14 | BILL, ACM, MBGL, TU, CALM, AXGN, XERS, SGRY |
| `reclaim_ma20` | 147 | GOOGL, SPCX, GOOG, AMZN, INTC, BE, WDC, CRWD |
| `oversold` | 35 | SNDK, MSTR, INTU, CRCL, CTVA, NTNX, HALO, UGI |
| `oversold_bounce` | 21 | NTNX, DINO, HIMS, BIDU, YPF, AMBA, DK, CAI |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| GOOGL | 295,16 $ | 51,2 | `reclaim_ma20` |
| TSLA | 413,73 $ | 60,0 | `breakout_20d` |
| SNDK | 94,39 $ | 29,4 | `oversold` |
| SPCX | 137,92 $ | 49,5 | `reclaim_ma20` |
| GOOG | 291,78 $ | 50,8 | `reclaim_ma20` |
| AMZN | 258,74 $ | 51,5 | `reclaim_ma20` |
| INTC | 59,20 $ | 42,5 | `reclaim_ma20` |
| PANW | 403,96 $ | 65,2 | `breakout_20d` |
| BE | 192,42 $ | 51,1 | `reclaim_ma20` |
| WDC | 321,63 $ | 51,4 | `reclaim_ma20` |
| CRWD | 235,24 $ | 52,2 | `reclaim_ma20` |
| MSTR | 79,55 $ | 28,0 | `oversold` |
| CSCO | 98,13 $ | 47,8 | `reclaim_ma20` |
| CAT | 572,28 $ | 42,5 | `reclaim_ma20` |
| STX | 563,59 $ | 50,1 | `reclaim_ma20` |
| COHR | 242,64 $ | 55,4 | `breakout_20d` |
| SNOW | 291,21 $ | 50,2 | `reclaim_ma20` |
| DIS | 128,59 $ | 72,5 | `breakout_20d` |
| KLAC | 145,97 $ | 47,9 | `reclaim_ma20` |
| NET | 331,75 $ | 59,1 | `breakout_20d` |

Alle 311 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-01 10:10 ET

Quelle: Treffer des Morgen-Scans · 292 nutzbare Charts · **113 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AESI | 5,42 $ | 5,27 $ – 5,39 $ | +0,46 % |
| 9:50 AM | AMSC | 24,67 $ | 24,10 $ – 24,64 $ | +0,12 % |
| 9:50 AM | AMZN | 256,69 $ | 251,15 $ – 256,31 $ | +0,15 % |
| 9:50 AM | APH | 82,00 $ | 80,20 $ – 81,59 $ | +0,50 % |
| 9:50 AM | ATEN | 33,95 $ | 33,08 $ – 33,88 $ | +0,21 % |
| 9:50 AM | AVTX | 8,90 $ | 8,51 $ – 8,87 $ | +0,34 % |
| 9:50 AM | BE | 228,20 $ | 208,68 $ – 227,68 $ | +0,23 % |
| 9:50 AM | BNTX | 93,25 $ | 91,62 $ – 92,71 $ | +0,58 % |
| 9:50 AM | CHKP | 168,17 $ | 165,47 $ – 168,00 $ | +0,10 % |
| 9:50 AM | CRCL | 51,05 $ | 49,42 $ – 50,65 $ | +0,78 % |
| 9:50 AM | CRI | 36,47 $ | 35,61 $ – 36,46 $ | +0,03 % |
| 9:50 AM | CSIQ | 5,47 $ | 5,13 $ – 5,34 $ | +2,36 % |
| 9:50 AM | EMR | 164,75 $ | 163,17 $ – 164,36 $ | +0,24 % |
| 9:50 AM | ET | 19,50 $ | 19,32 $ – 19,50 $ | +0,03 % |
| 9:50 AM | FDMT | 12,58 $ | 11,89 $ – 12,48 $ | +0,78 % |
| 9:50 AM | FIGR | 28,42 $ | 27,43 $ – 28,35 $ | +0,25 % |
| 9:50 AM | FLEX | 78,26 $ | 76,42 $ – 78,03 $ | +0,30 % |
| 9:50 AM | FN | 338,57 $ | 328,00 $ – 337,80 $ | +0,23 % |
| 9:50 AM | FOX | 59,85 $ | 58,53 $ – 59,79 $ | +0,10 % |
| 9:50 AM | FOXA | 67,15 $ | 66,36 $ – 67,13 $ | +0,04 % |
| 9:50 AM | FSLY | 18,05 $ | 17,70 $ – 18,01 $ | +0,22 % |
| 9:50 AM | FUBO | 5,45 $ | 5,20 $ – 5,39 $ | +1,21 % |
| 9:50 AM | GOOG | 294,47 $ | 291,27 $ – 294,09 $ | +0,13 % |
| 9:50 AM | GOOGL | 298,04 $ | 294,55 $ – 297,36 $ | +0,23 % |
| 9:50 AM | GSBD | 7,75 $ | 7,69 $ – 7,74 $ | +0,06 % |
| 9:50 AM | HYMC | 17,44 $ | 16,58 $ – 17,33 $ | +0,63 % |
| 9:50 AM | IMVT | 37,96 $ | 37,20 $ – 37,83 $ | +0,33 % |
| 9:50 AM | INIO | 14,90 $ | 14,38 $ – 14,86 $ | +0,27 % |
| 9:50 AM | INTC | 60,82 $ | 59,64 $ – 60,57 $ | +0,41 % |
| 9:50 AM | LBRT | 13,29 $ | 12,91 $ – 13,21 $ | +0,61 % |

… und 83 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AMZN +1,82 % · **BE +18,03 %** · **GOOG +7,10 %** · **GOOGL +7,35 %** · **INTC +3,14 %** · **PANW +10,14 %** · **SNDK +5,24 %** · **SPCX +3,24 %** · **TSLA +3,43 %** · **WDC +10,11 %**

- 01.12. 07:17 Uhr ET · **AMZN** · [Amazon Is Bouncing on Black Friday After a Rough Week. Where’s the Price Target?](https://247wallst.com/investing/2026/12/01/amazon-is-bouncing-on-black-friday-after-a-rough-week-wheres-the-price-target/?.tsrc=rss) · analyst
- 01.12. 07:15 Uhr ET · **AMZN** · [Follow Ray Dalio and Bridgewater’s Playbook on Broadcom—Hold Core Shares, Buy Between $310-$325](https://247wallst.com/investing/2026/12/01/follow-ray-dalio-and-bridgewaters-playbook-on-broadcom-hold-core-shares-buy-between-310-325/?.tsrc=rss) · earnings
- 01.12. 07:12 Uhr ET · **AMZN** · [Amazon Stock Edges Higher as AWS Unveils New AI-Powered Cybersecurity Tool](https://finance.yahoo.com/technology/ai/articles/amazon-stock-edges-higher-aws-121224003.html?.tsrc=rss)
- 01.12. 07:05 Uhr ET · **BE** · [SpaceX Taps Bloom Energy Fuel Cells for 4.3-Gigawatt AI Data Center](https://finance.yahoo.com/technology/ai/articles/spacex-taps-bloom-energy-fuel-120510670.html?.tsrc=rss)
- 01.12. 07:04 Uhr ET · **INTC** · [Trump Floats Taking a Government Stake in Nvidia](https://finance.yahoo.com/markets/stocks/articles/trump-floats-taking-government-stake-120446993.html?.tsrc=rss)
- 01.12. 07:03 Uhr ET · **SPCX** · [SpaceX denies Starlink Iran report, but pricing questions linger](https://www.thestreet.com/technology/spacex-starlink-wrong-hands-iran-elon-fumed?.tsrc=rss)
- 01.12. 07:02 Uhr ET · **SNDK** · [5 Stocks That Will Go To The Moon in 2027](https://finance.yahoo.com/markets/stocks/articles/5-stocks-moon-2027-120251274.html?.tsrc=rss) · people
- 01.12. 07:01 Uhr ET · **AMZN** · [Amazon.com, Inc. Announces Proposed Offering of $13 Billion Convertible Senior Notes](https://finance.yahoo.com/markets/stocks/articles/amazon-com-inc-announces-proposed-120100390.html?.tsrc=rss) · capital
- 01.12. 07:00 Uhr ET · **GOOG** · [AI may have found a crack in quantum-proof encryption](https://finance.yahoo.com/video/ai-may-found-crack-quantum-120000638.html?.tsrc=rss)
- 01.12. 06:59 Uhr ET · **GOOG** · [Stocks rise as traders build on tech rebound](https://finance.yahoo.com/markets/stocks/articles/most-asian-stocks-rise-traders-021234556.html?.tsrc=rss) · macro
- 01.12. 06:55 Uhr ET · **BE** · [Bloom Energy Rockets On Huge SpaceX AI Data Center Order](https://finance.yahoo.com/m/f7616214-fafc-362b-b349-0f49be0e6c43/bloom-energy-rockets-on-huge.html?.tsrc=rss)
- 01.12. 06:52 Uhr ET · **BE** · [Why Bloom Energy Stock Jumps. SpaceX Gives the Fuel Cell Maker a Major Boost](https://finance.yahoo.com/markets/stocks/articles/why-bloom-energy-stock-jumps-115252244.html?.tsrc=rss)
- 01.12. 06:46 Uhr ET · **TSLA** · [Tesla Rival XPeng Smashes Monthly EV Delivery Record](https://finance.yahoo.com/markets/stocks/articles/tesla-rival-xpeng-smashes-monthly-114642101.html?.tsrc=rss)
- 01.12. 06:45 Uhr ET · **BE** · [Elon Musk's SpaceX Gives Bloom Energy Stock Massive Boost](https://finance.yahoo.com/energy/articles/elon-musks-spacex-gives-bloom-114539069.html?.tsrc=rss)
- 01.12. 06:41 Uhr ET · **INTC** · [Trump Reportedly ‘Serious’ About US Stake In Nvidia Ahead Of Jensen Huang’s Capitol Hill Appearance](https://stocktwits.com/news-articles/markets/equity/trump-serious-about-us-stake-in-nvidia-ahead-of-jensen-huang-s-capitol-hill-appearance/cNP6JviR9oi?.tsrc=rss)
- 01.12. 06:41 Uhr ET · **SPCX** · [Could SpaceX And Anthropic's IPOs Undermine a Pillar of The Stock Market? Investment Firm Warns Of Potential 20% Drop.](https://www.ibtimes.com/spacex-anthropic-ipos-stock-supply-risk-3810293?.tsrc=rss)
- 01.12. 06:37 Uhr ET · **TSLA** · [This Week In Energy Transition - Innovative Shifts Driving the Future of Clean Energy](https://finance.yahoo.com/energy/articles/week-energy-transition-innovative-shifts-113700742.html?.tsrc=rss)
- 01.12. 06:35 Uhr ET · **SNDK** · [Jim Cramer Calls Micron “Comically Cheap.” How Much of a $35 Billion Buyback Can It Actually Use?](https://www.tikr.com/blog/jim-cramer-calls-micron-comically-cheap-how-much-of-a-35-billion-buyback-can-it-actually-use?ref=yahoofinance&tlnk=yf-261201-38h7hh5h&.tsrc=rss) · earnings, capital
- 01.12. 06:31 Uhr ET · **BE** · [Social Buzz: Wallstreetbets Stocks Mostly Advancing Premarket Tuesday; Bloom Energy, Nvidia to Open Higher](https://finance.yahoo.com/markets/stocks/articles/social-buzz-wallstreetbets-stocks-mostly-113131385.html?.tsrc=rss)
- 01.12. 06:31 Uhr ET · **SPCX** · [Will SpaceX Stock Be Higher or Lower by the End of 2027? Here's My Honest Take.](https://www.fool.com/investing/2026/12/01/will-spacex-stock-be-higher-or-lower-by-the-end-of-2027-here-s-my-honest-take/?.tsrc=rss)
- 01.12. 06:30 Uhr ET · **GOOG** · [Jefferies Doubles Down on Google Stock After Major AI Win](https://finance.yahoo.com/technology/ai/articles/jefferies-doubles-down-google-stock-113016609.html?.tsrc=rss)
- 01.12. 06:21 Uhr ET · **AMZN** · [Who Signed Google's $561 Billion Of Cloud Contracts?](https://www.trefis.com/stock/googl/articles/629444/who-signed-google-s-561-billion-of-cloud-contracts/2026-12-01?.tsrc=rss)
- 01.12. 06:21 Uhr ET · **GOOGL** · [Buy 3 Technology Stocks That Defied November's Market Turmoil](https://finance.yahoo.com/markets/stocks/articles/buy-3-technology-stocks-defied-112100671.html?.tsrc=rss) · earnings
- 01.12. 06:20 Uhr ET · **GOOG** · [Anthropic CEO Drops Bold Proposal That Could Reshape AI](https://finance.yahoo.com/technology/ai/articles/anthropic-ceo-drops-bold-proposal-112048735.html?.tsrc=rss) · people
- 01.12. 06:19 Uhr ET · **TSLA** · [Can Tesla's Robots Save The AI Trade In 2027?](https://www.trefis.com/stock/tsla/articles/629578/can-tesla-s-robots-save-the-ai-trade-in-2027/2026-12-01?.tsrc=rss)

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

## Labor live – Di 01.12.2026, Stand 11:20 Uhr ET

433 Aktien beobachtet · 3.717 Spielgeld-Trades aller Varianten · 3.034 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 2 | 2 | 3,11 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 2 | 2 | 3,11 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 2 | 2 | 3,11 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 10 % ATR · bis Schluss · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 6 | 2 | 4,05 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 10 | 10 | -0,71 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 186 | 172 | 24,01 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 18 | 18 | -2,63 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 2,12 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| UPS | Opening-Range-Ausbruch 30 Min | 11:05 114,43 $ | 114,00 $ | 115,27 $ | offen, Kurs 114,53 $ | 0,04 € |
| CAT | Opening-Range-Ausbruch 30 Min | 11:10 588,73 $ | 585,48 $ | 595,25 $ | offen, Kurs 589,86 $ | 0,14 € |
| CLSK | Opening-Range-Ausbruch 30 Min | 11:10 5,67 $ | 5,44 $ | 6,12 $ | offen, Kurs 5,61 $ | -1,06 € |
| FDX | Opening-Range-Ausbruch 30 Min | 11:10 318,15 $ | 315,81 $ | 322,82 $ | offen, Kurs 318,02 $ | -0,09 € |
| LSCC | Opening-Range-Ausbruch 30 Min | 11:10 118,29 $ | 116,80 $ | 121,27 $ | offen, Kurs 117,86 $ | -0,41 € |
| MP | Opening-Range-Ausbruch 30 Min | 11:10 39,51 $ | 38,58 $ | 41,39 $ | offen, Kurs 39,50 $ | -0,09 € |
| NFLX | Opening-Range-Ausbruch 30 Min | 11:10 61,88 $ | 61,23 $ | 63,18 $ | offen, Kurs 61,53 $ | -0,61 € |
| SPY | Opening-Range-Ausbruch 30 Min | 11:10 739,33 $ | 736,51 $ | 744,96 $ | offen, Kurs 737,93 $ | -0,24 € |
| TECH | Opening-Range-Ausbruch 30 Min | 11:10 72,94 $ | 72,86 $ | 73,11 $ | offen, Kurs 72,90 $ | -0,11 € |
| TGT | Opening-Range-Ausbruch 30 Min | 11:10 171,39 $ | 169,64 $ | 174,88 $ | offen, Kurs 171,28 $ | -0,11 € |
| TXN | Opening-Range-Ausbruch 30 Min | 11:10 293,37 $ | 291,41 $ | 297,29 $ | offen, Kurs 292,11 $ | -0,48 € |
| AME | Opening-Range-Ausbruch 30 Min | 11:15 239,94 $ | 238,29 $ | 243,23 $ | offen, Kurs 239,55 $ | -0,21 € |
| CRWD | Opening-Range-Ausbruch 30 Min | 11:15 237,53 $ | 233,51 $ | 245,56 $ | offen, Kurs 235,85 $ | -0,76 € |
| NOK | Opening-Range-Ausbruch 30 Min | 11:15 8,08 $ | 8,00 $ | 8,24 $ | offen, Kurs 8,08 $ | -0,05 € |
| ZS | Opening-Range-Ausbruch 30 Min | 11:15 263,12 $ | 257,95 $ | 273,47 $ | offen, Kurs 261,28 $ | -0,75 € |
| ARWR | Opening-Range-Ausbruch 30 Min | 11:20 52,61 $ | 51,80 $ | 54,24 $ | offen, Kurs 52,58 $ | -0,10 € |
| COGT | Opening-Range-Ausbruch 30 Min | 11:20 39,07 $ | 38,20 $ | 40,81 $ | offen, Kurs 39,05 $ | -0,10 € |
| TIGO | Opening-Range-Ausbruch 30 Min | 11:20 82,16 $ | 81,10 $ | 84,28 $ | offen, Kurs 82,12 $ | -0,10 € |
| UGI | Opening-Range-Ausbruch 30 Min | 11:20 34,21 $ | 34,03 $ | 34,55 $ | offen, Kurs 34,19 $ | -0,10 € |
| WKC | Opening-Range-Ausbruch 30 Min | 11:20 36,94 $ | 36,61 $ | 37,60 $ | offen, Kurs 36,92 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.163 Aktien · 86 Handelstage · Lerntage Do 30.07.2026 bis Mo 19.10.2026 · **Prüftage Di 20.10.2026 bis Mo 30.11.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 97 | 57 % | +0,25 % | 23,95 € | -170,05 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 97 | 57 % | +0,24 % | 23,35 € | -170,65 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 97 | 57 % | +0,15 % | 14,25 € | -179,75 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 292 | 51 % | +0,05 % | 13,73 € | -570,27 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 317 | 51 % | +0,04 % | 12,80 € | -621,20 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 317 | 51 % | +0,03 % | 8,13 € | -625,87 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 317 | 51 % | +0,03 % | 8,13 € | -625,87 € | möglich | **ja** |
| 8 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 120 | 51 % | +0,11 % | 13,13 € | -226,87 € | möglich | nein |
| 9 | Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 10 % ATR · bis Schluss · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 103 | 18 % | +0,09 % | 9,12 € | -196,88 € | möglich | nein |
| 10 | Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 185 | 50 % | +0,05 % | 9,10 € | -360,90 € | möglich | nein |
| 11 | Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 2× normal | 186 | 50 % | +0,05 % | 8,89 € | -363,11 € | möglich | nein |
| 12 | Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 186 | 50 % | +0,05 % | 8,89 € | -363,11 € | möglich | nein |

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
