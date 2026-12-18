# Trader-Übersicht

Stand: Fr 18.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Fr 18.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 631 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50226452443)) |
| ORB-Scan | Do 17.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 272 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50012475435)) |
| Labor live | Fr 18.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 1.599 Trades, 1.442 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/50268486601)) |
| Labor | Do 17.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 8 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/50123872832)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Do 17.12.2026

5.903 Aktien in der Liste · 5.903 Charts geladen · 1.607 liquide (ab 5 $ und 1.000.000 Aktien) · 1.605 gescannt · **631 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 198 | MU, SPCX, AVGO, META, MRVL, ORCL, CSCO, PLTR |
| `bull_flag` | 32 | APP, IBM, RBLX, AKAM, MOD, CHTR, BIIB, ATI |
| `reclaim_ma20` | 194 | AMZN, GOOGL, MRNA, INTC, TSM, LRCX, NBIS, AMAT |
| `oversold` | 98 | CRM, LEN, LYB, AFL, RF, OTIS, MTB, WSM |
| `oversold_bounce` | 192 | MSFT, JPM, BAC, MSTR, XOM, CRM, WFC, UBER |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| MU | 859,81 $ | 60,3 | `breakout_20d` |
| SPCX | 152,41 $ | 61,5 | `breakout_20d` |
| AVGO | 389,05 $ | 67,1 | `breakout_20d` |
| MSFT | 439,20 $ | 37,2 | `oversold_bounce` |
| AMZN | 259,43 $ | 53,3 | `reclaim_ma20` |
| META | 703,80 $ | 63,4 | `breakout_20d` |
| GOOGL | 279,92 $ | 47,6 | `reclaim_ma20` |
| MRNA | 242,05 $ | 54,4 | `reclaim_ma20` |
| INTC | 58,59 $ | 48,5 | `reclaim_ma20` |
| MRVL | 176,69 $ | 58,8 | `breakout_20d` |
| TSM | 357,07 $ | 50,1 | `reclaim_ma20` |
| ORCL | 120,01 $ | 58,9 | `breakout_20d` |
| CSCO | 125,22 $ | 72,2 | `breakout_20d` |
| PLTR | 194,80 $ | 63,1 | `breakout_20d` |
| WDC | 380,03 $ | 64,0 | `breakout_20d` |
| STX | 630,78 $ | 60,1 | `breakout_20d` |
| LITE | 699,42 $ | 60,8 | `breakout_20d` |
| JPM | 300,90 $ | 37,0 | `oversold_bounce` |
| LRCX | 199,65 $ | 49,6 | `reclaim_ma20` |
| NBIS | 102,34 $ | 47,9 | `reclaim_ma20` |

Alle 631 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-17 10:10 ET

Quelle: Treffer des Morgen-Scans · 498 nutzbare Charts · **272 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABCB | 69,31 $ | 68,86 $ – 69,14 $ | +0,25 % |
| 9:50 AM | ACIW | 43,44 $ | 42,99 $ – 43,42 $ | +0,06 % |
| 9:50 AM | ADEA | 17,12 $ | 16,89 $ – 17,11 $ | +0,03 % |
| 9:50 AM | ADI | 353,55 $ | 346,58 $ – 353,45 $ | +0,03 % |
| 9:50 AM | AFL | 113,28 $ | 111,95 $ – 113,11 $ | +0,15 % |
| 9:50 AM | AIG | 73,72 $ | 73,22 $ – 73,67 $ | +0,07 % |
| 9:50 AM | ALHC | 6,77 $ | 6,55 $ – 6,74 $ | +0,45 % |
| 9:50 AM | AMBA | 34,15 $ | 33,57 $ – 34,09 $ | +0,18 % |
| 9:50 AM | AMD | 485,43 $ | 471,96 $ – 484,79 $ | +0,13 % |
| 9:50 AM | APPS | 7,89 $ | 7,59 $ – 7,81 $ | +1,02 % |
| 9:50 AM | ARM | 190,70 $ | 181,22 $ – 190,50 $ | +0,10 % |
| 9:50 AM | ASB | 25,50 $ | 25,26 $ – 25,40 $ | +0,41 % |
| 9:50 AM | ASML | 1.390,67 $ | 1.376,80 $ – 1.390,40 $ | +0,02 % |
| 9:50 AM | ATO | 161,27 $ | 160,59 $ – 161,23 $ | +0,02 % |
| 9:50 AM | AVGO | 376,81 $ | 368,00 $ – 374,73 $ | +0,56 % |
| 9:50 AM | BA | 152,12 $ | 150,00 $ – 151,98 $ | +0,09 % |
| 9:50 AM | BANC | 14,47 $ | 14,27 $ – 14,39 $ | +0,56 % |
| 9:50 AM | BBT | 27,19 $ | 26,71 $ – 26,99 $ | +0,74 % |
| 9:50 AM | BCS | 20,08 $ | 19,97 $ – 20,05 $ | +0,18 % |
| 9:50 AM | BEAM | 28,57 $ | 27,58 $ – 28,25 $ | +1,12 % |
| 9:50 AM | BHP | 72,36 $ | 71,90 $ – 72,33 $ | +0,03 % |
| 9:50 AM | BLSH | 23,60 $ | 22,87 $ – 23,55 $ | +0,23 % |
| 9:50 AM | BMNR | 11,70 $ | 11,33 $ – 11,63 $ | +0,60 % |
| 9:50 AM | BUSE | 24,50 $ | 24,22 $ – 24,44 $ | +0,23 % |
| 9:50 AM | CBSH | 45,74 $ | 45,15 $ – 45,64 $ | +0,23 % |
| 9:50 AM | CCJ | 66,97 $ | 65,87 $ – 66,79 $ | +0,27 % |
| 9:50 AM | CD | 5,45 $ | 5,16 $ – 5,42 $ | +0,56 % |
| 9:50 AM | CFG | 54,25 $ | 53,73 $ – 54,15 $ | +0,18 % |
| 9:50 AM | CIFR | 7,93 $ | 6,87 $ – 7,83 $ | +1,28 % |
| 9:50 AM | CLBK | 9,92 $ | 9,77 $ – 9,91 $ | +0,10 % |

… und 242 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **AMZN +3,65 %** · **AVGO +7,87 %** · **GOOGL +5,23 %** · **INTC +9,21 %** · **META +3,82 %** · **MRNA +9,61 %** · **MRVL +11,02 %** · **MSFT +4,00 %** · **MU +7,24 %** · **SPCX +3,53 %**

- 18.12. 07:24 Uhr ET · **AVGO** · [Dow Jones Futures: Techs Fall On Micron Earnings After Nvidia-Led Rally; Palantir Among Five AI Buys](https://finance.yahoo.com/m/9fb619af-df1b-3b63-a8a9-e50c60331585/dow-jones-futures%3A-techs-fall.html?.tsrc=rss) · earnings, macro
- 18.12. 07:24 Uhr ET · **AMZN** · [This Is the AI Stock Billionaire Money Managers Want to Own in 2027 (and It's Not Nvidia or Palantir)](https://www.fool.com/investing/2026/12/18/this-is-the-ai-stock-billionaire-money-managers-want-to-own-in-2027-not-nvidia-or-palantir/?.tsrc=rss)
- 18.12. 07:18 Uhr ET · **AMZN** · [Tesla Cybercab Crash Is a Trillion-Dollar Issue](https://finance.yahoo.com/m/1ac7f628-c74c-3eb9-afda-23c88476d978/tesla-cybercab-crash-is-a.html?.tsrc=rss)
- 18.12. 07:18 Uhr ET · **INTC** · [Micron, Nike, Sandisk and More Stocks That Explain Today’s Markets](https://finance.yahoo.com/m/b91280d7-f1ee-3c88-b0d9-853263d2e8c9/micron%2C-nike%2C-sandisk-and.html?.tsrc=rss)
- 18.12. 07:17 Uhr ET · **AMZN** · [Jim Cramer Says Amazon Stock Is “Due for a Breakout”](https://247wallst.com/investing/2026/12/18/jim-cramer-says-amazon-stock-is-due-for-a-breakout/?.tsrc=rss)
- 18.12. 07:17 Uhr ET · **MSFT** · [The Real Bull Case for Snowflake May Be Its Growing Role in Enterprise AI](https://247wallst.com/investing/2026/12/18/the-real-bull-case-for-snowflake-may-be-its-growing-role-in-enterprise-ai/?.tsrc=rss)
- 18.12. 07:11 Uhr ET · **MU** · [Dell vs. Bloom Energy: A 159% AI Server Surge vs. 121% Power Gains—The Real Bottleneck Pick](https://247wallst.com/investing/2026/12/18/dell-vs-bloom-energy-a-159-ai-server-surge-vs-121-power-gains-the-real-bottleneck-pick/?.tsrc=rss)
- 18.12. 07:09 Uhr ET · **MU** · [Stocks rise after AI rally fires up Wall Street](https://finance.yahoo.com/markets/world-indices/articles/asian-stock-markets-head-weekend-024227207.html?.tsrc=rss)
- 18.12. 07:09 Uhr ET · **MU** · [Micron Tumbles Despite Record Earnings and Strong AI Demand as Long-Term Fears Remain](https://www.ibtimes.com/micron-shares-reverse-after-record-earnings-ai-forecast-3811035?.tsrc=rss) · earnings
- 18.12. 07:07 Uhr ET · **AVGO** · [The S&P 500 Is 2% Away From Snapping Its Monthly Losing Streak](https://247wallst.com/investing/2026/12/18/the-sp-500-is-2-away-from-snapping-its-monthly-losing-streak/?.tsrc=rss) · macro
- 18.12. 07:02 Uhr ET · **SPCX** · [Goldman Sachs Clears Elon Musk to Give Away SpaceX Shares to Millions of Children](https://finance.yahoo.com/markets/stocks/articles/goldman-sachs-clears-elon-musk-120233847.html?.tsrc=rss)
- 18.12. 07:01 Uhr ET · **MSFT** · [Microsoft, Palo Alto, and More Stocks That Can Survive the Next Wave of AI Selling](https://finance.yahoo.com/m/a8a79f74-1123-3c3c-94fe-cec975f0e415/microsoft%2C-palo-alto%2C-and.html?.tsrc=rss)
- 18.12. 07:00 Uhr ET · **AMZN** · [Amazon warns NYC shoppers of up to $5 more an order, but the City Council says a company-funded study points to 15 cents](https://finance.yahoo.com/economy/policy/articles/amazon-warns-nyc-shoppers-5-120000614.html?.tsrc=rss)
- 18.12. 07:00 Uhr ET · **AMZN** · [Robots just had their ChatGPT moment](https://finance.yahoo.com/video/robots-just-had-chatgpt-moment-120000090.html?.tsrc=rss)
- 18.12. 07:00 Uhr ET · **MSFT** · [The muni bond market effectively shut down this week because of a glitch — and its administrator is staying tight-lipped](https://nypost.com/2026/12/18/business/municipal-bond-market-effectively-shut-down-due-to-glitch-its-administrator-is-staying-tight-lipped/?.tsrc=rss)
- 18.12. 06:58 Uhr ET · **MU** · [Wolfspeed Stock Explodes 30% After $600 Million Micron Deal](https://finance.yahoo.com/technology/articles/wolfspeed-stock-explodes-30-600-115847551.html?.tsrc=rss) · deal
- 18.12. 06:58 Uhr ET · **MSFT** · [Morgan Stanley Sees 54% Upside for Microsoft Stock in 2027](https://finance.yahoo.com/markets/stocks/articles/morgan-stanley-sees-54-upside-115840595.html?.tsrc=rss)
- 18.12. 06:56 Uhr ET · **GOOGL** · [States Sue To Stop AI Training. Nvidia Could Pay](https://www.trefis.com/stock/nvda/articles/635442/four-states-sue-to-halt-the-most-advanced-ai-about-150-billion-of-nvidia-s-sales-is-for-te/2026-12-18?.tsrc=rss)
- 18.12. 06:53 Uhr ET · **MU** · [3 Forces Are Driving Nvidia’s Rollercoaster Stock Moves— the Key One Is the Scariest](https://finance.yahoo.com/m/c8b1b106-7d30-385b-bede-77df5e9bf2cc/3-forces-are-driving-nvidia%E2%80%99s.html?.tsrc=rss)
- 18.12. 06:50 Uhr ET · **GOOGL** · [Apple Is “a Year Plus Behind” in AI, per Mark Gurman. Its Premium Multiple Doesn’t Leave Room for That](https://www.tikr.com/blog/apple-is-a-year-plus-behind-in-ai-per-mark-gurman-its-premium-multiple-doesnt-leave-room-for-that?ref=yahoofinance&tlnk=yf-261218-993vm9c9&.tsrc=rss) · earnings
- 18.12. 06:50 Uhr ET · **INTC** · [ASML Holding vs. Dell Technologies: Which AI-Driven Company Is Seeing Stronger Revenue Trends?](https://www.fool.com/coverage/charts/2026/12/18/asml-holding-vs-dell-technologies-which-ai-driven-company-is-seeing-stronger-revenue-trends/?.tsrc=rss)
- 18.12. 06:44 Uhr ET · **GOOGL** · [Social Buzz: Wallstreetbets Stocks Mostly Declining Premarket Friday; Micron Technology, Sandisk to Open Lower](https://finance.yahoo.com/markets/stocks/articles/social-buzz-wallstreetbets-stocks-mostly-114438493.html?.tsrc=rss)
- 18.12. 06:42 Uhr ET · **MU** · [Forget Sandisk. Micron Has Apple in Its Corner.](https://247wallst.com/investing/2026/12/18/forget-sandisk-micron-has-apple-in-its-corner/?.tsrc=rss) · deal
- 18.12. 06:42 Uhr ET · **GOOGL** · [Reddit’s Google Deal Extension Opens Door To New AI Revenue Opportunities, Says Citi — Sees 85% Upside For RDDT Stock](https://stocktwits.com/news-articles/markets/equity/reddit-s-google-deal-extension-opens-door-to-new-ai-revenue-opportunities-says-citi-sees-85-upside-for-rddt-stock/cNddZXhRa5G?.tsrc=rss) · deal
- 18.12. 06:40 Uhr ET · **AVGO** · [Nvidia shares jump nearly 12% as Lutnick says CEO Jensen Huang should not face charges](https://www.euronews.com/2026/12/18/nvidia-shares-jump-nearly-12-as-lutnick-says-ceo-jensen-huang-shouldnt-face-charges?.tsrc=rss) · people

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

## Labor live – Fr 18.12.2026, Stand 10:00 Uhr ET

399 Aktien beobachtet · 1.599 Spielgeld-Trades aller Varianten · 1.442 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 1,81 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 1,81 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 3 | 3 | -0,81 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 18 | 11 | -3,84 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| CHRW | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 148,70 $ | 147,60 $ | 150,91 $ | offen, Kurs 148,49 $ | -0,19 € |
| COP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 128,23 $ | 127,57 $ | 129,57 $ | offen, Kurs 128,28 $ | -0,01 € |
| ECHO | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 101,12 $ | 100,37 $ | 102,62 $ | offen, Kurs 100,59 $ | -0,57 € |
| KMX | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 59,70 $ | 58,13 $ | 62,84 $ | offen, Kurs 60,81 $ | 1,81 € |
| KMX | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 59,70 $ | 58,13 $ | 64,41 $ | offen, Kurs 60,81 $ | 1,81 € |
| KMX | News-Sprung: Lücke ≥ 4 % | 9:40 59,70 $ | 58,13 $ | 62,05 $ | offen, Kurs 60,81 $ | 1,81 € |
| MO | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 76,08 $ | 75,74 $ | 76,75 $ | Stopp 9:45 Uhr | -0,49 € |
| MTB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 189,75 $ | 188,80 $ | 191,66 $ | offen, Kurs 189,68 $ | -0,09 € |
| NVT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 121,41 $ | 120,25 $ | 123,73 $ | Stopp 9:50 Uhr | -1,00 € |
| PLD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 129,56 $ | 129,11 $ | 130,47 $ | Stopp 9:45 Uhr | -0,40 € |
| PM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 180,57 $ | 179,64 $ | 182,43 $ | Stopp 9:45 Uhr | -0,57 € |
| RTX | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 198,42 $ | 197,66 $ | 199,92 $ | offen, Kurs 198,27 $ | -0,12 € |
| SKYD | News-Sprung: Lücke ≥ 4 % | 9:40 8,75 $ | 8,44 $ | 9,21 $ | offen, Kurs 8,70 $ | -0,64 € |
| TFC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 42,15 $ | 41,89 $ | 42,67 $ | offen, Kurs 42,08 $ | -0,22 € |
| USB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 52,25 $ | 51,97 $ | 52,80 $ | offen, Kurs 52,24 $ | -0,05 € |
| WFC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 78,08 $ | 77,67 $ | 78,90 $ | offen, Kurs 78,02 $ | -0,13 € |
| ARMK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 59,47 $ | 59,21 $ | 60,00 $ | Stopp 9:50 Uhr | -0,49 € |
| CBRE | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 135,02 $ | 134,18 $ | 136,69 $ | Stopp 9:50 Uhr | -0,67 € |
| DE | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 618,43 $ | 614,92 $ | 625,45 $ | offen, Kurs 621,61 $ | 0,46 € |
| MTSI | News-Sprung: Lücke ≥ 4 % | 9:45 271,04 $ | 262,53 $ | 283,79 $ | offen, Kurs 265,81 $ | -1,98 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.648 Aktien · 99 Handelstage · Lerntage Do 30.07.2026 bis Fr 30.10.2026 · **Prüftage Mo 02.11.2026 bis Do 17.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 32 | 53 % | +0,99 % | 31,62 € | -32,38 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 32 | 53 % | +0,74 % | 23,71 € | -40,29 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 161 | 48 % | +0,12 % | 18,87 € | -303,13 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 161 | 48 % | +0,10 % | 16,79 € | -305,21 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 161 | 48 % | +0,08 % | 13,21 € | -308,79 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 257 | 47 % | +0,06 % | 14,80 € | -499,20 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 257 | 47 % | +0,03 % | 7,88 € | -506,12 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 257 | 47 % | +0,02 % | 4,31 € | -509,69 € | möglich | **ja** |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.404 | 47 % | +0,23 % | 326,20 € | -2.481,80 € | unwahrscheinlich | nein |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.559 | 47 % | +0,23 % | 355,52 € | -2.762,48 € | unwahrscheinlich | nein |
| 11 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.559 | 54 % | +0,13 % | 206,20 € | -2.911,80 € | möglich | nein |
| 12 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.559 | 42 % | +0,12 % | 186,51 € | -2.931,49 € | unwahrscheinlich | nein |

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
