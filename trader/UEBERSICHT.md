# Trader-Übersicht

Stand: Do 31.12. 07:32 Uhr ET (13:32 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: vor der Eröffnung (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Do 31.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 164 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52903000997)) |
| ORB-Scan | Mi 30.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 57 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52713855850)) |
| Labor live | Mi 30.12. 16:00 Uhr ET (22:00 Uhr MEZ) | OK – Tagesbilanz: 1.873 Trades ([Lauf](https://github.com/neidelbert/claude/actions/runs/52761931274)) |
| Labor | Mi 30.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 2 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/52761931274)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mi 30.12.2026

5.893 Aktien in der Liste · 5.893 Charts geladen · 1.187 liquide (ab 5 $ und 1.000.000 Aktien) · 1.184 gescannt · **164 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 61 | PLTR, PANW, CSCO, CRWD, NET, MRNA, BRK.B, OKTA |
| `bull_flag` | 60 | SPCX, META, AVGO, AMD, PLTR, CSCO, MRVL, STX |
| `reclaim_ma20` | 16 | NOW, NTRA, AAL, ALNY, INSM, LUV, ESTC, TOST |
| `oversold` | 30 | CRM, LEN, WSM, FIG, HIMS, BBWI, RH, BSY |
| `oversold_bounce` | 0 | – |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 151,00 $ | 56,1 | `bull_flag` |
| META | 705,19 $ | 56,9 | `bull_flag` |
| AVGO | 393,69 $ | 62,5 | `bull_flag` |
| AMD | 473,05 $ | 50,1 | `bull_flag` |
| PLTR | 212,92 $ | 70,7 | `breakout_20d`, `bull_flag` |
| PANW | 522,92 $ | 75,9 | `breakout_20d` |
| CSCO | 137,38 $ | 78,0 | `breakout_20d`, `bull_flag` |
| CRWD | 272,10 $ | 63,9 | `breakout_20d` |
| MRVL | 157,96 $ | 47,7 | `bull_flag` |
| NET | 417,01 $ | 67,3 | `breakout_20d` |
| MRNA | 259,88 $ | 59,4 | `breakout_20d` |
| STX | 606,58 $ | 55,1 | `bull_flag` |
| BRK.B | 591,36 $ | 66,8 | `breakout_20d` |
| OKTA | 254,05 $ | 69,8 | `breakout_20d` |
| LITE | 620,41 $ | 49,4 | `bull_flag` |
| WDC | 352,82 $ | 54,7 | `bull_flag` |
| S | 39,41 $ | 82,3 | `breakout_20d` |
| APP | 495,14 $ | 69,0 | `bull_flag` |
| RBRK | 164,62 $ | 74,7 | `breakout_20d` |
| FTNT | 214,82 $ | 77,7 | `breakout_20d` |

Alle 164 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-30 10:10 ET

Quelle: Treffer des Morgen-Scans · 199 nutzbare Charts · **57 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | ADEA | 17,65 $ | 17,56 $ – 17,64 $ | +0,06 % |
| 9:50 AM | AKAM | 129,29 $ | 125,68 $ – 128,87 $ | +0,32 % |
| 9:50 AM | ALOY | 5,26 $ | 4,94 $ – 5,22 $ | +0,86 % |
| 9:50 AM | ARQQ | 22,65 $ | 19,55 $ – 21,42 $ | +5,72 % |
| 9:50 AM | BB | 14,16 $ | 13,53 $ – 14,08 $ | +0,60 % |
| 9:50 AM | CLS | 235,25 $ | 229,00 $ – 234,37 $ | +0,38 % |
| 9:50 AM | DDOG | 204,20 $ | 197,06 $ – 201,27 $ | +1,46 % |
| 9:50 AM | DPC | 35,83 $ | 35,12 $ – 35,69 $ | +0,41 % |
| 9:50 AM | DRS | 38,12 $ | 37,60 $ – 37,89 $ | +0,61 % |
| 9:50 AM | DT | 55,24 $ | 53,99 $ – 54,93 $ | +0,57 % |
| 9:50 AM | DXC | 14,76 $ | 14,64 $ – 14,73 $ | +0,20 % |
| 9:50 AM | GEN | 35,02 $ | 33,76 $ – 34,63 $ | +1,13 % |
| 9:50 AM | HPE | 50,08 $ | 49,19 $ – 49,95 $ | +0,27 % |
| 9:50 AM | IMMR | 9,29 $ | 9,19 $ – 9,28 $ | +0,06 % |
| 9:50 AM | IONQ | 33,13 $ | 31,45 $ – 33,06 $ | +0,21 % |
| 9:50 AM | KODK | 11,59 $ | 10,85 $ – 11,38 $ | +1,85 % |
| 9:50 AM | KRMN | 37,55 $ | 36,43 $ – 37,20 $ | +0,94 % |
| 9:50 AM | ORCL | 116,81 $ | 114,93 $ – 116,40 $ | +0,35 % |
| 9:50 AM | PLTR | 214,68 $ | 209,43 $ – 214,09 $ | +0,28 % |
| 9:50 AM | S | 39,69 $ | 37,50 $ – 39,64 $ | +0,13 % |
| 9:50 AM | SNOW | 316,33 $ | 307,42 $ – 316,22 $ | +0,03 % |
| 9:50 AM | STX | 612,32 $ | 601,79 $ – 609,51 $ | +0,46 % |
| 9:50 AM | WDC | 355,90 $ | 348,81 $ – 354,90 $ | +0,28 % |
| 9:50 AM | WOLF | 26,57 $ | 26,06 $ – 26,49 $ | +0,30 % |
| 9:50 AM | ZIP | 7,99 $ | 7,70 $ – 7,95 $ | +0,57 % |
| 9:55 AM | ALM | 9,65 $ | 9,33 $ – 9,64 $ | +0,10 % |
| 9:55 AM | ANET | 236,65 $ | 232,02 $ – 236,57 $ | +0,03 % |
| 9:55 AM | BEP | 36,91 $ | 36,50 $ – 36,90 $ | +0,03 % |
| 9:55 AM | CRM | 158,49 $ | 156,11 $ – 157,84 $ | +0,41 % |
| 9:55 AM | DHT | 25,93 $ | 25,30 $ – 25,87 $ | +0,22 % |

… und 27 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AMD -0,82 % · AVGO -1,08 % · **CRWD +3,41 %** · CSCO +1,80 % · META -2,34 % · MRVL -1,04 % · **NET +4,90 %** · **PANW +3,00 %** · PLTR +2,11 % · SPCX -2,27 %

- 31.12. 07:18 Uhr ET · **AMD** · [Analyst data reveals Wall Street’s top consensus chip stock buys for 2027](https://finance.yahoo.com/markets/stocks/articles/analyst-data-reveals-wall-street-121839344.html?.tsrc=rss)
- 31.12. 07:17 Uhr ET · **AVGO** · [Prediction: Broadcom Will Become a $2 Trillion Company Again on This Date](https://247wallst.com/investing/2026/12/31/prediction-broadcom-will-become-a-2-trillion-company-again-on-this-date/?.tsrc=rss)
- 31.12. 07:15 Uhr ET · **SPCX** · [$10,000 Invested in Rocket Lab Stock the Day SpaceX Went Public Is Worth This Much Today](https://www.fool.com/investing/2026/12/31/10000-invested-in-rocket-lab-stock-the-day-spacex-went-public-is-worth-this-much-today/?.tsrc=rss)
- 31.12. 07:09 Uhr ET · **CRWD** · [3 Funds With Software Exposure After Wyoming's Cyberattack Emergency](https://finance.yahoo.com/markets/stocks/articles/3-funds-software-exposure-wyomings-120945848.html?.tsrc=rss) · risk
- 31.12. 07:07 Uhr ET · **AVGO** · [Qualcomm Fell 13% in 3 Months: Two Wall Street Analysts Expect Roughly 80% Gains From Here](https://247wallst.com/investing/2026/12/31/qualcomm-fell-13-in-3-months-two-wall-street-analysts-expect-roughly-80-gains-from-here/?.tsrc=rss)
- 31.12. 07:05 Uhr ET · **CSCO** · [Is Cisco Stock Priced Right Against Its Peers?](https://www.trefis.com/stock/csco/articles/640657/is-cisco-stock-priced-right-against-its-peers/2026-12-31?.tsrc=rss) · earnings
- 31.12. 07:00 Uhr ET · **AVGO** · [Should You Buy Qualcomm Stock For Its Cash Yield?](https://www.trefis.com/stock/qcom/articles/640647/should-you-buy-qualcomm-stock-for-its-cash-yield/2026-12-31?.tsrc=rss)
- 31.12. 06:56 Uhr ET · **CSCO** · [Michael Burry Says the AI Bubble “Has Been Busted.” Gavin Baker Says Nvidia Is Cheap on Any Metric. Who’s Right?](https://www.tikr.com/blog/michael-burry-vs-gavin-baker-nvidia-stock?ref=yahoofinance&tlnk=yf-261231-h27v5jh6&.tsrc=rss)
- 31.12. 06:55 Uhr ET · **META** · [You Didn't Miss Clear Signs Before AppLovin's Run](https://www.trefis.com/stock/app/articles/640622/you-didn-t-miss-clear-signs-before-applovin-s-run/2026-12-31?.tsrc=rss) · earnings
- 31.12. 06:23 Uhr ET · **CSCO** · [Nvidia Stock Fell 27%. Is It Time To Sell?](https://www.trefis.com/stock/nvda/articles/638645/nvidia-stock-fell-24-while-sales-doubled-which-one-says-sell/2026-12-31?.tsrc=rss)
- 31.12. 06:13 Uhr ET · **PLTR** · [Dan Ives Sees 17% Upside for Palantir Stock Heading Into 2027](https://finance.yahoo.com/markets/stocks/articles/dan-ives-sees-17-upside-111352313.html?.tsrc=rss)
- 31.12. 06:11 Uhr ET · **META** · [Big Tech’s Capex Consensus Climbed $800 Billion This Year to “About $1.9 Trillion,” per Goldman. So Who Collects the Most?](https://www.tikr.com/blog/big-tech-capex-nvidia-biggest-winner?ref=yahoofinance&tlnk=yf-261231-p2mxg7jh&.tsrc=rss)
- 31.12. 06:09 Uhr ET · **SPCX** · [Elon Musk Fires Back at Anthropic Report With Stunning 130 Trillion Claim](https://finance.yahoo.com/technology/ai/articles/elon-musk-fires-back-anthropic-110947741.html?.tsrc=rss)
- 31.12. 06:07 Uhr ET · **CRWD** · [Is Zscaler (ZS) Reasonably Priced Or Getting Stretched On Cash Flow?](https://finance.yahoo.com/markets/stocks/articles/zscaler-zs-reasonably-priced-getting-110708816.html?.tsrc=rss) · deal
- 31.12. 06:06 Uhr ET · **AMD** · [AMD Stock Has a $17 Billion AI Opportunity, but Export Controls Just Hit the Brakes](https://finance.yahoo.com/technology/ai/articles/amd-stock-17-billion-ai-110634538.html?.tsrc=rss)
- 31.12. 06:04 Uhr ET · **META** · [Google, Meta and TikTok Lose Major Legal Fight in California](https://finance.yahoo.com/media-advertising/articles/google-meta-tiktok-lose-major-110418841.html?.tsrc=rss) · legal
- 31.12. 06:03 Uhr ET · **MRVL** · [Marvell Is Down 52% From Its June High. What Will It Take to Get Back to $320?](https://www.tikr.com/blog/marvell-is-down-52-from-its-june-high-what-will-it-take-to-get-back-to-320?ref=yahoofinance&tlnk=yf-261231-3c4xmcg4&.tsrc=rss) · deal
- 31.12. 06:00 Uhr ET · **META** · [6 predictions for 2027: Volatility, Fed woes, OpenAI booming, and more](https://finance.yahoo.com/technology/article/6-predictions-for-2027-volatility-fed-woes-openai-booming-and-more-110000659.html?.tsrc=rss) · macro
- 31.12. 06:00 Uhr ET · **META** · [The AI boom brought billions in investment. Tech layoffs still surged in 2026](https://finance.yahoo.com/technology/ai/articles/ai-boom-brought-billions-investment-110000451.html?.tsrc=rss)
- 31.12. 05:45 Uhr ET · **SPCX** · [Elon Musk Pushes Back on Report of Nvidia Giving SpaceX Special Treatment: ‘We’re Paying the Same Price as Everyone Else’](https://finance.yahoo.com/technology/ai/articles/elon-musk-pushes-back-report-104505755.html?.tsrc=rss)
- 31.12. 05:43 Uhr ET · **PANW** · [‘The Oxygen Though Is Getting Thin,’ Michael Burry Wrote After Shorting Palo Alto Networks. The Stock Just Closed at a Record, Up 32% Since He Said He’d Short It](https://247wallst.com/investing/2026/12/31/the-oxygen-though-is-getting-thin-michael-burry-wrote-after-shorting-palo-alto-networks-the-stock-just-closed-at-a-record-up-32-since-he-said-hed-short-it/?.tsrc=rss)
- 31.12. 05:22 Uhr ET · **AMD** · [Wall Street Sees Up to 74% Upside in 3 AI Stocks for 2027](https://www.fool.com/investing/2026/12/31/wall-street-sees-up-to-74-upside-in-3-ai-stocks-for-2027/?.tsrc=rss)
- 31.12. 05:07 Uhr ET · **CRWD** · [Cybersecurity stocks extend rally as Google, Anthropic incidents spark alarm](https://finance.yahoo.com/technology/ai/articles/cybersecurity-stocks-extend-rally-google-100739543.html?.tsrc=rss)
- 31.12. 05:05 Uhr ET · **PLTR** · [Palantir vs. Snowflake: Which Is the Better AI Software Stock to Own for 2027?](https://www.fool.com/investing/2026/12/31/palantir-vs-snowflake-which-is-the-better-ai-software-stock-to-own-for-2027/?.tsrc=rss)
- 31.12. 04:17 Uhr ET · **META** · [New Chip Curbs And Gemini AI Hack Keep Tech Investors On Alert As 2026 Closes](https://stocktwits.com/news-articles/markets/equity/new-chip-curbs-and-gemini-ai-hack-keep-tech-investors-on-alert-as-2026-closes/cN3bRhLRaXv?.tsrc=rss) · risk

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

## Labor live – Mi 30.12.2026, Stand 16:00 Uhr ET

360 Aktien beobachtet · 1.873 Spielgeld-Trades aller Varianten · 0 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 3 | 0 | 4,85 € |
| News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 6 | 0 | 5,99 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 3 | 0 | 6,83 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 11 | 0 | -8,06 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 18 | 0 | 12,37 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 70 | 0 | -84,56 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 2R | 0 | 0 | 0,00 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 11 | 0 | -6,32 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 0 | -2,81 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| CMBT | Opening-Range-Ausbruch 30 Min | 10:45 22,07 $ | 21,66 $ | 22,89 $ | Schluss 15:55 Uhr | -1,21 € |
| GRNT | Opening-Range-Ausbruch 30 Min | 10:45 5,15 $ | 5,09 $ | 5,26 $ | Schluss 15:55 Uhr | -0,29 € |
| ARQQ | Opening-Range-Ausbruch 30 Min | 10:50 23,17 $ | 19,55 $ | 30,41 $ | Schluss 15:55 Uhr | -1,82 € |
| BRBR | Opening-Range-Ausbruch 30 Min | 10:50 18,13 $ | 17,73 $ | 18,93 $ | Schluss 15:55 Uhr | -1,53 € |
| EXTR | Stocks in Play (Studie): Top 20 nach Startvolumen | 10:50 35,68 $ | 35,34 $ | 36,34 $ | Stopp 10:55 Uhr | -0,98 € |
| TALO | Erholung: Lücke nach unten ≥ 3 % | 10:50 14,10 $ | 13,91 $ | 14,49 $ | Stopp 11:35 Uhr | -1,41 € |
| WDAY | Opening-Range-Ausbruch 30 Min | 10:50 170,52 $ | 167,22 $ | 177,11 $ | Schluss 15:55 Uhr | -1,14 € |
| WOLF | Erholung: Lücke nach unten ≥ 3 % | 10:50 27,07 $ | 26,06 $ | 29,10 $ | Schluss 15:55 Uhr | 1,08 € |
| IOT | Opening-Range-Ausbruch 30 Min | 10:55 44,78 $ | 43,63 $ | 47,09 $ | Schluss 15:55 Uhr | -0,80 € |
| EYE | Erholung: Lücke nach unten ≥ 3 % | 11:10 18,18 $ | 17,89 $ | 18,76 $ | Schluss 15:55 Uhr | -0,32 € |
| SHOE | Opening-Range-Ausbruch 30 Min | 11:20 12,66 $ | 12,40 $ | 13,18 $ | Stopp 15:20 Uhr | -2,11 € |
| TDOC | Erholung: Lücke nach unten ≥ 3 % | 11:20 8,06 $ | 7,92 $ | 8,35 $ | Stopp 13:05 Uhr | -1,84 € |
| ALOY | Erholung: Lücke nach unten ≥ 3 % | 11:25 5,14 $ | 4,94 $ | 5,55 $ | Schluss 15:55 Uhr | -0,78 € |
| FRO | Opening-Range-Ausbruch 30 Min | 11:25 55,06 $ | 54,03 $ | 57,11 $ | Stopp 14:35 Uhr | -1,92 € |
| IONQ | Opening-Range-Ausbruch 30 Min | 11:30 33,67 $ | 31,45 $ | 38,10 $ | Schluss 15:55 Uhr | 1,29 € |
| IONQ | Ausbruch 30 Min | 11:30 33,67 $ | 31,45 $ | 36,99 $ | Schluss 15:55 Uhr | 1,29 € |
| MUR | Opening-Range-Ausbruch 30 Min | 11:30 30,42 $ | 30,04 $ | 31,19 $ | Stopp 15:10 Uhr | -1,31 € |
| GRPN | Opening-Range-Ausbruch 30 Min | 11:45 14,03 $ | 13,82 $ | 14,44 $ | Schluss 15:55 Uhr | -0,17 € |
| ARQQ | Erholung: Lücke nach unten ≥ 3 % | 11:55 22,69 $ | 19,55 $ | 28,97 $ | Schluss 15:55 Uhr | 0,26 € |
| EXTR | Opening-Range-Ausbruch 30 Min | 11:55 35,82 $ | 34,80 $ | 37,85 $ | Schluss 15:55 Uhr | -0,90 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.791 Aktien · 107 Handelstage · Lerntage Do 30.07.2026 bis Fr 06.11.2026 · **Prüftage Mo 09.11.2026 bis Mi 30.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 135 | 51 % | +0,25 % | 34,08 € | -235,92 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 205 | 50 % | +0,17 % | 35,66 € | -374,34 € | möglich | **ja** |
| 3 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.463 | 50 % | +0,41 % | 597,54 € | -2.328,46 € | unwahrscheinlich | nein |
| 4 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.631 | 50 % | +0,40 % | 658,69 € | -2.603,31 € | unwahrscheinlich | nein |
| 5 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.631 | 57 % | +0,33 % | 544,41 € | -2.717,59 € | unwahrscheinlich | nein |
| 6 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.631 | 46 % | +0,24 % | 389,07 € | -2.872,93 € | unwahrscheinlich | nein |
| 7 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 4× normal | 101 | 46 % | +0,13 % | 13,45 € | -188,55 € | möglich | nein |
| 8 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 1R | 1.631 | 55 % | +0,11 % | 182,93 € | -3.079,07 € | unwahrscheinlich | nein |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bei Volumen über 2× normal | 245 | 45 % | +0,05 % | 13,25 € | -476,75 € | möglich | nein |
| 10 | Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 523 | 40 % | -0,01 % | -4,83 € | -1.050,83 € | möglich | nein |
| 11 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 135 | 50 % | -0,01 % | -1,73 € | -271,73 € | möglich | nein |
| 12 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 380 | 47 % | -0,02 % | -7,54 € | -767,54 € | möglich | nein |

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
