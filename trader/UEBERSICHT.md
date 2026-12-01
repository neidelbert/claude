# Trader-Übersicht

Stand: Di 01.12. 07:32 Uhr ET (13:32 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: vor der Eröffnung (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 01.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 311 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46570311521)) |
| ORB-Scan | Mo 30.11. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 43 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46368043204)) |
| Labor live | Mo 30.11. 16:00 Uhr ET (22:00 Uhr MEZ) | OK – Tagesbilanz: 1.999 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/46411502921)) |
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

## ORB-Scan – 2026-11-30 10:10 ET

Quelle: Treffer des Morgen-Scans · 220 nutzbare Charts · **43 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | BB | 9,22 $ | 9,01 $ – 9,20 $ | +0,16 % |
| 9:50 AM | BN | 41,65 $ | 41,39 $ – 41,64 $ | +0,02 % |
| 9:50 AM | DOC | 20,94 $ | 20,81 $ – 20,93 $ | +0,05 % |
| 9:50 AM | EMBJ | 19,27 $ | 19,02 $ – 19,26 $ | +0,05 % |
| 9:50 AM | FIGS | 23,09 $ | 22,40 $ – 22,95 $ | +0,61 % |
| 9:50 AM | HONA | 169,98 $ | 166,73 $ – 169,31 $ | +0,40 % |
| 9:50 AM | IP | 34,03 $ | 33,06 $ – 33,96 $ | +0,19 % |
| 9:50 AM | IVZ | 29,45 $ | 29,11 $ – 29,42 $ | +0,10 % |
| 9:50 AM | KSS | 28,73 $ | 27,86 $ – 28,68 $ | +0,16 % |
| 9:50 AM | LFTO | 25,37 $ | 23,20 $ – 24,81 $ | +2,26 % |
| 9:50 AM | PAGS | 8,59 $ | 8,29 $ – 8,53 $ | +0,70 % |
| 9:50 AM | PSNL | 15,07 $ | 14,68 $ – 15,00 $ | +0,47 % |
| 9:50 AM | RES | 5,63 $ | 5,55 $ – 5,62 $ | +0,09 % |
| 9:50 AM | SBS | 5,41 $ | 5,36 $ – 5,41 $ | +0,09 % |
| 9:50 AM | STNE | 8,34 $ | 8,02 $ – 8,30 $ | +0,54 % |
| 9:50 AM | SW | 43,46 $ | 42,64 $ – 43,33 $ | +0,30 % |
| 9:50 AM | SYM | 39,79 $ | 38,95 $ – 39,54 $ | +0,63 % |
| 9:50 AM | TECH | 72,86 $ | 72,82 $ – 72,85 $ | +0,01 % |
| 9:50 AM | VRNS | 49,58 $ | 49,40 $ – 49,54 $ | +0,07 % |
| 9:55 AM | BEN | 34,66 $ | 34,26 $ – 34,63 $ | +0,09 % |
| 9:55 AM | ERAS | 17,40 $ | 16,87 $ – 17,33 $ | +0,40 % |
| 9:55 AM | GPK | 11,97 $ | 11,75 $ – 11,94 $ | +0,21 % |
| 9:55 AM | GTX | 21,19 $ | 20,81 $ – 21,09 $ | +0,50 % |
| 9:55 AM | MUX | 9,83 $ | 9,56 $ – 9,80 $ | +0,31 % |
| 9:55 AM | NTSK | 29,15 $ | 28,10 $ – 28,96 $ | +0,64 % |
| 9:55 AM | VERA | 34,98 $ | 34,13 $ – 34,93 $ | +0,14 % |
| 10:00 AM | AMBA | 36,50 $ | 35,00 $ – 36,12 $ | +1,05 % |
| 10:00 AM | BLMN | 10,86 $ | 10,64 $ – 10,85 $ | +0,09 % |
| 10:00 AM | GFI | 35,83 $ | 35,21 $ – 35,58 $ | +0,70 % |
| 10:00 AM | IAG | 17,24 $ | 16,92 $ – 17,18 $ | +0,35 % |

… und 13 weitere in [orb.json](orb.json).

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

## Labor live – Mo 30.11.2026, Stand 16:00 Uhr ET

364 Aktien beobachtet · 1.999 Spielgeld-Trades aller Varianten · 0 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 0 | -1,00 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 1 | 0 | -1,00 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 1 | 0 | -1,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 10 % ATR · bis Schluss · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 11 | 0 | -13,22 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 5 | 0 | -4,77 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 4× normal | 1 | 0 | -2,04 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -1,72 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| MU | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 688,64 $ | 681,67 $ | – | Stopp 10:35 Uhr | -1,06 € |
| NAVN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 28,79 $ | 28,63 $ | – | Stopp 9:40 Uhr | -2,25 € |
| NTSK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 28,86 $ | 28,67 $ | – | Stopp 9:40 Uhr | -1,42 € |
| RBRK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 118,30 $ | 117,45 $ | – | Stopp 9:40 Uhr | -2,19 € |
| SNDK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 94,17 $ | 92,92 $ | – | Stopp 9:45 Uhr | -1,37 € |
| VRT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 186,82 $ | 185,10 $ | – | Stopp 9:45 Uhr | -0,97 € |
| XP | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:45 17,67 $ | 17,18 $ | 19,14 $ | Schluss 15:55 Uhr | -1,72 € |
| KSS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 28,69 $ | 28,54 $ | – | Stopp 9:55 Uhr | -0,60 € |
| NTSK | News-Sprung: Lücke ≥ 4 % | 9:50 28,88 $ | 28,10 $ | 30,06 $ | Schluss 15:55 Uhr | -1,00 € |
| NTSK | News-Sprung: Lücke ≥ 4 % | 9:50 28,88 $ | 28,10 $ | 30,45 $ | Schluss 15:55 Uhr | -1,00 € |
| NTSK | News-Sprung: Lücke ≥ 4 % | 9:50 28,88 $ | 28,10 $ | 31,23 $ | Schluss 15:55 Uhr | -1,00 € |
| OKTA | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 215,60 $ | 214,18 $ | – | Schluss 15:55 Uhr | 0,38 € |
| SNOW | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:05 286,81 $ | 285,21 $ | – | Stopp 10:10 Uhr | -0,61 € |
| TME | Ausbruch 30 Min | 10:10 10,48 $ | 10,31 $ | 10,81 $ | Stopp 15:00 Uhr | -1,63 € |
| ANF | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:20 189,34 $ | 188,33 $ | – | Stopp 10:30 Uhr | -0,59 € |
| OKTA | Ausbruch 30 Min | 10:20 216,75 $ | 210,76 $ | 228,74 $ | Schluss 15:55 Uhr | -0,16 € |
| NTSK | Opening-Range-Ausbruch 30 Min | 10:35 29,19 $ | 28,10 $ | 31,37 $ | Schluss 15:55 Uhr | -2,04 € |
| NTSK | Ausbruch 30 Min | 10:35 29,19 $ | 28,10 $ | 31,37 $ | Schluss 15:55 Uhr | -2,04 € |
| RBRK | Ausbruch 30 Min | 10:40 118,89 $ | 114,76 $ | 127,15 $ | Schluss 15:55 Uhr | -1,53 € |
| G | Ausbruch 30 Min | 11:10 44,79 $ | 44,29 $ | 45,78 $ | Schluss 15:55 Uhr | 0,59 € |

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
