# Trader-Übersicht

Stand: Mo 30.11. 16:23 Uhr ET (22:23 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: geschlossen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mo 30.11. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 234 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46368043204)) |
| ORB-Scan | Mo 30.11. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 43 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46368043204)) |
| Labor live | Mo 30.11. 16:00 Uhr ET (22:00 Uhr MEZ) | OK – Tagesbilanz: 1.999 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/46411502921)) |
| Labor | Mo 30.11. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 7 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/46411502921)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Fr 27.11.2026

5.922 Aktien in der Liste · 5.922 Charts geladen · 863 liquide (ab 5 $ und 1.000.000 Aktien) · 862 gescannt · **234 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 111 | AAPL, WMT, HD, INSM, DIS, LIN, PDD, T |
| `bull_flag` | 5 | AVGO, BILL, GME, ELAN, MBGL |
| `reclaim_ma20` | 89 | TSLA, META, PLTR, COHR, ABNB, MRNA, GE, MO |
| `oversold` | 21 | SNDK, MSTR, INTU, CRCL, NTNX, BIDU, HIMS, CTVA |
| `oversold_bounce` | 25 | MSTR, COIN, MPC, INTU, PBR, DDOG, CRCL, PBR.A |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| TSLA | 400,00 $ | 56,4 | `reclaim_ma20` |
| SNDK | 94,39 $ | 29,4 | `oversold` |
| AAPL | 358,54 $ | 60,2 | `breakout_20d` |
| META | 628,96 $ | 50,6 | `reclaim_ma20` |
| AVGO | 312,34 $ | 44,7 | `bull_flag` |
| PLTR | 172,17 $ | 51,2 | `reclaim_ma20` |
| COHR | 223,79 $ | 50,9 | `reclaim_ma20` |
| WMT | 133,13 $ | 72,5 | `breakout_20d` |
| MSTR | 81,62 $ | 28,7 | `oversold`, `oversold_bounce` |
| HD | 362,15 $ | 68,7 | `breakout_20d` |
| ABNB | 179,16 $ | 53,3 | `reclaim_ma20` |
| INSM | 170,44 $ | 83,1 | `breakout_20d` |
| MRNA | 228,64 $ | 53,7 | `reclaim_ma20` |
| DIS | 127,24 $ | 70,8 | `breakout_20d` |
| LIN | 532,61 $ | 63,8 | `breakout_20d` |
| PDD | 88,43 $ | 65,5 | `breakout_20d` |
| COIN | 107,04 $ | 31,9 | `oversold_bounce` |
| MPC | 359,80 $ | 36,1 | `oversold_bounce` |
| GE | 323,94 $ | 52,5 | `reclaim_ma20` |
| MO | 76,89 $ | 55,9 | `reclaim_ma20` |

Alle 234 Treffer: [watchlist.json](watchlist.json)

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

Bewegung seit gestern: AAPL +0,83 % · **AVGO +3,82 %** · **COHR +14,07 %** · HD +0,25 % · **META +3,13 %** · MSTR +2,08 % · **PLTR +5,24 %** · **SNDK +15,96 %** · **TSLA +5,22 %** · WMT +0,90 %

- 30.11. 07:15 Uhr ET · **META** · [Nebius Projects $13B in 2027 Revenue at a $26B Market Cap—Here’s What Unlocks a Rebound](https://247wallst.com/investing/2026/11/30/nebius-projects-13b-in-2027-revenue-at-a-26b-market-cap-heres-what-unlocks-a-rebound/?.tsrc=rss)
- 30.11. 07:15 Uhr ET · **SNDK** · [SanDisk’s 85.1% Flash Margins Trump Intel’s $1.9B Foundry Loss—For Now](https://247wallst.com/investing/2026/11/30/sandisks-85-1-flash-margins-trump-intels-1-9b-foundry-loss-for-now/?.tsrc=rss) · earnings
- 30.11. 07:12 Uhr ET · **META** · [Warren Buffett’s $10 Billion Mistake Is a Lesson Today’s AI Investors Should Remember](https://247wallst.com/investing/2026/11/30/warren-buffetts-10-billion-mistake-is-a-lesson-todays-ai-investors-should-remember/?.tsrc=rss)
- 30.11. 07:00 Uhr ET · **TSLA** · [Everyone is looking at Elon wrong](https://finance.yahoo.com/video/everyone-looking-elon-wrong-120000040.html?.tsrc=rss) · legal
- 30.11. 06:58 Uhr ET · **TSLA** · [Tesla, SpaceX Near $3.4 Trillion All-Stock Merger Deal](https://finance.yahoo.com/markets/stocks/articles/tesla-spacex-near-3-4-115859803.html?.tsrc=rss) · deal
- 30.11. 06:58 Uhr ET · **AVGO** · [Morgan Stanley just picked this AI chip stock over Nvidia as its new Top Pick](https://finance.yahoo.com/technology/ai/articles/morgan-stanley-just-picked-ai-115826629.html?.tsrc=rss) · analyst
- 30.11. 06:55 Uhr ET · **MSTR** · [YieldMax® ETFs Announces Distributions on MSST, NVIT, and TEST](https://finance.yahoo.com/markets/options/articles/yieldmax-etfs-announces-distributions-msst-115500729.html?.tsrc=rss)
- 30.11. 06:37 Uhr ET · **AVGO** · [This Week In AI Chips - AI Revolutionizes Fashion Logistics With NVIDIA-Powered Robotics](https://finance.yahoo.com/technology/ai/articles/week-ai-chips-ai-revolutionizes-113704961.html?.tsrc=rss)
- 30.11. 06:35 Uhr ET · **META** · [JPMorgan Sees Meta’s 2027 Capex Hitting $255 Billion, Up 78%. That’s a Big Problem for Its Free Cash Flow](https://www.tikr.com/blog/jpmorgan-sees-metas-2027-capex-hitting-255-billion-up-78-thats-a-big-problem-for-its-free-cash-flow?ref=yahoofinance&tlnk=yf-261130-8qmj89w4&.tsrc=rss)
- 30.11. 06:28 Uhr ET · **AVGO** · [Broadcom: The AI Chip Opportunity Wall Street May Be Underestimating](https://finance.yahoo.com/technology/ai/articles/broadcom-ai-chip-opportunity-wall-112852396.html?.tsrc=rss)
- 30.11. 06:24 Uhr ET · **MSTR** · [Nvidia-Backed CoreWeave, Nebius Face Nasdaq 100 Axe — Today](https://finance.yahoo.com/m/43ef927e-4aea-3539-8018-bdf5c43fc34a/nvidia-backed-coreweave%2C.html?.tsrc=rss)
- 30.11. 06:21 Uhr ET · **WMT** · [Beat the Market Like Zacks: McKesson, Accenture, Walmart in Focus](https://finance.yahoo.com/markets/stocks/articles/beat-market-zacks-mckesson-accenture-112100233.html?.tsrc=rss)
- 30.11. 06:19 Uhr ET · **TSLA** · [SpaceX and Tesla Could Reach All-Stock Merger Agreement by Year-End, WSJ Reports](https://investorshub.advfn.com/market-news/article/40846/spacex-and-tesla-could-reach-all-stock-merger-agreement-by-year-end-wsj-reports?.tsrc=rss) · deal
- 30.11. 06:18 Uhr ET · **TSLA** · [SpaceX and Tesla edge toward the biggest merger of all time with Elon Musk locked out of the talks](https://finance.yahoo.com/markets/stocks/articles/spacex-tesla-edge-toward-biggest-111812447.html?.tsrc=rss) · deal
- 30.11. 06:13 Uhr ET · **TSLA** · [Tesla And SpaceX Are ‘Speeding Towards A Merger,’ Says CLSA — Analyst Sees 35% Premium For TSLA Holders](https://stocktwits.com/news-articles/markets/equity/tesla-and-space-x-are-speeding-towards-a-merger-says-clsa-analyst-sees-35-premium-for-tsla-holders/cNR4ftVR9Fm?.tsrc=rss) · analyst, deal
- 30.11. 06:03 Uhr ET · **META** · [Meta Avoids EU Fine With Plan to Simplify User Complaint Process](https://finance.yahoo.com/technology/ai/articles/meta-avoids-eu-fine-plan-110331605.html?.tsrc=rss)
- 30.11. 06:00 Uhr ET · **META** · [Acorns CEO: You should get to decide where your tax dollars go](https://finance.yahoo.com/video/acorns-ceo-decide-where-tax-110000465.html?.tsrc=rss) · people
- 30.11. 05:58 Uhr ET · **TSLA** · [Why 2027 Is a Make-or-Break Year for These 3 Companies (Hint: Elon Musk Heads 2 of Them)](https://www.fool.com/investing/2026/11/30/why-2027-is-a-make-or-break-year-for-these-3-companies-hint-elon-musk-heads-2-of-them/?.tsrc=rss)
- 30.11. 05:48 Uhr ET · **META** · [The Zacks Analyst Blog Highlights Alphabet, Meta, Bank of America, Comstock and Expion](https://finance.yahoo.com/markets/stocks/articles/zacks-analyst-blog-highlights-alphabet-104800562.html?.tsrc=rss)
- 30.11. 05:43 Uhr ET · **TSLA** · [Elon Musk’s SpaceX Is Nearing a Deal for Tesla, and Musk Says the Vote ‘May or May Not Succeed.’ A 66-Year-Old Who Paid $2,389 on Tesla’s First Day Now Holds $600,000 of the Shares That Could Decide It](https://247wallst.com/investing/2026/11/30/elon-musks-spacex-is-nearing-a-deal-for-tesla-and-musk-says-the-vote-may-or-may-not-succeed-a-66-year-old-who-paid-2389-on-teslas-first-day-now-holds-600000-o/?.tsrc=rss) · deal
- 30.11. 05:40 Uhr ET · **AAPL** · [SK hynix Is Growing More Than 10 Times Faster Than Apple. But Which Stock Is the Better Buy for 2027?](https://www.fool.com/coverage/better-buy/2026/11/30/sk-hynix-is-growing-more-than-10-times-faster-than-apple-but-which-stock-is-the-better-buy-for-2027/?.tsrc=rss)
- 30.11. 05:39 Uhr ET · **TSLA** · [Electric Vehicles Today - Accelerating Growth in the EV Aftermarket Industry](https://finance.yahoo.com/markets/stocks/articles/electric-vehicles-today-accelerating-growth-103923789.html?.tsrc=rss)
- 30.11. 05:30 Uhr ET · **AAPL** · [Amazon Has Never Paid a Dividend. Here's Why I'd Still Put $1,000 Into It in December.](https://www.fool.com/investing/2026/11/30/amazon-has-never-paid-a-dividend-heres-why-id-still-put-1000-into-it-in-december/?.tsrc=rss) · capital
- 30.11. 05:21 Uhr ET · **TSLA** · [US Stock Futures Rise as AI Sentiment Improves, Nvidia CEO Prepares for Congressional Hearings and SpaceX-Tesla Merger Talks Advance: Dow Jones, S&P, Nasdaq, Wall Street](https://investorshub.advfn.com/market-news/article/40837/us-stock-futures-rise-as-ai-sentiment-improves-nvidia-ceo-prepares-for-congressional-hearings-and-spacex-tesla-merger-talks-advance-dow-jones-sp-nasdaq-wall-street?.tsrc=rss) · deal, people, macro
- 30.11. 04:46 Uhr ET · **AVGO** · [Morgan Stanley’s Wilson Says Buy Stocks Before Fed Risks Clear](https://finance.yahoo.com/markets/stocks/articles/morgan-stanley-wilson-says-buy-094625148.html?.tsrc=rss) · macro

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
