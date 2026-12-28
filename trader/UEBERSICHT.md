# Trader-Übersicht

Stand: Mo 28.12. 11:50 Uhr ET (17:50 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mo 28.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 196 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52241365980)) |
| ORB-Scan | Mo 28.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 42 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52241365980)) |
| Labor live | Mo 28.12. 11:50 Uhr ET (17:50 Uhr MEZ) | OK – 2.155 Trades, 1.665 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/52287419676)) |
| Labor | Do 24.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 0 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/51587059328)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Do 24.12.2026

5.893 Aktien in der Liste · 5.892 Charts geladen · 654 liquide (ab 5 $ und 1.000.000 Aktien) · 652 gescannt · **196 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 106 | SPCX, META, AMZN, PLTR, CRWV, PANW, CSCO, NFLX |
| `bull_flag` | 19 | META, AVGO, CSCO, ORCL, APP, WDC, LSCC, AKAM |
| `reclaim_ma20` | 65 | AAPL, WMT, IREN, JPM, COIN, BA, C, AXP |
| `oversold` | 6 | CRM, FIVE, LEN, FIG, BBWI, MUC |
| `oversold_bounce` | 13 | CRM, XIFR, LYB, ADM, PATH, FIG, FNB, COLB |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 155,15 $ | 62,3 | `breakout_20d` |
| AAPL | 345,67 $ | 52,9 | `reclaim_ma20` |
| META | 736,89 $ | 68,3 | `breakout_20d`, `bull_flag` |
| AVGO | 398,38 $ | 66,4 | `bull_flag` |
| AMZN | 274,21 $ | 63,8 | `breakout_20d` |
| WMT | 124,71 $ | 52,5 | `reclaim_ma20` |
| PLTR | 208,16 $ | 68,8 | `breakout_20d` |
| CRWV | 57,05 $ | 58,2 | `breakout_20d` |
| PANW | 500,95 $ | 72,3 | `breakout_20d` |
| CSCO | 133,23 $ | 76,7 | `breakout_20d`, `bull_flag` |
| NFLX | 65,59 $ | 63,7 | `breakout_20d` |
| HOOD | 76,64 $ | 54,8 | `breakout_20d` |
| ORCL | 120,04 $ | 58,3 | `bull_flag` |
| APP | 505,65 $ | 74,1 | `breakout_20d`, `bull_flag` |
| SHOP | 179,99 $ | 70,8 | `breakout_20d` |
| WDC | 359,77 $ | 57,1 | `bull_flag` |
| V | 447,41 $ | 66,7 | `breakout_20d` |
| IREN | 13,74 $ | 44,5 | `reclaim_ma20` |
| ANET | 234,54 $ | 69,4 | `breakout_20d` |
| BRK.B | 587,84 $ | 64,3 | `breakout_20d` |

Alle 196 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-28 10:10 ET

Quelle: Treffer des Morgen-Scans · 179 nutzbare Charts · **42 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AVTR | 14,14 $ | 14,06 $ – 14,13 $ | +0,07 % |
| 9:50 AM | BRK.B | 591,35 $ | 588,33 $ – 590,53 $ | +0,14 % |
| 9:50 AM | CMCSA | 27,60 $ | 27,32 $ – 27,57 $ | +0,13 % |
| 9:50 AM | COLB | 25,87 $ | 25,76 $ – 25,84 $ | +0,12 % |
| 9:50 AM | CRCT | 10,59 $ | 10,37 $ – 10,59 $ | +0,05 % |
| 9:50 AM | DT | 52,94 $ | 52,33 $ – 52,90 $ | +0,08 % |
| 9:50 AM | HLN | 9,46 $ | 9,35 $ – 9,45 $ | +0,05 % |
| 9:50 AM | IBN | 37,18 $ | 36,86 $ – 37,17 $ | +0,03 % |
| 9:50 AM | LEN | 63,76 $ | 62,62 $ – 63,72 $ | +0,05 % |
| 9:50 AM | MIAX | 39,90 $ | 39,60 $ – 39,76 $ | +0,36 % |
| 9:50 AM | MKC | 47,95 $ | 47,51 $ – 47,91 $ | +0,08 % |
| 9:50 AM | NHP | 17,79 $ | 17,29 $ – 17,70 $ | +0,49 % |
| 9:50 AM | O | 60,26 $ | 59,84 $ – 60,22 $ | +0,07 % |
| 9:50 AM | ROL | 38,99 $ | 38,72 $ – 38,90 $ | +0,22 % |
| 9:50 AM | SBUX | 107,82 $ | 106,61 $ – 107,71 $ | +0,11 % |
| 9:50 AM | T | 24,64 $ | 24,46 $ – 24,64 $ | +0,02 % |
| 9:50 AM | TPR | 132,91 $ | 129,00 $ – 132,24 $ | +0,51 % |
| 9:50 AM | VZ | 51,65 $ | 51,35 $ – 51,63 $ | +0,04 % |
| 9:50 AM | ZTS | 84,35 $ | 83,54 $ – 84,25 $ | +0,12 % |
| 9:55 AM | DXCM | 81,45 $ | 81,12 $ – 81,43 $ | +0,02 % |
| 9:55 AM | GMRS | 13,00 $ | 12,67 $ – 12,98 $ | +0,15 % |
| 9:55 AM | GNRC | 241,06 $ | 236,99 $ – 240,21 $ | +0,35 % |
| 9:55 AM | MUC | 9,28 $ | 9,18 $ – 9,28 $ | +0,02 % |
| 9:55 AM | TSCO | 37,34 $ | 36,46 $ – 37,31 $ | +0,08 % |
| 9:55 AM | WDC | 356,75 $ | 350,02 $ – 356,17 $ | +0,16 % |
| 10:00 AM | BSX | 46,94 $ | 46,62 $ – 46,92 $ | +0,04 % |
| 10:00 AM | CLF | 13,60 $ | 13,35 $ – 13,57 $ | +0,26 % |
| 10:00 AM | FIG | 13,93 $ | 13,63 $ – 13,92 $ | +0,04 % |
| 10:00 AM | META | 730,47 $ | 722,00 $ – 728,92 $ | +0,21 % |
| 10:00 AM | MGNI | 33,28 $ | 32,82 $ – 33,19 $ | +0,26 % |

… und 12 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AAPL +0,95 % · AMZN +0,35 % · AVGO -0,32 % · CRWV +2,35 % · CSCO +1,63 % · META +0,91 % · PANW +0,88 % · PLTR +0,16 % · SPCX +0,15 % · WMT +1,10 %

- 28.12. 07:24 Uhr ET · **AAPL** · [Mizuho’s Jordan Klein shares his top tech stock picks and avoids for 2027](https://finance.yahoo.com/markets/stocks/articles/mizuho-jordan-klein-shares-top-122404632.html?.tsrc=rss)
- 28.12. 07:20 Uhr ET · **AMZN** · [Prediction: Vistra's Amazon Deal Could Start Changing the Story in 2027.](https://www.fool.com/investing/2026/12/28/prediction-vistras-amazon-deal-could-start-changing-the-story-in-2027/?.tsrc=rss) · deal
- 28.12. 07:09 Uhr ET · **SPCX** · [Market Chatter: Jim Chanos Short on SpaceX, Says Musk's Company is Worth Less Than $1 Trillion](https://finance.yahoo.com/markets/stocks/articles/market-chatter-jim-chanos-short-120914135.html?.tsrc=rss)
- 28.12. 07:00 Uhr ET · **META** · [OpenAI's AI agents held a virtual wedding, made a 'daughter'](https://finance.yahoo.com/video/openais-ai-agents-held-virtual-120000007.html?.tsrc=rss)
- 28.12. 06:59 Uhr ET · **AVGO** · [Chip shares fall as strict new U.S. chip export curbs loom](https://finance.yahoo.com/technology/articles/chip-shares-fall-strict-u-115939938.html?.tsrc=rss)
- 28.12. 06:53 Uhr ET · **AMZN** · [Claude AI Predicts 55% Chance of 10,000 Amazon Job Cuts](https://finance.yahoo.com/markets/stocks/articles/claude-ai-predicts-55-chance-115337335.html?.tsrc=rss)
- 28.12. 06:41 Uhr ET · **AMZN** · [Anterix Grows Its Spectrum Deal Pipeline to 16](https://www.fool.com/earnings/takeaways/2026/12/28/anterix-3-key-takeaways-for-long-term-investors/?.tsrc=rss) · deal
- 28.12. 06:37 Uhr ET · **AVGO** · [AI Chips Update - Omantel and Dyna.Ai Propel Oman's AI Transformation](https://finance.yahoo.com/technology/ai/articles/ai-chips-omantel-dyna-ai-113716280.html?.tsrc=rss)
- 28.12. 06:20 Uhr ET · **AMZN** · [AI Is “Cheaper to Catch Up and More Expensive to Stay Ahead,” per SemiAnalysis. That’s Anthropic’s Problem](https://www.tikr.com/blog/ai-is-cheaper-to-catch-up-and-more-expensive-to-stay-ahead-per-semianalysis-thats-anthropics-problem?ref=yahoofinance&tlnk=yf-261228-4gqv42w2&.tsrc=rss)
- 28.12. 06:20 Uhr ET · **AAPL** · [3 Magnificent Seven Stocks to Buy Before 2027 (And 1 to Avoid)](https://www.fool.com/investing/2026/12/28/3-magnificent-seven-stocks-to-buy-before-2027-and-1-to-avoid/?.tsrc=rss)
- 28.12. 06:06 Uhr ET · **META** · [Bad News for Anthropic: The Top 20 Models Are Interchangeable for Companies, per Kai-Fu Lee](https://www.tikr.com/blog/bad-news-for-anthropic-the-top-20-models-are-interchangeable-for-companies-per-kai-fu-lee?ref=yahoofinance&tlnk=yf-261228-9ggp8r8r&.tsrc=rss)
- 28.12. 06:00 Uhr ET · **AAPL** · [Lamborghini sells 10,000+ cars a year: Why its CEO says no to EVs](https://finance.yahoo.com/video/lamborghini-sells-10-000-cars-110000294.html?.tsrc=rss) · people, macro
- 28.12. 06:00 Uhr ET · **SPCX** · [Elon Musk, Jensen Huang, Hollywood and big pharma — these were 2026’s surprise winners and losers in business](https://nypost.com/2026/12/28/business/elon-musk-conquered-wall-street-david-ellison-took-over-hollywood-and-jensen-huang-endured-a-year-from-hell-2026s-business-winners-and-losers/?.tsrc=rss)
- 28.12. 05:43 Uhr ET · **SPCX** · [Elon Musk Says 2 SpaceX Shares Are Coming ‘As Soon as Possible’ to Every Child Who Missed the First Transfer. Here’s Why That Has to Mean Dec. 31 for a 17-Year-Old](https://247wallst.com/investing/2026/12/28/elon-musk-says-2-spacex-shares-are-coming-as-soon-as-possible-to-every-child-who-missed-the-first-transfer-heres-why-that-has-to-mean-dec-31-for-a-17-year-old/?.tsrc=rss)
- 28.12. 05:26 Uhr ET · **WMT** · [Kimberly-Clark vs. Coca-Cola: Which Dividend Stock Is a Better Buy?](https://www.fool.com/coverage/better-buy/2026/12/28/kimberly-clark-vs-coca-cola-which-dividend-stock-is-a-better-buy/?.tsrc=rss) · capital
- 28.12. 04:57 Uhr ET · **AMZN** · [Anthropic Is “the Riskiest Superintelligence Company,” per David Sacks. That’s a Problem for Its Valuation](https://www.tikr.com/blog/anthropic-is-the-riskiest-superintelligence-company-per-david-sacks-thats-a-problem-for-its-valuation?ref=yahoofinance&tlnk=yf-261228-vm64vv65&.tsrc=rss)
- 28.12. 04:08 Uhr ET · **SPCX** · [Market Chatter: Ericsson's Narvinger Sees Need for Telecom Consolidation Amid Starlink Threat](https://finance.yahoo.com/technology/articles/market-chatter-ericsson-apos-narvinger-090827750.html?.tsrc=rss)
- 28.12. 04:04 Uhr ET · **CRWV** · [CRWV, NBIS, ORCL: OpenAI Suppliers Plunge Premarket As AI Lab Reportedly Misses Internal Q4 Target](https://stocktwits.com/news-articles/markets/equity/crwv-nbis-orcl-open-ai-suppliers-plunge-premarket-as-ai-lab-reportedly-misses-internal-q4-target/cNdMinYRa91?.tsrc=rss)
- 28.12. 04:01 Uhr ET · **AVGO** · [Broadcom Stock Is Headed for Another Winning Fourth Quarter. History Says What Tends to Happen After New Year's.](https://www.fool.com/investing/2026/12/28/broadcom-stock-is-headed-for-another-winning-fourth-quarter-history-says-what-tends-to-happen-after-new-year-s/?.tsrc=rss)
- 28.12. 03:52 Uhr ET · **SPCX** · [Could SpaceX Reach a $4 Trillion Valuation in 2027? Here's What The Math Says](https://www.fool.com/investing/2026/12/28/could-spacex-reach-a-usd4-trillion-valuation-in-2027-here-s-what-the-math-says/?.tsrc=rss)
- 28.12. 03:11 Uhr ET · **AAPL** · [Apple Beats Nvidia In AI’s Biggest Year — Dan Niles Says AI Stocks Could Hit A ‘Rough’ Patch In Q1 2027 Before The Rebound](https://stocktwits.com/news-articles/markets/equity/apple-beats-nvidia-2026-dan-niles-ai-stocks-hit-rough-patch-in-q1-2027-before-the-rebound/cNdMhe0Ra9g?.tsrc=rss)
- 28.12. 01:55 Uhr ET · **AVGO** · [Stock Market News for Dec 28, 2026](https://finance.yahoo.com/markets/stocks/articles/stock-market-news-dec-28-065500909.html?.tsrc=rss)
- 28.12. 01:09 Uhr ET · **AAPL** · [Zacks Investment Ideas feature highlights: MP Materials, Delek US, General Motors and Apple](https://finance.yahoo.com/markets/stocks/articles/zacks-investment-ideas-feature-highlights-060900546.html?.tsrc=rss)
- 28.12. 00:02 Uhr ET · **AVGO** · [USAR, MP, UUUU Stocks Jump Overnight After Trump’s China Chip Move: Retail Traders Speculate Nvidia, Micron, Sandisk, Broadcom Could Back US Suppliers](https://stocktwits.com/news-articles/markets/equity/usar-mp-uuuu-stocks-nvidia-micron-sandisk-broadcom-retail-trump-china-export-bill/cNdM9EuRaB6?.tsrc=rss)
- 27.12. 23:30 Uhr ET · **CRWV** · [Michael Burry Is Getting Close to Shorting Anthropic. Why ANT Stock’s Rocky Nasdaq-100 Debut Matters More for Your Money.](https://www.barchart.com/story/news/9449260/michael-burry-is-getting-close-to-shorting-anthropic-why-ant-stocks-rocky-nasdaq-100-debut-matters-more-for-your-money?.tsrc=rss)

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

## Labor live – Mo 28.12.2026, Stand 11:50 Uhr ET

317 Aktien beobachtet · 2.155 Spielgeld-Trades aller Varianten · 1.665 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 23 | 19 | -9,20 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 28 | 24 | -8,87 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 28 | 21 | -8,19 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 4 | 4 | -1,27 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 13 | 8 | -4,04 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 116 | 111 | -46,91 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 5 | 5 | -1,75 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| IBN | Opening-Range-Ausbruch 30 Min | 11:30 37,20 $ | 36,86 $ | 37,89 $ | offen, Kurs 37,14 $ | -0,22 € |
| CAT | Opening-Range-Ausbruch 30 Min | 11:35 586,68 $ | 582,92 $ | 594,20 $ | offen, Kurs 586,58 $ | -0,07 € |
| CLSK | Erholung: Lücke nach unten ≥ 3 % | 11:35 5,28 $ | 5,08 $ | 5,49 $ | offen, Kurs 5,28 $ | -0,10 € |
| CLSK | Erholung: Lücke nach unten ≥ 3 % | 11:35 5,28 $ | 5,08 $ | 5,69 $ | offen, Kurs 5,28 $ | -0,10 € |
| CLSK | Erholung: Lücke nach unten ≥ 3 % | 11:35 5,28 $ | 5,08 $ | 5,69 $ | offen, Kurs 5,28 $ | -0,10 € |
| CMCSA | Opening-Range-Ausbruch 30 Min | 11:35 27,64 $ | 27,32 $ | 28,29 $ | offen, Kurs 27,62 $ | -0,14 € |
| MU | Erholung: Lücke nach unten ≥ 3 % | 11:35 738,36 $ | 725,32 $ | 751,40 $ | offen, Kurs 739,30 $ | 0,08 € |
| MU | Erholung: Lücke nach unten ≥ 3 % | 11:35 738,36 $ | 725,32 $ | 764,44 $ | offen, Kurs 739,30 $ | 0,08 € |
| MU | Erholung: Lücke nach unten ≥ 3 % | 11:35 738,36 $ | 725,32 $ | 764,44 $ | offen, Kurs 739,30 $ | 0,08 € |
| SLM | Erholung: Lücke nach unten ≥ 3 % | 11:40 15,31 $ | 15,19 $ | 15,43 $ | offen, Kurs 15,29 $ | -0,17 € |
| SLM | Erholung: Lücke nach unten ≥ 3 % | 11:40 15,31 $ | 15,19 $ | 15,55 $ | offen, Kurs 15,29 $ | -0,17 € |
| SLM | Erholung: Lücke nach unten ≥ 3 % | 11:40 15,31 $ | 15,19 $ | 15,55 $ | offen, Kurs 15,29 $ | -0,17 € |
| CRM | Opening-Range-Ausbruch 30 Min | 11:50 155,82 $ | 153,90 $ | 159,65 $ | offen, Kurs 155,74 $ | -0,10 € |
| CYPH | Opening-Range-Ausbruch 30 Min | 11:50 13,63 $ | 12,61 $ | 15,66 $ | offen, Kurs 13,62 $ | -0,10 € |
| SMCI | Erholung: Lücke nach unten ≥ 3 % | 11:50 26,78 $ | 26,44 $ | 27,11 $ | offen, Kurs 26,77 $ | -0,10 € |
| SMCI | Erholung: Lücke nach unten ≥ 3 % | 11:50 26,78 $ | 26,44 $ | 27,45 $ | offen, Kurs 26,77 $ | -0,10 € |
| SMCI | Erholung: Lücke nach unten ≥ 3 % | 11:50 26,78 $ | 26,44 $ | 27,45 $ | offen, Kurs 26,77 $ | -0,10 € |
| WDC | Erholung: Lücke nach unten ≥ 3 % | 11:50 354,95 $ | 350,02 $ | 359,87 $ | offen, Kurs 354,77 $ | -0,10 € |
| WDC | Erholung: Lücke nach unten ≥ 3 % | 11:50 354,95 $ | 350,02 $ | 364,80 $ | offen, Kurs 354,77 $ | -0,10 € |
| WDC | Erholung: Lücke nach unten ≥ 3 % | 11:50 354,95 $ | 350,02 $ | 364,80 $ | offen, Kurs 354,77 $ | -0,10 € |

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
