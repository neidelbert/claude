# Trader-Übersicht

Stand: Do 03.12. 09:41 Uhr ET (15:41 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 03.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 368 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/47037011560)) |
| ORB-Scan | Mi 02.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 243 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/46873515980)) |
| Labor live | Do 03.12. 09:40 Uhr ET (15:40 Uhr MEZ) | OK – Börsenstart gemeldet ([Lauf](https://github.com/neidelbert/claude/actions/runs/47037011560)) |
| Labor | Mi 02.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 11 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/46929399297)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mi 02.12.2026

5.922 Aktien in der Liste · 5.922 Charts geladen · 1.468 liquide (ab 5 $ und 1.000.000 Aktien) · 1.462 gescannt · **368 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 186 | TSLA, PLTR, PANW, RKT, AMGN, DIS, CBRS, PG |
| `bull_flag` | 21 | INSM, VIK, KYMR, CHKP, BILL, DBX, ACM, CBRL |
| `reclaim_ma20` | 136 | LLY, COST, TMO, HOOD, MCD, DASH, SU, CVS |
| `oversold` | 25 | NOW, WSM, CTVA, NTNX, ACIW, HIMS, EMBJ, CBSH |
| `oversold_bounce` | 14 | HALO, EMBJ, CLMT, CAI, SNEX, CVI, GNW, GPRE |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| TSLA | 424,59 $ | 62,5 | `breakout_20d` |
| LLY | 1.410,55 $ | 58,6 | `reclaim_ma20` |
| PLTR | 183,84 $ | 58,4 | `breakout_20d` |
| COST | 1.090,29 $ | 60,1 | `reclaim_ma20` |
| PANW | 404,58 $ | 64,6 | `breakout_20d` |
| RKT | 15,58 $ | 65,8 | `breakout_20d` |
| AMGN | 482,40 $ | 62,7 | `breakout_20d` |
| DIS | 131,35 $ | 75,4 | `breakout_20d` |
| CBRS | 122,29 $ | 58,1 | `breakout_20d` |
| TMO | 702,50 $ | 55,0 | `reclaim_ma20` |
| INSM | 170,60 $ | 82,6 | `bull_flag` |
| PG | 174,32 $ | 66,8 | `breakout_20d` |
| ARGX | 1.145,67 $ | 78,3 | `breakout_20d` |
| NOW | 90,04 $ | 29,3 | `oversold` |
| HOOD | 75,42 $ | 45,6 | `reclaim_ma20` |
| PWR | 679,75 $ | 61,7 | `breakout_20d` |
| REGN | 998,61 $ | 66,3 | `breakout_20d` |
| MCD | 278,60 $ | 58,7 | `reclaim_ma20` |
| GTLB | 53,71 $ | 66,4 | `breakout_20d` |
| DASH | 175,69 $ | 52,1 | `reclaim_ma20` |

Alle 368 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-02 10:10 ET

Quelle: Treffer des Morgen-Scans · 363 nutzbare Charts · **243 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ABCL | 11,96 $ | 11,50 $ – 11,89 $ | +0,59 % |
| 9:50 AM | AEP | 129,26 $ | 128,20 $ – 128,86 $ | +0,31 % |
| 9:50 AM | AESI | 6,24 $ | 5,82 $ – 6,19 $ | +0,73 % |
| 9:50 AM | AEVA | 10,80 $ | 10,30 $ – 10,72 $ | +0,74 % |
| 9:50 AM | AFRM | 66,69 $ | 64,72 $ – 65,84 $ | +1,30 % |
| 9:50 AM | AGEN | 7,51 $ | 7,07 $ – 7,42 $ | +1,15 % |
| 9:50 AM | ALGM | 31,28 $ | 30,70 $ – 31,22 $ | +0,19 % |
| 9:50 AM | ALH | 26,23 $ | 25,90 $ – 26,11 $ | +0,44 % |
| 9:50 AM | ALMR | 31,75 $ | 30,20 $ – 31,50 $ | +0,78 % |
| 9:50 AM | APG | 47,41 $ | 46,81 $ – 47,38 $ | +0,07 % |
| 9:50 AM | APLD | 15,31 $ | 14,82 $ – 15,18 $ | +0,86 % |
| 9:50 AM | ASX | 34,40 $ | 33,85 $ – 34,39 $ | +0,03 % |
| 9:50 AM | ATI | 195,45 $ | 193,65 $ – 195,00 $ | +0,23 % |
| 9:50 AM | AVT | 79,70 $ | 78,76 $ – 79,59 $ | +0,14 % |
| 9:50 AM | AXTA | 37,76 $ | 37,54 $ – 37,74 $ | +0,04 % |
| 9:50 AM | AYA | 23,10 $ | 22,47 $ – 23,05 $ | +0,22 % |
| 9:50 AM | BAM | 55,11 $ | 54,50 $ – 55,09 $ | +0,04 % |
| 9:50 AM | BE | 222,97 $ | 214,55 $ – 221,63 $ | +0,60 % |
| 9:50 AM | BEKE | 18,84 $ | 18,65 $ – 18,78 $ | +0,32 % |
| 9:50 AM | BFLY | 6,38 $ | 6,12 $ – 6,30 $ | +1,19 % |
| 9:50 AM | BLZE | 8,43 $ | 8,06 $ – 8,30 $ | +1,51 % |
| 9:50 AM | BNTX | 95,64 $ | 94,26 $ – 95,37 $ | +0,29 % |
| 9:50 AM | BNY | 152,54 $ | 150,99 $ – 152,29 $ | +0,16 % |
| 9:50 AM | BRCB | 12,37 $ | 11,95 $ – 12,05 $ | +2,66 % |
| 9:50 AM | BWA | 52,51 $ | 51,49 $ – 52,19 $ | +0,60 % |
| 9:50 AM | BWXT | 124,95 $ | 123,00 $ – 124,14 $ | +0,65 % |
| 9:50 AM | CAI | 18,44 $ | 17,65 $ – 18,24 $ | +1,12 % |
| 9:50 AM | CAVA | 59,38 $ | 57,22 $ – 58,63 $ | +1,28 % |
| 9:50 AM | CBRS | 120,12 $ | 113,23 $ – 118,37 $ | +1,48 % |
| 9:50 AM | CCL | 29,57 $ | 28,94 $ – 29,52 $ | +0,15 % |

… und 213 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **AMGN +3,38 %** · **CBRS +4,73 %** · COST +1,23 % · DIS +0,28 % · LLY +2,44 % · PANW +1,76 % · PLTR +1,82 % · **RKT +3,38 %** · **TMO +3,77 %** · TSLA +0,03 %

- 03.12. 07:03 Uhr ET · **PANW** · [Quantum, security stocks rally as crypto shares sink on encryption warning](https://finance.yahoo.com/technology/ai/articles/quantum-security-stocks-rally-crypto-120347180.html?.tsrc=rss)
- 03.12. 06:51 Uhr ET · **PANW** · [Why Is Palo Alto Networks Stock Surging Today?](https://investorshub.advfn.com/market-news/article/41175/why-is-palo-alto-networks-stock-surging-today?.tsrc=rss)
- 03.12. 06:50 Uhr ET · **DIS** · [Own Disney by Dec. 16 to Qualify for Its Semiannual Dividend. Here's How Many Shares You'd Need for $5,000 in Yearly Dividends.](https://www.fool.com/investing/2026/12/03/own-disney-dec-16-qualify-semiannual-dividend-how-many-shares-need-usd5000-yearly-dividends/?.tsrc=rss) · capital
- 03.12. 06:42 Uhr ET · **RKT** · [Why Wealthy Investors Own 500 Individual Stocks Instead of an S&P 500 Fund: The Losers Erase the Tax Bill on the Winners](https://247wallst.com/personal-finance/2026/12/03/why-wealthy-investors-own-500-individual-stocks-instead-of-an-sp-500-fund-the-losers-erase-the-tax-bill-on-the-winners/?.tsrc=rss) · capital
- 03.12. 06:36 Uhr ET · **LLY** · [Podcast: What’s next for the obesity sector in 2027?](https://www.pharmaceutical-technology.com/features/podcast-whats-next-for-the-obesity-sector-in-2027/?.tsrc=rss) · earnings
- 03.12. 06:36 Uhr ET · **TSLA** · [Energy Transition Update - Noon Energy Unveils Breakthrough 100-Hour Storage System](https://finance.yahoo.com/energy/articles/energy-transition-noon-energy-unveils-113656509.html?.tsrc=rss)
- 03.12. 06:30 Uhr ET · **TSLA** · [Tesla Stocks Slip 1.15% as Terafab Chip Plant Faces Delays](https://finance.yahoo.com/markets/stocks/articles/tesla-stocks-slip-1-15-113009911.html?.tsrc=rss)
- 03.12. 06:22 Uhr ET · **COST** · [MAMA to Report Q3 Earnings: What to Expect From the Stock?](https://finance.yahoo.com/markets/stocks/articles/mama-report-q3-earnings-expect-112200493.html?.tsrc=rss) · earnings
- 03.12. 06:20 Uhr ET · **TSLA** · [Musk Says “RAM Is Super Expensive,” So Tesla Cut Its Next Chip’s Memory 25%. What It Means for Micron](https://www.tikr.com/blog/musk-says-ram-is-super-expensive-so-tesla-cut-its-next-chips-memory-25-what-it-means-for-micron?ref=yahoofinance&tlnk=yf-261203-w4hj8pg2&.tsrc=rss)
- 03.12. 06:15 Uhr ET · **TSLA** · [Tesla's Expensive Stock Means SpaceX Risks Overpaying in Merger](https://finance.yahoo.com/markets/stocks/articles/tesla-expensive-stock-means-spacex-111535069.html?.tsrc=rss) · deal
- 03.12. 06:11 Uhr ET · **LLY** · [Novo Nordisk Secures FDA Approval for Higher-Dose 25 mg Ozempic Tablet](https://investorshub.advfn.com/market-news/article/41154/novo-nordisk-secures-fda-approval-for-higher-dose-25-mg-ozempic-tablet?.tsrc=rss) · regulatory
- 03.12. 06:09 Uhr ET · **PANW** · [CrowdStrike, Rigetti, IonQ and D-Wave Stocks Soar as Tech Companies Back New Cybersecurity Standards](https://finance.yahoo.com/technology/articles/crowdstrike-rigetti-ionq-d-wave-110958242.html?.tsrc=rss)
- 03.12. 05:50 Uhr ET · **TSLA** · [SpaceX Is Trading Around Its $135 IPO Price. Here’s What a $5,000 Investment Could Be Worth By 2027.](https://www.fool.com/investing/2026/12/03/spacex-is-trading-around-its-usd135-ipo-price-here-s-what-a-usd5-000-investment-could-be-worth-by-2027/?.tsrc=rss) · deal
- 03.12. 05:25 Uhr ET · **PANW** · [The NSA just issued a chilling security warning. CrowdStrike, Cloudflare and Palo Alto Networks stocks are soaring](https://finance.yahoo.com/markets/article/the-nsa-just-issued-a-chilling-security-warning-crowdstrike-cloudflare-and-palo-alto-networks-stocks-are-soaring-102536720.html?.tsrc=rss)
- 03.12. 05:15 Uhr ET · **TSLA** · [A Decade of Mergers Offer a Troubling Preview for SpaceX and Tesla](https://finance.yahoo.com/m/e3df6451-b247-31ff-bd1d-50d688f44eb4/a-decade-of-mergers-offer-a.html?.tsrc=rss) · analyst
- 03.12. 05:11 Uhr ET · **LLY** · [Eli Lilly's Neuroscience Portfolio Provides Growing Top-Line Support](https://finance.yahoo.com/healthcare/articles/eli-lillys-neuroscience-portfolio-provides-101100802.html?.tsrc=rss)
- 03.12. 05:10 Uhr ET · **TSLA** · [Elon Musk just perfectly explained why bitcoin prices have plunged](https://finance.yahoo.com/markets/crypto/article/elon-musk-just-perfectly-explained-why-bitcoin-prices-have-plunged-101006041.html?.tsrc=rss)
- 03.12. 05:05 Uhr ET · **TSLA** · [If SpaceX and Tesla Strike a Year-End Merger Deal, Here's What a $10,000 Investment in the $3.5 Trillion Combined Company Could Be Worth by 2030](https://www.fool.com/investing/2026/12/03/if-spacex-tesla-year-end-merger-deal-what-usd10-000-investment-in-combined-company-worth-2030/?.tsrc=rss) · deal
- 03.12. 04:50 Uhr ET · **TSLA** · [Tesla Soars 12% in a Week as CLSA Says It and SpaceX Are “Speeding Towards a Merger”](https://www.tikr.com/blog/tesla-soars-12-in-a-week-as-clsa-says-it-and-spacex-are-speeding-towards-a-merger?ref=yahoofinance&tlnk=yf-261203-5pp4fr9f&.tsrc=rss) · analyst, deal
- 03.12. 04:15 Uhr ET · **CBRS** · [3 Founder Run Stocks With Revenue Growth Up To 48%](https://finance.yahoo.com/markets/stocks/articles/3-founder-run-stocks-revenue-091551590.html?.tsrc=rss)
- 03.12. 04:11 Uhr ET · **PANW** · [CrowdStrike Calls Zscaler “Immediately Accretive” to Free Cash Flow per Share. Stock Pay Tells a Different Story](https://www.tikr.com/blog/crowdstrike-calls-zscaler-immediately-accretive-to-free-cash-flow-per-share-stock-pay-tells-a-different-story?ref=yahoofinance&tlnk=yf-261203-wrcr3m78&.tsrc=rss) · deal, people
- 03.12. 04:04 Uhr ET · **TSLA** · [Update: Market Chatter: Tesla, SpaceX Joint Venture Terafab Faces Delays to Kickstart Chip Manufacturing](https://finance.yahoo.com/technology/ai/articles/market-chatter-tesla-spacex-joint-090446796.html?.tsrc=rss)
- 03.12. 03:14 Uhr ET · **AMGN** · [Stock Market News for Dec 3, 2026](https://finance.yahoo.com/markets/stocks/articles/stock-market-news-dec-3-081400488.html?.tsrc=rss)
- 03.12. 03:01 Uhr ET · **PLTR** · [Cathie Wood’s ARK Invest Sells Fintech Stock That Is Up 21% This Quarter, Trims NVDA, CRWD, PLTR Stakes](https://stocktwits.com/news-articles/markets/equity/cathie-wood-s-ark-invest-sells-fintech-stock-that-is-up-21-this-quarter-trims-nvda-crwd-pltr-stakes/cN55SOTR9qV?.tsrc=rss)
- 03.12. 01:16 Uhr ET · **COST** · [Michael Burry Is Shorting Coca-Cola on Expectation of “Measly Returns.” Its Price/Mix Growth Is Already Slowing](https://www.tikr.com/blog/michael-burry-is-shorting-coca-cola-on-expectation-of-measly-returns-its-price-mix-growth-is-already-slowing?ref=yahoofinance&tlnk=yf-261203-m5r9vvp5&.tsrc=rss) · earnings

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

## Labor live – Do 03.12.2026, Stand 09:40 Uhr ET

433 Aktien beobachtet · 157 Spielgeld-Trades aller Varianten · 141 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 2 | 2 | -0,20 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 2 | 2 | -0,20 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 2 | 2 | -0,20 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 10 nach Volumen · Stopp Tief der Spanne · Ziel 2R | 0 | 0 | 0,00 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 13 | 11 | -2,79 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | -0,10 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| BAC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 47,50 $ | 47,29 $ | 47,93 $ | offen, Kurs 47,54 $ | 0,03 € |
| BOX | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 49,28 $ | 48,99 $ | 49,87 $ | Stopp 9:40 Uhr | -1,05 € |
| CHKP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 171,09 $ | 170,06 $ | 173,15 $ | offen, Kurs 171,28 $ | 0,06 € |
| CLSK | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 5,46 $ | 5,32 $ | 5,74 $ | offen, Kurs 5,43 $ | -0,68 € |
| COIN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 98,64 $ | 97,18 $ | 101,56 $ | offen, Kurs 98,78 $ | 0,09 € |
| CRWD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 271,25 $ | 268,18 $ | 277,38 $ | offen, Kurs 271,72 $ | 0,13 € |
| CSCO | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 107,31 $ | 104,93 $ | 114,44 $ | offen, Kurs 107,25 $ | -0,10 € |
| CSCO | News-Sprung: Lücke ≥ 4 % | 9:40 107,31 $ | 104,93 $ | 110,88 $ | offen, Kurs 107,25 $ | -0,10 € |
| CSCO | News-Sprung: Lücke ≥ 4 % | 9:40 107,31 $ | 104,93 $ | 112,07 $ | offen, Kurs 107,25 $ | -0,10 € |
| CSCO | News-Sprung: Lücke ≥ 4 % | 9:40 107,31 $ | 104,93 $ | 114,44 $ | offen, Kurs 107,25 $ | -0,10 € |
| CVS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 84,70 $ | 84,15 $ | 85,81 $ | offen, Kurs 84,86 $ | 0,14 € |
| FTNT | News-Sprung: Lücke ≥ 4 % | 9:40 165,20 $ | 158,34 $ | 175,50 $ | offen, Kurs 165,12 $ | -0,10 € |
| FTNT | News-Sprung: Lücke ≥ 4 % | 9:40 165,20 $ | 158,34 $ | 178,94 $ | offen, Kurs 165,12 $ | -0,10 € |
| FTNT | News-Sprung: Lücke ≥ 4 % | 9:40 165,20 $ | 158,34 $ | 185,81 $ | offen, Kurs 165,12 $ | -0,10 € |
| FTNT | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 164,94 $ | 163,64 $ | 167,55 $ | offen, Kurs 165,12 $ | 0,06 € |
| HOOD | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 71,08 $ | 70,10 $ | 73,02 $ | offen, Kurs 71,33 $ | 0,32 € |
| OKTA | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 241,72 $ | 238,61 $ | 247,94 $ | Stopp 9:40 Uhr | -1,92 € |
| PANW | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 462,03 $ | 457,48 $ | 471,13 $ | offen, Kurs 463,69 $ | 0,31 € |
| TENB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 53,03 $ | 52,37 $ | 54,34 $ | offen, Kurs 52,83 $ | -0,42 € |
| ZS | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 301,71 $ | 298,37 $ | 308,37 $ | offen, Kurs 302,27 $ | 0,14 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.334 Aktien · 88 Handelstage · Lerntage Do 30.07.2026 bis Mi 21.10.2026 · **Prüftage Do 22.10.2026 bis Mi 02.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 121 | 55 % | +0,60 % | 72,99 € | -169,01 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 121 | 54 % | +0,57 % | 69,58 € | -172,42 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 121 | 55 % | +0,51 % | 61,81 € | -180,19 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 195 | 52 % | +0,30 % | 59,11 € | -330,89 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 195 | 51 % | +0,30 % | 57,73 € | -332,27 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 195 | 52 % | +0,25 % | 48,97 € | -341,03 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 389 | 49 % | +0,07 % | 25,97 € | -752,03 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 356 | 49 % | +0,06 % | 22,32 € | -689,68 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 389 | 49 % | +0,05 % | 20,87 € | -757,13 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R | 389 | 49 % | +0,05 % | 20,87 € | -757,13 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 389 | 50 % | +0,04 % | 16,74 € | -761,26 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 4× normal | 177 | 51 % | +0,23 % | 40,29 € | -313,71 € | möglich | nein |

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
