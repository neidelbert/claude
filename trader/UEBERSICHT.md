# Trader-Übersicht

Stand: Di 08.12. 10:11 Uhr ET (16:11 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 08.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 230 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48008179779)) |
| ORB-Scan | Di 08.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 68 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/48031850250)) |
| Labor live | Di 08.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 1.178 Trades, 1.036 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/48031850250)) |
| Labor | Mo 07.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 12 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/47833159689)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 07.12.2026

5.913 Aktien in der Liste · 5.913 Charts geladen · 1.419 liquide (ab 5 $ und 1.000.000 Aktien) · 1.418 gescannt · **230 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 101 | META, CSCO, MOD, MA, V, RBLX, DIS, VZ |
| `bull_flag` | 27 | INSM, BILL, ROIV, VIK, ACM, COGT, LIND, HDB |
| `reclaim_ma20` | 42 | GOOG, CMCSA, ABNB, ABT, HLT, ZTS, SE, U |
| `oversold` | 56 | MSTR, NOW, CRM, CRCL, BMNR, TEAM, FIVE, WSM |
| `oversold_bounce` | 13 | MSFT, MSTR, COIN, COF, CRCL, SYF, BIDU, SNEX |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| META | 650,60 $ | 55,4 | `breakout_20d` |
| MSFT | 458,57 $ | 32,4 | `oversold_bounce` |
| GOOG | 283,98 $ | 46,4 | `reclaim_ma20` |
| MSTR | 65,07 $ | 25,7 | `oversold`, `oversold_bounce` |
| CSCO | 110,64 $ | 63,8 | `breakout_20d` |
| MOD | 189,06 $ | 71,0 | `breakout_20d` |
| MA | 674,55 $ | 63,5 | `breakout_20d` |
| V | 433,56 $ | 62,1 | `breakout_20d` |
| RBLX | 64,50 $ | 71,9 | `breakout_20d` |
| COIN | 98,55 $ | 34,7 | `oversold_bounce` |
| NOW | 83,49 $ | 24,5 | `oversold` |
| DIS | 132,94 $ | 74,7 | `breakout_20d` |
| VZ | 48,72 $ | 65,5 | `breakout_20d` |
| CRM | 180,21 $ | 29,2 | `oversold` |
| INSM | 170,51 $ | 82,4 | `bull_flag` |
| REGN | 1.035,23 $ | 71,9 | `breakout_20d` |
| CMCSA | 25,16 $ | 54,7 | `reclaim_ma20` |
| PG | 176,77 $ | 70,8 | `breakout_20d` |
| S | 32,22 $ | 76,7 | `breakout_20d` |
| COF | 177,74 $ | 30,9 | `oversold_bounce` |

Alle 230 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-08 10:10 ET

Quelle: Treffer des Morgen-Scans · 213 nutzbare Charts · **68 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABNB | 186,57 $ | 183,57 $ – 186,21 $ | +0,19 % |
| 9:50 AM | ALH | 26,09 $ | 25,50 $ – 26,00 $ | +0,35 % |
| 9:50 AM | APPS | 7,45 $ | 7,21 $ – 7,36 $ | +1,18 % |
| 9:50 AM | ATEN | 38,51 $ | 36,35 $ – 38,12 $ | +1,04 % |
| 9:50 AM | AXON | 394,50 $ | 382,58 $ – 390,85 $ | +0,93 % |
| 9:50 AM | BAH | 109,92 $ | 107,00 $ – 108,82 $ | +1,01 % |
| 9:50 AM | BR | 193,33 $ | 188,32 $ – 192,56 $ | +0,40 % |
| 9:50 AM | CRM | 185,33 $ | 181,03 $ – 185,10 $ | +0,12 % |
| 9:50 AM | CRTO | 23,20 $ | 22,30 $ – 23,00 $ | +0,89 % |
| 9:50 AM | CSCO | 115,11 $ | 111,70 $ – 114,34 $ | +0,67 % |
| 9:50 AM | DBX | 39,14 $ | 37,87 $ – 38,94 $ | +0,52 % |
| 9:50 AM | GDYN | 14,96 $ | 14,79 $ – 14,91 $ | +0,34 % |
| 9:50 AM | GTN | 7,01 $ | 6,93 $ – 7,00 $ | +0,21 % |
| 9:50 AM | LBTYA | 11,10 $ | 10,84 $ – 11,06 $ | +0,32 % |
| 9:50 AM | LBTYK | 10,99 $ | 10,66 $ – 10,98 $ | +0,18 % |
| 9:50 AM | LIFE | 38,12 $ | 36,13 $ – 37,95 $ | +0,43 % |
| 9:50 AM | MSFT | 474,02 $ | 460,69 $ – 473,16 $ | +0,18 % |
| 9:50 AM | NOMD | 12,40 $ | 12,25 $ – 12,33 $ | +0,57 % |
| 9:50 AM | NOW | 86,18 $ | 83,39 $ – 85,88 $ | +0,35 % |
| 9:50 AM | NTNX | 48,00 $ | 46,21 $ – 47,76 $ | +0,50 % |
| 9:50 AM | PAGS | 7,94 $ | 7,83 $ – 7,93 $ | +0,13 % |
| 9:50 AM | PD | 17,40 $ | 16,65 $ – 17,27 $ | +0,73 % |
| 9:50 AM | RBLX | 66,81 $ | 64,31 $ – 66,52 $ | +0,44 % |
| 9:50 AM | RSKD | 10,70 $ | 10,32 $ – 10,67 $ | +0,28 % |
| 9:50 AM | S | 33,66 $ | 32,16 $ – 33,37 $ | +0,87 % |
| 9:50 AM | SHOO | 33,88 $ | 33,30 $ – 33,76 $ | +0,37 % |
| 9:50 AM | SMWB | 8,45 $ | 8,05 $ – 8,30 $ | +1,81 % |
| 9:50 AM | SOLV | 88,40 $ | 87,72 $ – 88,32 $ | +0,09 % |
| 9:50 AM | TEAM | 141,59 $ | 133,52 $ – 140,24 $ | +0,96 % |
| 9:50 AM | TKO | 212,40 $ | 209,24 $ – 211,71 $ | +0,33 % |

… und 38 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **COIN +7,92 %** · CSCO +1,08 % · GOOG +0,87 % · MA +0,97 % · **META +3,98 %** · **MOD +32,59 %** · MSFT +1,90 % · MSTR +1,04 % · **RBLX +7,97 %** · V +0,60 %

- 08.12. 07:26 Uhr ET · **GOOG** · [Why Meta stock is beating Apple, Amazon, and Google as investors rethink the AI trade](https://finance.yahoo.com/markets/article/why-meta-stock-is-beating-apple-amazon-and-google-as-investors-rethink-the-ai-trade-122608322.html?.tsrc=rss) · analyst
- 08.12. 07:15 Uhr ET · **COIN** · [Coinbase Plummeted 55% in 2026: 180% Gains Await Those Who Buy Today According to One Pro Analyst](https://247wallst.com/investing/2026/12/08/coinbase-plummeted-55-in-2026-180-gains-await-those-who-buy-today-according-to-one-pro-analyst/?.tsrc=rss)
- 08.12. 07:15 Uhr ET · **COIN** · [Coinbase Has $22B in USDC While Strategy Bleeds Leverage—Balance-Sheet Durability Wins the Cycle](https://247wallst.com/investing/2026/12/08/coinbase-has-22b-in-usdc-while-strategy-bleeds-leverage-balance-sheet-durability-wins-the-cycle/?.tsrc=rss) · earnings
- 08.12. 07:12 Uhr ET · **MA** · [Mastercard (MA) Is Working To Keep A Major Credit Card Partner](https://finance.yahoo.com/markets/stocks/articles/mastercard-ma-working-keep-major-121229630.html?.tsrc=rss) · deal
- 08.12. 07:06 Uhr ET · **META** · [15 internet stocks, $9T market cap: The 4 top picks Stifel says to buy now](https://finance.yahoo.com/markets/stocks/articles/15-internet-stocks-9t-market-120607988.html?.tsrc=rss)
- 08.12. 07:00 Uhr ET · **GOOG** · [Is OpenAI cooked? Why ruling it out may look silly](https://finance.yahoo.com/video/openai-cooked-why-ruling-may-120000014.html?.tsrc=rss)
- 08.12. 06:46 Uhr ET · **GOOG** · [Your Question Is AI's Product. Who Pays Nvidia's $334B?](https://www.trefis.com/stock/googl/articles/631730/your-question-is-ai-s-product-who-pays-nvidia-s-334b/2026-12-08?.tsrc=rss)
- 08.12. 06:37 Uhr ET · **MSFT** · [Nvidia, Microsoft, OpenAI and Notion form AI agent data-sharing group](https://www.verdict.co.uk/nvidia-microsoft-openai-notion-data-sharing-group/?.tsrc=rss)
- 08.12. 06:33 Uhr ET · **MSFT** · [OpenAI’s “Shot Clock” Is Winding Down as Its Annualized Revenue Stalls at $50 Billion. That’s a Big Problem for Microsoft](https://www.tikr.com/blog/openais-shot-clock-is-winding-down-as-its-annualized-revenue-stalls-at-50-billion-thats-a-big-problem-for-microsoft?ref=yahoofinance&tlnk=yf-261208-87322wgg&.tsrc=rss)
- 08.12. 06:17 Uhr ET · **MSFT** · [Microsoft Has Fallen 18% in a Month, but One Analyst Says Its Customers Aren’t Going Anywhere](https://247wallst.com/investing/2026/12/08/microsoft-has-fallen-18-in-a-month-but-one-analyst-says-its-customers-arent-going-anywhere/?.tsrc=rss)
- 08.12. 06:15 Uhr ET · **COIN** · [BlackRock, Coinbase and Seven Other Firms Back Bitcoin Developers’ Post-Quantum Signature Plan](https://unchainedcrypto.com/blackrock-coinbase-and-seven-other-firms-back-bitcoin-developers-post-quantum-signature-plan/?.tsrc=rss) · analyst
- 08.12. 06:13 Uhr ET · **MA** · [Value Added Services Growth Could Be A Game Changer For Mastercard (MA)](https://finance.yahoo.com/markets/stocks/articles/value-added-services-growth-could-111313513.html?.tsrc=rss) · capital
- 08.12. 06:10 Uhr ET · **GOOG** · [General-Purpose AI Makes Gains in Skin Analysis, but Specialized AI Retains Its Lead, SkinBench Finds](https://finance.yahoo.com/technology/ai/articles/general-purpose-ai-makes-gains-111000082.html?.tsrc=rss)
- 08.12. 06:09 Uhr ET · **MSFT** · [Update: Market Chatter: Nvidia, Microsoft, OpenAI Form Consortium to Boost Data Sharing Across AI Agents](https://finance.yahoo.com/technology/ai/articles/market-chatter-nvidia-microsoft-openai-110905623.html?.tsrc=rss)
- 08.12. 06:08 Uhr ET · **COIN** · [Update: Market Chatter: Trump Media Transfers $25 Million After Bitcoin-Backed Loan Margin Call](https://finance.yahoo.com/markets/crypto/articles/market-chatter-trump-media-transfers-110803345.html?.tsrc=rss)
- 08.12. 06:05 Uhr ET · **META** · [New York City Tops Judicial Hellholes® List as Courts Target AI, Social Media and Groceries](https://finance.yahoo.com/economy/policy/articles/york-city-tops-judicial-hellholes-110500098.html?.tsrc=rss) · legal
- 08.12. 06:00 Uhr ET · **MSTR** · [Strategy is more than $20 billion underwater on bitcoin: Chart of the Day](https://finance.yahoo.com/markets/crypto/article/strategy-is-more-than-20-billion-underwater-on-bitcoin-chart-of-the-day-110000013.html?.tsrc=rss)
- 08.12. 05:35 Uhr ET · **GOOG** · [Anthropic Will Pay SpaceX “as Much as $3.1 Billion a Month.” That Makes It SpaceX’s Biggest AI Risk](https://www.tikr.com/blog/anthropic-will-pay-spacex-as-much-as-3-1-billion-a-month-that-makes-it-spacexs-biggest-ai-risk?ref=yahoofinance&tlnk=yf-261208-cvffw96r&.tsrc=rss)
- 08.12. 05:26 Uhr ET · **META** · [Buckle Up: Wall Street's Blockbuster Stock Split of 2027 Is Right Around the Corner!](https://www.fool.com/investing/2026/12/08/buckle-up-wall-street-blockbuster-stock-split-of-2027-is-right-around-the-corner/?.tsrc=rss) · capital
- 08.12. 05:17 Uhr ET · **GOOG** · [UiPath brings agentic AI to private enterprise deployments](https://www.verdict.co.uk/uipath-agentic-ai-enterprise-deployments/?.tsrc=rss)
- 08.12. 05:05 Uhr ET · **META** · [2 AI Stocks to Load Up On Before the Big 5 Hyperscalers Spend $1.2 Trillion on AI Infrastructure in 2027](https://www.fool.com/investing/2026/12/08/2-ai-stocks-to-load-up-on-before-the-big-5-hyperscalers-spend-12-trillion-on-ai-infrastructure-in-2027/?.tsrc=rss)
- 08.12. 05:00 Uhr ET · **GOOG** · [‘€1.2 trillion of economic potential’: Meet the most powerful woman in European tech](https://www.euronews.com/2026/12/07/12-trillion-of-economic-potential-meet-the-most-powerful-woman-in-european-tech?.tsrc=rss)
- 08.12. 04:51 Uhr ET · **MSFT** · [Update: Amazon.com, Microsoft Cloud Services Placed Under European Commission 'Big Tech' Rules](https://finance.yahoo.com/technology/articles/amazon-com-microsoft-cloud-services-095111090.html?.tsrc=rss)
- 08.12. 04:12 Uhr ET · **MSFT** · [Amazon.com, Microsoft Cloud Services Placed Under European Commission "Big Tech" Rules](https://finance.yahoo.com/technology/articles/amazon-com-microsoft-cloud-services-091233652.html?.tsrc=rss)
- 08.12. 03:56 Uhr ET · **CSCO** · [Every Office Wi-Fi Runs on Cisco—Now Shares Are Surging](https://finance.yahoo.com/markets/stocks/articles/every-office-wi-fi-runs-085604096.html?.tsrc=rss)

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

## Labor live – Di 08.12.2026, Stand 10:11 Uhr ET

372 Aktien beobachtet · 1.178 Spielgeld-Trades aller Varianten · 1.036 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 2 | 2 | 1,02 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 2 | 2 | 1,02 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 2 | 2 | 1,02 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 1 | 1 | -0,10 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 1 | 1 | 0,13 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 16 | 3 | 2,20 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 0,46 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| CHTR | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 173,90 $ | 172,31 $ | 177,07 $ | Ziel 9:55 Uhr | 1,77 € |
| CMCSA | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 26,85 $ | 26,12 $ | 29,05 $ | offen, Kurs 26,99 $ | 0,46 € |
| CMCSA | News-Sprung: Lücke ≥ 4 % | 9:40 26,85 $ | 26,12 $ | 27,95 $ | offen, Kurs 26,99 $ | 0,46 € |
| CMCSA | News-Sprung: Lücke ≥ 4 % | 9:40 26,85 $ | 26,12 $ | 28,32 $ | offen, Kurs 26,99 $ | 0,46 € |
| CMCSA | News-Sprung: Lücke ≥ 4 % | 9:40 26,85 $ | 26,12 $ | 29,05 $ | offen, Kurs 26,99 $ | 0,46 € |
| CMCSA | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 26,80 $ | 26,66 $ | 27,08 $ | Ziel 9:45 Uhr | 0,99 € |
| JNJ | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 269,44 $ | 268,25 $ | 271,83 $ | Stopp 9:45 Uhr | -0,49 € |
| QCOM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 157,97 $ | 156,12 $ | 161,68 $ | Stopp 10:05 Uhr | -1,22 € |
| S | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 32,72 $ | 32,34 $ | 33,46 $ | Ziel 9:50 Uhr | 2,23 € |
| SNY | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 53,53 $ | 53,24 $ | 54,10 $ | offen, Kurs 53,52 $ | -0,05 € |
| T | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 22,12 $ | 22,01 $ | 22,34 $ | Stopp 9:45 Uhr | -0,56 € |
| ZIM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 32,35 $ | 32,18 $ | 32,68 $ | Stopp 9:45 Uhr | -0,56 € |
| GSK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 52,43 $ | 52,21 $ | 52,86 $ | Stopp 9:50 Uhr | -0,46 € |
| RELY | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 25,10 $ | 24,88 $ | 25,55 $ | Stopp 10:05 Uhr | -0,94 € |
| MBGL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 25,01 $ | 24,86 $ | 25,33 $ | offen, Kurs 25,07 $ | 0,16 € |
| UBER | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 63,00 $ | 62,51 $ | 63,99 $ | Stopp 10:05 Uhr | -0,84 € |
| BZ | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 14,72 $ | 14,58 $ | 14,99 $ | Stopp 10:00 Uhr | -0,99 € |
| ALNY | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:05 178,95 $ | 177,25 $ | 182,34 $ | offen, Kurs 178,90 $ | -0,08 € |
| SCHW | Ausbruch 30 Min | 10:05 93,04 $ | 89,01 $ | 101,10 $ | offen, Kurs 93,21 $ | 0,13 € |
| CZR | Ausbruch 30 Min | 10:10 29,51 $ | 29,40 $ | 29,73 $ | offen, Kurs 29,50 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.433 Aktien · 91 Handelstage · Lerntage Do 30.07.2026 bis Fr 23.10.2026 · **Prüftage Mo 26.10.2026 bis Mo 07.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 151 | 54 % | +0,46 % | 68,64 € | -233,36 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 151 | 53 % | +0,40 % | 59,64 € | -242,36 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 151 | 54 % | +0,39 % | 59,08 € | -242,92 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 235 | 50 % | +0,23 % | 54,69 € | -415,31 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 235 | 50 % | +0,21 % | 49,03 € | -420,97 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 235 | 50 % | +0,19 % | 45,20 € | -424,80 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 459 | 48 % | +0,13 % | 58,24 € | -859,76 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 423 | 49 % | +0,13 % | 53,78 € | -792,22 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 459 | 48 % | +0,10 % | 47,61 € | -870,39 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 459 | 48 % | +0,10 % | 47,61 € | -870,39 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 459 | 49 % | +0,07 % | 34,20 € | -883,80 € | möglich | **ja** |
| 12 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.384 | 45 % | +0,06 % | 85,29 € | -2.682,71 € | möglich | **ja** |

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
