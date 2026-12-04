# Trader-Übersicht

Stand: Fr 04.12. 10:12 Uhr ET (16:12 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Fr 04.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 371 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/47300555901)) |
| ORB-Scan | Fr 04.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 65 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/47300555901)) |
| Labor live | Fr 04.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 1.047 Trades, 878 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/47300555901)) |
| Labor | Do 03.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 14 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/47142155136)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Do 03.12.2026

5.913 Aktien in der Liste · 5.913 Charts geladen · 1.474 liquide (ab 5 $ und 1.000.000 Aktien) · 1.473 gescannt · **371 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 216 | TSLA, PANW, INTC, CRWD, NET, IBM, CSCO, DELL |
| `bull_flag` | 16 | INSM, VIK, PDD, KYMR, BILL, MOD, DBX, SNY |
| `reclaim_ma20` | 94 | AMD, TSM, NBIS, LRCX, TXN, ACN, ARM, QCOM |
| `oversold` | 47 | SNDK, MSTR, NOW, CRCL, VSXY, HRL, WSM, ASST |
| `oversold_bounce` | 14 | WSM, CTVA, NTNX, HIMS, RSI, ACIW, SNEX, CDP |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SNDK | 94,39 $ | 28,9 | `oversold` |
| AMD | 490,43 $ | 50,9 | `reclaim_ma20` |
| TSLA | 424,76 $ | 62,9 | `breakout_20d` |
| PANW | 461,91 $ | 74,2 | `breakout_20d` |
| MSTR | 70,96 $ | 27,2 | `oversold` |
| INTC | 63,06 $ | 47,7 | `breakout_20d` |
| CRWD | 271,62 $ | 65,5 | `breakout_20d` |
| NET | 373,65 $ | 67,7 | `breakout_20d` |
| IBM | 274,67 $ | 72,1 | `breakout_20d` |
| TSM | 376,05 $ | 48,7 | `reclaim_ma20` |
| CSCO | 109,06 $ | 62,1 | `breakout_20d` |
| NBIS | 114,85 $ | 46,9 | `reclaim_ma20` |
| DELL | 376,18 $ | 52,1 | `breakout_20d` |
| LRCX | 210,94 $ | 47,1 | `reclaim_ma20` |
| NOW | 87,75 $ | 27,5 | `oversold` |
| GEV | 841,39 $ | 54,9 | `breakout_20d` |
| ZS | 302,75 $ | 78,2 | `breakout_20d` |
| INSM | 170,50 $ | 82,4 | `bull_flag` |
| BIIB | 308,25 $ | 76,8 | `breakout_20d` |
| FTNT | 164,58 $ | 67,6 | `breakout_20d` |

Alle 371 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-04 10:10 ET

Quelle: Treffer des Morgen-Scans · 336 nutzbare Charts · **65 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | BNTX | 98,28 $ | 96,95 $ – 98,16 $ | +0,12 % |
| 9:50 AM | CDP | 30,98 $ | 30,58 $ – 30,92 $ | +0,16 % |
| 9:50 AM | CE | 47,65 $ | 47,01 $ – 47,51 $ | +0,29 % |
| 9:50 AM | DBX | 37,90 $ | 37,16 $ – 37,79 $ | +0,28 % |
| 9:50 AM | DE | 672,92 $ | 662,24 $ – 672,37 $ | +0,08 % |
| 9:50 AM | GXO | 60,33 $ | 59,83 $ – 60,30 $ | +0,05 % |
| 9:50 AM | HUN | 9,51 $ | 9,27 $ – 9,50 $ | +0,11 % |
| 9:50 AM | NSIT | 169,38 $ | 162,11 $ – 167,55 $ | +1,09 % |
| 9:50 AM | OLN | 17,38 $ | 16,91 $ – 17,32 $ | +0,35 % |
| 9:50 AM | PDO | 11,73 $ | 11,67 $ – 11,72 $ | +0,09 % |
| 9:50 AM | REZI | 21,74 $ | 21,44 $ – 21,64 $ | +0,46 % |
| 9:50 AM | SILC | 41,09 $ | 36,48 $ – 40,91 $ | +0,44 % |
| 9:50 AM | VIRT | 60,69 $ | 59,57 $ – 60,50 $ | +0,31 % |
| 9:50 AM | VSXY | 76,62 $ | 72,77 $ – 75,95 $ | +0,88 % |
| 9:55 AM | AMTM | 25,39 $ | 25,07 $ – 25,36 $ | +0,10 % |
| 9:55 AM | AOS | 67,84 $ | 67,24 $ – 67,80 $ | +0,06 % |
| 9:55 AM | BB | 10,87 $ | 10,55 $ – 10,86 $ | +0,03 % |
| 9:55 AM | CARR | 57,17 $ | 56,17 $ – 56,88 $ | +0,51 % |
| 9:55 AM | CC | 12,47 $ | 12,17 $ – 12,44 $ | +0,18 % |
| 9:55 AM | ERIC | 10,43 $ | 10,34 $ – 10,40 $ | +0,24 % |
| 9:55 AM | HLIT | 10,84 $ | 10,77 $ – 10,83 $ | +0,09 % |
| 9:55 AM | IMAX | 49,57 $ | 48,92 $ – 49,23 $ | +0,69 % |
| 9:55 AM | IR | 89,12 $ | 87,80 $ – 88,87 $ | +0,28 % |
| 9:55 AM | KYMR | 181,15 $ | 177,99 $ – 181,03 $ | +0,07 % |
| 9:55 AM | MBGL | 24,64 $ | 23,97 $ – 24,57 $ | +0,28 % |
| 9:55 AM | MT | 61,28 $ | 60,77 $ – 61,04 $ | +0,39 % |
| 9:55 AM | NTAP | 175,60 $ | 170,27 $ – 173,73 $ | +1,08 % |
| 9:55 AM | QXO | 12,41 $ | 12,16 $ – 12,32 $ | +0,73 % |
| 9:55 AM | RBRK | 120,91 $ | 113,00 $ – 118,92 $ | +1,67 % |
| 9:55 AM | SN | 261,98 $ | 257,00 $ – 260,96 $ | +0,39 % |

… und 35 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **AMD +7,14 %** · **CRWD +13,53 %** · **IBM +8,71 %** · **INTC +4,23 %** · **MSTR -15,49 %** · **NET +13,23 %** · **PANW +14,17 %** · **SNDK +12,27 %** · TSLA +0,04 % · TSM +1,47 %

- 04.12. 07:13 Uhr ET · **TSLA** · [Tesla’s Model 3 Was The Highest-Registered Car In The UK In November – But Chinese Automakers Keep Pressure On](https://stocktwits.com/news-articles/markets/equity/tesla-model-3-was-the-highest-registered-car-in-the-uk-in-november-but-chinese-automakers-keep-pressure-on/cN54wEwR9rH?.tsrc=rss)
- 04.12. 07:12 Uhr ET · **TSLA** · [SpaceX Stocks Move Lower as ARK Adds Shares Ahead of Tesla Meeting](https://finance.yahoo.com/markets/stocks/articles/spacex-stocks-move-lower-ark-121258283.html?.tsrc=rss)
- 04.12. 07:12 Uhr ET · **MSTR** · [Strategy Stocks Plunge 14.92% as Bitcoin Sinks to a Two-Year Low on Encryption Fears](https://finance.yahoo.com/markets/stocks/articles/strategy-stocks-plunge-14-92-121239898.html?.tsrc=rss)
- 04.12. 07:12 Uhr ET · **CRWD** · [Dow Jones Futures Rise But Techs Tumble As OpenAI News Hit Anthropic, Nvidia, Other AI Stocks](https://finance.yahoo.com/m/5f57383d-d872-3c97-b1dd-a5bcf9a1aa43/dow-jones-futures-rise-but.html?.tsrc=rss) · macro
- 04.12. 07:12 Uhr ET · **NET** · [Microsoft Stocks Fall 1.9% Despite Snowflake's Multi-Billion-Dollar Azure Commitment](https://finance.yahoo.com/markets/stocks/articles/microsoft-stocks-fall-1-9-121229448.html?.tsrc=rss) · deal
- 04.12. 07:12 Uhr ET · **CRWD** · [Zscaler Stocks Jump 11.56% as Security Rally Lifts Its CrowdStrike Deal Value](https://finance.yahoo.com/markets/stocks/articles/zscaler-stocks-jump-11-56-121216012.html?.tsrc=rss) · deal
- 04.12. 07:11 Uhr ET · **NET** · [Cloudflare Stocks Jump 11.54% After Joining Big Tech's Post-Quantum Call](https://finance.yahoo.com/markets/stocks/articles/cloudflare-stocks-jump-11-54-121124434.html?.tsrc=rss) · people
- 04.12. 07:10 Uhr ET · **NET** · [Does Cloudflare Stock's Run Still Make Sense Now?](https://www.trefis.com/stock/net/articles/631340/does-cloudflare-stock-s-run-still-make-sense-now/2026-12-04?.tsrc=rss)
- 04.12. 07:10 Uhr ET · **TSLA** · [Tesla Stocks Move Lower Before Shareholder Vote With No SpaceX Deal on Ballot](https://finance.yahoo.com/markets/stocks/articles/tesla-stocks-move-lower-shareholder-121036053.html?.tsrc=rss) · deal
- 04.12. 07:10 Uhr ET · **TSLA** · [Elon Musk addresses a growing fear among Bitcoin investors](https://finance.yahoo.com/markets/crypto/articles/elon-musk-addresses-growing-fear-121008206.html?.tsrc=rss)
- 04.12. 07:06 Uhr ET · **MSTR** · [Robinhood Stocks Fall 4.51% After Paring an Early 11% Crypto-Driven Drop](https://finance.yahoo.com/markets/stocks/articles/robinhood-stocks-fall-4-51-120645167.html?.tsrc=rss)
- 04.12. 07:05 Uhr ET · **SNDK** · [OpenAI Revenue Report Revives Artificial Intelligence Fears; AI Stocks Fall](https://finance.yahoo.com/m/efed5da5-0a61-3c28-b0f3-42ca1bd67437/openai-revenue-report-revives.html?.tsrc=rss)
- 04.12. 07:03 Uhr ET · **TSLA** · [Bank of America weighs in on Tesla and SpaceX merger talks](https://www.thestreet.com/investing/stocks/bank-of-america-weighs-in-on-tesla-and-spacex-merger-talks?.tsrc=rss) · deal
- 04.12. 07:02 Uhr ET · **TSM** · [Here's how TSMC's expansion is going in north Phoenix](https://www.azcentral.com/videos/money/business/tech/2026/12/04/update-taiwan-semiconductor-manufacturing-company-expansion-phoenix/93060202007/?.tsrc=rss)
- 04.12. 07:00 Uhr ET · **NET** · [Why 8 tech rivals just issued the same encryption warning](https://finance.yahoo.com/video/why-8-tech-rivals-just-120000800.html?.tsrc=rss)
- 04.12. 06:50 Uhr ET · **MSTR** · [Missouri S&T and NuScale Power to Collaborate in the Pursuit of Advancing Nuclear Research and Workforce Training](https://finance.yahoo.com/energy/articles/missouri-t-nuscale-power-collaborate-115000370.html?.tsrc=rss)
- 04.12. 06:47 Uhr ET · **INTC** · [Does Intel's Server Boom Outweigh Its PC Slump?](https://www.trefis.com/stock/intc/articles/631348/does-intel-s-server-boom-outweigh-its-pc-slump/2026-12-04?.tsrc=rss)
- 04.12. 06:44 Uhr ET · **TSLA** · [Tesla Shareholders Re-Elect Three Directors and Approve Executive Compensation at Annual Meeting](https://investorshub.advfn.com/market-news/article/41284/tesla-shareholders-re-elect-three-directors-and-approve-executive-compensation-at-annual-meeting?.tsrc=rss) · people
- 04.12. 06:43 Uhr ET · **TSLA** · [Tesla At $425 Prices In Four Centuries Of Profit](https://www.trefis.com/stock/tsla/articles/631307/tesla-at-425-prices-in-four-centuries-of-profit/2026-12-04?.tsrc=rss) · deal
- 04.12. 06:40 Uhr ET · **AMD** · [AI Chips Update - Enhancing AI Safety: ALICE and NVIDIA Collaborate on Datasets](https://finance.yahoo.com/technology/ai/articles/ai-chips-enhancing-ai-safety-114026456.html?.tsrc=rss)
- 04.12. 06:38 Uhr ET · **NET** · [Cathie Wood buys $36.7 million worth of crypto dip](https://www.thestreet.com/crypto/investing/cathie-wood-buys-36-7-million-worth-of-crypto-dip?.tsrc=rss) · people
- 04.12. 06:33 Uhr ET · **MSTR** · [Bitcoin Nears $50K, Hits Over 2-Year Low As Quantum Fears, Metaplanet Sale Plan Trigger $3B In Liquidations](https://stocktwits.com/news-articles/markets/cryptocurrency/bitcoin-price-50k-quantum-fears-metaplanet-btc-sale-liquidations/cN54H2xR9rM?.tsrc=rss)
- 04.12. 06:29 Uhr ET · **TSLA** · [Tesla Stock Flashes Signal That Preceded a 12% Rally(edit1)](https://finance.yahoo.com/markets/stocks/articles/tesla-stock-flashes-signal-preceded-112925351.html?.tsrc=rss)
- 04.12. 06:28 Uhr ET · **AMD** · [Anthropic Stock Will Join the Nasdaq 100 Early. There’s More Good News.](https://finance.yahoo.com/m/61368f56-8916-3e60-b060-beb7c4056e0d/anthropic-stock-will-join-the.html?.tsrc=rss)
- 04.12. 06:25 Uhr ET · **AMD** · [Nvidia, AMD and Micron stocks tumble as a new AI fear grips Wall Street](https://finance.yahoo.com/technology/ai/articles/nvidia-amd-micron-stocks-tumble-112516509.html?.tsrc=rss)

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

## Labor live – Fr 04.12.2026, Stand 10:11 Uhr ET

432 Aktien beobachtet · 1.047 Spielgeld-Trades aller Varianten · 878 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 2 | 2 | -3,37 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 2 | 2 | -3,37 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 2 | 2 | -3,37 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 2 | 2 | 0,55 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 4× normal | 1 | 1 | 0,07 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1 | 1 | -0,10 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 12 | 2 | -5,25 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -1,39 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| EPAM | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 172,29 $ | 169,97 $ | 179,24 $ | Stopp 10:10 Uhr | -1,39 € |
| FTNT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 175,13 $ | 173,59 $ | 178,21 $ | Stopp 9:45 Uhr | -0,93 € |
| INFQ | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 9,98 $ | 9,83 $ | 10,30 $ | Stopp 10:10 Uhr | -1,64 € |
| INGM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 27,51 $ | 27,26 $ | 28,01 $ | Stopp 10:05 Uhr | -0,96 € |
| ON | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 68,34 $ | 67,46 $ | 70,10 $ | Stopp 9:45 Uhr | -1,34 € |
| PCOR | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 82,97 $ | 82,36 $ | 84,19 $ | Stopp 9:40 Uhr | -1,35 € |
| QNT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 55,62 $ | 54,73 $ | 57,39 $ | Ziel 9:45 Uhr | 3,13 € |
| RBRK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 117,77 $ | 116,13 $ | 121,05 $ | Ziel 9:55 Uhr | 2,74 € |
| S | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 31,81 $ | 31,51 $ | 32,40 $ | Stopp 9:40 Uhr | -3,73 € |
| NTSK | News-Sprung: Lücke ≥ 4 % | 9:45 37,37 $ | 35,31 $ | 40,45 $ | offen, Kurs 35,95 $ | -3,85 € |
| NTSK | News-Sprung: Lücke ≥ 4 % | 9:45 37,37 $ | 35,31 $ | 41,48 $ | offen, Kurs 35,95 $ | -3,85 € |
| NTSK | News-Sprung: Lücke ≥ 4 % | 9:45 37,37 $ | 35,31 $ | 43,54 $ | offen, Kurs 35,95 $ | -3,85 € |
| VSXY | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 76,25 $ | 75,00 $ | 78,75 $ | offen, Kurs 76,86 $ | 0,76 € |
| HRL | Opening-Range-Ausbruch 30 Min | 10:05 19,95 $ | 19,57 $ | 20,73 $ | offen, Kurs 19,98 $ | 0,07 € |
| HRL | Ausbruch 30 Min | 10:05 19,95 $ | 19,57 $ | 20,73 $ | offen, Kurs 19,98 $ | 0,07 € |
| PVH | News-Sprung: Lücke ≥ 4 % | 10:05 98,77 $ | 96,48 $ | 102,20 $ | offen, Kurs 99,30 $ | 0,48 € |
| PVH | News-Sprung: Lücke ≥ 4 % | 10:05 98,77 $ | 96,48 $ | 103,35 $ | offen, Kurs 99,30 $ | 0,48 € |
| PVH | News-Sprung: Lücke ≥ 4 % | 10:05 98,77 $ | 96,48 $ | 105,64 $ | offen, Kurs 99,30 $ | 0,48 € |
| PVH | Ausbruch 30 Min | 10:05 98,77 $ | 95,04 $ | 106,23 $ | offen, Kurs 99,30 $ | 0,48 € |
| QNT | Erholung: Lücke nach unten ≥ 3 % | 10:10 56,61 $ | 53,11 $ | 63,60 $ | offen, Kurs 56,58 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.370 Aktien · 89 Handelstage · Lerntage Do 30.07.2026 bis Mi 21.10.2026 · **Prüftage Do 22.10.2026 bis Do 03.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 134 | 56 % | +0,65 % | 86,60 € | -181,40 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 134 | 55 % | +0,62 % | 83,19 € | -184,81 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 134 | 56 % | +0,59 % | 79,39 € | -188,62 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 211 | 52 % | +0,33 % | 69,37 € | -352,63 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 211 | 52 % | +0,32 % | 67,99 € | -354,01 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 211 | 52 % | +0,30 % | 63,19 € | -358,81 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 418 | 50 % | +0,21 % | 89,64 € | -746,36 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 384 | 50 % | +0,20 % | 75,89 € | -692,11 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 418 | 50 % | +0,18 % | 76,20 € | -759,79 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 418 | 50 % | +0,18 % | 76,20 € | -759,79 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 418 | 51 % | +0,17 % | 69,29 € | -766,71 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 2× · Ziel 2R | 221 | 49 % | +0,13 % | 29,64 € | -412,36 € | möglich | **ja** |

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
