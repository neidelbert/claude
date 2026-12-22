# Trader-Übersicht

Stand: Di 22.12. 10:21 Uhr ET (16:21 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 22.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 379 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/50965213380)) |
| ORB-Scan | Di 22.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 67 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/51013243607)) |
| Labor live | Di 22.12. 10:20 Uhr ET (16:20 Uhr MEZ) | OK – 1.852 Trades, 1.683 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/51013243607)) |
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

## ORB-Scan – 2026-12-22 10:10 ET

Quelle: Treffer des Morgen-Scans · 338 nutzbare Charts · **67 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AGLT | 16,32 $ | 15,15 $ – 16,16 $ | +0,96 % |
| 9:50 AM | AMX | 24,94 $ | 24,82 $ – 24,93 $ | +0,04 % |
| 9:50 AM | CEG | 280,46 $ | 277,00 $ – 280,40 $ | +0,02 % |
| 9:50 AM | CHPT | 12,96 $ | 12,16 $ – 12,88 $ | +0,66 % |
| 9:50 AM | DHC | 8,31 $ | 8,18 $ – 8,30 $ | +0,12 % |
| 9:50 AM | DLB | 52,30 $ | 51,51 $ – 52,22 $ | +0,14 % |
| 9:50 AM | FER | 61,58 $ | 61,16 $ – 61,38 $ | +0,33 % |
| 9:50 AM | HESM | 30,77 $ | 30,38 $ – 30,73 $ | +0,15 % |
| 9:50 AM | HSAI | 17,23 $ | 16,70 $ – 17,13 $ | +0,58 % |
| 9:50 AM | IRM | 111,91 $ | 111,00 $ – 111,77 $ | +0,13 % |
| 9:50 AM | MT | 60,49 $ | 60,02 $ – 60,40 $ | +0,15 % |
| 9:50 AM | MUX | 10,53 $ | 10,26 $ – 10,49 $ | +0,38 % |
| 9:50 AM | RIO | 77,74 $ | 77,02 $ – 77,64 $ | +0,14 % |
| 9:50 AM | RLAY | 25,43 $ | 25,00 $ – 25,30 $ | +0,51 % |
| 9:50 AM | SHEL | 97,47 $ | 96,86 $ – 97,46 $ | +0,01 % |
| 9:50 AM | SHOP | 174,93 $ | 171,03 $ – 174,52 $ | +0,23 % |
| 9:50 AM | SLG | 51,31 $ | 50,79 $ – 51,08 $ | +0,45 % |
| 9:50 AM | SMWB | 9,22 $ | 8,59 $ – 9,14 $ | +0,92 % |
| 9:50 AM | SPXC | 160,14 $ | 155,18 $ – 160,00 $ | +0,09 % |
| 9:50 AM | TAC | 15,51 $ | 15,27 $ – 15,44 $ | +0,42 % |
| 9:50 AM | UGI | 31,77 $ | 31,55 $ – 31,76 $ | +0,03 % |
| 9:50 AM | YPF | 38,33 $ | 37,50 $ – 38,30 $ | +0,07 % |
| 9:55 AM | AKAM | 119,48 $ | 117,48 $ – 119,13 $ | +0,29 % |
| 9:55 AM | ARQT | 34,25 $ | 33,70 $ – 34,17 $ | +0,23 % |
| 9:55 AM | BKV | 10,96 $ | 10,69 $ – 10,95 $ | +0,09 % |
| 9:55 AM | FOX | 65,26 $ | 64,63 $ – 65,13 $ | +0,20 % |
| 9:55 AM | MYI | 9,48 $ | 9,42 $ – 9,47 $ | +0,05 % |
| 9:55 AM | NFG | 69,74 $ | 69,25 $ – 69,58 $ | +0,22 % |
| 9:55 AM | PTC | 196,90 $ | 196,65 $ – 196,79 $ | +0,06 % |
| 9:55 AM | SM | 30,28 $ | 29,79 $ – 30,27 $ | +0,05 % |

… und 37 weitere in [orb.json](orb.json).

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

## Labor live – Di 22.12.2026, Stand 10:20 Uhr ET

429 Aktien beobachtet · 1.852 Spielgeld-Trades aller Varianten · 1.683 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 1,41 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 1,41 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 0 | -1,84 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 25 | 25 | 0,94 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 89 | 89 | 4,37 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 13 | 4 | -6,12 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 2 | 2 | -0,20 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| NVDA | Erholung: Lücke nach unten ≥ 3 % | 10:20 135,76 $ | 133,89 $ | 139,49 $ | offen, Kurs 135,69 $ | -0,10 € |
| NVT | Erholung: Lücke nach unten ≥ 3 % | 10:20 117,92 $ | 116,00 $ | 121,77 $ | offen, Kurs 117,87 $ | -0,10 € |
| P | Erholung: Lücke nach unten ≥ 3 % | 10:20 133,47 $ | 130,50 $ | 139,40 $ | offen, Kurs 133,40 $ | -0,10 € |
| PANW | Opening-Range-Ausbruch 30 Min | 10:20 492,52 $ | 483,59 $ | 510,37 $ | offen, Kurs 492,27 $ | -0,10 € |
| PRM | Opening-Range-Ausbruch 30 Min | 10:20 32,14 $ | 31,47 $ | 33,47 $ | offen, Kurs 32,12 $ | -0,10 € |
| RIO | Opening-Range-Ausbruch 30 Min | 10:20 77,90 $ | 77,02 $ | 79,66 $ | offen, Kurs 77,86 $ | -0,10 € |
| RLAY | Opening-Range-Ausbruch 30 Min | 10:20 25,63 $ | 25,00 $ | 26,88 $ | offen, Kurs 25,61 $ | -0,10 € |
| SHOP | Opening-Range-Ausbruch 30 Min | 10:20 176,39 $ | 171,03 $ | 187,10 $ | offen, Kurs 176,30 $ | -0,10 € |
| SNN | Opening-Range-Ausbruch 30 Min | 10:20 32,10 $ | 31,88 $ | 32,53 $ | offen, Kurs 32,08 $ | -0,10 € |
| SOFI | Opening-Range-Ausbruch 30 Min | 10:20 13,02 $ | 12,84 $ | 13,37 $ | offen, Kurs 13,01 $ | -0,10 € |
| SPOT | Opening-Range-Ausbruch 30 Min | 10:20 626,68 $ | 611,70 $ | 656,65 $ | offen, Kurs 626,37 $ | -0,10 € |
| SPXC | Opening-Range-Ausbruch 30 Min | 10:20 160,38 $ | 155,18 $ | 170,78 $ | offen, Kurs 160,30 $ | -0,10 € |
| STM | Erholung: Lücke nach unten ≥ 3 % | 10:20 44,82 $ | 44,49 $ | 45,49 $ | offen, Kurs 44,80 $ | -0,10 € |
| T | Opening-Range-Ausbruch 30 Min | 10:20 23,91 $ | 23,71 $ | 24,32 $ | offen, Kurs 23,90 $ | -0,10 € |
| TSLA | Opening-Range-Ausbruch 30 Min | 10:20 391,19 $ | 382,68 $ | 408,21 $ | offen, Kurs 391,00 $ | -0,10 € |
| TSM | Erholung: Lücke nach unten ≥ 3 % | 10:20 344,40 $ | 341,73 $ | 349,75 $ | offen, Kurs 344,23 $ | -0,10 € |
| UBER | Opening-Range-Ausbruch 30 Min | 10:20 61,14 $ | 60,31 $ | 62,80 $ | offen, Kurs 61,11 $ | -0,10 € |
| UPS | Opening-Range-Ausbruch 30 Min | 10:20 113,28 $ | 112,39 $ | 115,05 $ | offen, Kurs 113,22 $ | -0,10 € |
| XE | Opening-Range-Ausbruch 30 Min | 10:20 10,32 $ | 9,71 $ | 11,53 $ | offen, Kurs 10,31 $ | -0,10 € |
| ZS | Opening-Range-Ausbruch 30 Min | 10:20 285,49 $ | 279,58 $ | 297,32 $ | offen, Kurs 285,35 $ | -0,10 € |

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
