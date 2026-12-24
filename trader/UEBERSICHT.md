# Trader-Übersicht

Stand: Do 24.12. 07:32 Uhr ET (13:32 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: vor der Eröffnung (Handelszeit 09:30 bis 13:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 24.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 271 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51493595348)) |
| ORB-Scan | Mi 23.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 83 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51269633608)) |
| Labor live | Mi 23.12. 16:00 Uhr ET (22:00 Uhr MEZ) | OK – Tagesbilanz: 2.343 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/51323308142)) |
| Labor | Mi 23.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 3 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/51323308142)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mi 23.12.2026

5.903 Aktien in der Liste · 5.903 Charts geladen · 1.241 liquide (ab 5 $ und 1.000.000 Aktien) · 1.239 gescannt · **271 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 126 | SPCX, AMZN, PLTR, CRWV, NFLX, PANW, BRK.B, V |
| `bull_flag` | 12 | CSCO, LSCC, CPRT, JBL, ORKA, CELH, SKYD, RMBS |
| `reclaim_ma20` | 89 | NVDA, MSFT, TSM, COHR, ABBV, QCOM, WFC, BAC |
| `oversold` | 40 | CRM, LEN, FIVE, WSM, ADM, FIG, PATH, LYB |
| `oversold_bounce` | 32 | LEN, FIVE, WSM, BHF, BBWI, EMBJ, RH, FNB |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| NVDA | 140,81 $ | 46,7 | `reclaim_ma20` |
| SPCX | 154,91 $ | 62,2 | `breakout_20d` |
| AMZN | 273,24 $ | 63,2 | `breakout_20d` |
| MSFT | 460,21 $ | 46,9 | `reclaim_ma20` |
| CSCO | 131,09 $ | 75,1 | `bull_flag` |
| PLTR | 207,83 $ | 68,6 | `breakout_20d` |
| TSM | 349,85 $ | 47,8 | `reclaim_ma20` |
| CRWV | 55,74 $ | 56,8 | `breakout_20d` |
| NFLX | 64,75 $ | 61,5 | `breakout_20d` |
| PANW | 496,60 $ | 71,4 | `breakout_20d` |
| BRK.B | 585,42 $ | 62,8 | `breakout_20d` |
| V | 440,76 $ | 62,9 | `breakout_20d` |
| COHR | 261,73 $ | 53,5 | `reclaim_ma20` |
| DIS | 134,94 $ | 68,1 | `breakout_20d` |
| SHOP | 178,48 $ | 69,8 | `breakout_20d` |
| ANET | 231,83 $ | 68,5 | `breakout_20d` |
| ABBV | 290,74 $ | 54,4 | `reclaim_ma20` |
| QCOM | 164,19 $ | 50,5 | `reclaim_ma20` |
| GE | 356,07 $ | 61,9 | `breakout_20d` |
| CRM | 153,80 $ | 21,8 | `oversold` |

Alle 271 Treffer: [watchlist.json](watchlist.json)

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

Bewegung seit gestern: AMZN +0,15 % · **CRWV +6,64 %** · CSCO +0,36 % · MSFT +0,28 % · NFLX +2,45 % · **NVDA +4,36 %** · PANW +0,75 % · PLTR +1,01 % · **SPCX +3,03 %** · TSM +0,80 %

- 24.12. 07:23 Uhr ET · **AMZN** · [These Companies Cut Thousands Of Jobs In 2026. What Happened To Their Share Prices?](https://www.ibtimes.com/major-companies-job-cuts-ai-investment-2026-3811254?.tsrc=rss) · earnings
- 24.12. 07:20 Uhr ET · **NVDA** · [Stifel Raises SpaceX Stock Target to $225 After Starship Success](https://finance.yahoo.com/markets/stocks/articles/stifel-raises-spacex-stock-target-122057560.html?.tsrc=rss)
- 24.12. 07:20 Uhr ET · **NVDA** · [Here's the Price at Which Nvidia Stock Becomes a Screaming Buy for 2027](https://www.fool.com/investing/2026/12/24/heres-the-price-at-which-nvidia-stock-becomes-a-screaming-buy-for-2027/?.tsrc=rss)
- 24.12. 07:20 Uhr ET · **NVDA** · [Here's What a $5,000 Investment in SpaceX Could Be Worth by 2030](https://www.fool.com/investing/2026/12/24/here-s-what-a-usd5-000-investment-in-spacex-could-be-worth-by-2030/?.tsrc=rss)
- 24.12. 07:20 Uhr ET · **NVDA** · [Nike Is the Dow's Biggest Loser of 2026. Is It a Buy Before 2027?](https://www.fool.com/investing/2026/12/24/nike-is-the-dows-biggest-loser-of-2026-is-it-a-buy-before-2027/?.tsrc=rss)
- 24.12. 07:20 Uhr ET · **NVDA** · [Market Timing Is Overrated: History Is Clear Why](https://www.fool.com/investing/2026/12/24/market-timing-is-overrated-history-is-clear-why/?.tsrc=rss)
- 24.12. 07:07 Uhr ET · **CRWV** · [CoreWeave Cratered 50% in 6 Months: This Citizens Analyst Predicts 220% Gains From Here](https://247wallst.com/investing/2026/12/24/coreweave-cratered-50-in-6-months-this-citizens-analyst-predicts-220-gains-from-here/?.tsrc=rss)
- 24.12. 07:03 Uhr ET · **SPCX** · [SpaceX finally gives investors what they were waiting for](https://www.thestreet.com/investing/stocks/spacex-finally-gives-investors-what-they-were-waiting-for?.tsrc=rss)
- 24.12. 07:00 Uhr ET · **AMZN** · [‘I bought a £1,000 MacBook from Amazon but all I got was an A4 notepad’](https://uk.finance.yahoo.com/news/bought-1-000-macbook-amazon-120000064.html?.tsrc=rss)
- 24.12. 07:00 Uhr ET · **MSFT** · [The 10 biggest AI moments of 2026, ranked](https://finance.yahoo.com/video/10-biggest-ai-moments-2026-120000276.html?.tsrc=rss)
- 24.12. 06:58 Uhr ET · **NVDA** · [Apple tipped to become first $6 trillion company by late August](https://www.proactiveinvestors.com/companies/news/1104076/apple-tipped-to-become-first-6-trillion-company-by-late-august-1104076.html?.tsrc=rss)
- 24.12. 06:42 Uhr ET · **SPCX** · [Rocket Lab's Backlog Has Never Been Bigger, and Its Stock Is Down More Than 60%. Here's What Has to Happen for the Two to Meet.](https://www.fool.com/investing/2026/12/24/rocket-labs-backlog-has-never-been-bigger-and-its-stock-is-down-more-than-60-heres-what-has-to-happen-for-the-two-to-meet/?.tsrc=rss)
- 24.12. 06:40 Uhr ET · **NVDA** · [Michael Burry Bets on Broadcom After Exiting Nvidia](https://finance.yahoo.com/markets/stocks/articles/michael-burry-bets-broadcom-exiting-114059054.html?.tsrc=rss)
- 24.12. 06:39 Uhr ET · **NVDA** · [Good News For Nvidia Stock Investors](https://finance.yahoo.com/markets/stocks/articles/good-news-nvidia-stock-investors-113956022.html?.tsrc=rss) · legal
- 24.12. 06:35 Uhr ET · **NVDA** · [Breakfast News: 4 Stocks That Surprised Us in 2026](https://www.fool.com/investing/breakfast-news/2026/12/24/breakfast-news/?.tsrc=rss)
- 24.12. 06:35 Uhr ET · **NVDA** · [SoundHound AI Stock Is Down 88% From Its Peak Heading Into 2027. Buy the Dip, or Run for the Hills?](https://www.fool.com/investing/2026/12/24/soundhound-ai-stock-down-88-from-peak-heading-into-2027-buy-dip-run-hills/?.tsrc=rss)
- 24.12. 06:30 Uhr ET · **PANW** · [Yorkville Ives maintains 'outperform' rating on Palo Alto Networks on AI threats and quantum security](https://www.proactiveinvestors.com/companies/news/1104079/yorkville-ives-maintains-outperform-rating-on-palo-alto-networks-on-ai-threats-and-quantum-security-1104079.html?.tsrc=rss) · analyst
- 24.12. 06:27 Uhr ET · **NVDA** · [Michael Burry Has a Bullish Message for Broadcom Stock Fans](https://finance.yahoo.com/markets/stocks/articles/michael-burry-bullish-message-broadcom-112710780.html?.tsrc=rss)
- 24.12. 06:20 Uhr ET · **NVDA** · [2 AI Chip Stocks That Could Help Make You a Fortune in 2027](https://www.fool.com/investing/2026/12/24/2-ai-chip-stocks-that-could-help-make-you-a-fortune-in-2027/?.tsrc=rss)
- 24.12. 06:12 Uhr ET · **MSFT** · [Nearly 45% of the Vanguard Information Technology ETF Sits in Just 3 Stocks. Here's What That Means for Investors.](https://www.fool.com/investing/2026/12/24/nearly-45-of-the-vanguard-information-technology-etf-sits-in-just-3-stocks-here-s-what-that-means-for-investors/?.tsrc=rss)
- 24.12. 06:08 Uhr ET · **NVDA** · [Singapore To Reportedly Charge Nvidia Customer Megaspeed As Alleged China Chip-Smuggling Scandal Widens](https://stocktwits.com/news-articles/markets/equity/singapore-to-reportedly-charge-nvidia-customer-megaspeed-as-alleged-china-chip-smuggling-scandal-widens/cNdkAXjRaJE?.tsrc=rss) · analyst
- 24.12. 06:04 Uhr ET · **NVDA** · [Here's How Much Gen Xers Now Have Saved for Retirement. Where Do You Stand?](https://www.fool.com/retirement/2026/12/24/here-s-how-much-gen-xers-now-have-saved-for-retirement-where-do-you-stand/?.tsrc=rss)
- 24.12. 06:00 Uhr ET · **CSCO** · [Former CFTC Chair: Nothing you do with money is private anymore](https://finance.yahoo.com/video/former-cftc-chair-nothing-money-110000149.html?.tsrc=rss) · risk
- 24.12. 06:00 Uhr ET · **NVDA** · [From whither the loonie to whether AI will crash, 5 predictions for 2027](https://financialpost.com/investing/from-whither-the-loonie-to-whether-ai-will-crash-5-predictions-for-2027/?.tsrc=rss) · earnings
- 24.12. 05:50 Uhr ET · **AMZN** · [Amazon vs. Walmart: The Holiday Shopping Boom Is Heating Up. Which Stock Wins in 2027?](https://www.fool.com/coverage/better-buy/2026/12/24/amazon-vs-walmart-the-holiday-shopping-boom-is-heating-up-which-stock-wins-in-2027/?.tsrc=rss)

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

## Labor live – Mi 23.12.2026, Stand 16:00 Uhr ET

430 Aktien beobachtet · 2.343 Spielgeld-Trades aller Varianten · 0 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -0,67 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 0 | -0,67 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 3 | 0 | 2,05 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 2 | 0 | -4,02 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 10 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 8 | 0 | -0,37 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 104 | 0 | -3,49 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 2 | 0 | -4,02 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| CMG | Opening-Range-Ausbruch 30 Min | 11:25 37,11 $ | 36,74 $ | 37,86 $ | Schluss 15:55 Uhr | -0,10 € |
| DINO | Opening-Range-Ausbruch 30 Min | 11:25 88,56 $ | 87,25 $ | 91,19 $ | Schluss 15:55 Uhr | -0,57 € |
| RBRK | Opening-Range-Ausbruch 30 Min | 11:25 142,33 $ | 138,05 $ | 150,89 $ | Schluss 15:55 Uhr | -1,12 € |
| RELY | Opening-Range-Ausbruch 30 Min | 11:25 26,90 $ | 26,49 $ | 27,72 $ | Schluss 15:55 Uhr | 1,83 € |
| SAIL | Opening-Range-Ausbruch 30 Min | 11:25 28,00 $ | 27,40 $ | 29,21 $ | Schluss 15:55 Uhr | -0,89 € |
| CVX | Opening-Range-Ausbruch 30 Min | 11:30 209,08 $ | 206,66 $ | 213,93 $ | Schluss 15:55 Uhr | -0,46 € |
| LULU | Opening-Range-Ausbruch 30 Min | 11:30 93,34 $ | 91,51 $ | 97,00 $ | Schluss 15:55 Uhr | 1,90 € |
| PLTR | Opening-Range-Ausbruch 30 Min | 11:30 207,78 $ | 203,33 $ | 216,68 $ | Schluss 15:55 Uhr | -0,19 € |
| CVI | Opening-Range-Ausbruch 30 Min | 11:35 25,73 $ | 25,27 $ | 26,66 $ | Schluss 15:55 Uhr | -0,29 € |
| S | Opening-Range-Ausbruch 30 Min | 11:35 34,58 $ | 33,96 $ | 35,81 $ | Schluss 15:55 Uhr | -1,27 € |
| TSLA | Opening-Range-Ausbruch 30 Min | 11:35 392,90 $ | 386,02 $ | 406,66 $ | Schluss 15:55 Uhr | 0,35 € |
| COIN | Opening-Range-Ausbruch 30 Min | 11:40 97,74 $ | 95,82 $ | 101,59 $ | Schluss 15:55 Uhr | 0,21 € |
| BLSH | Opening-Range-Ausbruch 30 Min | 11:45 25,09 $ | 24,60 $ | 26,08 $ | Schluss 15:55 Uhr | 2,17 € |
| VRT | Opening-Range-Ausbruch 30 Min | 11:45 181,75 $ | 177,82 $ | 189,61 $ | Schluss 15:55 Uhr | 2,17 € |
| ABT | Opening-Range-Ausbruch 30 Min | 11:55 107,16 $ | 106,60 $ | 108,29 $ | Stopp 13:25 Uhr | -0,58 € |
| CNC | Opening-Range-Ausbruch 30 Min | 11:55 64,27 $ | 63,21 $ | 66,40 $ | Schluss 15:55 Uhr | -0,43 € |
| ATEC | Opening-Range-Ausbruch 30 Min | 12:00 8,11 $ | 7,95 $ | 8,42 $ | Stopp 13:25 Uhr | -1,97 € |
| ISRG | Opening-Range-Ausbruch 30 Min | 12:00 435,10 $ | 432,00 $ | 441,31 $ | Schluss 15:55 Uhr | 0,21 € |
| MDT | Opening-Range-Ausbruch 30 Min | 12:00 93,48 $ | 92,70 $ | 95,03 $ | Stopp 13:30 Uhr | -0,88 € |
| SHC | Opening-Range-Ausbruch 30 Min | 12:00 17,30 $ | 17,06 $ | 17,78 $ | Schluss 15:55 Uhr | 1,66 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.729 Aktien · 103 Handelstage · Lerntage Do 30.07.2026 bis Mi 04.11.2026 · **Prüftage Do 05.11.2026 bis Mi 23.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 145 | 49 % | +0,07 % | 10,14 € | -279,86 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 145 | 49 % | +0,06 % | 8,10 € | -281,90 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 145 | 49 % | +0,05 % | 6,72 € | -283,28 € | möglich | **ja** |
| 4 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.658 | 48 % | +0,29 % | 477,59 € | -2.838,41 € | unwahrscheinlich | nein |
| 5 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.500 | 48 % | +0,28 % | 422,06 € | -2.577,94 € | unwahrscheinlich | nein |
| 6 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.658 | 55 % | +0,20 % | 328,21 € | -2.987,79 € | unwahrscheinlich | nein |
| 7 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.658 | 43 % | +0,16 % | 267,94 € | -3.048,06 € | unwahrscheinlich | nein |
| 8 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 1R | 1.658 | 53 % | +0,07 % | 111,47 € | -3.204,53 € | möglich | nein |
| 9 | Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 1.727 | 42 % | -0,03 % | -58,04 € | -3.512,04 € | möglich | nein |
| 10 | Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 1,5R | 1.727 | 43 % | -0,04 % | -65,59 € | -3.519,59 € | möglich | nein |
| 11 | Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 16.085 | 44 % | -0,07 % | -1.046,88 € | -33.216,88 € | unwahrscheinlich | nein |
| 12 | Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R | 16.246 | 44 % | -0,07 % | -1.062,68 € | -33.554,68 € | unwahrscheinlich | nein |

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
