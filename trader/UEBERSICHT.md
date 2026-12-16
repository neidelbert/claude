# Trader-Übersicht

Stand: Mi 16.12. 10:51 Uhr ET (16:51 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mi 16.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 375 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49734562454)) |
| ORB-Scan | Mi 16.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 42 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49764720903)) |
| Labor live | Mi 16.12. 10:50 Uhr ET (16:50 Uhr MEZ) | OK – 2.507 Trades, 2.024 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/49764720903)) |
| Labor | Di 15.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 9 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/49576437217)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 14.12.2026

5.907 Aktien in der Liste · 5.907 Charts geladen · 1.536 liquide (ab 5 $ und 1.000.000 Aktien) · 1.533 gescannt · **375 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 61 | SPCX, RYTM, SHOP, MCD, HWM, LSCC, RKT, CVNA |
| `bull_flag` | 80 | CSCO, APP, DIS, ANET, AMGN, RKLB, INSM, ABSI |
| `reclaim_ma20` | 57 | STX, TJX, DDOG, LNG, PRM, CDNS, PCG, PLD |
| `oversold` | 170 | MSFT, JPM, BAC, XOM, CVX, MSTR, UBER, CRM |
| `oversold_bounce` | 37 | NOW, ROST, HBAN, PATH, TEAM, HUBS, AEE, FIS |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 146,95 $ | 58,0 | `breakout_20d` |
| MSFT | 428,19 $ | 29,2 | `oversold` |
| JPM | 294,09 $ | 25,3 | `oversold` |
| CSCO | 119,01 $ | 67,3 | `bull_flag` |
| RYTM | 127,75 $ | 69,1 | `breakout_20d` |
| BAC | 44,26 $ | 22,0 | `oversold` |
| SHOP | 164,23 $ | 62,9 | `breakout_20d` |
| XOM | 151,23 $ | 29,0 | `oversold` |
| APP | 431,93 $ | 61,1 | `bull_flag` |
| STX | 525,71 $ | 47,0 | `reclaim_ma20` |
| DIS | 132,21 $ | 70,1 | `bull_flag` |
| CVX | 196,88 $ | 28,3 | `oversold` |
| MSTR | 59,05 $ | 27,3 | `oversold` |
| UBER | 60,23 $ | 28,0 | `oversold` |
| CRM | 164,50 $ | 23,7 | `oversold` |
| ANET | 189,23 $ | 50,9 | `bull_flag` |
| BA | 151,17 $ | 29,6 | `oversold` |
| AMGN | 474,83 $ | 56,3 | `bull_flag` |
| C | 106,32 $ | 27,7 | `oversold` |
| TJX | 138,39 $ | 51,2 | `reclaim_ma20` |

Alle 375 Treffer: [watchlist.json](watchlist.json)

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

Bewegung seit gestern: APP +0,14 % · BAC -0,11 % · CSCO -0,48 % · JPM -1,25 % · MSFT -1,38 % · RYTM -0,13 % · SHOP +2,61 % · SPCX +1,57 % · STX -2,86 % · **XOM -3,04 %**

- 16.12. 07:15 Uhr ET · **SPCX** · [Dow Jones Futures: Techs Signal Strong Open Again, What Could Go Wrong? Anthropic, Nvidia Rise](https://finance.yahoo.com/m/b6d32695-5725-3fdd-affc-b5d61500670b/dow-jones-futures%3A-techs.html?.tsrc=rss) · macro
- 16.12. 07:07 Uhr ET · **JPM** · [JPMorgan Now Has Wall Street’s Lowest S&P 500 Target for 2027](https://247wallst.com/investing/2026/12/16/jpmorgan-now-has-wall-streets-lowest-sp-500-target-for-2027/?.tsrc=rss) · earnings
- 16.12. 07:05 Uhr ET · **MSFT** · [Prediction: This Company Will Surpass Apple as the World's Largest in 2027](https://www.fool.com/investing/2026/12/16/prediction-company-surpass-apple-world-largest-2027-nvidia/?.tsrc=rss)
- 16.12. 07:03 Uhr ET · **JPM** · [MiniMed to Participate in J.P. Morgan 2027 Healthcare Conference](https://finance.yahoo.com/healthcare/articles/minimed-participate-j-p-morgan-120300992.html?.tsrc=rss)
- 16.12. 07:00 Uhr ET · **MSFT** · [AROBS signed an agreement to acquire Carl Zeiss Digital Innovation GmbH, strengthening its DACH footprint in MedTech, semiconductors, pharma and industrial manufacturing](https://finance.yahoo.com/technology/articles/arobs-signed-agreement-acquire-carl-120000990.html?.tsrc=rss) · deal
- 16.12. 06:48 Uhr ET · **BAC** · [CCI approves Bank of America Group’s planned investment in Jio Credit](https://www.retailbankerinternational.com/news/cci-bank-of-america-group-jio-credit/?.tsrc=rss) · regulatory
- 16.12. 06:48 Uhr ET · **MSFT** · [Billionaire Bill Ackman Says Some Of His Best Businesses Haven’t Been This Cheap Since March 2020. Here Are His Biggest Bets](https://247wallst.com/investing/2026/12/16/billionaire-bill-ackman-says-some-of-his-best-businesses-havent-been-this-cheap-since-march-2020-here-are-his-biggest-bets/?.tsrc=rss)
- 16.12. 06:45 Uhr ET · **MSFT** · [US Traders Can Now Bet on Apple, Nvidia and 55 More Stocks and ETFs Through Coinbase Perps](https://unchainedcrypto.com/us-traders-can-now-bet-on-apple-nvidia-and-55-more-stocks-and-etfs-through-coinbase-perps/?.tsrc=rss) · macro
- 16.12. 06:19 Uhr ET · **APP** · [Why Is AppLovin Stock Climbing Today?](https://investorshub.advfn.com/market-news/article/41960/why-is-applovin-stock-climbing-today?.tsrc=rss) · analyst
- 16.12. 06:17 Uhr ET · **SPCX** · [‘More Fake News’: Elon Musk Fires Back at Tesla Cybercab Crash Coverage as Police Say Pickup Truck Driver Made Improper Turn](https://finance.yahoo.com/markets/stocks/articles/more-fake-news-elon-musk-111756616.html?.tsrc=rss)
- 16.12. 06:12 Uhr ET · **BAC** · [’A materially undervalued growth story:’ Springer Nature started at Buy at BofA](https://finance.yahoo.com/markets/stocks/articles/materially-undervalued-growth-story-springer-111208180.html?.tsrc=rss)
- 16.12. 06:11 Uhr ET · **SPCX** · [Two Big Dates Could Move SpaceX Stock and Anthropic Stock](https://finance.yahoo.com/markets/stocks/articles/two-big-dates-could-move-111149035.html?.tsrc=rss) · regulatory
- 16.12. 06:06 Uhr ET · **XOM** · [Why Is ExxonMobil Stock So Cheap For Its Cash?](https://www.trefis.com/stock/xom/articles/635218/why-is-exxonmobil-stock-so-cheap-for-its-cash/2026-12-16?.tsrc=rss)
- 16.12. 06:01 Uhr ET · **MSFT** · [Post-Quantum Shift Accelerates: Leading Certificate Authority Gives Customers Five Steps to Manage the Transition with Confidence](https://finance.yahoo.com/technology/ai/articles/post-quantum-shift-accelerates-leading-110100395.html?.tsrc=rss)
- 16.12. 05:39 Uhr ET · **SPCX** · [If Wall Street Is Right, SpaceX Stock Will Be Worth This Much in 2027](https://www.fool.com/investing/2026/12/16/if-wall-street-is-right-spacex-stock-will-be-worth-this-much-in-2027/?.tsrc=rss)
- 16.12. 05:20 Uhr ET · **BAC** · [Disney Is Near Its High. Bank of America Sees Another 50%](https://www.tikr.com/blog/disney-is-near-its-high-bank-of-america-sees-another-49?ref=yahoofinance&tlnk=yf-261216-76x9gq34&.tsrc=rss) · analyst
- 16.12. 05:13 Uhr ET · **MSFT** · [Tom Lee Says It’s ‘Very Reckless’ To Claim Bitcoin Can Be Hacked After Bill Gates’ AI Warning — Calls October Sell-Off ‘Engineered’](https://stocktwits.com/news-articles/markets/cryptocurrency/tom-lee-bill-gates-bitcoin-hacking-warning-engineered-selloff/cNdGdptRaRU?.tsrc=rss) · risk
- 16.12. 05:13 Uhr ET · **MSFT** · [The Magnificent 7 Are at Their “Lowest Valuation” Since 2018, per Josh Brown. Time to Buy?](https://www.tikr.com/blog/the-magnificent-7-are-at-their-lowest-valuation-since-2018-per-josh-brown-time-to-buy?ref=yahoofinance&tlnk=yf-261216-2xhx6fm9&.tsrc=rss) · earnings
- 16.12. 05:09 Uhr ET · **CSCO** · [Retirees Never Bought Palantir. Their Tech ETF Did, After Its 2,600% Run](https://247wallst.com/investing/2026/12/16/retirees-never-bought-palantir-their-tech-etf-did-after-its-2600-run/?.tsrc=rss)
- 16.12. 05:08 Uhr ET · **BAC** · [3 Banking Stocks Tied To Higher Rates Including Bank Of America](https://finance.yahoo.com/markets/stocks/articles/3-banking-stocks-tied-higher-100817083.html?.tsrc=rss)
- 16.12. 04:07 Uhr ET · **MSFT** · [Microsoft Stock Has Finished Lower in Only 10 Calendar Years. With 2026 Set to Be the 11th, History Says What Usually Came Next.](https://www.fool.com/investing/2026/12/16/microsoft-stock-has-finished-lower-in-only-10-calendar-years-with-2026-set-to-be-the-11th-history-says-what-usually-came-next/?.tsrc=rss)
- 16.12. 04:00 Uhr ET · **JPM** · [iQIYI Announces Plan to Implement ADS Ratio Change](https://finance.yahoo.com/markets/stocks/articles/iqiyi-announces-plan-implement-ads-090000889.html?.tsrc=rss)
- 16.12. 03:56 Uhr ET · **MSFT** · [AMZN, GOOGL, ORCL, Other Cloud Stocks In Focus As Pentagon Reportedly Seeks $50B Infusion To Expand Compute Capacity](https://stocktwits.com/news-articles/markets/equity/amzn-googl-orcl-other-cloud-stocks-in-focus-as-pentagon-reportedly-seeks-50-b-infusion-to-expand-compute-capacity/cNdGcnIRaRM?.tsrc=rss)
- 16.12. 03:07 Uhr ET · **JPM** · [Allstate Discloses AI-Driven Cyberattacks. Corporate America Has a Problem.](https://finance.yahoo.com/m/405a096f-8439-3f3a-8464-8728b54fda2f/allstate-discloses-ai-driven.html?.tsrc=rss)
- 16.12. 03:00 Uhr ET · **MSFT** · [Bill Gates Just Made A Bold Prediction About Bitcoin](https://247wallst.com/videos/bill-gates-just-made-a-bold-prediction-about-bitcoin/?.tsrc=rss)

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

## Labor live – Mi 16.12.2026, Stand 10:50 Uhr ET

431 Aktien beobachtet · 2.507 Spielgeld-Trades aller Varianten · 2.024 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -1,85 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 0 | -1,85 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 0 | 0 | 0,00 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 7 | 4 | -4,18 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 15 | 4 | -3,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 114 | 92 | -19,71 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 3 | 3 | 1,67 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| MPC | Opening-Range-Ausbruch 30 Min | 10:35 338,43 $ | 333,46 $ | 348,37 $ | offen, Kurs 337,39 $ | -0,36 € |
| PG | Opening-Range-Ausbruch 30 Min | 10:35 172,37 $ | 170,92 $ | 175,28 $ | offen, Kurs 172,32 $ | -0,08 € |
| QCOM | Opening-Range-Ausbruch 30 Min | 10:35 153,44 $ | 151,29 $ | 157,73 $ | offen, Kurs 153,93 $ | 0,27 € |
| QSR | Opening-Range-Ausbruch 30 Min | 10:35 77,75 $ | 77,24 $ | 78,77 $ | offen, Kurs 77,90 $ | 0,14 € |
| SNN | Opening-Range-Ausbruch 30 Min | 10:35 31,60 $ | 31,45 $ | 31,90 $ | offen, Kurs 31,57 $ | -0,15 € |
| TAK | Opening-Range-Ausbruch 30 Min | 10:35 21,30 $ | 21,18 $ | 21,53 $ | offen, Kurs 21,30 $ | -0,05 € |
| TGT | Opening-Range-Ausbruch 30 Min | 10:35 161,52 $ | 159,10 $ | 166,36 $ | offen, Kurs 161,65 $ | 0,03 € |
| ABNB | Opening-Range-Ausbruch 30 Min | 10:40 180,84 $ | 179,32 $ | 183,87 $ | offen, Kurs 180,96 $ | 0,02 € |
| GLBE | Opening-Range-Ausbruch 30 Min | 10:40 36,90 $ | 36,53 $ | 37,64 $ | offen, Kurs 36,80 $ | -0,32 € |
| HALO | Opening-Range-Ausbruch 30 Min | 10:40 100,54 $ | 99,48 $ | 102,66 $ | offen, Kurs 99,94 $ | -0,65 € |
| PEP | Opening-Range-Ausbruch 30 Min | 10:40 135,67 $ | 134,96 $ | 137,09 $ | offen, Kurs 135,37 $ | -0,27 € |
| RCI | Opening-Range-Ausbruch 30 Min | 10:40 36,34 $ | 36,14 $ | 36,73 $ | offen, Kurs 36,32 $ | -0,10 € |
| SYRE | Opening-Range-Ausbruch 30 Min | 10:40 106,81 $ | 105,15 $ | 110,14 $ | offen, Kurs 107,22 $ | 0,33 € |
| IRT | Opening-Range-Ausbruch 30 Min | 10:45 15,16 $ | 15,05 $ | 15,36 $ | offen, Kurs 15,13 $ | -0,18 € |
| UL | Opening-Range-Ausbruch 30 Min | 10:45 64,82 $ | 64,63 $ | 65,19 $ | offen, Kurs 64,69 $ | -0,24 € |
| ETSY | Opening-Range-Ausbruch 30 Min | 10:50 72,23 $ | 71,59 $ | 73,49 $ | offen, Kurs 72,19 $ | -0,10 € |
| HXL | Opening-Range-Ausbruch 30 Min | 10:50 77,90 $ | 77,26 $ | 79,18 $ | offen, Kurs 77,86 $ | -0,10 € |
| IBM | Opening-Range-Ausbruch 30 Min | 10:50 267,52 $ | 265,25 $ | 272,08 $ | offen, Kurs 267,39 $ | -0,10 € |
| PTC | Opening-Range-Ausbruch 30 Min | 10:50 196,63 $ | 196,37 $ | 197,14 $ | offen, Kurs 196,53 $ | -0,10 € |
| XERS | Opening-Range-Ausbruch 30 Min | 10:50 20,41 $ | 20,16 $ | 20,90 $ | offen, Kurs 20,39 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.631 Aktien · 97 Handelstage · Lerntage Do 30.07.2026 bis Do 29.10.2026 · **Prüftage Fr 30.10.2026 bis Di 15.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 31 | 55 % | +0,91 % | 28,05 € | -33,95 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 31 | 55 % | +0,65 % | 20,14 € | -41,86 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 159 | 49 % | +0,17 % | 26,29 € | -291,71 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 159 | 49 % | +0,16 % | 25,38 € | -292,62 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 159 | 48 % | +0,14 % | 22,71 € | -295,29 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 256 | 46 % | +0,07 % | 16,66 € | -495,34 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 256 | 46 % | +0,05 % | 12,72 € | -499,28 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 256 | 46 % | +0,04 % | 9,16 € | -502,84 € | möglich | **ja** |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.512 | 44 % | +0,01 % | 12,73 € | -3.011,27 € | möglich | **ja** |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.668 | 44 % | +0,02 % | 38,49 € | -3.297,51 € | möglich | nein |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 498 | 45 % | -0,01 % | -6,25 € | -1.002,25 € | möglich | nein |
| 12 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.668 | 39 % | -0,01 % | -23,83 € | -3.359,83 € | möglich | nein |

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
