# Trader-Übersicht

Stand: Di 15.12. 10:12 Uhr ET (16:12 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 15.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 364 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49521075047)) |
| ORB-Scan | Di 15.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 75 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49521075047)) |
| Labor live | Di 15.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 842 Trades, 695 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/49521075047)) |
| Labor | Mo 14.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 14 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/49324914744)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 14.12.2026

5.907 Aktien in der Liste · 5.907 Charts geladen · 1.508 liquide (ab 5 $ und 1.000.000 Aktien) · 1.505 gescannt · **364 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 69 | SPCX, SHOP, LSCC, MCD, HWM, KEYS, CVNA, RKT |
| `bull_flag` | 72 | CSCO, APP, DIS, AMGN, ANET, SPOT, RKLB, RBLX |
| `reclaim_ma20` | 60 | STX, TJX, DDOG, LNG, CDNS, ORKA, WMB, PCG |
| `oversold` | 156 | MSFT, JPM, BA, BAC, XOM, NOW, CVX, UBER |
| `oversold_bounce` | 36 | NOW, HBAN, ROST, PFG, AEE, TEAM, FIS, CF |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 146,95 $ | 58,1 | `breakout_20d` |
| MSFT | 428,19 $ | 29,1 | `oversold` |
| JPM | 294,09 $ | 25,2 | `oversold` |
| CSCO | 119,01 $ | 67,2 | `bull_flag` |
| SHOP | 164,23 $ | 62,9 | `breakout_20d` |
| BA | 151,17 $ | 29,5 | `oversold` |
| APP | 431,93 $ | 61,1 | `bull_flag` |
| BAC | 44,26 $ | 21,9 | `oversold` |
| STX | 525,71 $ | 47,0 | `reclaim_ma20` |
| XOM | 151,23 $ | 28,8 | `oversold` |
| NOW | 77,99 $ | 27,0 | `oversold`, `oversold_bounce` |
| DIS | 132,21 $ | 70,2 | `bull_flag` |
| CVX | 196,88 $ | 28,2 | `oversold` |
| LSCC | 153,72 $ | 69,3 | `breakout_20d` |
| UBER | 60,23 $ | 27,9 | `oversold` |
| MCD | 287,52 $ | 65,6 | `breakout_20d` |
| C | 106,32 $ | 27,6 | `oversold` |
| MSTR | 59,05 $ | 27,1 | `oversold` |
| AMGN | 474,83 $ | 56,3 | `bull_flag` |
| WFC | 73,94 $ | 24,1 | `oversold` |

Alle 364 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-15 10:10 ET

Quelle: Treffer des Morgen-Scans · 328 nutzbare Charts · **75 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | APA | 39,44 $ | 38,81 $ – 39,39 $ | +0,13 % |
| 9:50 AM | AVA | 36,77 $ | 36,40 $ – 36,74 $ | +0,07 % |
| 9:50 AM | AXS | 96,31 $ | 95,63 $ – 96,19 $ | +0,12 % |
| 9:50 AM | BHF | 29,67 $ | 29,04 $ – 29,55 $ | +0,41 % |
| 9:50 AM | CHRD | 116,53 $ | 115,56 $ – 116,34 $ | +0,16 % |
| 9:50 AM | CHTR | 176,85 $ | 174,55 $ – 176,23 $ | +0,35 % |
| 9:50 AM | CMPS | 9,31 $ | 9,00 $ – 9,28 $ | +0,38 % |
| 9:50 AM | COP | 125,29 $ | 123,39 $ – 125,25 $ | +0,03 % |
| 9:50 AM | EQNR | 35,95 $ | 35,53 $ – 35,86 $ | +0,25 % |
| 9:50 AM | EVRG | 82,22 $ | 81,33 $ – 81,84 $ | +0,46 % |
| 9:50 AM | FE | 44,56 $ | 44,28 $ – 44,50 $ | +0,13 % |
| 9:50 AM | FOXA | 71,22 $ | 69,73 $ – 70,85 $ | +0,52 % |
| 9:50 AM | FR | 56,03 $ | 55,38 $ – 55,92 $ | +0,19 % |
| 9:50 AM | LYB | 47,20 $ | 46,16 $ – 47,10 $ | +0,21 % |
| 9:50 AM | MDU | 18,06 $ | 17,70 $ – 18,02 $ | +0,19 % |
| 9:50 AM | MGY | 21,16 $ | 20,72 $ – 21,08 $ | +0,38 % |
| 9:50 AM | PBR.A | 13,62 $ | 13,43 $ – 13,61 $ | +0,04 % |
| 9:50 AM | PCG | 14,73 $ | 14,43 $ – 14,71 $ | +0,17 % |
| 9:50 AM | PPL | 32,84 $ | 32,50 $ – 32,74 $ | +0,29 % |
| 9:50 AM | PR | 19,12 $ | 18,77 $ – 19,04 $ | +0,42 % |
| 9:50 AM | SKYD | 8,06 $ | 7,72 $ – 8,00 $ | +0,69 % |
| 9:50 AM | SPOT | 613,88 $ | 595,02 $ – 613,05 $ | +0,13 % |
| 9:50 AM | TD | 106,31 $ | 105,26 $ – 106,30 $ | +0,01 % |
| 9:50 AM | TRLV | 10,68 $ | 10,30 $ – 10,59 $ | +0,80 % |
| 9:50 AM | VRDN | 41,07 $ | 40,25 $ – 40,78 $ | +0,71 % |
| 9:50 AM | XERS | 19,70 $ | 19,21 $ – 19,70 $ | +0,00 % |
| 9:55 AM | ADM | 62,14 $ | 61,35 $ – 62,00 $ | +0,23 % |
| 9:55 AM | AFL | 112,32 $ | 111,12 $ – 112,19 $ | +0,12 % |
| 9:55 AM | AIG | 73,75 $ | 73,00 $ – 73,69 $ | +0,07 % |
| 9:55 AM | AMBA | 31,82 $ | 30,29 $ – 31,67 $ | +0,49 % |

… und 45 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: **APP -3,70 %** · **BA -5,44 %** · BAC -2,36 % · CSCO +1,22 % · JPM -2,91 % · MSFT -2,66 % · SHOP +1,83 % · SPCX +1,51 % · **STX +3,17 %** · XOM -0,86 %

- 15.12. 07:15 Uhr ET · **SPCX** · [Tesla vs. SpaceX: One 15% Drop Unmasks the Real Bet](https://247wallst.com/investing/2026/12/15/tesla-vs-spacex-one-15-drop-unmasks-the-real-bet/?.tsrc=rss) · earnings, deal
- 15.12. 07:00 Uhr ET · **JPM** · [Tango Therapeutics to Present at 45th Annual J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/tango-therapeutics-present-45th-annual-120000508.html?.tsrc=rss)
- 15.12. 07:00 Uhr ET · **JPM** · [MBX Biosciences to Present at the 45th Annual J.P. Morgan Healthcare Conference on January 12](https://finance.yahoo.com/healthcare/articles/mbx-biosciences-present-45th-annual-120000806.html?.tsrc=rss) · regulatory
- 15.12. 07:00 Uhr ET · **JPM** · [Definium Therapeutics to Present at the 45th Annual J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/definium-therapeutics-present-45th-annual-120000414.html?.tsrc=rss) · regulatory
- 15.12. 07:00 Uhr ET · **JPM** · [Glaukos Announces Participation in J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/glaukos-announces-participation-j-p-120000533.html?.tsrc=rss)
- 15.12. 06:58 Uhr ET · **STX** · [What Changed For Western Digital Stock, And What Did Not?](https://www.trefis.com/stock/wdc/articles/634909/what-changed-for-western-digital-stock-and-what-did-not-2/2026-12-15?.tsrc=rss) · earnings
- 15.12. 06:56 Uhr ET · **CSCO** · [Does Cisco Stock's Big Run Change What You Own?](https://www.trefis.com/stock/csco/articles/634899/does-cisco-stock-s-big-run-change-what-you-own/2026-12-15?.tsrc=rss) · earnings
- 15.12. 06:54 Uhr ET · **BA** · [Can Boeing Stock Recover Without More Jet Deliveries?](https://www.trefis.com/stock/ba/articles/634893/can-boeing-stock-recover-without-more-jet-deliveries/2026-12-15?.tsrc=rss)
- 15.12. 06:50 Uhr ET · **MSFT** · [OpenAI Sells ChatGPT Ads Through Chinese Agencies Ahead of Its IPO. What It Means for Microsoft.](https://247wallst.com/investing/2026/12/15/openai-sells-chatgpt-ads-through-chinese-agencies-ahead-of-its-ipo-what-it-means-for-microsoft/?.tsrc=rss)
- 15.12. 06:41 Uhr ET · **STX** · [What Does Seagate Stock Offer That Apple Does Not?](https://www.trefis.com/stock/aapl/articles/634886/what-does-seagate-stock-offer-that-apple-does-not/2026-12-15?.tsrc=rss)
- 15.12. 06:39 Uhr ET · **SPCX** · [SpaceX Targets Dec. 20 Starship Launch in Reusability Push](https://finance.yahoo.com/technology/articles/spacex-targets-dec-20-starship-113942649.html?.tsrc=rss)
- 15.12. 06:38 Uhr ET · **MSFT** · [Jim Cramer: OpenAI’s Astra Is “Hurting ANT.” Anthropic’s Lockup Couldn’t Come at a Worse Time](https://www.tikr.com/blog/jim-cramer-openais-astra-is-hurting-ant-anthropics-lockup-couldnt-come-at-a-worse-time?ref=yahoofinance&tlnk=yf-261215-j45qp34p&.tsrc=rss)
- 15.12. 06:35 Uhr ET · **SPCX** · [Prediction: SpaceX Stock Will Be Worth This Much by the End of 2027](https://www.fool.com/investing/2026/12/15/prediction-spacex-stock-will-be-worth-this-much-by-the-end-of-2027/?.tsrc=rss)
- 15.12. 06:23 Uhr ET · **JPM** · [A Vienna Cooperative Bank Now Outranks JPMorgan in Crypto Banking](https://beincrypto.com/vienna-bank-outranks-jpmorgan-crypto-banking/?utm_source=yahoo&utm_medium=syndication&.tsrc=rss)
- 15.12. 06:21 Uhr ET · **APP** · [Is AppLovin Stock As Expensive As It Looks?](https://www.trefis.com/stock/app/articles/634870/is-applovin-stock-as-expensive-as-it-looks/2026-12-15?.tsrc=rss)
- 15.12. 06:18 Uhr ET · **BAC** · [Bank of America Cut Its IonQ Target to $42 From $50. It Still Sees 45% Upside](https://www.tikr.com/blog/bank-of-america-cut-its-ionq-target-to-42-from-50-it-still-sees-45-upside?ref=yahoofinance&tlnk=yf-261215-cjqgxfg7&.tsrc=rss) · analyst
- 15.12. 06:13 Uhr ET · **MSFT** · [You Own an S&P 500 Fund and a Nasdaq Fund. You Didn’t Diversify. You Doubled Down.](https://247wallst.com/investing/2026/12/15/you-own-an-sp-500-fund-and-a-nasdaq-fund-you-didnt-diversify-you-doubled-down/?.tsrc=rss)
- 15.12. 06:00 Uhr ET · **JPM** · [Fishbone Advisors Survey: What Institutional Investors Want From Healthcare Companies at the J.P. Morgan Healthcare Conference](https://finance.yahoo.com/healthcare/articles/fishbone-advisors-survey-institutional-investors-110000938.html?.tsrc=rss)
- 15.12. 05:53 Uhr ET · **SPCX** · [Robinhood CEO Vlad Tenev Gives Away $69 Million in HOOD Stock](https://beincrypto.com/robinhood-ceo-gives-away-69-million-shares/?utm_source=yahoo&utm_medium=syndication&.tsrc=rss) · people
- 15.12. 05:49 Uhr ET · **APP** · [AppLovin Has Frustrated Shareholders for a Year: Why Jefferies Sees 32% Upside](https://www.tikr.com/blog/applovin-has-frustrated-shareholders-for-a-year-why-jefferies-sees-32-upside?ref=yahoofinance&tlnk=yf-261215-wgqhh393&.tsrc=rss) · analyst
- 15.12. 05:45 Uhr ET · **BAC** · [Goldman Sachs and Morgan Stanley Agree on 8,700 for the S&P 500 in 2027. BofA Disagrees](https://finance.yahoo.com/markets/stocks/articles/goldman-sachs-morgan-stanley-agree-104507932.html?.tsrc=rss) · earnings
- 15.12. 05:06 Uhr ET · **BAC** · [Do you buy yourself a gift while shopping? (Most people do)](https://www.usatoday.com/story/money/2026/12/15/self-gifting-buying-own-holiday-gifts/93191208007/?.tsrc=rss)
- 15.12. 05:02 Uhr ET · **MSFT** · [Oracle Earnings Suggest Its Massive AI Bet Is Paying Off](https://finance.yahoo.com/m/30090c53-d59f-3023-89ab-99fe0f7a083f/oracle-earnings-suggest-its.html?.tsrc=rss) · earnings
- 15.12. 04:44 Uhr ET · **CSCO** · [Cisco Beat Its Dot-com Bubble High in 2026. Here's Why the Stock Is Still a Buying Opportunity.](https://www.fool.com/investing/2026/12/15/cisco-beat-its-dot-com-bubble-high-in-2026-here-s-why-the-stock-is-still-a-buying-opportunity/?.tsrc=rss)
- 15.12. 04:25 Uhr ET · **MSFT** · [Market Chatter: Intel Joins Toray Engineering in Tackling Chip-Packaging Bottleneck](https://finance.yahoo.com/technology/ai/articles/market-chatter-intel-joins-toray-092511563.html?.tsrc=rss)

## Pelosi-Tracker (pelosi)

- Fr 11.12.2026 · Hon. Nancy Pelosi (CA11) · [PDF](https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20037991.pdf)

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

## Labor live – Di 15.12.2026, Stand 10:11 Uhr ET

431 Aktien beobachtet · 842 Spielgeld-Trades aller Varianten · 695 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 0,95 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 1 | 0,95 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | 0,95 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 3 | 3 | -0,36 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 13 | 5 | 1,57 € |
| Opening-Range-Ausbruch 30 Min · Stopp Mitte der Spanne · Ziel 2R | 7 | 6 | -3,48 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 0 | 0 | 0,00 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| UTI | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:40 25,77 $ | 24,82 $ | 28,61 $ | offen, Kurs 26,03 $ | 0,95 € |
| UTI | News-Sprung: Lücke ≥ 4 % | 9:40 25,77 $ | 24,82 $ | 27,66 $ | offen, Kurs 26,03 $ | 0,95 € |
| VZ | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 48,39 $ | 48,18 $ | 48,82 $ | Stopp 9:45 Uhr | -0,49 € |
| SLB | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 42,84 $ | 42,53 $ | 43,47 $ | Stopp 10:00 Uhr | -0,78 € |
| VRDN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 40,80 $ | 40,41 $ | 41,58 $ | offen, Kurs 40,71 $ | -0,27 € |
| DVN | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 40,37 $ | 40,13 $ | 40,85 $ | offen, Kurs 40,23 $ | -0,40 € |
| ERO | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 19,87 $ | 19,48 $ | 20,65 $ | offen, Kurs 19,64 $ | -1,19 € |
| HSBC | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 76,34 $ | 75,89 $ | 77,23 $ | offen, Kurs 76,09 $ | -0,38 € |
| ORKA | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 111,72 $ | 110,44 $ | 114,26 $ | Stopp 10:00 Uhr | -1,19 € |
| OVV | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:55 53,96 $ | 53,57 $ | 54,73 $ | offen, Kurs 53,66 $ | -0,60 € |
| BBNX | Opening-Range-Ausbruch 30 Min | 10:05 22,24 $ | 21,64 $ | 23,43 $ | offen, Kurs 22,10 $ | -0,68 € |
| BUSE | Erholung: Lücke nach unten ≥ 3 % | 10:05 24,63 $ | 24,54 $ | 24,82 $ | offen, Kurs 24,61 $ | -0,16 € |
| GME | Opening-Range-Ausbruch 30 Min | 10:05 21,21 $ | 20,62 $ | 22,37 $ | offen, Kurs 21,02 $ | -0,92 € |
| TKO | Opening-Range-Ausbruch 30 Min | 10:05 219,35 $ | 218,07 $ | 221,92 $ | offen, Kurs 219,25 $ | -0,10 € |
| TRLV | Opening-Range-Ausbruch 30 Min | 10:05 10,85 $ | 10,57 $ | 11,41 $ | offen, Kurs 10,84 $ | -0,15 € |
| VRDN | Opening-Range-Ausbruch 30 Min | 10:05 41,34 $ | 40,77 $ | 42,48 $ | Stopp 10:10 Uhr | -1,43 € |
| AFL | Opening-Range-Ausbruch 30 Min | 10:10 112,97 $ | 111,88 $ | 115,13 $ | offen, Kurs 112,91 $ | -0,10 € |
| LNG | Erholung: Lücke nach unten ≥ 3 % | 10:10 310,89 $ | 307,00 $ | 318,66 $ | offen, Kurs 310,73 $ | -0,10 € |
| VNO | Opening-Range-Ausbruch 30 Min | 10:10 36,65 $ | 36,44 $ | 37,07 $ | offen, Kurs 36,63 $ | -0,10 € |
| XPRO | Erholung: Lücke nach unten ≥ 3 % | 10:10 10,10 $ | 9,67 $ | 10,95 $ | offen, Kurs 10,09 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.607 Aktien · 96 Handelstage · Lerntage Do 30.07.2026 bis Mi 28.10.2026 · **Prüftage Do 29.10.2026 bis Mo 14.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 31 | 58 % | +1,20 % | 37,15 € | -24,85 € | möglich | **ja** |
| 2 | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 31 | 58 % | +0,94 % | 29,24 € | -32,76 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 166 | 52 % | +0,32 % | 53,00 € | -279,00 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 166 | 52 % | +0,30 % | 49,91 € | -282,09 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 166 | 51 % | +0,29 % | 48,43 € | -283,57 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 263 | 49 % | +0,16 % | 41,90 € | -484,10 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 263 | 49 % | +0,15 % | 40,15 € | -485,85 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 263 | 48 % | +0,14 % | 35,59 € | -490,41 € | möglich | **ja** |
| 9 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 4× normal | 234 | 48 % | +0,09 % | 20,72 € | -447,28 € | möglich | **ja** |
| 10 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 512 | 46 % | +0,04 % | 22,30 € | -1.001,70 € | möglich | **ja** |
| 11 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 2R · nur bei Volumen über 2× normal | 474 | 47 % | +0,04 % | 20,46 € | -927,54 € | möglich | **ja** |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 512 | 47 % | +0,02 % | 8,81 € | -1.015,19 € | möglich | **ja** |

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
