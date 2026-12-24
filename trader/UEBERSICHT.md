# Trader-Übersicht

Stand: Do 24.12. 16:23 Uhr ET (22:23 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: geschlossen (Handelszeit 09:30 bis 13:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 24.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 271 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51493595348)) |
| ORB-Scan | Do 24.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 90 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51538090602)) |
| Labor live | Do 24.12. 13:00 Uhr ET (19:00 Uhr MEZ) | OK – Tagesbilanz: 3.573 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/51587059328)) |
| Labor | Do 24.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 0 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/51587059328)) |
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

## ORB-Scan – 2026-12-24 10:10 ET

Quelle: Treffer des Morgen-Scans · 241 nutzbare Charts · **90 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ANET | 234,24 $ | 231,45 $ – 233,80 $ | +0,19 % |
| 9:50 AM | ATEC | 8,21 $ | 8,09 $ – 8,19 $ | +0,31 % |
| 9:50 AM | BSM | 13,35 $ | 13,21 $ – 13,32 $ | +0,26 % |
| 9:50 AM | CARS | 17,00 $ | 16,98 $ – 16,99 $ | +0,06 % |
| 9:50 AM | DIS | 135,90 $ | 135,25 $ – 135,89 $ | +0,01 % |
| 9:50 AM | EMBJ | 20,54 $ | 20,34 $ – 20,53 $ | +0,02 % |
| 9:50 AM | F | 12,62 $ | 12,56 $ – 12,62 $ | +0,04 % |
| 9:50 AM | HONA | 174,16 $ | 171,92 $ – 173,65 $ | +0,29 % |
| 9:50 AM | HYMC | 17,53 $ | 17,20 $ – 17,51 $ | +0,11 % |
| 9:50 AM | LNC | 39,53 $ | 39,12 $ – 39,48 $ | +0,14 % |
| 9:50 AM | MHD | 10,00 $ | 9,92 $ – 9,99 $ | +0,10 % |
| 9:50 AM | NTAP | 204,04 $ | 202,12 $ – 203,97 $ | +0,03 % |
| 9:50 AM | NVDA | 143,21 $ | 139,88 $ – 142,36 $ | +0,60 % |
| 9:50 AM | PCG | 14,91 $ | 14,82 $ – 14,91 $ | +0,03 % |
| 9:50 AM | SBRA | 22,48 $ | 22,34 $ – 22,47 $ | +0,07 % |
| 9:50 AM | SMCI | 27,96 $ | 27,26 $ – 27,74 $ | +0,80 % |
| 9:50 AM | USA | 5,70 $ | 5,65 $ – 5,70 $ | +0,09 % |
| 9:50 AM | WYFI | 7,61 $ | 6,76 $ – 7,60 $ | +0,13 % |
| 9:55 AM | AB | 31,80 $ | 31,28 $ – 31,79 $ | +0,04 % |
| 9:55 AM | ALM | 9,01 $ | 8,57 $ – 9,00 $ | +0,11 % |
| 9:55 AM | ATEN | 47,45 $ | 46,72 $ – 47,38 $ | +0,14 % |
| 9:55 AM | BIP | 50,84 $ | 50,29 $ – 50,72 $ | +0,24 % |
| 9:55 AM | CGEM | 7,75 $ | 7,35 $ – 7,62 $ | +1,71 % |
| 9:55 AM | COHR | 259,99 $ | 254,06 $ – 258,97 $ | +0,39 % |
| 9:55 AM | CRWV | 56,84 $ | 54,90 $ – 56,60 $ | +0,42 % |
| 9:55 AM | DLR | 174,64 $ | 173,38 $ – 174,18 $ | +0,26 % |
| 9:55 AM | EQPT | 18,36 $ | 17,84 $ – 18,31 $ | +0,31 % |
| 9:55 AM | FLUT | 73,44 $ | 71,53 $ – 73,38 $ | +0,08 % |
| 9:55 AM | FTNT | 203,51 $ | 199,89 $ – 202,90 $ | +0,30 % |
| 9:55 AM | GE | 359,23 $ | 355,29 $ – 358,80 $ | +0,12 % |

… und 60 weitere in [orb.json](orb.json).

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

## Labor live – Do 24.12.2026, Stand 13:00 Uhr ET

397 Aktien beobachtet · 3.573 Spielgeld-Trades aller Varianten · 0 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 0 | 0 | 0,00 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 0 | 0 | 0,00 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 0 | 0 | 0,00 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 16 | 0 | -5,69 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 3 | 0 | 2,08 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 218 | 0 | -28,90 € |
| Stocks in Play (Studie): Top 10 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 1 | 0 | -0,67 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -1,25 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 9 | 0 | -0,03 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| CLF | Opening-Range-Ausbruch 30 Min | 11:25 13,58 $ | 13,38 $ | 13,99 $ | Schluss 12:55 Uhr | 0,35 € |
| DAL | Opening-Range-Ausbruch 30 Min | 11:25 84,65 $ | 83,50 $ | 86,96 $ | Schluss 12:55 Uhr | -0,51 € |
| HOMB | Opening-Range-Ausbruch 30 Min | 11:25 25,68 $ | 25,45 $ | 26,15 $ | Schluss 12:55 Uhr | 0,17 € |
| PAGS | Opening-Range-Ausbruch 30 Min | 11:25 7,98 $ | 7,90 $ | 8,14 $ | Schluss 12:55 Uhr | -0,10 € |
| RIVN | Opening-Range-Ausbruch 30 Min | 11:25 13,25 $ | 13,04 $ | 13,66 $ | Stopp 12:55 Uhr | -1,61 € |
| FHB | Opening-Range-Ausbruch 30 Min | 11:30 21,45 $ | 21,24 $ | 21,86 $ | Schluss 12:55 Uhr | -0,05 € |
| FNB | Opening-Range-Ausbruch 30 Min | 11:30 15,19 $ | 15,06 $ | 15,46 $ | Schluss 12:55 Uhr | -0,27 € |
| NOW | Opening-Range-Ausbruch 30 Min | 11:30 80,22 $ | 78,50 $ | 83,66 $ | Schluss 12:55 Uhr | -0,15 € |
| UAL | Opening-Range-Ausbruch 30 Min | 11:30 108,90 $ | 106,95 $ | 112,81 $ | Schluss 12:55 Uhr | -0,76 € |
| MC | Opening-Range-Ausbruch 30 Min | 11:35 45,29 $ | 44,78 $ | 46,32 $ | Schluss 12:55 Uhr | 0,01 € |
| MRK | Opening-Range-Ausbruch 30 Min | 11:35 138,75 $ | 137,73 $ | 140,80 $ | Schluss 12:55 Uhr | 0,11 € |
| SBUX | Opening-Range-Ausbruch 30 Min | 11:40 106,48 $ | 105,52 $ | 108,39 $ | Schluss 12:55 Uhr | 0,04 € |
| COHR | Erholung: Lücke nach unten ≥ 3 % | 11:45 260,20 $ | 254,06 $ | 272,48 $ | Schluss 12:55 Uhr | -0,92 € |
| GDS | Opening-Range-Ausbruch 30 Min | 11:50 13,84 $ | 13,41 $ | 14,69 $ | Schluss 12:55 Uhr | -2,85 € |
| SHC | Opening-Range-Ausbruch 30 Min | 11:50 17,99 $ | 17,61 $ | 18,75 $ | Schluss 12:55 Uhr | -0,54 € |
| BMY | Opening-Range-Ausbruch 30 Min | 12:00 56,29 $ | 55,95 $ | 56,96 $ | Schluss 12:55 Uhr | 0,34 € |
| FIG | Erholung: Lücke nach unten ≥ 3 % | 12:00 14,23 $ | 14,10 $ | 14,51 $ | Schluss 12:55 Uhr | -0,80 € |
| WFC | Opening-Range-Ausbruch 30 Min | 12:00 79,87 $ | 79,32 $ | 80,98 $ | Schluss 12:55 Uhr | -0,20 € |
| VNDA | Erholung: Lücke nach unten ≥ 3 % | 12:15 5,14 $ | 5,01 $ | 5,40 $ | Schluss 12:55 Uhr | 0,53 € |
| FIVE | Erholung: Lücke nach unten ≥ 3 % | 13:00 171,30 $ | 169,21 $ | 175,48 $ | Schluss 13:00 Uhr | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.758 Aktien · 104 Handelstage · Lerntage Do 30.07.2026 bis Mi 04.11.2026 · **Prüftage Do 05.11.2026 bis Do 24.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.552 | 48 % | +0,27 % | 424,72 € | -2.679,28 € | unwahrscheinlich | nein |
| 2 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.714 | 48 % | +0,27 % | 465,97 € | -2.962,03 € | unwahrscheinlich | nein |
| 3 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.714 | 55 % | +0,18 % | 313,79 € | -3.114,21 € | unwahrscheinlich | nein |
| 4 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.714 | 43 % | +0,14 % | 248,09 € | -3.179,91 € | unwahrscheinlich | nein |
| 5 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 1R | 1.714 | 53 % | +0,06 % | 100,24 € | -3.327,76 € | möglich | nein |
| 6 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 152 | 49 % | -0,01 % | -2,19 € | -306,19 € | möglich | nein |
| 7 | Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 1.825 | 43 % | -0,02 % | -39,03 € | -3.689,03 € | möglich | nein |
| 8 | Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 1,5R | 1.825 | 43 % | -0,02 % | -41,79 € | -3.691,79 € | möglich | nein |
| 9 | Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 494 | 38 % | -0,04 % | -19,18 € | -1.007,18 € | möglich | nein |
| 10 | Stocks in Play (Studie): Top 10 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 250 | 38 % | -0,04 % | -11,29 € | -511,29 € | möglich | nein |
| 11 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 152 | 48 % | -0,05 % | -7,74 € | -311,74 € | möglich | nein |
| 12 | Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 16.924 | 44 % | -0,07 % | -1.206,90 € | -35.054,90 € | unwahrscheinlich | nein |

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
