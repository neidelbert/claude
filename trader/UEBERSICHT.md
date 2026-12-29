# Trader-Übersicht

Stand: Di 29.12. 10:31 Uhr ET (16:31 Uhr MEZ) · wird bei jedem Lauf neu gebaut.

NYSE heute: offen (Handelszeit 09:30 bis 16:00 Uhr ET).

## Systemstatus

| Teil | Letzter Lauf | Ergebnis |
|---|---|---|
| Morgen-Scan | Di 29.12. 07:30 Uhr ET (13:30 Uhr MEZ) | OK – 186 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52443549191)) |
| ORB-Scan | Di 29.12. 10:10 Uhr ET (16:10 Uhr MEZ) | OK – 45 Treffer ([Lauf](https://github.com/neidelbert/claude/actions/runs/52474820990)) |
| Labor live | Di 29.12. 10:30 Uhr ET (16:30 Uhr MEZ) | OK – 1.195 Trades, 939 offen ([Lauf](https://github.com/neidelbert/claude/actions/runs/52474820990)) |
| Labor | Mo 28.12. 16:20 Uhr ET (22:20 Uhr MEZ) | OK – 8 von 80 bestanden ([Lauf](https://github.com/neidelbert/claude/actions/runs/52287419676)) |
| Preisalarme | noch nie | – |
| Ticker-Analyse | Do 22.10. 18:34 Uhr ET (00:34 Uhr MESZ) | OK – AAPL: abgelaufen ([Lauf](https://github.com/neidelbert/claude/actions/runs/39865972957)) |
| Test-Push | Do 22.10. 19:24 Uhr ET (01:24 Uhr MESZ) | OK – Push gesendet ([Lauf](https://github.com/neidelbert/claude/actions/runs/39871573010)) |

Zeitplan (Mo–Fr, an Handelstagen): Morgen-Scan ab ca. 8:00 Uhr ET, ORB-Scan ab ca. 10:15 Uhr ET, Labor live und Preisalarme alle 10 Minuten während der Handelszeit, Tagesbilanz nach Schluss, Labor-Rangliste nach Börsenschluss (ab ca. 16:20 Uhr ET).

## Morgen-Scan – Schlusskurse vom Mo 28.12.2026

5.893 Aktien in der Liste · 5.893 Charts geladen · 1.124 liquide (ab 5 $ und 1.000.000 Aktien) · 1.122 gescannt · **186 passen zu einer Regel**

| Regel | Anzahl | Meistgehandelt |
|---|---|---|
| `breakout_20d` | 85 | AVGO, CRWV, BRK.B, MP, ANET, ABBV, SNOW, VZ |
| `bull_flag` | 41 | SPCX, META, AVGO, CSCO, PLTR, ORCL, STX, WDC |
| `reclaim_ma20` | 49 | INTC, UNH, USAR, KO, GILD, INSM, UNP, NVO |
| `oversold` | 18 | CRM, FIVE, LEN, WSM, RH, BBWI, DLB, MC |
| `oversold_bounce` | 6 | LEN, FIG, BBWI, MUC, PWP, HOPE |

**Die 20 meistgehandelten Treffer** (Kurs × Umsatz):

| Ticker | Kurs | RSI | Regeln |
|---|---|---|---|
| SPCX | 154,47 $ | 61,3 | `bull_flag` |
| META | 729,11 $ | 65,5 | `bull_flag` |
| AVGO | 404,12 $ | 67,7 | `breakout_20d`, `bull_flag` |
| INTC | 58,44 $ | 48,3 | `reclaim_ma20` |
| CSCO | 132,20 $ | 74,2 | `bull_flag` |
| PLTR | 206,82 $ | 67,3 | `bull_flag` |
| CRWV | 57,79 $ | 58,9 | `breakout_20d` |
| BRK.B | 589,19 $ | 65,3 | `breakout_20d` |
| ORCL | 117,71 $ | 55,3 | `bull_flag` |
| STX | 606,51 $ | 55,3 | `bull_flag` |
| WDC | 358,47 $ | 56,6 | `bull_flag` |
| MP | 42,09 $ | 61,7 | `breakout_20d` |
| ANET | 234,69 $ | 69,5 | `breakout_20d`, `bull_flag` |
| SHOP | 175,07 $ | 64,5 | `bull_flag` |
| UNH | 355,21 $ | 49,8 | `reclaim_ma20` |
| APP | 499,06 $ | 71,0 | `bull_flag` |
| CRM | 156,03 $ | 26,7 | `oversold` |
| ABBV | 293,21 $ | 57,9 | `breakout_20d` |
| USAR | 6,89 $ | 53,1 | `reclaim_ma20` |
| KO | 94,86 $ | 52,4 | `reclaim_ma20` |

Alle 186 Treffer: [watchlist.json](watchlist.json)

## ORB-Scan – 2026-12-29 10:10 ET

Quelle: Treffer des Morgen-Scans · 172 nutzbare Charts · **45 über der Eröffnungsspanne**

| Bar-Schluss | Ticker | Kurs | Spanne | über dem Hoch |
|---|---|---|---|---|
| 9:50 AM | BIP | 51,72 $ | 50,94 $ – 51,50 $ | +0,43 % |
| 9:50 AM | CEG | 277,86 $ | 271,66 $ – 277,20 $ | +0,24 % |
| 9:50 AM | DHT | 25,06 $ | 24,47 $ – 24,92 $ | +0,56 % |
| 9:50 AM | EMBJ | 20,19 $ | 20,07 $ – 20,16 $ | +0,15 % |
| 9:50 AM | FRO | 53,28 $ | 52,29 $ – 53,09 $ | +0,36 % |
| 9:50 AM | HONA | 174,44 $ | 173,03 $ – 174,23 $ | +0,12 % |
| 9:50 AM | MCD | 288,46 $ | 286,90 $ – 288,33 $ | +0,05 % |
| 9:50 AM | MMM | 189,69 $ | 188,81 $ – 189,61 $ | +0,04 % |
| 9:50 AM | NAT | 7,97 $ | 7,83 $ – 7,96 $ | +0,13 % |
| 9:50 AM | NFE | 6,33 $ | 5,50 $ – 6,09 $ | +3,94 % |
| 9:50 AM | OLLI | 102,28 $ | 101,01 $ – 102,26 $ | +0,01 % |
| 9:50 AM | OTF | 8,76 $ | 8,69 $ – 8,74 $ | +0,26 % |
| 9:50 AM | PPC | 30,71 $ | 30,18 $ – 30,69 $ | +0,05 % |
| 9:50 AM | S | 35,49 $ | 34,82 $ – 35,47 $ | +0,06 % |
| 9:50 AM | SHOP | 176,47 $ | 173,12 $ – 176,40 $ | +0,04 % |
| 9:50 AM | TLS | 12,38 $ | 12,15 $ – 12,32 $ | +0,45 % |
| 9:50 AM | TRMD | 40,20 $ | 39,64 $ – 40,03 $ | +0,42 % |
| 9:50 AM | TSN | 64,07 $ | 63,76 $ – 63,99 $ | +0,13 % |
| 9:55 AM | ALOY | 6,01 $ | 5,10 $ – 5,95 $ | +1,01 % |
| 9:55 AM | AMT | 202,85 $ | 201,59 $ – 202,84 $ | +0,00 % |
| 9:55 AM | CHTR | 186,38 $ | 183,61 $ – 186,19 $ | +0,10 % |
| 9:55 AM | CSCO | 133,89 $ | 131,81 $ – 133,85 $ | +0,03 % |
| 9:55 AM | LADR | 9,47 $ | 9,39 $ – 9,46 $ | +0,07 % |
| 9:55 AM | NEXT | 6,97 $ | 6,85 $ – 6,96 $ | +0,13 % |
| 9:55 AM | ORLY | 90,77 $ | 90,34 $ – 90,73 $ | +0,04 % |
| 9:55 AM | PSX | 257,29 $ | 254,61 $ – 256,89 $ | +0,15 % |
| 9:55 AM | RUN | 8,56 $ | 8,27 $ – 8,55 $ | +0,18 % |
| 9:55 AM | SVC | 5,30 $ | 5,21 $ – 5,30 $ | +0,09 % |
| 9:55 AM | USAR | 7,78 $ | 7,03 $ – 7,63 $ | +1,90 % |
| 10:00 AM | CLF | 13,81 $ | 13,60 $ – 13,80 $ | +0,09 % |

… und 15 weitere in [orb.json](orb.json).

Ein späterer Treffer liegt näher am aktuellen Kurs.

## News zu den ersten 10 Treffern (letzte 24 Stunden, nur neue)

Bewegung seit gestern: AVGO +1,44 % · BRK.B +0,23 % · CRWV +1,30 % · CSCO -0,77 % · INTC +2,40 % · META -1,06 % · ORCL -1,94 % · PLTR -0,64 % · SPCX -0,44 % · STX +0,91 %

- 29.12. 07:07 Uhr ET · **ORCL** · [Oracle (ORCL), Why Is The Stock Getting Attention Now?](https://finance.yahoo.com/markets/stocks/articles/oracle-orcl-why-stock-getting-120735145.html?.tsrc=rss)
- 29.12. 07:07 Uhr ET · **META** · [Here’s What Happens to Meta and Amazon’s Earnings When Depreciation Catches Up With AI Capex](https://www.tikr.com/blog/heres-what-happens-to-meta-and-amazons-earnings-when-depreciation-catches-up-with-ai-capex?ref=yahoofinance&tlnk=yf-261229-hxw5ww8q&.tsrc=rss) · earnings
- 29.12. 07:05 Uhr ET · **CSCO** · [America's Trade Gap Hit A Record $163 Billion. Should You Sell Your S&P 500 Fund?](https://www.trefis.com/stock/spy/articles/639481/america-s-trade-gap-hit-a-record-163-billion-should-you-sell-your-s-p-500-fund/2026-12-29?.tsrc=rss)
- 29.12. 07:05 Uhr ET · **SPCX** · [SpaceX Is Worth $2.1 Trillion. Here's What Has to Go Right in 2027 to Justify That.](https://www.fool.com/investing/2026/12/29/spacex-is-worth-usd2-1-trillion-here-s-what-has-to-go-right-in-2027-to-justify-that/?.tsrc=rss)
- 29.12. 07:03 Uhr ET · **AVGO** · [3 long-term tech stocks to buy and hold through AI uncertainty](https://finance.yahoo.com/markets/stocks/articles/3-long-term-tech-stocks-120319385.html?.tsrc=rss)
- 29.12. 07:00 Uhr ET · **AVGO** · [$100,000 In Nasdaq Fund QQQ: $50,000 Of It Copies Your S&P 500 Fund](https://www.trefis.com/stock/qqq/articles/639503/100-000-in-nasdaq-fund-qqq-50-000-of-it-copies-your-s-p-500-fund/2026-12-29?.tsrc=rss)
- 29.12. 07:00 Uhr ET · **META** · [Meta Or Alphabet? Media Fund XLC's Biggest Stock Changed 15 Times Since 2019](https://www.trefis.com/stock/xlc/articles/639512/meta-or-alphabet-media-fund-xlc-s-biggest-stock-changed-15-times-since-2019/2026-12-29?.tsrc=rss)
- 29.12. 06:54 Uhr ET · **META** · [Meta to Appeal Smart Glasses Ruling on a Unit With Under 1% of Revenue](https://finance.yahoo.com/technology/ai/articles/meta-appeal-smart-glasses-ruling-115429941.html?.tsrc=rss)
- 29.12. 06:45 Uhr ET · **ORCL** · [Why Salesforce Stock's Worst May Not Be Over](https://www.trefis.com/stock/crm/articles/639696/why-salesforce-stock-s-worst-may-not-be-over/2026-12-29?.tsrc=rss)
- 29.12. 06:37 Uhr ET · **BRK.B** · [Warren Buffett Drank Pepsi for Nearly 50 Years. Then a Former Neighbor Got Him to Try Cherry Coke. A Few Years After He Switched, He Started Buying Coca-Cola Stock, and It Now Pays Berkshire $848 Million a Year in Dividends](https://247wallst.com/investing/2026/12/29/warren-buffett-drank-pepsi-for-nearly-50-years-then-a-former-neighbor-got-him-to-try-cherry-coke-a-few-years-after-he-switched-he-started-buying-coca-cola-stock-and-it-now-pays-berkshire-848-mill/?.tsrc=rss)
- 29.12. 06:37 Uhr ET · **META** · [“I Don’t Think That AI Is a Bubble,” Says Marissa Mayer. Richard Bernstein Disagrees. Who’s Right?](https://www.tikr.com/blog/i-dont-think-that-ai-is-a-bubble-says-marissa-mayer-richard-bernstein-disagrees-whos-right?ref=yahoofinance&tlnk=yf-261229-m8px9cwq&.tsrc=rss) · people
- 29.12. 06:35 Uhr ET · **STX** · [AI Data Centers Could Push Sandisk Stock Higher](https://www.trefis.com/stock/sndk/articles/639748/ai-data-centers-could-push-sandisk-stock-higher/2026-12-29?.tsrc=rss)
- 29.12. 06:29 Uhr ET · **META** · [Trade Desk Lost About 60%, But Its Cash Grew](https://www.trefis.com/stock/ttd/articles/639730/trade-desk-lost-about-60-but-its-cash-grew/2026-12-29?.tsrc=rss)
- 29.12. 06:00 Uhr ET · **SPCX** · [Hiltzik: Who profits the most from Musk's donation of SpaceX shares to Trump Accounts? Musk and SpaceX, that's who](https://finance.yahoo.com/economy/policy/articles/hiltzik-profits-most-musks-donation-110000788.html?.tsrc=rss)
- 29.12. 05:51 Uhr ET · **AVGO** · [Frore Systems Collaborates with Broadcom to Deliver LiquidJet to Cool Next-Generation 3.5D AI XPUs](https://finance.yahoo.com/technology/ai/articles/frore-systems-collaborates-broadcom-deliver-105100968.html?.tsrc=rss)
- 29.12. 05:50 Uhr ET · **SPCX** · [Alphabet Has “Never Been This Cheap.” Its Cloud and TPU Growth Make That Hard to Justify](https://www.tikr.com/blog/alphabet-has-never-been-this-cheap-its-cloud-and-tpu-growth-make-that-hard-to-justify?ref=yahoofinance&tlnk=yf-261229-x3jg9xvg&.tsrc=rss)
- 29.12. 05:43 Uhr ET · **ORCL** · [Michael Burry Warned Oracle ‘Could Fail’ if OpenAI Did. Sam Altman’s OpenAI Reportedly Just Missed Its Own Targets. Here’s What It Means for a Retiree With 1,000 Shares](https://247wallst.com/investing/2026/12/29/michael-burry-warned-oracle-could-fail-if-openai-did-sam-altmans-openai-reportedly-just-missed-its-own-targets-heres-what-it-means-for-a-retiree-with-1000-shares/?.tsrc=rss)
- 29.12. 05:13 Uhr ET · **AVGO** · [Broadcom CEO Hock Tan Delivers Bad News for Nvidia Stock Investors. Is It Time to Sell?](https://www.fool.com/investing/2026/12/29/broadcom-hock-tan-bad-news-nvidia-stock-time-to-sell/?.tsrc=rss) · people
- 29.12. 04:35 Uhr ET · **BRK.B** · [Greg Abel Plowed $14.4 Billion Into Warren Buffett's Favorite Stock During the First 9 Months of 2026, and He Might be Even More Aggressive in 2027](https://www.fool.com/investing/2026/12/29/greg-abel-plowed-usd14-4-billion-warren-buffett-s-favorite-stock-during-the-first-9-months-2026-even-more-aggressive-2027/?.tsrc=rss)
- 29.12. 04:28 Uhr ET · **AVGO** · [Stock Market News for Dec 29, 2026](https://finance.yahoo.com/markets/stocks/articles/stock-market-news-dec-29-092800861.html?.tsrc=rss)
- 29.12. 04:20 Uhr ET · **CRWV** · [Bull of the Day: Vertiv (VRT)](https://finance.yahoo.com/technology/ai/articles/bull-day-vertiv-vrt-092000502.html?.tsrc=rss)
- 29.12. 04:16 Uhr ET · **STX** · [Sandisk Stock Has Lost About 70% Since June. History Says How Many Years Memory and Storage Stocks Take to Recover.](https://www.fool.com/investing/2026/12/29/sandisk-stock-has-lost-about-70-since-june-history-says-how-many-years-memory-and-storage-stocks-take-to-recover/?.tsrc=rss)
- 29.12. 04:01 Uhr ET · **PLTR** · [Palantir Stock Is Up About Twelvefold in 3 Years. Here's What I Think It Will Be Worth in 3 More.](https://www.fool.com/investing/2026/12/29/palantir-stock-is-up-about-twelvefold-in-3-years-here-s-what-i-think-it-will-be-worth-in-3-more/?.tsrc=rss) · earnings
- 29.12. 03:20 Uhr ET · **AVGO** · [Elon Musk Just Gave Nvidia and SpaceX Investors Great News for 2027](https://www.fool.com/investing/2026/12/29/elon-musk-just-gave-nvidia-and-spacex-investors-great-news-for-2027/?.tsrc=rss)
- 29.12. 03:10 Uhr ET · **INTC** · [A $37 Billion Fund Bought These 3 Stocks Last Quarter](https://www.tikr.com/blog/a-37-billion-fund-bought-these-3-stocks-last-quarter?ref=yahoofinance&tlnk=yf-261229-cwqcvwf3&.tsrc=rss)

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

## Labor live – Di 29.12.2026, Stand 10:30 Uhr ET

323 Aktien beobachtet · 1.195 Spielgeld-Trades aller Varianten · 939 offen

| Top-Variante | Trades | offen | € bei 100 €/Trade |
|---|---|---|---|
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 1 | 1 | 0,51 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 1 | 1 | 0,51 € |
| News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 1 | 1 | 0,51 € |
| Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 6 | 5 | -1,51 € |
| Stocks in Play (Studie): Top 20 nach Startvolumen · Stopp 20 % ATR · Ziel 2R | 5 | 2 | -3,80 € |
| Opening-Range-Ausbruch 30 Min · Stopp Tief der Spanne · Ziel 2R · Volumen ≥ 1,5× | 1 | 1 | 0,08 € |
| Ausbruch 30 Min · Volumen ≥ 1,5× · nur wenn der Gesamtmarkt (SPY) im Plus ist · Ziel 1,5R | 1 | 1 | 0,08 € |
| Ausbruch 30 Min · nur Top 20 nach Volumen · Stopp Tief der Spanne · Ziel 1,5R | 4 | 4 | -0,27 € |
| Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET · nur der erste Kandidat des Tages · Ziel 3R | 1 | 1 | 0,51 € |

| Aktie | Regel | Einstieg | Stopp | Ziel | Stand | Ergebnis |
|---|---|---|---|---|---|---|
| OKTA | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:40 238,10 $ | 235,76 $ | 242,78 $ | Stopp 10:00 Uhr | -1,03 € |
| MP | Beste Signale (locker): News-Sprung ≥ 2 %, Volumen ≥ 2×, Schwankung ≥ 2 %, Einstieg bis 10:30 Uhr ET | 9:45 44,00 $ | 42,50 $ | 48,52 $ | offen, Kurs 44,25 $ | 0,51 € |
| MP | News-Sprung: Lücke ≥ 4 % | 9:45 44,00 $ | 42,50 $ | 46,26 $ | offen, Kurs 44,25 $ | 0,51 € |
| MP | News-Sprung: Lücke ≥ 4 % | 9:45 44,00 $ | 42,50 $ | 47,01 $ | offen, Kurs 44,25 $ | 0,51 € |
| MP | News-Sprung: Lücke ≥ 4 % | 9:45 44,00 $ | 42,50 $ | 48,52 $ | offen, Kurs 44,25 $ | 0,51 € |
| MP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 43,86 $ | 43,29 $ | 45,00 $ | offen, Kurs 44,25 $ | 0,83 € |
| USAR | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:45 7,57 $ | 7,42 $ | 7,88 $ | Stopp 9:50 Uhr | -2,08 € |
| BIP | Stocks in Play (Studie): Top 20 nach Startvolumen | 9:50 51,53 $ | 51,27 $ | 52,05 $ | offen, Kurs 51,50 $ | -0,10 € |
| MP | Opening-Range-Ausbruch 30 Min | 10:05 44,19 $ | 42,50 $ | 47,58 $ | offen, Kurs 44,25 $ | 0,08 € |
| MP | Ausbruch 30 Min | 10:05 44,19 $ | 42,50 $ | 46,73 $ | offen, Kurs 44,25 $ | 0,08 € |
| MP | Ausbruch 30 Min | 10:05 44,19 $ | 42,50 $ | 46,73 $ | offen, Kurs 44,25 $ | 0,08 € |
| SHOO | Erholung: Lücke nach unten ≥ 3 % | 10:05 30,10 $ | 29,93 $ | 30,45 $ | Stopp 10:20 Uhr | -0,65 € |
| DHT | Ausbruch 30 Min | 10:10 25,11 $ | 24,47 $ | 26,08 $ | offen, Kurs 25,05 $ | -0,30 € |
| FRO | Ausbruch 30 Min | 10:10 53,44 $ | 52,29 $ | 55,16 $ | offen, Kurs 53,49 $ | 0,05 € |
| LVS | Erholung: Lücke nach unten ≥ 3 % | 10:10 36,50 $ | 36,29 $ | 36,93 $ | offen, Kurs 36,40 $ | -0,33 € |
| USAR | Erholung: Lücke nach unten ≥ 3 % | 10:20 7,60 $ | 7,03 $ | 8,75 $ | offen, Kurs 7,59 $ | -0,23 € |
| CGEM | Erholung: Lücke nach unten ≥ 3 % | 10:30 7,42 $ | 7,21 $ | 7,84 $ | offen, Kurs 7,42 $ | -0,10 € |
| KHC | Erholung: Lücke nach unten ≥ 3 % | 10:30 24,52 $ | 24,34 $ | 24,87 $ | offen, Kurs 24,50 $ | -0,10 € |
| ORLY | Erholung: Lücke nach unten ≥ 3 % | 10:30 90,81 $ | 90,34 $ | 91,74 $ | offen, Kurs 90,76 $ | -0,10 € |
| TLS | Ausbruch 30 Min | 10:30 12,42 $ | 12,15 $ | 12,83 $ | offen, Kurs 12,41 $ | -0,10 € |

## Labor (Testphase, Spielgeld ohne Limit)

1.763 Aktien · 105 Handelstage · Lerntage Do 30.07.2026 bis Do 05.11.2026 · **Prüftage Fr 06.11.2026 bis Mo 28.12.2026** · 80 Varianten

| # | Variante | Prüftage: Trades | Treffer | Ø je Trade | € bei 100 €/Trade | nach Gebühren | Zufall? | bestanden |
|---|---|---|---|---|---|---|---|---|
| 1 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 1,5R | 139 | 52 % | +0,32 % | 43,83 € | -234,17 € | möglich | **ja** |
| 2 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 3R | 139 | 51 % | +0,27 % | 37,73 € | -240,27 € | möglich | **ja** |
| 3 | News-Sprung: Lücke ≥ 4 % · Volumen ≥ 3× · Ziel 2R | 139 | 51 % | +0,25 % | 34,31 € | -243,69 € | möglich | **ja** |
| 4 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 1,5R | 201 | 50 % | +0,18 % | 37,23 € | -364,77 € | möglich | **ja** |
| 5 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 3R | 201 | 49 % | +0,15 % | 29,59 € | -372,41 € | möglich | **ja** |
| 6 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 3× · Ziel 2R | 201 | 49 % | +0,11 % | 21,54 € | -380,46 € | möglich | **ja** |
| 7 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 3R | 387 | 47 % | +0,03 % | 12,15 € | -761,85 € | möglich | **ja** |
| 8 | News-Sprung: Lücke ≥ 2 % · Volumen ≥ 2× · Ziel 1,5R | 387 | 47 % | +0,01 % | 5,11 € | -768,89 € | möglich | **ja** |
| 9 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R · nur bis 12 Uhr ET und Stopp mindestens 0,5 % entfernt | 1.480 | 50 % | +0,41 % | 614,42 € | -2.345,58 € | unwahrscheinlich | nein |
| 10 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 2R | 1.641 | 50 % | +0,41 % | 664,29 € | -2.617,71 € | unwahrscheinlich | nein |
| 11 | Erholung: Lücke nach unten ≥ 3 % · Stopp Tagestief · Ziel 1R | 1.641 | 57 % | +0,31 % | 515,14 € | -2.766,86 € | unwahrscheinlich | nein |
| 12 | Erholung: Lücke nach unten ≥ 3 % · Stopp 1,5 % darunter · Ziel 2R | 1.641 | 45 % | +0,24 % | 394,25 € | -2.887,75 € | unwahrscheinlich | nein |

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
