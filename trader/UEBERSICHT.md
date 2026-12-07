# Trader-Übersicht

Stand: Mo 07.12. 10:01 Uhr ET (16:01 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Mo 07.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 342 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/47744023232)) |
| ORB-Scan | Fr 04.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 65 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/47300555901)) |
| Labor live | Mo 07.12. 10:00 Uhr ET (16:00 Uhr MEZ) | OK – 782 Trades, 693 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/47782579055)) |
| Labor | Fr 04.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 15 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/47418481826)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Fr 04.12.2026

5.913 Aktien in der Liste · 5.913 Charts geladen · 1.379 liquide (ab 5 $ und 1.000.000 Aktien) · 1.377 gescannt · **342 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 184 | PANW, CSCO, NET, FTNT, S, PG, LSCC, AMGN |
| `bull_flag` | 36 | INSM, AXON, PCG, MOD, HPQ, CHTR, KYMR, SNY |
| `reclaim_ma20` | 80 | LLY, BRK.B, TJX, PFE, F, DOCU, SHOP, PM |
| `oversold` | 47 | MSFT, MSTR, CRM, COIN, NOW, COF, CRCL, ASST |
| `oversold_bounce` | 15 | VSXY, WSM, HRL, NTNX, FHB, COLB, CBSH, UGI |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| MSFT | 450,00 $ | 27,0 | `oversold` |
| PANW | 466,61 $ | 74,8 | `breakout_20d` |
| MSTR | 64,40 $ | 25,0 | `oversold` |
| LLY | 1.424,07 $ | 59,9 | `reclaim_ma20` |
| CSCO | 109,46 $ | 62,5 | `breakout_20d` |
| NET | 384,01 $ | 69,4 | `breakout_20d` |
| BRK.B | 581,95 $ | 62,2 | `reclaim_ma20` |
| CRM | 180,23 $ | 29,2 | `oversold` |
| FTNT | 178,25 $ | 73,4 | `breakout_20d` |
| COIN | 91,32 $ | 27,7 | `oversold` |
| NOW | 84,46 $ | 25,2 | `oversold` |
| S | 31,89 $ | 76,1 | `breakout_20d` |
| PG | 175,88 $ | 69,4 | `breakout_20d` |
| INSM | 170,50 $ | 82,4 | `bull_flag` |
| LSCC | 144,03 $ | 67,3 | `breakout_20d` |
| AMGN | 485,35 $ | 63,6 | `breakout_20d` |
| VZ | 48,45 $ | 64,1 | `breakout_20d` |
| TJX | 138,83 $ | 50,1 | `reclaim_ma20` |
| MCD | 284,64 $ | 63,8 | `breakout_20d` |
| AKAM | 108,82 $ | 69,2 | `breakout_20d` |

Alle 342 Treffer: [watchlist.json](watchlist.json)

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

Bewegung seit gestern: BRK.B +1,30 % · **COIN -6,22 %** · CRM -1,45 % · CSCO +0,37 % · **FTNT +8,31 %** · LLY +2,38 % · **MSFT -3,66 %** · **MSTR -9,24 %** · NET +2,77 % · PANW +1,02 %

- 07.12. 07:22 Uhr ET · **MSFT** · [Is Apple the new Coca-Cola? Wall Street analyst gives tech stock a surprising new label.](https://finance.yahoo.com/markets/stocks/article/is-apple-the-new-coca-cola-wall-street-analyst-gives-tech-stock-a-surprising-new-label-122250096.html?.tsrc=rss)
- 07.12. 07:22 Uhr ET · **MSFT** · [Microsoft Stock Just Had Its Worst Week Since 2020 as Nadella Posts AI Essay](https://247wallst.com/investing/2026/12/07/microsoft-stock-just-had-its-worst-week-since-2020-as-nadella-posts-ai-essay/?.tsrc=rss)
- 07.12. 07:20 Uhr ET · **MSFT** · [Canarys Automations Ltd (NSE:CANARYS) (Q2 2027) Earnings Call Highlights: AI-Driven Margin ...](https://finance.yahoo.com/technology/ai/articles/canarys-automations-ltd-nse-canarys-122018761.html?.tsrc=rss) · earnings
- 07.12. 07:17 Uhr ET · **MSFT** · [Snowflake Is Jumping After Earnings and Up 30% This Year. Can the Rally Keep Going?](https://247wallst.com/investing/2026/12/07/snowflake-is-jumping-after-earnings-and-up-30-this-year-can-the-rally-keep-going/?.tsrc=rss) · earnings
- 07.12. 07:15 Uhr ET · **COIN** · [Binance Puts $10 Million Into Post-Quantum Grants After OKX’s Call for an Industry Fund](https://unchainedcrypto.com/binance-puts-10-million-into-post-quantum-grants-after-okxs-call-for-an-industry-fund/?.tsrc=rss) · analyst
- 07.12. 07:11 Uhr ET · **MSFT** · [CoreWeave, Nebius Stocks Slip as Neocloud Forecast Loses $515 Billion](https://finance.yahoo.com/markets/stocks/articles/coreweave-nebius-stocks-slip-neocloud-121139078.html?.tsrc=rss) · earnings
- 07.12. 07:10 Uhr ET · **LLY** · [BlossomHill Therapeutics Announces Senior Leadership Changes](https://finance.yahoo.com/healthcare/articles/blossomhill-therapeutics-announces-senior-leadership-121000312.html?.tsrc=rss) · regulatory
- 07.12. 07:09 Uhr ET · **CRM** · [What Mattered Most In Salesforce's October Quarter?](https://www.trefis.com/stock/crm/articles/631772/what-mattered-most-in-salesforce-s-october-quarter/2026-12-07?.tsrc=rss) · earnings
- 07.12. 07:00 Uhr ET · **LLY** · [Lilly to showcase depth and breadth of clinical stage pipeline at Innovation Day 2026](https://finance.yahoo.com/healthcare/articles/lilly-showcase-depth-breadth-clinical-120000365.html?.tsrc=rss) · regulatory
- 07.12. 06:57 Uhr ET · **LLY** · [Eli Lilly Is “Worth 7 Novo Nordisks.” Can the FDA’s Nod for Novo’s Higher-Dose Ozempic Pill Close the Gap?](https://www.tikr.com/blog/eli-lilly-is-worth-7-novo-nordisks-can-the-fdas-nod-for-novos-higher-dose-ozempic-pill-close-the-gap?ref=yahoofinance&tlnk=yf-261207-7rf2x3f8&.tsrc=rss) · regulatory
- 07.12. 06:55 Uhr ET · **MSTR** · [YieldMax® ETFs Announces Distributions on MSST, NVIT, and TEST](https://finance.yahoo.com/markets/options/articles/yieldmax-etfs-announces-distributions-msst-115500544.html?.tsrc=rss)
- 07.12. 06:48 Uhr ET · **NET** · [Is Cloudflare Stock Increasing Your Market Risk?](https://www.trefis.com/stock/net/articles/631776/is-cloudflare-stock-increasing-your-market-risk/2026-12-07?.tsrc=rss)
- 07.12. 06:44 Uhr ET · **MSFT** · [Is Oracle Borrowing Too Much To Build AI?](https://www.trefis.com/stock/orcl/articles/631759/is-oracle-borrowing-too-much-to-build-ai/2026-12-07?.tsrc=rss) · macro
- 07.12. 06:41 Uhr ET · **COIN** · [Can You Wait Years For Coinbase Stock To Recover?](https://www.trefis.com/stock/coin/articles/631753/can-you-wait-years-for-coinbase-stock-to-recover/2026-12-07?.tsrc=rss)
- 07.12. 06:40 Uhr ET · **MSFT** · [AI Chip Stocks Just Had a Brutal November -- Jefferies Says the Worst May Be Over](https://finance.yahoo.com/technology/ai/articles/ai-chip-stocks-just-had-114009408.html?.tsrc=rss)
- 07.12. 06:35 Uhr ET · **COIN** · [Bitcoin Rebounds, but Its Exposed Wallets Pose a Years-Long Overhang](https://finance.yahoo.com/markets/crypto/articles/bitcoin-rebounds-exposed-wallets-pose-113509470.html?.tsrc=rss)
- 07.12. 06:30 Uhr ET · **CRM** · [Damos acquires TrueHorizon AI to drive the future of AI-powered commerce](https://finance.yahoo.com/technology/ai/articles/damos-acquires-truehorizon-ai-drive-113000386.html?.tsrc=rss) · deal
- 07.12. 06:30 Uhr ET · **LLY** · [Lilly's retatrutide is the first therapy to deliver superior weight loss vs. Zepbound (tirzepatide) in head-to-head Phase 3 trial](https://finance.yahoo.com/healthcare/articles/lillys-retatrutide-first-therapy-deliver-113000475.html?.tsrc=rss) · earnings
- 07.12. 06:28 Uhr ET · **COIN** · [UK's Smarter Web Company Sells Over a Quarter of Its Bitcoin to Repay Coinbase Loan](https://decrypt.co/384669/uks-smarter-web-company-sells-over-a-quarter-of-its-bitcoin-to-repay-coinbase-loan?.tsrc=rss)
- 07.12. 06:26 Uhr ET · **LLY** · [Novo Nordisk to Launch Oral Wegovy in Denmark and Sweden in December](https://investorshub.advfn.com/market-news/article/41309/novo-nordisk-to-launch-oral-wegovy-in-denmark-and-sweden-in-december?.tsrc=rss)
- 07.12. 06:20 Uhr ET · **CRM** · [Your Salesforce Stock Thesis Has One Loose End](https://www.trefis.com/stock/crm/articles/631799/your-salesforce-stock-thesis-has-one-loose-end/2026-12-07?.tsrc=rss) · deal
- 07.12. 06:12 Uhr ET · **COIN** · [Why Did Coinbase Stock Fall On Friday?](https://www.trefis.com/stock/coin/articles/631859/why-did-coinbase-stock-fall-on-friday/2026-12-07?.tsrc=rss) · earnings
- 07.12. 06:08 Uhr ET · **CSCO** · [Ciena Stock Ahead of Q4 Earnings: Should You Buy, Hold or Sell?](https://finance.yahoo.com/markets/stocks/articles/ciena-stock-ahead-q4-earnings-110800322.html?.tsrc=rss) · earnings
- 07.12. 06:05 Uhr ET · **COIN** · [Bitcoin crash: Deutsche Bank says watch these 3 things before the sell-off ends](https://finance.yahoo.com/markets/crypto/article/bitcoin-crash-deutsche-bank-says-watch-these-3-things-before-the-sell-off-ends-110546147.html?.tsrc=rss)
- 07.12. 06:04 Uhr ET · **MSTR** · [Deep Bitcoin Crashes Kept Falling 11 Of 13 Times](https://www.trefis.com/stock/btcusd/articles/631647/deep-bitcoin-crashes-kept-falling-11-of-13-times/2026-12-07?.tsrc=rss)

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

## Labor live – Mo 07.12.2026, Stand 10:00 Uhr ET

431 Aktien beobachtet · 782 Spielgeld-Trades aller Varianten · 693 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | 1,71 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 1 | 1 | 1,71 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 1 | 1 | 1,71 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 14 | 9 | 3,83 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 0,65 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| AFRM | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 62,51 $ | 61,81 $ | 63,91 $ | offen, Kurs 63,44 $ | 1,44 € |
| ASST | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 10,43 $ | 10,05 $ | 11,18 $ | offen, Kurs 10,42 $ | -0,10 € |
| ATEN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 37,21 $ | 36,82 $ | 37,98 $ | Stopp 9:50 Uhr | -1,08 € |
| COIN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 92,89 $ | 91,31 $ | 96,05 $ | offen, Kurs 94,02 $ | 1,16 € |
| CRCL | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 45,54 $ | 44,69 $ | 47,24 $ | offen, Kurs 46,38 $ | 1,79 € |
| DOCU | News-Sprung: Lücke ≥ 4 % | 9:40 91,29 $ | 88,29 $ | 95,79 $ | offen, Kurs 92,90 $ | 1,71 € |
| DOCU | News-Sprung: Lücke ≥ 4 % | 9:40 91,29 $ | 88,29 $ | 97,29 $ | offen, Kurs 92,90 $ | 1,71 € |
| DOCU | News-Sprung: Lücke ≥ 4 % | 9:40 91,29 $ | 88,29 $ | 100,29 $ | offen, Kurs 92,90 $ | 1,71 € |
| DOCU | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 89,91 $ | 89,22 $ | 91,30 $ | Ziel 9:45 Uhr | 1,50 € |
| GRND | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 15,35 $ | 15,00 $ | 16,39 $ | offen, Kurs 15,46 $ | 0,65 € |
| GRND | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 15,27 $ | 15,12 $ | 15,57 $ | offen, Kurs 15,46 $ | 1,18 € |
| IOT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 44,24 $ | 43,82 $ | 45,09 $ | Stopp 9:45 Uhr | -1,01 € |
| KD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 18,16 $ | 17,99 $ | 18,50 $ | offen, Kurs 18,11 $ | -0,30 € |
| HRB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 51,84 $ | 51,45 $ | 52,60 $ | Stopp 9:50 Uhr | -0,79 € |
| JD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 26,27 $ | 26,10 $ | 26,62 $ | offen, Kurs 26,23 $ | -0,21 € |
| SHOP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 153,42 $ | 151,76 $ | 156,75 $ | offen, Kurs 155,75 $ | 1,47 € |
| S | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 33,17 $ | 32,81 $ | 33,89 $ | Stopp 10:00 Uhr | -1,14 € |
| BAH | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:00 105,73 $ | 105,05 $ | 107,10 $ | offen, Kurs 105,70 $ | -0,08 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.403 Aktien · 90 Handelstage · Lerntage Do 30.07.2026 bis Do 22.10.2026 · **Prüftage Fr 23.10.2026 bis Fr 04.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 145 | 54 % | +0,55 % | 79,06 € | -210,94 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 145 | 54 % | +0,48 % | 70,06 € | -219,94 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 145 | 54 % | +0,48 % | 69,50 € | -220,50 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 221 | 51 % | +0,29 % | 63,97 € | -378,03 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 221 | 50 % | +0,26 % | 56,99 € | -385,01 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 221 | 51 % | +0,25 % | 55,44 € | -386,56 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 433 | 49 % | +0,16 % | 71,00 € | -795,00 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 397 | 50 % | +0,16 % | 63,74 € | -730,26 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 433 | 49 % | +0,15 % | 63,16 € | -802,84 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 433 | 49 % | +0,15 % | 63,16 € | -802,84 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 433 | 50 % | +0,12 % | 53,90 € | -812,10 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 2× · Ziel 2R | 234 | 49 % | +0,09 % | 22,09 € | -445,91 € | möglich | **ja** |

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
