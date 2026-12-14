# Trader-Übersicht

Stand: Mo 14.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mo 14.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 463 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49221199578)) |
| ORB-Scan | Fr 11.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 30 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48768417332)) |
| Labor live | Mo 14.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 1.040 Trades, 898 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/49221199578)) |
| Labor | Fr 11.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 14 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/48784604077)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Fr 11.12.2026

5.907 Aktien in der Liste · 5.907 Charts geladen · 1.741 liquide (ab 5 $ und 1.000.000 Aktien) · 1.737 gescannt · **463 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 82 | SPCX, META, SHOP, APP, GE, PDD, UAL, RBLX |
| `bull_flag` | 82 | AMGN, INSM, HUM, RKT, MSGR, BIIB, CELH, ITT |
| `reclaim_ma20` | 132 | AVGO, NFLX, MRVL, SKHY, FER, WDC, AAL, UAL |
| `oversold` | 171 | NOW, JPM, BAC, CVX, UBER, MSTR, CRM, HBAN |
| `oversold_bounce` | 30 | BAC, LPLA, EBAY, ROST, WHR, BIRK, BFAM, LINE |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 144,76 $ | 56,2 | `breakout_20d` |
| AVGO | 350,80 $ | 57,5 | `reclaim_ma20` |
| META | 687,34 $ | 62,5 | `breakout_20d` |
| SHOP | 161,28 $ | 61,1 | `breakout_20d` |
| NFLX | 61,89 $ | 51,3 | `reclaim_ma20` |
| NOW | 75,55 $ | 21,9 | `oversold` |
| MRVL | 148,86 $ | 45,2 | `reclaim_ma20` |
| JPM | 302,90 $ | 29,9 | `oversold` |
| BAC | 45,33 $ | 25,6 | `oversold`, `oversold_bounce` |
| SKHY | 128,85 $ | 48,8 | `reclaim_ma20` |
| APP | 448,53 $ | 66,8 | `breakout_20d` |
| CVX | 198,47 $ | 29,7 | `oversold` |
| UBER | 60,37 $ | 28,2 | `oversold` |
| FER | 60,77 $ | 54,5 | `reclaim_ma20` |
| MSTR | 60,16 $ | 27,4 | `oversold` |
| GE | 346,19 $ | 60,4 | `breakout_20d` |
| CRM | 164,55 $ | 23,6 | `oversold` |
| WDC | 303,89 $ | 47,8 | `reclaim_ma20` |
| HBAN | 12,64 $ | 17,7 | `oversold` |
| C | 107,68 $ | 29,3 | `oversold` |

Alle 463 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-11 10:10 ET

Quelle: Treffer des Morgen-Scans · 172 nutzbare Charts · **30 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AMBA | 31,40 $ | 30,78 $ – 31,26 $ | +0,42 % |
| 9:50 AM | EYE | 19,22 $ | 18,81 $ – 19,20 $ | +0,08 % |
| 9:50 AM | GKOS | 257,05 $ | 249,90 $ – 256,56 $ | +0,19 % |
| 9:50 AM | MOD | 253,41 $ | 252,75 $ – 253,33 $ | +0,03 % |
| 9:50 AM | VSTM | 8,54 $ | 8,22 $ – 8,52 $ | +0,23 % |
| 9:55 AM | EMBJ | 19,53 $ | 19,33 $ – 19,45 $ | +0,39 % |
| 9:55 AM | EVLV | 5,14 $ | 5,06 $ – 5,13 $ | +0,20 % |
| 9:55 AM | FG | 18,53 $ | 18,28 $ – 18,46 $ | +0,38 % |
| 9:55 AM | LOVE | 6,30 $ | 5,75 $ – 6,22 $ | +1,20 % |
| 9:55 AM | LPLA | 250,68 $ | 248,05 $ – 250,34 $ | +0,14 % |
| 9:55 AM | MAMA | 8,92 $ | 8,60 $ – 8,89 $ | +0,34 % |
| 9:55 AM | MNRO | 6,27 $ | 6,09 $ – 6,23 $ | +0,64 % |
| 9:55 AM | RKT | 15,47 $ | 15,09 $ – 15,40 $ | +0,45 % |
| 9:55 AM | ROST | 192,50 $ | 189,96 $ – 192,38 $ | +0,06 % |
| 9:55 AM | SKYD | 7,09 $ | 6,95 $ – 7,08 $ | +0,07 % |
| 9:55 AM | VKTX | 41,15 $ | 38,61 $ – 41,10 $ | +0,11 % |
| 10:00 AM | BFAM | 46,36 $ | 45,81 $ – 46,30 $ | +0,13 % |
| 10:00 AM | BIRK | 25,83 $ | 24,25 $ – 25,63 $ | +0,76 % |
| 10:00 AM | OXM | 24,90 $ | 22,85 $ – 24,88 $ | +0,08 % |
| 10:00 AM | SNY | 52,59 $ | 52,39 $ – 52,57 $ | +0,04 % |
| 10:00 AM | SPWR | 8,62 $ | 6,91 $ – 8,55 $ | +0,85 % |
| 10:00 AM | VSTS | 15,91 $ | 15,78 $ – 15,89 $ | +0,16 % |
| 10:05 AM | BAC | 45,44 $ | 45,03 $ – 45,43 $ | +0,03 % |
| 10:05 AM | BIP | 48,28 $ | 47,36 $ – 48,21 $ | +0,13 % |
| 10:05 AM | DAKT | 14,88 $ | 14,25 $ – 14,78 $ | +0,68 % |
| 10:05 AM | GNL | 6,01 $ | 5,85 $ – 6,01 $ | +0,00 % |
| 10:05 AM | LHX | 265,30 $ | 263,78 $ – 264,89 $ | +0,15 % |
| 10:05 AM | OXLC | 5,31 $ | 5,10 $ – 5,30 $ | +0,19 % |
| 10:05 AM | VSNT | 38,26 $ | 37,54 $ – 38,21 $ | +0,14 % |
| 10:10 AM | PWP | 10,65 $ | 10,31 $ – 10,62 $ | +0,24 % |

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **AVGO +8,72 %** · BAC +0,02 % · JPM -0,09 % · **META +5,85 %** · MRVL +2,54 % · **NFLX +3,17 %** · **NOW -5,50 %** · **SHOP +10,31 %** · **SKHY +3,39 %** · **SPCX +3,98 %**

- 14.12. 07:19 Uhr ET · **META** · [Should Instagram and WhatsApp Going Down During a Microsoft Azure Outage Worry Meta Investors](https://247wallst.com/investing/2026/12/14/should-instagram-and-whatsapp-going-down-during-a-microsoft-azure-outage-worry-meta-investors/?.tsrc=rss) · risk
- 14.12. 07:15 Uhr ET · **META** · [Apple Hits $4.96T at 37x Earnings—Meta’s 3.64B Users Cost Half as Much](https://247wallst.com/investing/2026/12/14/apple-hits-4-96t-at-37x-earnings-metas-3-64b-users-cost-half-as-much/?.tsrc=rss) · earnings, people
- 14.12. 07:15 Uhr ET · **AVGO** · [Marvell Drops 8% Before Raising Guidance While Broadcom Rides a $125B AI Run Rate](https://247wallst.com/investing/2026/12/14/marvell-drops-8-before-raising-guidance-while-broadcom-rides-a-125b-ai-run-rate/?.tsrc=rss) · earnings
- 14.12. 07:15 Uhr ET · **NOW** · [ServiceNow’s 50% Six Month Drawdown: This Bank Says 145% Gains Materialize Over The Next 12 Months](https://247wallst.com/investing/2026/12/14/servicenows-50-six-month-drawdown-this-bank-says-145-gains-materialize-over-the-next-12-months/?.tsrc=rss) · earnings
- 14.12. 07:13 Uhr ET · **NOW** · [Is It Too Early To Buy ServiceNow Stock?](https://www.trefis.com/stock/now/articles/634613/is-it-too-early-to-buy-servicenow-stock/2026-12-14?.tsrc=rss)
- 14.12. 07:12 Uhr ET · **SKHY** · [The Kospi Is Down 44%, and South Korea’s President Is Pitching It on CNBC](https://247wallst.com/investing/2026/12/14/the-kospi-is-down-44-and-south-koreas-president-is-pitching-it-on-cnbc/?.tsrc=rss)
- 14.12. 07:10 Uhr ET · **AVGO** · [AI Stocks Seek A Santa Rally, Bitcoin Tries To Stay In The Green, Anthropic Faces 303M Share Unlock: 3 Charts To Watch This Week](https://stocktwits.com/news-articles/markets/equity/ai-stocks-seek-a-santa-rally-bitcoin-tries-to-stay-in-the-green-anthropic-faces-303-m-share-unlock-3-charts-to-watch-this-week/cN5vukDR96b?.tsrc=rss)
- 14.12. 07:07 Uhr ET · **SHOP** · [What Did Shopify Say Before Its Stock Took Off?](https://www.trefis.com/stock/shop/articles/634600/what-did-shopify-say-before-its-stock-took-off/2026-12-14?.tsrc=rss)
- 14.12. 06:50 Uhr ET · **SKHY** · [Deloitte Sees Memory Taking 36% of Hyperscaler Capex, Up From About 30%. Micron Gains at Nvidia’s Expense](https://www.tikr.com/blog/deloitte-sees-memory-taking-36-of-hyperscaler-capex-up-from-about-30-micron-gains-at-nvidias-expense?ref=yahoofinance&tlnk=yf-261214-x4cxpg38&.tsrc=rss)
- 14.12. 06:38 Uhr ET · **META** · [Oracle, Meta, Microsoft, Anthropic, BP, and More Stocks That Explain Today’s Market](https://finance.yahoo.com/m/4f18590b-0020-3c3e-aabf-26722aee419a/oracle%2C-meta%2C-microsoft%2C.html?.tsrc=rss) · earnings
- 14.12. 06:37 Uhr ET · **AVGO** · [AI Chips Today - Revolutionizing Data Centers With Sustainable Cooling Innovations](https://finance.yahoo.com/technology/ai/articles/ai-chips-today-revolutionizing-data-113713910.html?.tsrc=rss)
- 14.12. 06:35 Uhr ET · **META** · [Should You Worry About AI In 2027? The Top Spot Changed Hands 41 Times](https://www.trefis.com/stock/nvda/articles/634438/should-you-worry-about-ai-in-2027-the-top-spot-changed-hands-41-times/2026-12-14?.tsrc=rss)
- 14.12. 06:32 Uhr ET · **MRVL** · [Get Paid Now To Buy Marvell Stock Much Lower](https://www.trefis.com/stock/mrvl/articles/634480/get-paid-now-to-buy-marvell-stock-much-lower/2026-12-14?.tsrc=rss)
- 14.12. 06:20 Uhr ET · **SPCX** · [Tesla and SpaceX Couldn't Agree on a Price. Here's What That Says About Each Stock's Valuation.](https://www.fool.com/investing/2026/12/14/tesla-and-spacex-couldn-t-agree-on-a-price-here-s-what-that-says-about-each-stock-s-valuation/?.tsrc=rss) · deal
- 14.12. 06:08 Uhr ET · **BAC** · [BofA Analyst Says He is Waiting for Rate Cuts and a Deeper Sell-Off Before Buying Stocks Again](https://www.ibtimes.com/bofa-strategist-warns-us-stocks-more-downside-3810785?.tsrc=rss) · earnings
- 14.12. 06:05 Uhr ET · **SPCX** · [SpaceX’s Edge Is How Fast It Can “Bring Power Online.” Jefferies Sees 21% of AI Capacity Outside China in 2027](https://www.tikr.com/blog/spacexs-edge-is-how-fast-it-can-bring-power-online-jefferies-sees-21-of-ai-capacity-outside-china-in-2027?ref=yahoofinance&tlnk=yf-261214-vmp3mgp7&.tsrc=rss)
- 14.12. 06:05 Uhr ET · **META** · [The Data Center Build-Out Is “Poised to Slow Down” Next Year, per Torsten Slok. Bad News for Nvidia](https://www.tikr.com/blog/the-data-center-build-out-is-poised-to-slow-down-next-year-per-torsten-slok-bad-news-for-nvidia?ref=yahoofinance&tlnk=yf-261214-6mgr9224&.tsrc=rss) · macro
- 14.12. 05:54 Uhr ET · **META** · [Meta Platforms Services Recover Following Global Outage Affecting Thousands of Users](https://investorshub.advfn.com/market-news/article/41742/meta-platforms-services-recover-following-global-outage-affecting-thousands-of-users?.tsrc=rss) · risk
- 14.12. 05:45 Uhr ET · **AVGO** · [Congressman Sold Nvidia Stock the Day Jensen Huang Resigned, May Have Lost 30%](https://finance.yahoo.com/markets/stocks/articles/congressman-sold-nvidia-stock-day-104506909.html?.tsrc=rss) · people
- 14.12. 05:34 Uhr ET · **AVGO** · [Zacks Investment Ideas feature highlights: NVIDIA, Broadcom and Vertiv](https://finance.yahoo.com/markets/stocks/articles/zacks-investment-ideas-feature-highlights-103400011.html?.tsrc=rss)
- 14.12. 04:50 Uhr ET · **SPCX** · [Billionaire Philippe Laffont Sells Alphabet Stock and Buys an AI Stock That Could Soar 450% in 2027, According to a Wall Street Analyst](https://www.fool.com/investing/2026/12/14/philippe-laffont-sell-alphabet-buy-ai-stock-soar-450/?.tsrc=rss)
- 14.12. 04:35 Uhr ET · **AVGO** · [Will Broadcom Stock Rejoin the $2 Trillion Club in 2027?](https://www.fool.com/investing/2026/12/14/will-broadcom-stock-rejoin-the-usd2-trillion-club-in-2027/?.tsrc=rss)
- 14.12. 04:28 Uhr ET · **AVGO** · [Forget Microsoft: Broadcom Has 10 Gigawatts Riding on “the WeWork of AI”](https://www.tikr.com/blog/forget-microsoft-broadcom-has-10-gigawatts-riding-on-the-wework-of-ai?ref=yahoofinance&tlnk=yf-261214-j83m75g9&.tsrc=rss)
- 14.12. 04:13 Uhr ET · **META** · [Microsoft Fixes Azure Services After Outage – Meta Restores Instagram, WhatsApp After Glitch](https://stocktwits.com/news-articles/markets/equity/microsoft-fixes-azure-outage-that-disrupted-instagram-whats-app-and-flights-in-india/cN5vYu4R9CM?.tsrc=rss) · risk
- 14.12. 03:34 Uhr ET · **SKHY** · [5 Cheap Tech Stocks to Buy Before the New Year](https://www.fool.com/investing/2026/12/14/5-cheap-tech-stocks-to-buy-before-the-new-year/?.tsrc=rss)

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

## Labor live – Mo 14.12.2026, Stand 10:00 Uhr ET

425 Aktien beobachtet · 1.040 Spielgeld-Trades aller Varianten · 898 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 0,88 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 0,88 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | -0,46 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 2× normal | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 17 | 5 | 2,55 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| AUB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 33,58 $ | 33,40 $ | 33,93 $ | Stopp 9:45 Uhr | -0,58 € |
| BHF | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 28,64 $ | 27,43 $ | 31,07 $ | offen, Kurs 28,91 $ | 0,88 € |
| BHF | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 28,64 $ | 27,43 $ | 32,29 $ | offen, Kurs 28,91 $ | 0,88 € |
| BHF | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 28,61 $ | 28,05 $ | 29,73 $ | offen, Kurs 28,91 $ | 1,00 € |
| BXP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 64,03 $ | 63,70 $ | 64,69 $ | Stopp 10:00 Uhr | -0,56 € |
| EBC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 19,50 $ | 19,39 $ | 19,73 $ | offen, Kurs 19,46 $ | -0,25 € |
| GE | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 342,21 $ | 340,29 $ | 346,06 $ | Stopp 9:50 Uhr | -0,61 € |
| KEYS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 300,13 $ | 296,68 $ | 307,02 $ | Stopp 9:50 Uhr | -1,20 € |
| LNC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 36,94 $ | 36,67 $ | 37,48 $ | offen, Kurs 36,99 $ | 0,09 € |
| LSCC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 152,72 $ | 150,29 $ | 157,56 $ | Ziel 9:50 Uhr | 3,12 € |
| MET | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 89,77 $ | 89,23 $ | 90,87 $ | Stopp 9:45 Uhr | -0,66 € |
| MTDR | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 43,36 $ | 43,01 $ | 44,06 $ | offen, Kurs 43,51 $ | 0,28 € |
| OVV | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 56,27 $ | 55,89 $ | 57,02 $ | Ziel 9:55 Uhr | 1,28 € |
| PEP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 136,46 $ | 135,95 $ | 137,47 $ | Ziel 9:50 Uhr | 0,69 € |
| SHOP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 163,83 $ | 162,04 $ | 167,42 $ | Ziel 9:55 Uhr | 2,14 € |
| EQH | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 47,65 $ | 47,29 $ | 48,37 $ | Stopp 9:50 Uhr | -0,81 € |
| LNC | News-Sprung: Lücke ≥ 4 % | 9:45 37,14 $ | 35,61 $ | 40,21 $ | offen, Kurs 36,99 $ | -0,46 € |
| NOC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 569,84 $ | 567,42 $ | 574,69 $ | Stopp 9:50 Uhr | -0,47 € |
| PFG | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 92,14 $ | 91,42 $ | 93,56 $ | offen, Kurs 91,90 $ | -0,31 € |
| FHN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 20,55 $ | 20,44 $ | 20,78 $ | Stopp 10:00 Uhr | -0,60 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.579 Aktien · 95 Handelstage · Lerntage Do 30.07.2026 bis Di 27.10.2026 · **Prüftage Mi 28.10.2026 bis Fr 11.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 31 | 61 % | +1,42 % | 43,89 € | -18,11 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 31 | 61 % | +1,31 % | 40,48 € | -21,52 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 170 | 52 % | +0,37 % | 62,95 € | -277,05 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 170 | 52 % | +0,34 % | 58,17 € | -281,82 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 170 | 51 % | +0,32 % | 53,88 € | -286,12 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 268 | 48 % | +0,15 % | 39,74 € | -496,26 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 268 | 48 % | +0,14 % | 37,14 € | -498,86 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 268 | 48 % | +0,12 % | 31,42 € | -504,58 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 4× normal | 241 | 48 % | +0,08 % | 19,60 € | -462,40 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 472 | 46 % | +0,05 % | 22,42 € | -921,59 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 511 | 46 % | +0,05 % | 23,66 € | -998,34 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 511 | 46 % | +0,02 % | 9,91 € | -1.012,09 € | möglich | **ja** |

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
