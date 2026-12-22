/** Self-check questions for the futures instruments and advanced futures lessons. */
import type { QuizItem } from '../../lib/quiz';

export const futuresMarkets: Record<string, QuizItem[]> = {
  // Instruments
  'equity-index-futures': [
    {
      q: 'Which of the four main U.S. indexes gives more weight to companies with a high share price?',
      a: 'The Dow Jones Industrial Average',
      x: ['The S&P 500', 'The Russell 2000', 'The Nasdaq-100'],
      why: 'The Dow is price-weighted. The other three weight companies by the market value of their shares.',
    },
    {
      q: 'ES is at 6,000 and has a point value of $50. What is a 1% move worth on one contract?',
      a: '$3,000',
      x: ['$300', '$60', '$6,000'],
      why: '1% of 6,000 is 60 points, and 60 × $50 = $3,000. Percentages let you compare contracts with different point values.',
    },
    {
      q: 'You are long and the market is locked at its price limit. Your sell stop is below the limit. What happens?',
      a: 'The stop cannot fill until trading below the limit is allowed again',
      x: ['The stop fills at the limit price', 'The exchange fills the stop at your price', 'The position is closed without a loss'],
      why: 'Nobody can sell below the limit, so the order waits. The next available price may be much lower.',
    },
  ],
  'e-mini-contracts': [
    {
      q: 'You buy 1 ES at 6,000.25 with a stop at 5,995.25. The tick is 0.25 and worth $12.50. How much is at risk before fees and slippage?',
      a: '$250',
      x: ['$62.50', '$125', '$500'],
      why: 'The distance is 5 points, or 20 ticks. 20 × $12.50 = $250.',
    },
    {
      q: 'How many Micro E-mini S&P 500 contracts equal one E-mini?',
      a: '10',
      x: ['5', '50', '100'],
      why: 'ES is $50 a point and MES is $5 a point. A hundred E-nano contracts also equal one E-mini.',
    },
    {
      q: 'The stop your chart needs is too wide for your risk limit with one E-mini. What is the sensible change?',
      a: 'Trade a smaller contract, or skip the trade',
      x: ['Move the stop closer until the dollars fit', 'Trade without a stop', 'Use day-trading margin'],
      why: 'A stop moved closer only to fit the budget sits inside normal price movement and is hit more often.',
    },
  ],
  'micro-contracts': [
    {
      q: 'An account can risk $100. The stop is 12 points away and MES is worth $5 a point. How many MES fit?',
      a: '1',
      x: ['2', '8', 'None'],
      why: 'Each contract risks 12 × $5 = $60. Two would risk $120, which is over the limit, so you round down to one.',
    },
    {
      q: 'Why do fees weigh more on micro contracts?',
      a: 'The fee per contract is more than one tenth of the E-mini fee, for one tenth of the exposure',
      x: ['Micros charge a yearly fee', 'Micros are taxed twice', 'Micro fees are charged on each tick'],
      why: 'Fees are charged per contract. Ten micros usually cost more in total than one E-mini with the same exposure.',
    },
    {
      q: 'A $3,000 account holds one MES at 6,000, worth $30,000. What is its leverage?',
      a: '10 times the account',
      x: ['No leverage, because it is a micro', '2 times the account', '100 times the account'],
      why: '$30,000 ÷ $3,000 = 10. A small contract can still be a large position for a small account.',
    },
  ],
  'nasdaq-100-futures': [
    {
      q: 'Which companies are left out of the Nasdaq-100?',
      a: 'Financial companies such as banks',
      x: ['Companies based outside the United States', 'Technology companies', 'Companies worth more than $1 trillion'],
      why: 'The index holds 100 large non-financial companies listed on Nasdaq, from any country.',
    },
    {
      q: 'One company is 14% of the index and its shares fall 5%. Nothing else moves. How far does the index fall?',
      a: '0.7%',
      x: ['5%', '0.14%', '2.8%'],
      why: 'Weight times move: 14% × 5% = 0.7%. At an index level of 21,000 that is 147 points.',
    },
    {
      q: 'NQ has a lower point value than ES. Why can one NQ still be the larger risk?',
      a: 'Its index level is much higher and it usually moves more in percent',
      x: ['Its tick size is larger than a full point', 'It trades only at night', 'It has no stop orders'],
      why: 'At 21,000 × $20, one NQ controls $420,000, against $300,000 for ES at 6,000, and it is usually more volatile.',
    },
  ],
  's-and-p-500-futures': [
    {
      q: 'You are long 2 MES from 6,010 with a stop at 6,000. News makes the next price 5,992. What do you lose before fees?',
      a: '$180',
      x: ['$100', '$90', '$360'],
      why: 'The stop fills at the next price: 18 points × $5 × 2 = $180, not the $100 that was planned.',
    },
    {
      q: 'Which use suits an index fund better than futures?',
      a: 'Saving for retirement over several decades',
      x: ['Hedging a portfolio for two weeks', 'Reacting to news overnight', 'Taking a short position for a day'],
      why: 'A fund has no expiration, margin calls or leverage. Futures suit short holding periods, hedges and short positions.',
    },
    {
      q: 'Where should you take support and resistance levels from when you trade ES?',
      a: 'From the chart of the ES contract you are trading',
      x: ['From the S&P 500 index itself', 'From any S&P 500 fund', 'From last quarter’s contract without changes'],
      why: 'The futures price differs from the index and from other contract months because of interest and dividends.',
    },
  ],
  'dow-futures': [
    {
      q: 'Two Dow members both rise 2%. One share costs $600 and the other $60. Which moves the index more?',
      a: 'The $600 share, by ten times as much',
      x: ['The larger company, whatever its share price', 'Both move it by the same amount', 'The $60 share, because more of its shares exist'],
      why: 'In a price-weighted index, the dollar change counts: $12.00 against $1.20.',
    },
    {
      q: 'What is the purpose of the divisor?',
      a: 'It keeps the index steady when a member splits its stock or is replaced',
      x: ['It converts the index into dollars', 'It removes dividends from the index', 'It limits how far the index can move in a day'],
      why: 'The index is the sum of 30 prices divided by the divisor. Adjusting it removes jumps that have nothing to do with the market.',
    },
    {
      q: 'You sell 3 MYM ($0.50 a point) at 44,120 and buy them back at 43,940. What is the result before fees?',
      a: 'A gain of $270',
      x: ['A gain of $90', 'A loss of $270', 'A gain of $900'],
      why: '180 points × $0.50 × 3 = $270. A short position gains when the price falls.',
    },
  ],
  'russell-2000-futures': [
    {
      q: 'What is one tick of RTY?',
      a: '0.10 points, worth $5',
      x: ['0.25 points, worth $12.50', '1.00 point, worth $50', '0.25 points, worth $5'],
      why: 'RTY is $50 a point, and its tick is a tenth of a point.',
    },
    {
      q: 'Why does a successful small company eventually leave the Russell 2000?',
      a: 'Companies are ranked by size, and the largest move up to the Russell 1000',
      x: ['A committee votes it out', 'Members may stay for only five years', 'Its shares become too expensive to trade'],
      why: 'Membership follows size rules and is rebuilt on a schedule, twice a year from 2026.',
    },
    {
      q: 'Why can small companies feel a rise in short-term interest rates sooner than large ones?',
      a: 'They tend to have more loans with floating rates',
      x: ['They hold more cash', 'They pay higher dividends', 'They sell more goods abroad'],
      why: 'The interest on a floating-rate loan follows short-term rates. Large companies have often fixed theirs for years.',
    },
  ],
  'treasury-futures': [
    {
      q: 'A trader expects Treasury yields to fall. Which position fits that view?',
      a: 'Buy Treasury futures',
      x: ['Sell Treasury futures', 'Buy a yield future', 'No position can express it'],
      why: 'Bond prices rise when yields fall. Yield futures move the other way, because they are quoted in yield.',
    },
    {
      q: 'What does a ZN quote of 110-16 mean?',
      a: '110 and 16/32, or 110.50',
      x: ['110.16', '110 and 16/100', '110 and 16/64'],
      why: 'The digits after the hyphen are 32nds of a point, so 16 of them make half a point.',
    },
    {
      q: 'Which measure compares the interest rate risk of two Treasury contracts?',
      a: 'DV01, the dollar change for one basis point',
      x: ['Face value', 'The number of ticks in a point', 'The coupon rate'],
      why: 'Contracts with the same face value can differ several times over in how much they move when yields change.',
    },
  ],
  'currency-futures': [
    {
      q: 'The spot dollar-yen rate rises from 150 to 152. What does the yen future (6J) do?',
      a: 'It falls, because the yen has weakened against the dollar',
      x: ['It rises by the same percentage', 'It does not move until expiration', 'It rises, because the quote went up'],
      why: 'CME quotes dollars per yen, the opposite of the spot convention, so the two charts run in opposite directions.',
    },
    {
      q: 'What is the main reason the futures price of the euro differs from the spot price?',
      a: 'The difference between dollar and euro interest rates',
      x: ['Traders’ forecast of the euro', 'The exchange’s fee', 'Different trading hours'],
      why: 'The price adjusts so that nobody earns a free profit from the rate difference. It is not a forecast.',
    },
    {
      q: 'An importer hedges a euro payment with futures at 1.1055, and the euro falls to 1.0500. What was the effect of the hedge?',
      a: 'The cost stayed at 1.1055, more than without the hedge',
      x: ['The importer paid 1.0500', 'The hedge lowered the cost below 1.0500', 'The futures expired without value'],
      why: 'A hedge fixes the rate. It takes away favorable moves as well as unfavorable ones.',
    },
  ],
  'energy-futures': [
    {
      q: 'You buy 1 natural gas contract at 3.200 with a stop at 3.120. The tick is 0.001 and worth $10. How much is at risk?',
      a: '$800',
      x: ['$80', '$8,000', '$320'],
      why: 'The distance is 0.080, or 80 ticks. 80 × $10 = $800.',
    },
    {
      q: 'January gas is priced well above April gas. What does that mainly reflect?',
      a: 'Winter gas is worth more because heating demand is higher',
      x: ['The market expects a rally from January to April', 'An error in the price data', 'The April contract is a smaller size'],
      why: 'Each month has its own supply and demand. A seasonal curve is not a forecast of a trend.',
    },
    {
      q: 'What did April 20, 2020 show about crude oil futures?',
      a: 'A physically delivered contract can trade below zero near expiration',
      x: ['Oil contracts are settled in cash', 'Price limits prevent large losses', 'Every contract month falls together'],
      why: 'Holders of the expiring contract faced delivery with no storage available. Later months stayed positive.',
    },
  ],
  'agricultural-futures': [
    {
      q: 'What does a corn quote of 452’2 mean?',
      a: '452 and 2/8 cents a bushel',
      x: ['452.2 cents a bushel', '$452.20 a contract', '452 and 2/32 cents a bushel'],
      why: 'Grain prices use eighths of a cent, so 2 means a quarter of a cent.',
    },
    {
      q: 'July corn trades well above December corn. What is the usual explanation?',
      a: 'Stocks from the last harvest are tight, and December is supplied by the next one',
      x: ['December contracts are smaller', 'Corn loses quality in winter', 'July contracts have no expiration'],
      why: 'July is an old-crop month and December a new-crop month. They depend on different harvests.',
    },
    {
      q: 'Corn is locked at its daily limit down and you are long with a stop above that price. What is likely?',
      a: 'You cannot get out until the market trades again, possibly at a worse price',
      x: ['The stop fills at the limit', 'The exchange cancels the day’s trades', 'The loss is capped at the limit'],
      why: 'In a locked market there are sellers and no buyers. The limit delays the loss and does not cap it.',
    },
  ],
  'metals-futures': [
    {
      q: 'Why does gold tend to suffer when real interest rates rise?',
      a: 'Gold pays no interest, so holding it means giving up a higher return elsewhere',
      x: ['Mines produce more when rates rise', 'Exchanges raise the contract size', 'Gold futures stop trading'],
      why: 'Real rates are the return on cash and bonds after inflation. The link is a tendency and has failed for long periods.',
    },
    {
      q: 'Which metal is watched most closely as a sign of industrial demand?',
      a: 'Copper',
      x: ['Gold', 'Silver', 'None of them'],
      why: 'Copper goes into wiring, construction and vehicles. Silver is partly industrial and partly a precious metal.',
    },
    {
      q: 'MGC is 10 ounces. You buy one at 4,000 with a stop at 3,985. What is the risk?',
      a: '$150',
      x: ['$15', '$1,500', '$400'],
      why: 'The stop is $15 an ounce away, and 15 × 10 ounces = $150.',
    },
  ],
  'cryptocurrency-futures': [
    {
      q: 'What do you receive when a long CME bitcoin future expires at a profit?',
      a: 'A cash payment based on a reference rate',
      x: ['Bitcoin sent to your wallet', 'A new contract for the next month', 'Shares in a bitcoin fund'],
      why: 'These contracts settle in dollars. You never hold or receive a coin.',
    },
    {
      q: 'How large is one Micro Bitcoin contract?',
      a: '0.1 bitcoin, one fiftieth of the standard contract',
      x: ['0.5 bitcoin, one tenth of the standard contract', '1 bitcoin', '0.01 bitcoin'],
      why: 'The standard contract is 5 bitcoin. The micro does not follow the usual one-tenth pattern.',
    },
    {
      q: 'MBT is worth $10,000 and MES $30,000. Bitcoin’s assumed yearly volatility is 50% and the index’s 16%. How do their typical daily moves compare in dollars?',
      a: 'They are about the same',
      x: ['MES moves three times as much', 'MBT moves ten times as much', 'They cannot be compared'],
      why: 'A third of the size with about three times the volatility gives roughly $315 against $302 a day.',
    },
  ],

  // Advanced
  'order-flow-analysis': [
    {
      q: 'Delta is strongly positive at a resistance level, but price hardly rises. What is the best description?',
      a: 'Passive sellers are absorbing the buying',
      x: ['Buyers have disappeared', 'The data must be wrong', 'A breakout is certain'],
      why: 'Large effort with little result means someone on the other side keeps filling the aggressive orders.',
    },
    {
      q: 'What did the study by Cont, Kukanov and Stoikov find?',
      a: 'Order imbalance is closely related to price changes over the same short interval',
      x: ['Order flow predicts the next day’s direction', 'Displayed orders are always real', 'Volume has no relation to price'],
      why: 'The link is between imbalance and the move during the same period. Explaining a move is different from forecasting the next one.',
    },
    {
      q: 'In the four-step routine, what comes before looking at delta?',
      a: 'Context and location: the kind of market, and whether price is at a level marked beforehand',
      x: ['Placing the order', 'Checking the profit target', 'Counting the trades of the day'],
      why: 'Order flow in the middle of a range is mostly noise. The same delta means more at a level that matters.',
    },
  ],
  'auction-market-theory': [
    {
      q: 'Three days in a row have value areas that overlap. What does that suggest?',
      a: 'The market is in balance',
      x: ['The market is trending', 'Volume data is missing', 'A breakout will happen the next day'],
      why: 'Overlapping value means that both sides still accept roughly the same prices.',
    },
    {
      q: 'Which is the best sign that prices above an old range are being accepted?',
      a: 'Several half-hour periods close above it and volume builds there',
      x: ['One trade prints above the range', 'Price returns inside within minutes', 'The opening price is above the range'],
      why: 'Acceptance shows in time and volume at the new prices. A brief visit proves little.',
    },
    {
      q: 'What do responsive traders do?',
      a: 'Sell above value and buy below it',
      x: ['Buy above value because they expect it to rise', 'Trade only at the open', 'Follow every breakout'],
      why: 'Responsive traders push price back toward value. Initiative traders try to move value.',
    },
  ],
  'market-structure-in-futures': [
    {
      q: 'You marked a level at 6,010.50 on the old contract. At the roll, the new contract trades 45 points higher. Where does the level go?',
      a: '6,055.50',
      x: ['6,010.50', '5,965.50', 'It can no longer be used'],
      why: 'The gap between months comes from interest and dividends, so every level moves by the same 45 points.',
    },
    {
      q: 'Price trades five points below the previous day’s low and closes well above it. What is the sound reading?',
      a: 'The level was tested and rejected; structure has not clearly broken',
      x: ['A new downtrend is confirmed', 'The previous low no longer matters', 'The chart data must be wrong'],
      why: 'A close beyond a level, with trade staying there, is stronger evidence than a brief excursion.',
    },
    {
      q: 'What should you know before marking an old high on a continuous futures chart?',
      a: 'Whether older prices were shifted to remove the gaps at each roll',
      x: ['The color settings of the chart', 'Which broker supplied the first trade', 'The number of traders that day'],
      why: 'On an adjusted chart, old highs and lows are prices at which nobody traded.',
    },
  ],
  'liquidity-concepts': [
    {
      q: 'Offers show 31, 44 and 38 contracts at three prices one tick apart. What is the average slippage of a market order for 100?',
      a: '0.94 ticks',
      x: ['0 ticks', '2 ticks', '3 ticks'],
      why: '31 fill at the best price, 44 one tick higher and 25 two ticks higher: (44 + 50) ÷ 100 = 0.94.',
    },
    {
      q: 'Why does price often move quickly just beyond an obvious high or low?',
      a: 'Stop orders gather there and become market orders when triggered',
      x: ['The exchange widens the tick size there', 'Trading is halted at such levels', 'Limit orders are not allowed there'],
      why: 'The triggered stops use up liquidity. Price may then reverse or keep going.',
    },
    {
      q: 'What did May 6, 2010 show about volume and liquidity?',
      a: 'Trading volume can be very high while almost no orders wait in the book',
      x: ['High volume always means deep liquidity', 'Liquidity rises when prices fall quickly', 'Futures cannot move without news'],
      why: 'Short-term firms passed contracts back and forth while buy-side depth fell below 1% of its morning level.',
    },
  ],
  absorption: [
    {
      q: 'What three things together point to absorption at a low?',
      a: 'Heavy volume, strongly negative delta and little further decline',
      x: ['Light volume, zero delta and a gap', 'Positive delta, rising price and low volume', 'A round number, a holiday and a wide spread'],
      why: 'Aggressive selling that does not lower the price means a passive buyer is taking it.',
    },
    {
      q: 'The ladder shows a bid of 60 contracts, yet 530 are sold there and the bid still shows 60. What is likely?',
      a: 'An iceberg order, or several buyers, keeps refilling the bid',
      x: ['The trades were canceled', 'The bid is fake and never traded', 'The exchange has stopped updating'],
      why: 'Trades prove that the size was real. Only a small part of it was displayed at any time.',
    },
    {
      q: 'Why wait for price to leave the level before acting on absorption?',
      a: 'The passive order has an unknown size and may run out',
      x: ['Absorption always fails', 'Orders cannot be placed during absorption', 'The spread is wider at that moment'],
      why: 'In the failing example, the first two bars looked just as good as in the one that held.',
    },
  ],
  exhaustion: [
    {
      q: 'How does exhaustion differ from absorption?',
      a: 'The move ends because its own side runs out of orders',
      x: ['A large passive order stops the move', 'It occurs only at the open', 'It always comes with record volume'],
      why: 'Exhaustion usually shows light volume at the extreme. Absorption shows heavy volume there.',
    },
    {
      q: 'Volume falls from a push at 9:30 to a push at 12:45. Why is that weak evidence by itself?',
      a: 'Volume is normally lower around midday',
      x: ['Volume is not recorded at midday', 'Volume always rises before a reversal', 'The first push does not count'],
      why: 'Compare with what is usual at that time, or use delta as a share of volume.',
    },
    {
      q: 'Buying is fading at new highs, but no sellers have appeared. What does the lesson suggest?',
      a: 'Avoid adding to longs, and wait before selling short',
      x: ['Sell short at once', 'Double the long position', 'Ignore volume from then on'],
      why: 'A market with few buyers and no sellers can keep drifting upward for a long time.',
    },
  ],
  imbalances: [
    {
      q: 'At 6,005.00, 247 contracts are bought. At 6,004.75, 49 are sold. What is the diagonal ratio?',
      a: 'About 5 to 1',
      x: ['About 3 to 1', 'About 2 to 1', 'It cannot be calculated'],
      why: '247 ÷ 49 = 5.0. Buying at one price is compared with selling one tick lower.',
    },
    {
      q: 'Why are highlighted imbalances less useful in thin overnight trading?',
      a: 'With few trades at each price, large ratios appear often by chance',
      x: ['Imbalances are not calculated at night', 'All overnight trades are blocks', 'The tick size changes overnight'],
      why: 'With five random trades at each price, about 27% of comparisons showed a 3-to-1 imbalance.',
    },
    {
      q: 'What would cancel a trade idea based on a stacked buying zone?',
      a: 'A close back below the zone',
      x: ['A pullback that touches the zone', 'A bar with lower volume', 'The end of the hour'],
      why: 'The idea is that buyers will defend the zone. If price closes through it, they did not.',
    },
  ],
  'delta-divergence': [
    {
      q: 'Price makes a lower low while cumulative delta makes a higher low. What is this called?',
      a: 'A bullish divergence',
      x: ['A bearish divergence', 'A range extension', 'A stacked imbalance'],
      why: 'The new low came with less net selling than the previous one.',
    },
    {
      q: 'Price rises all day while cumulative delta falls. What might explain it?',
      a: 'A patient passive buyer keeps absorbing aggressive selling at rising prices',
      x: ['Aggressive buyers are in full control', 'Delta is always wrong in uptrends', 'The market is closed to sellers'],
      why: 'Falling delta with rising price can be a sign of strength, which is why a divergence alone is not a signal.',
    },
    {
      q: 'What is the purpose of waiting for a close above the rebound high after a bullish divergence?',
      a: 'It makes price confirm the idea, at the cost of a worse entry',
      x: ['It guarantees a profit', 'It removes the need for a stop', 'It gives the best possible price'],
      why: 'In the session where the divergence never paid, a confirmation rule would have produced no trade.',
    },
  ],
  'failed-breakouts': [
    {
      q: 'Who is trapped when price breaks above a high and falls back below it?',
      a: 'Traders who bought the breakout',
      x: ['Traders who sold short below the level afterwards', 'Traders with no position', 'The exchange'],
      why: 'Their own stops and exits become selling, which can speed up the move back.',
    },
    {
      q: 'A trade wins 2R or loses 1R. What win rate breaks even before costs?',
      a: '33.3%',
      x: ['50%', '66.7%', '25%'],
      why: '1 ÷ (1 + 2) = 33.3%. Fees and slippage raise the rate you need.',
    },
    {
      q: 'Price has stayed above the broken level for an hour. How should you treat a short trade based on failure?',
      a: 'Drop the idea, because the market is accepting the higher prices',
      x: ['Sell more, because failure is now closer', 'Move the stop further away', 'Treat it as a stronger failure'],
      why: 'A failure happens soon after the break. Time spent beyond a level is evidence of acceptance.',
    },
  ],
  'institutional-participation': [
    {
      q: 'Why do institutions split large orders into many small ones?',
      a: 'To reduce the effect of their own trading on the price',
      x: ['Exchanges do not accept large orders', 'Small orders are free', 'To make the order visible to everyone'],
      why: 'One market order for thousands of contracts would use up the book. Spreading it over time lowers the impact and adds timing risk.',
    },
    {
      q: 'What is the main time limit of the Commitments of Traders report?',
      a: 'It shows Tuesday’s positions and is published on Friday',
      x: ['It is published once a year', 'It appears only after contracts expire', 'It covers only the last hour of trading'],
      why: 'Positions can change completely in three days, so the report is background and not a timing tool.',
    },
    {
      q: 'Leveraged funds report a large net short position in index futures. Why might that not be a bet on a fall?',
      a: 'They may own the matching shares and earn the gap between futures and stocks',
      x: ['Short positions gain when prices rise', 'The report counts only canceled orders', 'Funds are not allowed to be short'],
      why: 'The report covers futures and options on them, not the holdings on the other side of an arbitrage.',
    },
  ],
  'volume-profile-strategies': [
    {
      q: 'A return-to-value trade risks 11.75 points to make 9.50. Which win rate does it need before costs?',
      a: 'About 55%',
      x: ['About 33%', 'About 45%', 'About 81%'],
      why: 'The gain is 0.81R, so break-even is 1 ÷ 1.81 = 55%.',
    },
    {
      q: 'What is the most common mistake when testing profile levels?',
      a: 'Using the finished profile for trades that took place earlier in the day',
      x: ['Testing too many months', 'Including costs', 'Fixing the row size in advance'],
      why: 'The point of control and value area move during the session. The final ones were not known at the time.',
    },
    {
      q: 'Why does a value area for a whole week that includes a breakout say little?',
      a: 'It mixes two separate balance areas and describes neither',
      x: ['A week has too little volume', 'Value areas work only on Fridays', 'It uses only closing prices'],
      why: 'Group sessions that belong together, such as the days of one balance, and keep the trend apart.',
    },
  ],
  'market-profile-strategies': [
    {
      q: 'What does the time profile of a trend day look like?',
      a: 'Tall and thin, with few letters at each price',
      x: ['Short and wide, with most letters in the middle', 'A single row of letters', 'Empty, because price moves too fast'],
      why: 'Price keeps moving to new levels, so it does not spend many periods at any one of them.',
    },
    {
      q: 'A breakout rule for the initial balance loses twice on a balanced day. What does that say about the rule?',
      a: 'Little by itself, since such rules rely on a few trend days to pay for many small losses',
      x: ['The rule is broken and should be dropped', 'The stop should be removed', 'The next day will be a trend day'],
      why: 'Judge the rule over many days. One day of either kind proves nothing.',
    },
    {
      q: 'What is the main danger of selling every move above the initial balance?',
      a: 'On a trend day you sell a rising market again and again',
      x: ['The initial balance changes in the afternoon', 'It is not allowed by the exchange', 'Balanced days are too short'],
      why: 'A fade plan needs a rule for when to stop, such as two losses or half an hour of trade beyond the range.',
    },
  ],
  scalping: [
    {
      q: 'Target and stop are both 4 ticks and each round trip costs 2.04 ticks. What win rate breaks even?',
      a: '75.5%',
      x: ['50%', '54.5%', '60%'],
      why: '(4 + 2.04) ÷ (4 + 4) = 75.5%. Costs weigh most when the target is small.',
    },
    {
      q: 'Your limit order to buy joins the back of a long queue. When are you certain to be filled?',
      a: 'When price trades down through your level',
      x: ['Whenever price touches your level', 'When price bounces from your level', 'When the session opens'],
      why: 'That is adverse selection: the fills you can count on come when the trade is already going against you.',
    },
    {
      q: 'A trader makes 20 ES round trips a day at $17 each in fees and slippage. What does a 20-day month cost?',
      a: '$6,800',
      x: ['$340', '$680', '$3,400'],
      why: '20 × $17 = $340 a day, and $340 × 20 days = $6,800 before any profit.',
    },
  ],
  'day-trading-futures': [
    {
      q: 'What should decide the number of contracts in a day trade?',
      a: 'The dollars you will risk, divided by the risk per contract to the stop',
      x: ['The most your day-trading margin allows', 'The number you traded yesterday', 'The size of the profit target'],
      why: 'Margin only says what a broker permits. A small move against a position sized by margin can empty the account.',
    },
    {
      q: 'In the ten-session example, five of twelve trades won and the total was +13.11R. What happens without the two best trades?',
      a: 'The total turns negative',
      x: ['The total stays about the same', 'The win rate rises', 'The total doubles'],
      why: 'The remaining ten trades lose 1.62R. A few large days carry this kind of method.',
    },
    {
      q: 'What did the study of Brazilian futures day traders who persisted for at least 300 days find?',
      a: '97% of them lost money',
      x: ['Most became profitable with practice', 'About half earned a living', 'Results improved steadily over time'],
      why: 'Only 0.4% earned more than a bank teller, and the authors found no evidence of learning.',
    },
  ],
  'swing-trading-futures': [
    {
      q: 'You hold 2 MES with a stop 85.75 points away. The market opens 161 points against you. What do you lose before fees?',
      a: '$1,610',
      x: ['$857.50', '$805', '$428.75'],
      why: 'The stop fills near the opening price: 161 × $5 × 2 = $1,610, almost twice the plan.',
    },
    {
      q: 'You roll a position. The new month trades 45 points higher. What happens to your stop?',
      a: 'It moves up by 45 points, so the distance stays the same',
      x: ['It stays at the old price', 'It is no longer needed', 'It moves down by 45 points'],
      why: 'The difference between months is not a gain or a loss, so every level shifts with it.',
    },
    {
      q: 'What did the research on time series momentum support?',
      a: 'A tendency for past-year trends to continue, across many futures markets held together',
      x: ['A specific moving-average rule for one index', 'Trends that last a few minutes', 'Reliable profits every year'],
      why: 'The result came from a diversified group of 58 contracts. Single markets had long losing periods.',
    },
  ],
  'spread-trading': [
    {
      q: 'MNQ is worth $42,000 and MES $30,000. Which pair has equal dollar value on both sides?',
      a: '5 MNQ and 7 MES',
      x: ['1 MNQ and 1 MES', '7 MNQ and 5 MES', '10 MNQ and 10 MES'],
      why: '5 × $42,000 = $210,000 and 7 × $30,000 = $210,000.',
    },
    {
      q: 'What happens to the risk of a long-short pair when the correlation between its sides falls?',
      a: 'It rises, although the position has not changed',
      x: ['It falls', 'It stays the same', 'It drops to zero'],
      why: 'High correlation makes the sides cancel. In the example, risk doubled when correlation fell from 0.92 to 0.50.',
    },
    {
      q: 'Why use an exchange-listed spread instead of trading each side separately?',
      a: 'Both sides fill together, so you are never left with only one',
      x: ['It removes all market risk', 'It has no fees', 'It never expires'],
      why: 'Placing one side after the other leaves an outright position in between, which is called legging risk.',
    },
  ],
  'hedging-with-futures': [
    {
      q: 'A farmer will sell corn at harvest and fears a lower price. What is the hedge?',
      a: 'Sell corn futures now',
      x: ['Buy corn futures now', 'Wait until harvest', 'Buy a stock index future'],
      why: 'A short hedge gains when prices fall, which offsets the lower price of the crop.',
    },
    {
      q: 'Corn futures were sold at 440. At harvest the basis is −22 cents. What is the final hedged price?',
      a: '418 cents',
      x: ['440 cents', '462 cents', '378 cents'],
      why: 'Starting futures price plus ending basis: 440 − 22 = 418, whether futures rose or fell in between.',
    },
    {
      q: 'A $430,000 portfolio has a beta of 1.1. One ES is worth $300,000. How many ES hedge it?',
      a: 'About 1.6',
      x: ['About 1.4', 'About 1.1', 'About 4.7'],
      why: '430,000 × 1.1 ÷ 300,000 = 1.58, which can be built from one E-mini and six micros.',
    },
  ],
  'quantitative-analysis': [
    {
      q: 'Which is easier to anticipate from recent data?',
      a: 'The size of tomorrow’s move',
      x: ['The direction of tomorrow’s move', 'Both equally well', 'Tomorrow’s exact close'],
      why: 'Volatility comes in clusters, while daily returns have almost no correlation with the day before.',
    },
    {
      q: 'You test 20 worthless ideas, each with a 5% chance of looking good. How likely is at least one false success?',
      a: 'About 64%',
      x: ['5%', 'About 20%', '100%'],
      why: '1 − 0.95 to the power of 20 = 64%. Keep a record of everything you tried.',
    },
    {
      q: 'A strategy has a true Sharpe ratio of 0.5. About how many years are needed for a t-statistic of 2?',
      a: '16',
      x: ['1', '4', '2'],
      why: 't is about the Sharpe ratio times the square root of the years: 0.5 × 4 = 2, and 4 squared is 16.',
    },
  ],
  'automated-futures-strategies': [
    {
      q: 'A system loses its connection after sending an order. What should it do first when it returns?',
      a: 'Ask the broker for current orders and positions',
      x: ['Send the order again', 'Close every position', 'Raise the position limit'],
      why: 'The first order may have been filled. Sending it again could double the position.',
    },
    {
      q: 'Where should protective stops rest?',
      a: 'At the broker or the exchange',
      x: ['Only in the program’s memory', 'In a spreadsheet', 'Nowhere, since the program is watching'],
      why: 'A stop held only by the program disappears if the computer or connection fails.',
    },
    {
      q: 'Which claim about a trading bot is a warning sign?',
      a: 'Guaranteed returns',
      x: ['A description of its worst losses', 'A statement that results are hypothetical', 'A list of the markets it trades'],
      why: 'No technology can predict the market. The CFTC warns about bots promoted with unrealistic or guaranteed returns.',
    },
  ],
  'backtesting-and-statistical-validation': [
    {
      q: 'Each new oil contract costs $0.55 more than the old one. What happens if a long backtest ignores the rolls?',
      a: 'It shows gains that no holder earned',
      x: ['It shows losses that are too large', 'The result does not change', 'It ends at the first roll'],
      why: 'The jumps between contracts look like price rises. In the example, a $5.84 loss appeared as a $0.21 gain.',
    },
    {
      q: 'What does a walk-forward test measure?',
      a: 'Results on periods that were not used to choose the settings',
      x: ['The best settings for all data at once', 'How fast orders are filled', 'Results before costs'],
      why: 'Settings are chosen on one period and judged on the next, as would have been possible at the time.',
    },
    {
      q: 'Sixty trades average +0.24R, but resampling gives a range from −0.09R to +0.57R. What follows?',
      a: 'The strategy may earn nothing; more trades are needed to tell',
      x: ['The strategy is proven', 'The strategy is certain to lose', 'The average should be raised to +0.57R'],
      why: 'The range includes zero. With 300 trades from the same source it became much narrower.',
    },
  ],
};
