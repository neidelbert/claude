# Trader-Übersicht

Stand: Mo 21.12. 10:31 Uhr ET (16:31 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mo 21.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 622 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50715917925)) |
| ORB-Scan | Mo 21.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 88 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50753273189)) |
| Labor live | Mo 21.12. 10:30 Uhr ET (16:30 Uhr MEZ) | OK – 1.413 Trades, 1.250 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/50753273189)) |
| Labor | Fr 18.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 7 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/50355534045)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Fr 18.12.2026

5.903 Aktien in der Liste · 5.903 Charts geladen · 2.062 liquide (ab 5 $ und 1.000.000 Aktien) · 2.059 gescannt · **622 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 261 | SPCX, AVGO, AMZN, AMD, META, CSCO, TXN, PLTR |
| `bull_flag` | 31 | IBM, SHOP, BIIB, CVNA, MOD, RBLX, BAH, ATI |
| `reclaim_ma20` | 186 | NVDA, TSLA, GOOG, BRK.B, V, PG, PEP, DIS |
| `oversold` | 119 | CRM, GIS, LEN, OTIS, ADM, LYB, HIG, DOW |
| `oversold_bounce` | 80 | OTIS, AFL, LYB, WSM, HIG, RNR, MTB, RF |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 154,00 $ | 62,7 | `breakout_20d` |
| NVDA | 141,22 $ | 46,1 | `reclaim_ma20` |
| AVGO | 391,05 $ | 67,5 | `breakout_20d` |
| AMZN | 264,38 $ | 57,0 | `breakout_20d` |
| TSLA | 393,33 $ | 55,3 | `reclaim_ma20` |
| AMD | 512,84 $ | 57,5 | `breakout_20d` |
| GOOG | 278,61 $ | 48,9 | `reclaim_ma20` |
| BRK.B | 576,17 $ | 56,9 | `reclaim_ma20` |
| META | 712,46 $ | 64,5 | `breakout_20d` |
| CSCO | 130,97 $ | 76,1 | `breakout_20d` |
| TXN | 299,90 $ | 56,6 | `breakout_20d` |
| PLTR | 204,26 $ | 67,7 | `breakout_20d` |
| PANW | 487,45 $ | 70,0 | `breakout_20d` |
| APP | 491,71 $ | 72,1 | `breakout_20d` |
| V | 428,21 $ | 54,3 | `reclaim_ma20` |
| ORCL | 120,46 $ | 59,2 | `breakout_20d` |
| CRWV | 55,51 $ | 57,5 | `breakout_20d` |
| IBM | 276,58 $ | 62,2 | `bull_flag` |
| SHOP | 165,71 $ | 62,2 | `bull_flag` |
| PG | 174,28 $ | 58,9 | `reclaim_ma20` |

Alle 622 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-21 10:10 ET

Quelle: Treffer des Morgen-Scans · 526 nutzbare Charts · **88 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AA | 36,62 $ | 36,07 $ – 36,56 $ | +0,18 % |
| 9:50 AM | ADIG | 10,33 $ | 10,02 $ – 10,28 $ | +0,45 % |
| 9:50 AM | ALH | 27,22 $ | 26,69 $ – 27,08 $ | +0,50 % |
| 9:50 AM | APG | 46,01 $ | 45,67 $ – 45,99 $ | +0,03 % |
| 9:50 AM | AVEX | 19,13 $ | 18,55 $ – 19,07 $ | +0,31 % |
| 9:50 AM | AXON | 448,35 $ | 438,69 $ – 447,79 $ | +0,13 % |
| 9:50 AM | BKR | 48,03 $ | 47,27 $ – 47,89 $ | +0,28 % |
| 9:50 AM | CEG | 282,58 $ | 277,55 $ – 281,61 $ | +0,34 % |
| 9:50 AM | CVNA | 80,81 $ | 80,00 $ – 80,69 $ | +0,15 % |
| 9:50 AM | CZR | 29,61 $ | 29,55 $ – 29,60 $ | +0,03 % |
| 9:50 AM | DOW | 25,83 $ | 25,35 $ – 25,71 $ | +0,45 % |
| 9:50 AM | DOX | 46,15 $ | 45,27 $ – 46,08 $ | +0,14 % |
| 9:50 AM | DUOL | 177,93 $ | 175,90 $ – 177,89 $ | +0,02 % |
| 9:50 AM | EXK | 8,80 $ | 8,46 $ – 8,78 $ | +0,17 % |
| 9:50 AM | GTN | 7,55 $ | 7,45 $ – 7,53 $ | +0,27 % |
| 9:50 AM | HAWK | 22,05 $ | 20,95 $ – 21,81 $ | +1,10 % |
| 9:50 AM | HIG | 124,64 $ | 124,04 $ – 124,61 $ | +0,02 % |
| 9:50 AM | HON | 229,00 $ | 226,31 $ – 228,64 $ | +0,16 % |
| 9:50 AM | KBR | 36,30 $ | 35,90 $ – 36,28 $ | +0,07 % |
| 9:50 AM | L | 103,61 $ | 103,02 $ – 103,59 $ | +0,02 % |
| 9:50 AM | LBTYA | 12,08 $ | 11,87 $ – 12,07 $ | +0,08 % |
| 9:50 AM | LBTYK | 11,83 $ | 11,57 $ – 11,80 $ | +0,25 % |
| 9:50 AM | LHX | 269,14 $ | 265,77 $ – 268,54 $ | +0,23 % |
| 9:50 AM | LMND | 44,33 $ | 43,08 $ – 44,13 $ | +0,45 % |
| 9:50 AM | LOAR | 81,28 $ | 80,81 $ – 81,24 $ | +0,06 % |
| 9:50 AM | MDA | 32,93 $ | 32,31 $ – 32,85 $ | +0,24 % |
| 9:50 AM | MIR | 20,64 $ | 20,14 $ – 20,46 $ | +0,88 % |
| 9:50 AM | MLI | 52,71 $ | 52,47 $ – 52,70 $ | +0,02 % |
| 9:50 AM | MRCY | 90,93 $ | 89,07 $ – 90,44 $ | +0,55 % |
| 9:50 AM | NESR | 20,94 $ | 20,39 $ – 20,84 $ | +0,50 % |

… und 58 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AMD +1,12 % · AMZN +1,91 % · AVGO +0,51 % · BRK.B +1,69 % · **CSCO +4,59 %** · GOOG +1,21 % · META +1,23 % · NVDA +2,50 % · SPCX +1,04 % · **TSLA +4,60 %**

- 21.12. 07:21 Uhr ET · **NVDA** · [There's More to Nvidia Than Just Its Numbers, and That's the Real Problem](https://www.fool.com/investing/2026/12/21/theres-more-to-nvidia-than-just-its-numbers-and-thats-the-real-problem/?.tsrc=rss)
- 21.12. 07:18 Uhr ET · **AMZN** · [Why Broadcom Is Stepping In as Lenders Tighten the Leash on OpenAI](https://247wallst.com/investing/2026/12/21/why-broadcom-is-stepping-in-as-lenders-tighten-the-leash-on-openai/?.tsrc=rss)
- 21.12. 07:18 Uhr ET · **NVDA** · [PDN Intelligence Targets First AI Computing Revenue in January 2027 as It Prepares to Launch GPU Services](https://finance.yahoo.com/technology/ai/articles/pdn-intelligence-targets-first-ai-121800449.html?.tsrc=rss)
- 21.12. 07:17 Uhr ET · **NVDA** · [ARM Holdings Has More Than Halved Over Half a Year: Barclays Says 70% Returns Within Reach](https://247wallst.com/investing/2026/12/21/arm-holdings-has-more-than-halved-over-half-a-year-barclays-says-70-returns-within-reach/?.tsrc=rss)
- 21.12. 07:10 Uhr ET · **TSLA** · [What Must Be True To Buy Tesla Stock Now?](https://www.trefis.com/stock/tsla/articles/637036/what-must-be-true-to-buy-tesla-stock-now/2026-12-21?.tsrc=rss)
- 21.12. 07:06 Uhr ET · **AMZN** · [XE Stock Rockets As X-Energy Partners With Vistra, Amazon On 960MW Nuclear Project](https://stocktwits.com/news-articles/markets/equity/xe-stock-rockets-after-x-energy-teams-up-with-vistra-amazon-for-960-mw-smr-nuclear-project-in-pennsylvania/cNdQIKLRa3M?.tsrc=rss) · people
- 21.12. 07:05 Uhr ET · **NVDA** · [How to Build $1,000 in Monthly Passive Income With Just 3 Dividend Stocks](https://www.fool.com/investing/2026/12/21/how-to-build-1000-in-monthly-passive-income-with-just-3-dividend-stocks/?.tsrc=rss) · capital
- 21.12. 07:01 Uhr ET · **NVDA** · [Jefferies Has a Surprising Message for Nvidia Stock Investors](https://finance.yahoo.com/markets/stocks/articles/jefferies-surprising-message-nvidia-stock-120145786.html?.tsrc=rss)
- 21.12. 07:00 Uhr ET · **AMZN** · [AI is exposing errors in human scientific papers](https://finance.yahoo.com/video/ai-exposing-errors-human-scientific-120000491.html?.tsrc=rss)
- 21.12. 07:00 Uhr ET · **BRK.B** · [Elon Musk spent an entire lunch telling Charlie Munger why BYD would fail. That same day, Munger doubled his bet](https://finance.yahoo.com/markets/stocks/articles/elon-musk-spent-entire-lunch-120000774.html?.tsrc=rss)
- 21.12. 06:55 Uhr ET · **NVDA** · [YieldMax® ETFs Announces Distributions on MSST, NVIT, and TEST](https://finance.yahoo.com/markets/options/articles/yieldmax-etfs-announces-distributions-msst-115500921.html?.tsrc=rss)
- 21.12. 06:51 Uhr ET · **NVDA** · [Stock markets firmer on AI recovery](https://finance.yahoo.com/markets/world-indices/articles/asian-stocks-start-week-front-023847975.html?.tsrc=rss)
- 21.12. 06:49 Uhr ET · **GOOG** · [Google Loses Another Veteran AI Researcher as Safety Questions Intensify](https://finance.yahoo.com/technology/ai/articles/google-loses-another-veteran-ai-114904514.html?.tsrc=rss)
- 21.12. 06:49 Uhr ET · **NVDA** · [2026 Was Supposed to Be the Year of the Space Stock. Here's What Went Wrong -- and the 1 Name I'd Still Buy.](https://www.fool.com/investing/2026/12/21/2026-year-of-space-stock-what-went-wrong-name-id-still-buy-rocket-lab/?.tsrc=rss)
- 21.12. 06:47 Uhr ET · **AMD** · [Worrying News For Nvidia Stock Investors](https://finance.yahoo.com/technology/ai/articles/worrying-news-nvidia-stock-investors-114717765.html?.tsrc=rss)
- 21.12. 06:40 Uhr ET · **META** · [Are You Overpaying For AppLovin Stock Versus Its Rivals?](https://www.trefis.com/stock/app/articles/637039/are-you-overpaying-for-applovin-stock-versus-its-rivals-2/2026-12-21?.tsrc=rss) · earnings
- 21.12. 06:40 Uhr ET · **AMZN** · [Amazon Backs 960 MW Nuclear Expansion in Pennsylvania](https://finance.yahoo.com/energy/articles/amazon-backs-960-mw-nuclear-114000618.html?.tsrc=rss)
- 21.12. 06:38 Uhr ET · **AMZN** · [Vistra and X-Energy Shares Rise Following Amazon Agreement to Explore 960 MW Nuclear Power Development at Beaver Valley](https://investorshub.advfn.com/market-news/article/42261/vistra-and-x-energy-shares-rise-following-amazon-agreement-to-explore-960-mw-nuclear-power-development-at-beaver-valley?.tsrc=rss)
- 21.12. 06:37 Uhr ET · **AVGO** · [AI Chips Today - AI-Driven Clinical Trials Revolutionize Data Management in Life Sciences](https://finance.yahoo.com/technology/ai/articles/ai-chips-today-ai-driven-113717959.html?.tsrc=rss) · regulatory
- 21.12. 06:35 Uhr ET · **NVDA** · [Is USA Rare Earth the Next Millionaire-Maker Stock? Here's What Has to Go Right.](https://www.fool.com/investing/2026/12/21/is-usa-rare-earth-next-millionaire-maker-stock-what-has-to-go-right/?.tsrc=rss)
- 21.12. 06:29 Uhr ET · **NVDA** · [Nvidia Stock's 12% Rally Exposes a Lingering Risk](https://finance.yahoo.com/markets/stocks/articles/nvidia-stocks-12-rally-exposes-112925700.html?.tsrc=rss)
- 21.12. 06:26 Uhr ET · **SPCX** · [Anthropic shares slip after joining the Nasdaq-100 index](https://finance.yahoo.com/markets/stocks/articles/anthropic-shares-slip-joining-nasdaq-112652727.html?.tsrc=rss)
- 21.12. 06:26 Uhr ET · **NVDA** · [Prediction: A $20,000 Investment in Nvidia Made Now Will Be Worth This Much by the End of 2028](https://www.fool.com/investing/2026/12/21/prediction-a-usd20-000-investment-in-nvidia-made-now-will-be-worth-this-much-by-the-end-of-2028/?.tsrc=rss)
- 21.12. 06:20 Uhr ET · **NVDA** · [Own An S&P 500 Fund? You Own Nvidia's Fall](https://www.trefis.com/stock/spy/articles/637147/own-an-s-p-500-fund-you-own-nvidia-s-fall/2026-12-21?.tsrc=rss)
- 21.12. 06:20 Uhr ET · **TSLA** · [Why Did Rivian Stock Jump?](https://www.trefis.com/stock/rivn/articles/637150/why-did-rivian-stock-jump/2026-12-21?.tsrc=rss) · earnings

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

## Labor live – Mo 21.12.2026, Stand 10:30 Uhr ET

415 Aktien beobachtet · 1.413 Spielgeld-Trades aller Varianten · 1.250 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -1,11 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | -1,11 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | -2,61 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 4 | 4 | -2,58 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 10 | 1 | -10,88 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 63 | 63 | -11,81 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| SLB | Opening-Range-Ausbruch 30 Min | 10:15 45,71 $ | 44,84 $ | 47,45 $ | offen, Kurs 45,69 $ | -0,10 € |
| UPST | Opening-Range-Ausbruch 30 Min | 10:15 18,16 $ | 17,84 $ | 18,81 $ | offen, Kurs 18,09 $ | -0,43 € |
| DOC | Opening-Range-Ausbruch 30 Min | 10:20 20,37 $ | 20,18 $ | 20,74 $ | offen, Kurs 20,38 $ | -0,00 € |
| FCX | Opening-Range-Ausbruch 30 Min | 10:20 51,01 $ | 50,36 $ | 52,30 $ | offen, Kurs 50,95 $ | -0,16 € |
| META | Opening-Range-Ausbruch 30 Min | 10:20 733,96 $ | 722,67 $ | 756,52 $ | offen, Kurs 733,34 $ | -0,13 € |
| MSFT | Opening-Range-Ausbruch 30 Min | 10:20 465,38 $ | 459,45 $ | 477,25 $ | offen, Kurs 464,82 $ | -0,17 € |
| PENN | Opening-Range-Ausbruch 30 Min | 10:20 18,93 $ | 18,52 $ | 19,75 $ | offen, Kurs 18,80 $ | -0,73 € |
| PFE | Opening-Range-Ausbruch 30 Min | 10:20 25,80 $ | 25,41 $ | 26,57 $ | offen, Kurs 25,91 $ | 0,37 € |
| TMUS | Opening-Range-Ausbruch 30 Min | 10:20 168,51 $ | 164,00 $ | 177,54 $ | offen, Kurs 168,56 $ | -0,02 € |
| ABBV | Opening-Range-Ausbruch 30 Min | 10:25 286,16 $ | 283,44 $ | 291,61 $ | offen, Kurs 285,85 $ | -0,16 € |
| CMG | Opening-Range-Ausbruch 30 Min | 10:25 36,39 $ | 35,60 $ | 37,98 $ | offen, Kurs 36,33 $ | -0,22 € |
| DHR | Opening-Range-Ausbruch 30 Min | 10:25 237,34 $ | 234,30 $ | 243,42 $ | offen, Kurs 238,14 $ | 0,29 € |
| UPS | Opening-Range-Ausbruch 30 Min | 10:25 110,98 $ | 109,89 $ | 113,15 $ | offen, Kurs 110,62 $ | -0,37 € |
| WDAY | Opening-Range-Ausbruch 30 Min | 10:25 167,45 $ | 164,00 $ | 174,36 $ | offen, Kurs 167,65 $ | 0,07 € |
| ABNB | Opening-Range-Ausbruch 30 Min | 10:30 185,76 $ | 183,26 $ | 190,77 $ | offen, Kurs 185,67 $ | -0,10 € |
| CLF | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:30 12,21 $ | 12,06 $ | 12,50 $ | offen, Kurs 12,20 $ | -0,10 € |
| MRK | Opening-Range-Ausbruch 30 Min | 10:30 136,23 $ | 134,77 $ | 139,14 $ | offen, Kurs 136,16 $ | -0,10 € |
| PINS | Opening-Range-Ausbruch 30 Min | 10:30 20,43 $ | 19,87 $ | 21,54 $ | offen, Kurs 20,41 $ | -0,10 € |
| RMD | Opening-Range-Ausbruch 30 Min | 10:30 243,61 $ | 240,50 $ | 249,84 $ | offen, Kurs 243,49 $ | -0,10 € |
| TMO | Opening-Range-Ausbruch 30 Min | 10:30 720,01 $ | 700,43 $ | 759,17 $ | offen, Kurs 719,65 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.658 Aktien · 100 Handelstage · Lerntage Do 30.07.2026 bis Mo 02.11.2026 · **Prüftage Di 03.11.2026 bis Fr 18.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 32 | 53 % | +0,92 % | 29,28 € | -34,72 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 32 | 53 % | +0,67 % | 21,38 € | -42,62 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 164 | 48 % | +0,09 % | 15,43 € | -312,57 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 164 | 48 % | +0,07 % | 11,85 € | -316,15 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 164 | 48 % | +0,07 % | 11,82 € | -316,18 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 501 | 46 % | +0,01 % | 4,36 € | -997,64 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 259 | 47 % | +0,01 % | 1,46 € | -516,54 € | möglich | **ja** |
| 8 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.448 | 48 % | +0,24 % | 341,63 € | -2.554,37 € | unwahrscheinlich | nein |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.608 | 48 % | +0,23 % | 371,27 € | -2.844,73 € | unwahrscheinlich | nein |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.608 | 54 % | +0,15 % | 235,71 € | -2.980,29 € | möglich | nein |
| 11 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.608 | 42 % | +0,12 % | 192,31 € | -3.023,70 € | unwahrscheinlich | nein |
| 12 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 1R | 1.608 | 52 % | +0,03 % | 52,54 € | -3.163,46 € | möglich | nein |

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
