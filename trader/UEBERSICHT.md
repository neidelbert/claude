# Trader-Übersicht

Stand: Di 22.12. 07:32 Uhr ET (13:32 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: vor der Eröffnung (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 22.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 379 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50965213380)) |
| ORB-Scan | Mo 21.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 88 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50753273189)) |
| Labor live | Mo 21.12. 16:00 Uhr ET (22:00 Uhr MEZ) | OK – Tagesbilanz: 2.674 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/50802788329)) |
| Labor | Mo 21.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 9 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/50802788329)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 21.12.2026

5.903 Aktien in der Liste · 5.903 Charts geladen · 1.491 liquide (ab 5 $ und 1.000.000 Aktien) · 1.488 gescannt · **379 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 212 | AMZN, AVGO, META, PLTR, CSCO, SHOP, PANW, ORCL |
| `bull_flag` | 12 | SHOP, MOD, BAH, SMMT, VOD, LIND, BILI, NUVB |
| `reclaim_ma20` | 87 | BAC, LNG, U, MPC, UPS, SHEL, IR, ZTS |
| `oversold` | 63 | MSTR, CRM, LEN, DHI, ADM, BMO, LYB, MTB |
| `oversold_bounce` | 34 | GIS, OTIS, LYB, DOW, EMBJ, FHB, DLB, NFG |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| AMZN | 269,62 $ | 60,7 | `breakout_20d` |
| AVGO | 399,79 $ | 69,3 | `breakout_20d` |
| META | 722,49 $ | 66,3 | `breakout_20d` |
| PLTR | 207,04 $ | 68,9 | `breakout_20d` |
| CSCO | 131,50 $ | 76,6 | `breakout_20d` |
| SHOP | 173,65 $ | 67,0 | `breakout_20d`, `bull_flag` |
| PANW | 493,26 $ | 71,0 | `breakout_20d` |
| ORCL | 120,98 $ | 59,6 | `breakout_20d` |
| NFLX | 63,07 $ | 56,7 | `breakout_20d` |
| APP | 496,16 $ | 72,7 | `breakout_20d` |
| BAC | 46,90 $ | 46,5 | `reclaim_ma20` |
| ASTS | 32,83 $ | 58,7 | `breakout_20d` |
| NET | 398,00 $ | 65,0 | `breakout_20d` |
| ANET | 230,67 $ | 69,8 | `breakout_20d` |
| RKLB | 61,12 $ | 57,5 | `breakout_20d` |
| GE | 349,22 $ | 59,3 | `breakout_20d` |
| MSTR | 57,98 $ | 29,9 | `oversold` |
| RBLX | 78,08 $ | 77,8 | `breakout_20d` |
| CRM | 155,35 $ | 22,6 | `oversold` |
| VST | 148,90 $ | 65,5 | `breakout_20d` |

Alle 379 Treffer: [watchlist.json](watchlist.json)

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

Bewegung seit gestern: AMZN +1,98 % · APP +0,91 % · AVGO +2,42 % · CSCO +0,40 % · META +1,41 % · NFLX +2,50 % · ORCL +0,43 % · PANW +1,19 % · PLTR +1,36 % · **SHOP +4,79 %**

- 22.12. 07:07 Uhr ET · **AMZN** · [Microsoft Investors Lost 10% in a Month. One Analyst Predicts a 57% Surge From Here](https://247wallst.com/investing/2026/12/22/microsoft-investors-lost-10-in-a-month-one-analyst-predicts-a-57-surge-from-here/?.tsrc=rss) · earnings
- 22.12. 07:00 Uhr ET · **AMZN** · [Alphabet's Search Still Pays For Its AI Build-Out](https://www.trefis.com/stock/googl/articles/636935/google-was-99-ads-in-2005-now-it-is-73-search-still-pays-the-ai-bill/2026-12-21?.tsrc=rss)
- 22.12. 07:00 Uhr ET · **AMZN** · [Anthropic blocks AI research on Claude, but not for itself](https://finance.yahoo.com/video/anthropic-blocks-ai-research-claude-120000396.html?.tsrc=rss)
- 22.12. 06:39 Uhr ET · **AMZN** · [Goldman Sachs Expects Big Tech to Sell $440 Billion of Bonds in 2027. Here's What Investors Should Do Now](https://www.fool.com/investing/2026/12/22/goldman-sachs-expects-big-tech-to-sell-usd440-billion-of-bonds-in-2027-here-s-what-investors-should-do-now/?.tsrc=rss)
- 22.12. 06:36 Uhr ET · **AMZN** · [Opinion: The AI Trade “Simultaneously Demands Higher Rates” by Driving Inflation, per Luke Gromen. Meta and Microsoft’s Build Gets Pricier](https://www.tikr.com/blog/opinion-the-ai-trade-simultaneously-demands-higher-rates-by-driving-inflation-per-luke-gromen-meta-and-microsofts-build-gets-pricier?ref=yahoofinance&tlnk=yf-261222-jcfmf7p8&.tsrc=rss) · macro
- 22.12. 06:30 Uhr ET · **PLTR** · [Surf Air Mobility Announces SurfOS Enterprise Agreement with Flexjet and its Portfolio of Companies Worth Up To $51 Million](https://finance.yahoo.com/technology/articles/surf-air-mobility-announces-surfos-113000727.html?.tsrc=rss)
- 22.12. 06:25 Uhr ET · **PANW** · [Michael Burry Exits Nvidia, Renews Bet Against $500 Billion Palantir](https://finance.yahoo.com/markets/stocks/articles/michael-burry-exits-nvidia-renews-112519037.html?.tsrc=rss)
- 22.12. 06:21 Uhr ET · **ORCL** · [OpenAI's Many Problems Could Derail Oracle's Incredible Growth](https://www.fool.com/investing/2026/12/22/openai-s-many-problems-could-derail-oracle-s-incredible-growth/?.tsrc=rss)
- 22.12. 06:20 Uhr ET · **AVGO** · [Morgan Stanley Sees a $15.7 Billion Catalyst for Broadcom Stock](https://finance.yahoo.com/technology/articles/morgan-stanley-sees-15-7-112007842.html?.tsrc=rss)
- 22.12. 06:10 Uhr ET · **AMZN** · [Anthropic Fell 4.2% On Index Debut. SpaceX Lost 22%](https://www.trefis.com/stock/ant/articles/637284/anthropic-erased-its-index-jump-then-closed-down-4-spacex-fell-22-in-its-first-nasdaq-100/2026-12-22?.tsrc=rss)
- 22.12. 06:08 Uhr ET · **AMZN** · [This Is Amazon's Secret Weapon for 2027](https://www.fool.com/investing/2026/12/22/this-is-amazon-s-secret-weapon-for-2027/?.tsrc=rss)
- 22.12. 06:06 Uhr ET · **META** · [“Nobody Really Is Buying” Vision Pro, per Mark Gurman. Apple’s Wearables Line Needs Its Next Hit From Glasses](https://www.tikr.com/blog/nobody-really-is-buying-vision-pro-per-mark-gurman-apples-wearables-line-needs-its-next-hit-from-glasses?ref=yahoofinance&tlnk=yf-261222-5f47jgfv&.tsrc=rss)
- 22.12. 06:05 Uhr ET · **AMZN** · [Company News for Dec 22, 2026](https://finance.yahoo.com/markets/stocks/articles/company-news-dec-22-2026-110500289.html?.tsrc=rss)
- 22.12. 06:00 Uhr ET · **PANW** · [CrowdStrike Jumped 6% After Doubling In A Year](https://www.trefis.com/stock/crwd/articles/636858/crowdstrike-jumped-6-after-doubling-this-year-13-of-19-jumps-like-it-were-lower-3-months-l/2026-12-21?.tsrc=rss)
- 22.12. 05:58 Uhr ET · **CSCO** · [AI Cybersecurity Is “My Top Investment Pick,” Says Former Cisco CEO John Chambers. Palo Alto Has the Most to Gain](https://www.tikr.com/blog/ai-cybersecurity-is-my-top-investment-pick-says-former-cisco-ceo-john-chambers-palo-alto-has-the-most-to-gain?ref=yahoofinance&tlnk=yf-261222-7pjf8qrq&.tsrc=rss) · people, risk
- 22.12. 05:53 Uhr ET · **ORCL** · [Stock Futures Mixed After Four-Day Rally — NVDA, ORCL, INTC, VKTX In Focus](https://stocktwits.com/news-articles/markets/equity/stock-futures-mixed-after-four-day-rally-nvda-orcl-intc-vktx-in-focus/cNdhfVzRa4m?.tsrc=rss) · macro
- 22.12. 05:50 Uhr ET · **AMZN** · [Goldman Sees AI Capex Growth “Peak and Then Decelerate” in 2027. That’s a Bigger Problem for Nvidia Than for the Economy](https://www.tikr.com/blog/goldman-sees-ai-capex-growth-peak-and-then-decelerate-in-2027-thats-a-bigger-problem-for-nvidia-than-for-the-economy?ref=yahoofinance&tlnk=yf-261222-g9rm55mg&.tsrc=rss)
- 22.12. 05:21 Uhr ET · **AMZN** · [1 "Magnificent Seven" Stock to Buy Confidently in 2027, and 2 to Avoid](https://www.fool.com/investing/2026/12/22/1-magnificent-seven-stock-to-buy-confidently-in-2027-and-2-to-avoid/?.tsrc=rss)
- 22.12. 05:18 Uhr ET · **META** · [Market Chatter: Meta Platforms Faces India Scrutiny Over Decision to Bar Rival AI Agents From WhatsApp](https://finance.yahoo.com/technology/ai/articles/market-chatter-meta-platforms-faces-101855340.html?.tsrc=rss) · legal
- 22.12. 05:08 Uhr ET · **AVGO** · [Nvidia Stock Investors Just Got Bad News From Broadcom CEO Hock Tan](https://www.fool.com/investing/2026/12/22/nvidia-stock-bad-news-from-broadcom-ceo-hock-tan/?.tsrc=rss) · people
- 22.12. 05:00 Uhr ET · **AMZN** · [Big Tech's AI spending kept growing this year: Chart](https://finance.yahoo.com/technology/article/big-techs-ai-spending-kept-growing-this-year-chart-100000636.html?.tsrc=rss)
- 22.12. 04:43 Uhr ET · **CSCO** · [Market Chatter: Nvidia Supplier Ibiden's AI Chip-Related Capacity Nearly Fully Booked Through 2035](https://finance.yahoo.com/technology/ai/articles/market-chatter-nvidia-supplier-ibiden-094302217.html?.tsrc=rss)
- 22.12. 04:30 Uhr ET · **AMZN** · [Better Buy for 2027: Amazon vs Costco](https://www.fool.com/investing/2026/12/22/better-buy-for-2027-amazon-vs-costco/?.tsrc=rss)
- 22.12. 04:13 Uhr ET · **AMZN** · [Amazon and Instinct launch AI shopping recommendations in the US](https://www.retail-insight-network.com/news/amazon-instinct-launch-ai-shopping-recommendations/?.tsrc=rss)
- 22.12. 04:09 Uhr ET · **META** · [Meta Stock and 2 AI Infrastructure Leaders Backed by Data Center Spending](https://finance.yahoo.com/technology/ai/articles/meta-stock-2-ai-infrastructure-090942738.html?.tsrc=rss)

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

## Labor live – Mo 21.12.2026, Stand 16:00 Uhr ET

415 Aktien beobachtet · 2.674 Spielgeld-Trades aller Varianten · 0 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -1,34 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 0 | -1,34 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 0 | -8,33 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 9 | 0 | -6,30 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 3 | 0 | -4,96 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 10 | 0 | -8,88 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 146 | 0 | 2,82 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 2 | 0 | -0,94 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| AGNC | Opening-Range-Ausbruch 30 Min | 11:10 7,99 $ | 7,87 $ | 8,24 $ | Schluss 15:55 Uhr | 1,59 € |
| QNT | Opening-Range-Ausbruch 30 Min | 11:10 68,34 $ | 64,01 $ | 76,99 $ | Schluss 15:55 Uhr | -1,83 € |
| HNGE | Opening-Range-Ausbruch 30 Min | 11:15 132,55 $ | 130,79 $ | 136,06 $ | Schluss 15:55 Uhr | 0,09 € |
| HSBC | Opening-Range-Ausbruch 30 Min | 11:15 76,68 $ | 76,19 $ | 77,66 $ | Schluss 15:55 Uhr | 0,37 € |
| RLI | Opening-Range-Ausbruch 30 Min | 11:15 61,17 $ | 60,41 $ | 62,70 $ | Schluss 15:55 Uhr | 0,24 € |
| RVTY | Opening-Range-Ausbruch 30 Min | 11:15 160,02 $ | 158,44 $ | 163,19 $ | Stopp 15:50 Uhr | -1,04 € |
| EBC | Opening-Range-Ausbruch 30 Min | 11:20 18,47 $ | 18,23 $ | 18,95 $ | Schluss 15:55 Uhr | 0,09 € |
| OZK | Opening-Range-Ausbruch 30 Min | 11:20 43,31 $ | 42,89 $ | 44,14 $ | Schluss 15:55 Uhr | -0,23 € |
| CCI | Opening-Range-Ausbruch 30 Min | 11:25 89,79 $ | 88,73 $ | 91,92 $ | Schluss 15:55 Uhr | 0,30 € |
| RNR | Opening-Range-Ausbruch 30 Min | 11:35 320,01 $ | 317,92 $ | 324,20 $ | Schluss 15:55 Uhr | 0,49 € |
| LI | Opening-Range-Ausbruch 30 Min | 11:40 12,16 $ | 11,99 $ | 12,49 $ | Schluss 15:55 Uhr | 0,64 € |
| TPC | Opening-Range-Ausbruch 30 Min | 11:45 103,25 $ | 100,00 $ | 109,75 $ | Schluss 15:55 Uhr | -1,43 € |
| CBOE | Erholung: Lücke nach unten ≥ 3 % | 11:50 367,70 $ | 364,42 $ | 374,28 $ | Schluss 15:55 Uhr | -0,06 € |
| DK | Opening-Range-Ausbruch 30 Min | 11:50 56,13 $ | 54,99 $ | 58,40 $ | Schluss 15:55 Uhr | -0,59 € |
| MDB | Opening-Range-Ausbruch 30 Min | 11:50 276,98 $ | 271,06 $ | 288,83 $ | Schluss 15:55 Uhr | -0,18 € |
| FULT | Opening-Range-Ausbruch 30 Min | 11:55 19,97 $ | 19,71 $ | 20,49 $ | Schluss 15:55 Uhr | -0,40 € |
| IBKR | Opening-Range-Ausbruch 30 Min | 11:55 83,13 $ | 81,89 $ | 85,60 $ | Schluss 15:55 Uhr | -0,14 € |
| KKR | Erholung: Lücke nach unten ≥ 3 % | 11:55 93,31 $ | 92,24 $ | 95,44 $ | Schluss 15:55 Uhr | 0,59 € |
| FTNT | Opening-Range-Ausbruch 30 Min | 12:00 194,11 $ | 191,03 $ | 200,26 $ | Schluss 15:55 Uhr | 0,10 € |
| TIGO | Opening-Range-Ausbruch 30 Min | 12:00 87,44 $ | 86,50 $ | 89,33 $ | Schluss 15:55 Uhr | -0,04 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.684 Aktien · 101 Handelstage · Lerntage Do 30.07.2026 bis Mo 02.11.2026 · **Prüftage Di 03.11.2026 bis Mo 21.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 33 | 52 % | +0,64 % | 20,96 € | -45,04 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 33 | 52 % | +0,40 % | 13,05 € | -52,95 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 169 | 48 % | +0,09 % | 15,93 € | -322,07 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 169 | 48 % | +0,08 % | 13,90 € | -324,10 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 169 | 48 % | +0,07 % | 12,35 € | -325,64 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 265 | 48 % | +0,03 % | 6,52 € | -523,48 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 513 | 47 % | +0,01 % | 3,75 € | -1.022,25 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 265 | 48 % | +0,00 % | 0,95 € | -529,04 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 265 | 48 % | +0,00 % | 1,19 € | -528,82 € | möglich | **ja** |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.491 | 47 % | +0,22 % | 326,31 € | -2.655,69 € | unwahrscheinlich | nein |
| 11 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.655 | 47 % | +0,21 % | 355,83 € | -2.954,17 € | unwahrscheinlich | nein |
| 12 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.655 | 54 % | +0,14 % | 224,11 € | -3.085,89 € | möglich | nein |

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
