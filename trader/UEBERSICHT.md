# Trader-Übersicht

Stand: Di 15.12. 07:32 Uhr ET (13:32 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: vor der Eröffnung (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 15.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 364 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49521075047)) |
| ORB-Scan | Mo 14.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 134 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/49221199578)) |
| Labor live | Mo 14.12. 16:00 Uhr ET (22:00 Uhr MEZ) | OK – Tagesbilanz: 2.936 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/49324914744)) |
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

## ORB-Scan – 2026-12-14 10:10 ET

Quelle: Treffer des Morgen-Scans · 426 nutzbare Charts · **134 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | AAL | 13,03 $ | 12,84 $ – 13,02 $ | +0,12 % |
| 9:50 AM | AFRM | 68,25 $ | 66,26 $ – 68,22 $ | +0,04 % |
| 9:50 AM | AGNC | 8,19 $ | 8,05 $ – 8,16 $ | +0,36 % |
| 9:50 AM | ALGM | 30,33 $ | 29,60 $ – 30,17 $ | +0,51 % |
| 9:50 AM | ARLO | 14,30 $ | 14,01 $ – 14,27 $ | +0,21 % |
| 9:50 AM | AVAH | 12,62 $ | 12,28 $ – 12,61 $ | +0,08 % |
| 9:50 AM | BBIO | 91,24 $ | 89,18 $ – 90,97 $ | +0,30 % |
| 9:50 AM | BEP | 34,35 $ | 33,50 $ – 34,31 $ | +0,11 % |
| 9:50 AM | BEPC | 34,43 $ | 33,77 $ – 34,36 $ | +0,20 % |
| 9:50 AM | BRVE | 28,33 $ | 26,51 $ – 28,10 $ | +0,80 % |
| 9:50 AM | BSX | 44,81 $ | 44,21 $ – 44,73 $ | +0,17 % |
| 9:50 AM | BXSL | 22,21 $ | 21,86 $ – 22,09 $ | +0,52 % |
| 9:50 AM | C | 108,61 $ | 107,49 $ – 108,25 $ | +0,33 % |
| 9:50 AM | CDE | 12,56 $ | 12,40 $ – 12,55 $ | +0,06 % |
| 9:50 AM | CF | 108,25 $ | 106,22 $ – 108,14 $ | +0,10 % |
| 9:50 AM | CFG | 55,63 $ | 55,06 $ – 55,49 $ | +0,25 % |
| 9:50 AM | CHRD | 117,34 $ | 114,73 $ – 116,71 $ | +0,54 % |
| 9:50 AM | CHYM | 34,58 $ | 33,98 $ – 34,45 $ | +0,39 % |
| 9:50 AM | COF | 173,08 $ | 170,01 $ – 172,18 $ | +0,53 % |
| 9:50 AM | CRBG | 30,98 $ | 30,54 $ – 30,96 $ | +0,06 % |
| 9:50 AM | CRC | 40,64 $ | 39,84 $ – 40,51 $ | +0,32 % |
| 9:50 AM | CRGY | 9,47 $ | 9,27 $ – 9,44 $ | +0,26 % |
| 9:50 AM | CRNC | 8,71 $ | 8,40 $ – 8,59 $ | +1,40 % |
| 9:50 AM | CVBF | 19,95 $ | 19,71 $ – 19,92 $ | +0,15 % |
| 9:50 AM | DASH | 176,85 $ | 172,66 $ – 176,52 $ | +0,18 % |
| 9:50 AM | DOW | 25,96 $ | 25,55 $ – 25,93 $ | +0,11 % |
| 9:50 AM | DXC | 14,72 $ | 14,47 $ – 14,71 $ | +0,06 % |
| 9:50 AM | EBC | 19,54 $ | 19,36 $ – 19,51 $ | +0,15 % |
| 9:50 AM | EDHL | 8,23 $ | 8,20 $ – 8,22 $ | +0,09 % |
| 9:50 AM | EQH | 47,83 $ | 46,87 $ – 47,76 $ | +0,15 % |

… und 104 weitere in [orb.json](orb.json).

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

## Labor live – Mo 14.12.2026, Stand 16:00 Uhr ET

425 Aktien beobachtet · 2.936 Spielgeld-Trades aller Varianten · 0 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | 2,59 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 2R | 1 | 0 | 2,59 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 0 | -0,62 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 28 | 0 | -35,94 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 28 | 0 | -22,33 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bei Volumen über 2× normal | 12 | 0 | -2,50 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 18 | 0 | 8,20 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 7 | 0 | -2,11 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| MTDR | Erholung: Lücke nach unten ≥ 3 % | 10:40 43,62 $ | 42,89 $ | 45,08 $ | Stopp 13:55 Uhr | -1,72 € |
| MGY | Erholung: Lücke nach unten ≥ 3 % | 10:50 21,47 $ | 21,15 $ | 22,10 $ | Stopp 14:05 Uhr | -1,52 € |
| CDE | Erholung: Lücke nach unten ≥ 3 % | 11:00 12,72 $ | 12,40 $ | 13,36 $ | Schluss 15:55 Uhr | -2,46 € |
| HMY | Ausbruch 30 Min | 11:05 14,23 $ | 13,82 $ | 15,04 $ | Schluss 15:55 Uhr | -0,98 € |
| TTD | Erholung: Lücke nach unten ≥ 3 % | 11:10 14,93 $ | 14,68 $ | 15,42 $ | Stopp 12:20 Uhr | -1,71 € |
| BHP | Erholung: Lücke nach unten ≥ 3 % | 11:15 71,92 $ | 71,64 $ | 72,47 $ | Stopp 11:25 Uhr | -0,43 € |
| BMY | Erholung: Lücke nach unten ≥ 3 % | 11:15 54,90 $ | 53,40 $ | 57,89 $ | Schluss 15:55 Uhr | -0,39 € |
| CORT | Opening-Range-Ausbruch 30 Min | 11:15 74,45 $ | 72,78 $ | 77,80 $ | Schluss 15:55 Uhr | 1,67 € |
| CORT | Ausbruch 30 Min | 11:15 74,45 $ | 72,78 $ | 77,80 $ | Schluss 15:55 Uhr | 1,67 € |
| EVRG | Opening-Range-Ausbruch 30 Min | 11:15 81,91 $ | 81,14 $ | 83,45 $ | Schluss 15:55 Uhr | -0,65 € |
| EVRG | Ausbruch 30 Min | 11:15 81,91 $ | 81,14 $ | 83,45 $ | Schluss 15:55 Uhr | -0,65 € |
| EVRG | Ausbruch 30 Min | 11:15 81,91 $ | 81,14 $ | 83,07 $ | Schluss 15:55 Uhr | -0,65 € |
| LDOS | Ausbruch 30 Min | 11:20 141,93 $ | 140,16 $ | 145,46 $ | Stopp 15:55 Uhr | -1,29 € |
| LLY | Ausbruch 30 Min | 11:20 1.377,88 $ | 1.356,54 $ | 1.420,56 $ | Schluss 15:55 Uhr | -0,96 € |
| PPL | Erholung: Lücke nach unten ≥ 3 % | 11:25 32,83 $ | 32,66 $ | 33,17 $ | Stopp 12:30 Uhr | -0,57 € |
| VRDN | Opening-Range-Ausbruch 30 Min | 11:25 39,35 $ | 38,45 $ | 41,15 $ | Schluss 15:55 Uhr | 1,86 € |
| VRDN | Ausbruch 30 Min | 11:25 39,35 $ | 38,45 $ | 41,15 $ | Schluss 15:55 Uhr | 1,86 € |
| HMY | Erholung: Lücke nach unten ≥ 3 % | 12:05 14,14 $ | 13,82 $ | 14,77 $ | Schluss 15:55 Uhr | -0,35 € |
| CF | Erholung: Lücke nach unten ≥ 3 % | 12:10 108,74 $ | 106,22 $ | 113,79 $ | Schluss 15:55 Uhr | -0,41 € |
| NI | Erholung: Lücke nach unten ≥ 3 % | 12:25 42,23 $ | 41,87 $ | 42,95 $ | Schluss 15:55 Uhr | 0,12 € |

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
