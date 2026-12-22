import type { QuizItem } from '../../lib/quiz';

export const options: Record<string, QuizItem[]> = {
  'what-are-options': [
    {
      q: 'What does a call option give its buyer?',
      a: 'The right to buy at the strike price until expiration',
      x: ['The obligation to buy at the strike price', 'The right to sell at the strike price'],
      why: 'The right to sell is a put. Obligations belong to option sellers.',
    },
    {
      q: 'A standard U.S. equity option is quoted at $2.50. What does one contract cost?',
      a: '$250',
      x: ['$2.50', '$25', '$2,500'],
      why: 'One contract covers 100 shares, so the quote is multiplied by 100.',
    },
    {
      q: 'You buy a call with a $50 strike for $3. Where do you break even at expiration?',
      a: '$53',
      x: ['$50', '$47', '$56'],
      why: 'Long call breakeven = strike + premium: $50 + $3.',
    },
  ],
  'calls-and-puts': [
    {
      q: 'You buy a put with a $40 strike for $2. Where do you break even at expiration?',
      a: '$38',
      x: ['$42', '$40', '$36'],
      why: 'Long put breakeven = strike − premium: $40 − $2.',
    },
    {
      q: 'What is the most the seller of an option can earn from it?',
      a: 'The premium received',
      x: ['The strike price', 'There is no limit'],
      why: 'Sellers are paid up front, and the best result is keeping all of it.',
    },
    {
      q: 'Which position has unlimited risk?',
      a: 'A short call without the shares',
      x: ['A long call', 'A long put', 'A short put'],
      why: 'A stock can rise without limit. A short put loses at most the strike minus the premium, which can still be a lot.',
    },
  ],
  'option-buyers-and-sellers': [
    {
      q: 'You bought a call and want to end the trade. Which order do you use?',
      a: 'Sell to close',
      x: ['Sell to open', 'Buy to close', 'Buy to open'],
      why: 'You are selling something you already own, so the position closes.',
    },
    {
      q: 'Who decides whether an option is exercised?',
      a: 'The buyer',
      x: ['The seller', 'The exchange'],
      why: 'Buyers hold the right. Sellers can be assigned and must then perform.',
    },
    {
      q: 'A strategy wins 90% of the time. Is it profitable?',
      a: 'You need to know the size of the wins and losses',
      x: ['Yes, any win rate above 50% is profitable', 'No, high win rates always lose'],
      why: 'A few large losses can outweigh many small gains.',
    },
  ],
  'strike-price': [
    {
      q: 'What does the strike price fix?',
      a: 'The price at which the option can be exercised',
      x: ['The premium', 'The price of the stock at expiration'],
      why: 'The premium changes all the time. The strike changes only after events such as splits.',
    },
    {
      q: 'Compared with an in-the-money call, what is true of an out-of-the-money call?',
      a: 'It costs less and needs a larger move',
      x: ['It costs more and needs a smaller move', 'It costs the same and wins more often'],
      why: 'The lower price buys a lower chance of ending in the money.',
    },
    {
      q: 'What is a poor reason for choosing a strike?',
      a: 'Its premium is the lowest on the list',
      x: ['It fits your price target', 'It trades with a tight spread'],
      why: 'The cheapest options are usually the least likely to pay off, and often have the widest spreads.',
    },
  ],
  expiration: [
    {
      q: 'When do standard monthly U.S. equity options expire?',
      a: 'On the third Friday of the month',
      x: ['On the last day of the month', 'On the first Monday of the month'],
      why: 'Many stocks also have weekly expirations, and some indexes have daily ones.',
    },
    {
      q: 'Your long call ends expiration day $0.05 in the money, and you give no instructions. What usually happens?',
      a: 'It is exercised automatically',
      x: ['It expires worthless', 'It rolls to the next month'],
      why: 'Options at least $0.01 in the money are generally exercised, which leaves you with 100 shares.',
    },
    {
      q: 'What is pin risk?',
      a: 'Not knowing whether you will be assigned when price ends near the strike',
      x: ['The risk that the exchange closes early', 'The risk that a premium is misquoted'],
      why: 'Sellers can avoid it by closing near-the-money short options before expiration.',
    },
  ],
  premium: [
    {
      q: 'For which party is the premium the maximum loss?',
      a: 'The buyer',
      x: ['The seller', 'Both'],
      why: 'For the seller, the premium is the maximum gain.',
    },
    {
      q: 'An option costs $4.00 and has an intrinsic value of $2.50. How much is extrinsic value?',
      a: '$1.50',
      x: ['$6.50', '$4.00', '$2.50'],
      why: 'Premium = intrinsic + extrinsic, so $4.00 − $2.50 = $1.50.',
    },
    {
      q: 'Which change raises the premium of both calls and puts?',
      a: 'Higher implied volatility',
      x: ['Less time to expiration', 'A higher stock price'],
      why: 'A higher stock price helps calls and hurts puts. More expected movement helps both.',
    },
  ],
  'intrinsic-and-extrinsic-value': [
    {
      q: 'The stock is at $58. What is the intrinsic value of a $55 call?',
      a: '$3',
      x: ['$0', '$55', '$58'],
      why: 'Exercising would let you buy at $55 something worth $58.',
    },
    {
      q: 'What is an option’s extrinsic value at expiration?',
      a: 'Zero',
      x: ['Equal to the premium paid', 'Equal to the strike'],
      why: 'There is no time or uncertainty left to pay for.',
    },
    {
      q: 'Why is selling an option before expiration usually better than exercising it?',
      a: 'Exercise throws away the remaining extrinsic value',
      x: ['Exercise is not allowed before expiration', 'Selling avoids all commissions'],
      why: 'You receive only the intrinsic value when you exercise.',
    },
  ],
  'itm-atm-and-otm': [
    {
      q: 'The stock is at $47. Which option is in the money?',
      a: 'The $50 put',
      x: ['The $50 call', 'The $45 put', 'The $48 call'],
      why: 'A put is in the money when the stock is below its strike.',
    },
    {
      q: 'Which option has the most extrinsic value, other things equal?',
      a: 'The at-the-money option',
      x: ['The deep in-the-money option', 'The far out-of-the-money option'],
      why: 'Uncertainty about the outcome is greatest there.',
    },
    {
      q: 'How does a deep in-the-money call behave when the stock moves $1?',
      a: 'It moves by almost $1',
      x: ['It hardly moves', 'It moves by about $5'],
      why: 'It is nearly all intrinsic value, so its delta is close to 1.',
    },
  ],
  'exercise-and-assignment': [
    {
      q: 'Who selects the clearing firm that is assigned when an option is exercised?',
      a: 'OCC, at random',
      x: ['The option buyer', 'The company that issued the stock'],
      why: 'The firm then picks a customer, by a random method or first in, first out.',
    },
    {
      q: 'When is early assignment of a short call most likely?',
      a: 'When it is in the money just before an ex-dividend date',
      x: ['When it is far out of the money', 'On the day it is sold'],
      why: 'The holder may exercise to receive the dividend.',
    },
    {
      q: 'You are assigned on one short put with a $30 strike. What happens?',
      a: 'You buy 100 shares for $3,000',
      x: ['You sell 100 shares for $3,000', 'You pay $30 and keep the premium'],
      why: 'The put holder sells to you at the strike. You keep the premium as well.',
    },
  ],
  'american-and-european-options': [
    {
      q: 'What can the holder of an American-style option do that a European-style holder cannot?',
      a: 'Exercise before expiration',
      x: ['Sell the option before expiration', 'Trade it outside Europe'],
      why: 'Both can be sold at any time. The difference is only about exercise.',
    },
    {
      q: 'Which description fits most U.S. stock options?',
      a: 'American-style and settled in shares',
      x: ['European-style and settled in cash', 'American-style and settled in cash'],
      why: 'Many broad index options, such as SPX, are European-style and cash-settled.',
    },
    {
      q: 'A cash-settled call with a $5,000 strike settles at 5,020, with a multiplier of 100. What is paid?',
      a: '$2,000',
      x: ['$20', '$502,000', '$5,020'],
      why: '(5,020 − 5,000) × 100 = $2,000.',
    },
  ],
  'option-chains': [
    {
      q: 'What does an option chain list?',
      a: 'Every strike and expiration, with their quotes',
      x: ['The owners of each option', 'The history of one option'],
      why: 'Calls are usually shown on one side and puts on the other.',
    },
    {
      q: 'The last price is $1.80, the bid is $1.20 and the ask $1.30. What could you sell for now?',
      a: 'About $1.20',
      x: ['About $1.80', 'About $1.30'],
      why: 'The last trade may be hours old. The bid is the current offer to buy.',
    },
    {
      q: 'Which order type suits options best?',
      a: 'A limit order near the middle of the spread',
      x: ['A market order', 'An order at the last price'],
      why: 'Option spreads are often wide, so market orders can be expensive.',
    },
  ],
  'bid-ask-and-open-interest': [
    {
      q: 'An option is quoted at $0.10 bid and $0.20 ask. Why is it expensive to trade?',
      a: 'The spread is two thirds of the mid price',
      x: ['The spread is only 10 cents', 'Cheap options have no spread'],
      why: '$0.10 ÷ $0.15 = 67%. The stock has to move a lot just to cover that.',
    },
    {
      q: 'A trader who is long sells to a trader who is opening a new long. What happens to open interest?',
      a: 'It does not change',
      x: ['It rises by one', 'It falls by one'],
      why: 'One long replaces another, so the number of open contracts is the same.',
    },
    {
      q: 'What does high open interest in a call tell you about direction?',
      a: 'Nothing, since every contract has a buyer and a seller',
      x: ['The stock will rise', 'The stock will fall'],
      why: 'It measures participation and helps to judge liquidity.',
    },
  ],
  delta: [
    {
      q: 'A call has a delta of 0.40. The stock rises $2. About how much does the call gain?',
      a: '$0.80',
      x: ['$0.40', '$2.00', '$0.20'],
      why: 'Price change ≈ delta × stock move: 0.40 × $2.',
    },
    {
      q: 'You own 5 calls with a delta of 0.60. What is the share-equivalent exposure?',
      a: '300 shares',
      x: ['500 shares', '60 shares', '3 shares'],
      why: 'Delta × 100 × contracts: 0.60 × 100 × 5 = 300.',
    },
    {
      q: 'A position is delta-neutral. What is it still exposed to?',
      a: 'Large moves, time and changes in volatility',
      x: ['Nothing', 'Only interest rates'],
      why: 'Delta neutrality covers small moves only. Gamma, theta and vega remain.',
    },
  ],
  gamma: [
    {
      q: 'What does gamma measure?',
      a: 'How much delta changes when the stock moves $1',
      x: ['How much the option loses each day', 'How much the option gains when volatility rises'],
      why: 'Those other two are theta and vega.',
    },
    {
      q: 'Which option has the highest gamma?',
      a: 'An at-the-money option that expires tomorrow',
      x: ['An at-the-money option that expires in a year', 'A deep in-the-money option that expires tomorrow'],
      why: 'Gamma peaks at the money and rises sharply as expiration nears.',
    },
    {
      q: 'What usually comes with high gamma for an option buyer?',
      a: 'Heavy time decay',
      x: ['A free position', 'A lower breakeven'],
      why: 'Buyers pay for gamma through theta. Sellers are paid to carry the risk.',
    },
  ],
  theta: [
    {
      q: 'A long option has a theta of −0.05. What does that mean for one contract?',
      a: 'It loses about $5 a day if nothing else changes',
      x: ['It gains about $5 a day', 'It loses 5% a day'],
      why: '$0.05 per share × 100 shares = $5.',
    },
    {
      q: 'Who benefits from theta?',
      a: 'Option sellers',
      x: ['Option buyers', 'Neither side'],
      why: 'Short options have positive theta, in exchange for negative gamma.',
    },
    {
      q: 'When does theta grow fastest for an at-the-money option?',
      a: 'In the last weeks before expiration',
      x: ['Right after it is listed', 'It is constant'],
      why: 'Decay speeds up as the remaining time gets short.',
    },
  ],
  vega: [
    {
      q: 'An option has a vega of 0.12, and implied volatility falls by 5 points. What happens to its price?',
      a: 'It falls by about $0.60',
      x: ['It rises by about $0.60', 'It falls by about $0.12'],
      why: 'Vega × change: 0.12 × 5 = $0.60 per share.',
    },
    {
      q: 'Which option has the largest vega in dollars?',
      a: 'A long-dated option at the money',
      x: ['A short-dated option at the money', 'A short-dated option far out of the money'],
      why: 'More time means more value that depends on volatility.',
    },
    {
      q: 'You are long a call, the stock rises, and the call loses value. What could explain it?',
      a: 'Implied volatility dropped',
      x: ['Delta became negative', 'The strike price rose'],
      why: 'A fall in volatility can outweigh a favorable move in the stock.',
    },
  ],
  rho: [
    {
      q: 'Interest rates rise. What happens to call prices, other things equal?',
      a: 'They rise slightly',
      x: ['They fall slightly', 'They do not change'],
      why: 'A call delays the purchase of the stock, and that delay is worth more when rates are higher.',
    },
    {
      q: 'For which option does rho matter most?',
      a: 'One that expires in two years',
      x: ['One that expires this week', 'One that expires today'],
      why: 'The effect of interest grows with time to expiration.',
    },
    {
      q: 'How do expected dividends affect option prices?',
      a: 'They lower calls and raise puts',
      x: ['They raise calls and lower puts', 'They raise both'],
      why: 'The stock is expected to drop by the dividend on the ex-date.',
    },
  ],
  'implied-volatility': [
    {
      q: 'Where does implied volatility come from?',
      a: 'From the market price of the option, through a pricing model',
      x: ['From the last 30 days of stock prices', 'From a forecast by the exchange'],
      why: 'It is the volatility that makes the model’s price match the market’s.',
    },
    {
      q: 'Implied volatility is 32% a year. What is the approximate one-day move of one standard deviation?',
      a: '2%',
      x: ['32%', '0.1%', '8%'],
      why: 'Divide by about 16, the square root of 252: 32 ÷ 16 = 2.',
    },
    {
      q: 'What does the VIX measure?',
      a: 'Expected 30-day volatility of the S&P 500',
      x: ['The average daily volume of the S&P 500', 'The number of falling stocks'],
      why: 'It is calculated from the prices of S&P 500 options.',
    },
  ],
  'historical-volatility': [
    {
      q: 'What is historical volatility calculated from?',
      a: 'Past daily returns',
      x: ['Current option prices', 'Analysts’ forecasts'],
      why: 'It is the standard deviation of past returns, expressed per year.',
    },
    {
      q: 'Daily returns have a standard deviation of 1.5%. How do you turn it into a yearly figure?',
      a: 'Multiply by the square root of 252',
      x: ['Multiply by 252', 'Divide by 12'],
      why: 'Volatility grows with the square root of time: 1.5% × 15.9 ≈ 24%.',
    },
    {
      q: 'Two sources show 18% and 31% for the same stock. What is a likely reason?',
      a: 'They use different look-back windows',
      x: ['One of them uses option prices of another stock', 'Volatility cannot be measured'],
      why: 'Ten days and one year can give very different answers, so the window should always be stated.',
    },
  ],
  'iv-rank-and-iv-percentile': [
    {
      q: 'Over the past year, IV ranged from 20% to 60%. It is 30% now. What is the IV Rank?',
      a: '25%',
      x: ['30%', '50%', '75%'],
      why: '(30 − 20) ÷ (60 − 20) = 10 ÷ 40 = 25%.',
    },
    {
      q: 'IV Rank is 15% and IV Percentile is 80%. What can cause this?',
      a: 'A single extreme spike during the past year',
      x: ['An error, since they are always equal', 'A stock split'],
      why: 'The spike stretches the range, although most days had lower volatility than today.',
    },
    {
      q: 'What does a high IV Rank tell you about future volatility?',
      a: 'Nothing certain',
      x: ['It will fall soon', 'It will rise further'],
      why: 'It compares today with the stock’s own past. High volatility can go higher.',
    },
  ],
  'time-decay': [
    {
      q: 'What does time decay remove?',
      a: 'Extrinsic value',
      x: ['Intrinsic value', 'The strike price'],
      why: 'Intrinsic value depends only on the stock price and the strike.',
    },
    {
      q: 'An at-the-money option with 40 days left costs $4. What is it worth with 10 days left, if nothing else changes?',
      a: 'About $2',
      x: ['About $1', 'About $3'],
      why: 'Value shrinks with the square root of time: √(10 ÷ 40) = 0.5.',
    },
    {
      q: 'What do sellers accept in return for collecting time decay?',
      a: 'The risk of a large move against them',
      x: ['A lower strike price', 'A fee to the buyer'],
      why: 'That is the gamma risk of a short option.',
    },
  ],
  'volatility-crush': [
    {
      q: 'You buy a call before earnings. The stock rises 2%, and the call falls. Why?',
      a: 'Implied volatility dropped after the report',
      x: ['The call was exercised', 'The strike was adjusted'],
      why: 'The uncertainty is gone, so the extra premium disappears overnight.',
    },
    {
      q: 'What does the at-the-money straddle price before an event tell you?',
      a: 'Roughly how large a move is priced in',
      x: ['The direction of the move', 'The size of the dividend'],
      why: 'Buyers need a move larger than that to profit.',
    },
    {
      q: 'Which options lose the most in percentage terms?',
      a: 'Those that expire soon after the event',
      x: ['Those that expire in two years', 'Deep in-the-money options'],
      why: 'Nearly all of their value came from the event.',
    },
  ],
  'put-call-parity': [
    {
      q: 'For European options on a stock without dividends, call minus put equals what?',
      a: 'The stock price minus the present value of the strike',
      x: ['The strike minus the stock price', 'Zero, always'],
      why: 'Otherwise arbitrage traders could lock in a profit without risk.',
    },
    {
      q: 'Interest rates are positive and there are no dividends. Which at-the-money option costs more?',
      a: 'The call',
      x: ['The put', 'They cost the same'],
      why: 'The present value of the strike is below the stock price, so call − put is positive.',
    },
    {
      q: 'What makes parity only approximate in practice?',
      a: 'Dividends, early exercise and trading costs',
      x: ['The color of the option chain', 'The number of open contracts'],
      why: 'Within those limits, conversions and reversals keep prices in line.',
    },
  ],
  'probability-of-profit': [
    {
      q: 'What is probability of profit?',
      a: 'The modeled chance of finishing beyond the breakeven',
      x: ['The chance of making the maximum profit', 'The share of past trades that won'],
      why: 'It comes from a model and depends on its assumptions.',
    },
    {
      q: 'A trade has an 85% chance to gain $50 and a 15% chance to lose $400. What is the average result?',
      a: 'A loss of $17.50',
      x: ['A gain of $42.50', 'A gain of $350', 'Zero'],
      why: '0.85 × 50 − 0.15 × 400 = 42.50 − 60 = −17.50.',
    },
    {
      q: 'A call has a delta of 0.30. What does 30% approximate?',
      a: 'The chance that it finishes in the money',
      x: ['The chance that the buyer makes a profit', 'The chance of early exercise'],
      why: 'Profit needs a move past the breakeven, so its probability is lower.',
    },
  ],
  'expected-move': [
    {
      q: 'A $100 stock has an implied volatility of 40%. What is the expected move over about 91 days?',
      a: 'About $20',
      x: ['About $40', 'About $10', 'About $4'],
      why: '100 × 0.40 × √(91 ÷ 365) ≈ 100 × 0.40 × 0.5 = 20.',
    },
    {
      q: 'Under the model, how often does price end inside one expected move?',
      a: 'About 68% of the time',
      x: ['About 95% of the time', 'Always'],
      why: 'It is one standard deviation. Real markets produce more extreme results than the model.',
    },
    {
      q: 'What does the expected move say about direction?',
      a: 'Nothing',
      x: ['It points to a rise', 'It points to a fall'],
      why: 'It is a range on both sides of the current price.',
    },
  ],
  'option-pricing-models': [
    {
      q: 'Which input of a pricing model has to be estimated?',
      a: 'Volatility',
      x: ['The strike', 'The time to expiration', 'The stock price'],
      why: 'The others can be looked up. The market’s own estimate is implied volatility.',
    },
    {
      q: 'What idea lies behind the pricing models?',
      a: 'A mix of stock and cash can copy the option’s payoff',
      x: ['Options always return to their average price', 'Buyers and sellers take turns to win'],
      why: 'If two things pay the same, they should cost the same.',
    },
    {
      q: 'Which feature can a binomial tree handle that the basic Black-Scholes formula cannot?',
      a: 'Early exercise',
      x: ['A strike price', 'An expiration date'],
      why: 'The tree checks at every step whether exercising would be better.',
    },
  ],
  'liquidity-and-spreads-in-options': [
    {
      q: 'Why do options have wider spreads than their stock?',
      a: 'Trading is divided among many strikes and expirations',
      x: ['Exchanges require it', 'Options have no market makers'],
      why: 'A stock has one market. Its options may have hundreds, and most of them trade rarely.',
    },
    {
      q: 'Each leg of an iron condor has a $0.05 spread. What does crossing all of them once cost per contract, compared with the mid price?',
      a: '$10',
      x: ['$5', '$20', '$2.50'],
      why: 'Half of each spread is lost: 4 × $0.025 × 100 = $10, and you pay it again when closing.',
    },
    {
      q: 'How should you enter a strategy with several legs?',
      a: 'As one spread order with a limit price',
      x: ['One leg at a time with market orders', 'Only the short legs first'],
      why: 'A single order avoids being filled on one leg and missing the other.',
    },
  ],
  'long-calls': [
    {
      q: 'You buy a $100 call for $3. The stock ends at $102. What is the result per share?',
      a: 'A loss of $1',
      x: ['A gain of $2', 'A loss of $3', 'A gain of $1'],
      why: 'The call is worth $2 and cost $3. The breakeven was $103.',
    },
    {
      q: 'What is the maximum loss on a long call?',
      a: 'The premium paid',
      x: ['The strike price', 'Unlimited'],
      why: 'If the stock ends below the strike, the call expires worthless.',
    },
    {
      q: 'Which pair works against the owner of a call?',
      a: 'Passing time and falling implied volatility',
      x: ['A rising stock and rising volatility', 'Rising interest rates and a rising stock'],
      why: 'A long call has negative theta and positive vega.',
    },
  ],
  'long-puts': [
    {
      q: 'You buy a $60 put for $2. The stock ends at $55. What is the result per share?',
      a: 'A gain of $3',
      x: ['A gain of $5', 'A loss of $2', 'A gain of $2'],
      why: 'The put is worth $5 and cost $2.',
    },
    {
      q: 'What is an advantage of a long put over selling the stock short?',
      a: 'The loss is limited to the premium',
      x: ['It has no time decay', 'It costs nothing'],
      why: 'A short seller’s loss has no limit. The put buyer pays for that safety with time decay.',
    },
    {
      q: 'What is the maximum profit per share of a $60 put bought for $2?',
      a: '$58',
      x: ['$60', 'Unlimited', '$62'],
      why: 'The stock cannot fall below zero: $60 − $2 = $58.',
    },
  ],
  'covered-calls': [
    {
      q: 'You own a stock bought at $50 and sell a $55 call for $1.50. What is the maximum profit per share?',
      a: '$6.50',
      x: ['$5.00', '$1.50', 'Unlimited'],
      why: 'Strike − cost + premium: 55 − 50 + 1.50 = 6.50.',
    },
    {
      q: 'The stock falls 30%. How much does the call premium protect you?',
      a: 'Only by the small amount received',
      x: ['Completely', 'By half of the loss'],
      why: 'The downside of a covered call is almost that of the stock.',
    },
    {
      q: 'What do you give up by selling the call?',
      a: 'Gains above the strike',
      x: ['The dividends', 'The right to sell the stock at any time after buying back the call'],
      why: 'The premium is payment for capping the upside.',
    },
  ],
  'cash-secured-puts': [
    {
      q: 'You sell a $45 put for $1.20 and are assigned. What is your effective purchase price?',
      a: '$43.80',
      x: ['$45.00', '$46.20', '$1.20'],
      why: 'Strike − premium: 45 − 1.20 = 43.80.',
    },
    {
      q: 'How much cash secures one short put with a $45 strike?',
      a: '$4,500',
      x: ['$45', '$450', '$120'],
      why: 'You may have to buy 100 shares at $45.',
    },
    {
      q: 'The stock drops to $30 before expiration. How does the position compare with owning the shares from $43.80?',
      a: 'It loses about the same at expiration',
      x: ['It loses nothing', 'It loses only the premium'],
      why: 'Below the breakeven, a short put loses dollar for dollar with the stock.',
    },
  ],
  'protective-puts': [
    {
      q: 'You own a stock bought at $100 and buy a $95 put for $2. What is the maximum loss per share?',
      a: '$7',
      x: ['$5', '$2', '$95'],
      why: 'The gap to the strike plus the premium: 5 + 2 = 7.',
    },
    {
      q: 'A lower strike makes the put cheaper. What is the catch?',
      a: 'You bear more of the first losses yourself',
      x: ['The put expires sooner', 'The upside is capped'],
      why: 'It works like insurance with a larger deductible.',
    },
    {
      q: 'Which single option has the same payoff shape as stock plus a put?',
      a: 'A long call',
      x: ['A short call', 'A short put'],
      why: 'Both have a limited loss and an open upside. Put-call parity explains why.',
    },
  ],
  'collar-strategies': [
    {
      q: 'What makes up a collar?',
      a: 'Long shares, a long put and a short call',
      x: ['Long shares and two short calls', 'A long call and a long put'],
      why: 'The put sets a floor, and the call sets a ceiling and helps to pay for the put.',
    },
    {
      q: 'A collar costs nothing up front. What is its real cost?',
      a: 'The gains above the call strike',
      x: ['There is none', 'The dividends'],
      why: 'A “free” collar is paid for with upside.',
    },
    {
      q: 'Stock at $100, put at $95, call at $105, net premium zero. What is the range of results per share?',
      a: 'From −$5 to +$5',
      x: ['From −$95 to +$5', 'From −$5 to unlimited'],
      why: 'Below $95 the put takes over, and above $105 the shares are called away.',
    },
  ],
  'bull-call-spreads': [
    {
      q: 'You buy a $50 call and sell a $55 call for a net $2. What is the maximum profit per share?',
      a: '$3',
      x: ['$5', '$2', 'Unlimited'],
      why: 'Width − debit: 5 − 2 = 3.',
    },
    {
      q: 'What is the maximum loss on that spread per share?',
      a: '$2',
      x: ['$3', '$5'],
      why: 'A debit spread can lose what you paid for it.',
    },
    {
      q: 'Why choose this spread over a single long call?',
      a: 'It costs less and breaks even sooner',
      x: ['It has more upside', 'It cannot lose'],
      why: 'The sold call pays part of the cost, and in return the profit is capped.',
    },
  ],
  'bear-put-spreads': [
    {
      q: 'You buy a $50 put and sell a $45 put for a net $1.80. What is the maximum profit per share?',
      a: '$3.20',
      x: ['$1.80', '$5.00', '$6.80'],
      why: 'Width − debit: 5 − 1.80 = 3.20.',
    },
    {
      q: 'Where is the breakeven of that spread?',
      a: '$48.20',
      x: ['$50.00', '$46.80', '$51.80'],
      why: 'Long strike − debit: 50 − 1.80 = 48.20.',
    },
    {
      q: 'At expiration the stock is between the two strikes. Why close the spread before the end?',
      a: 'Only the long put would be exercised, which leaves a stock position',
      x: ['The spread would double its loss', 'Both options would be exercised'],
      why: 'You could end up short 100 shares over a weekend without meaning to.',
    },
  ],
  'bull-put-spreads': [
    {
      q: 'You sell a $50 put and buy a $45 put for a net credit of $1.20. What is the maximum loss per share?',
      a: '$3.80',
      x: ['$1.20', '$5.00', 'Unlimited'],
      why: 'Width − credit: 5 − 1.20 = 3.80.',
    },
    {
      q: 'When does the spread earn its full credit?',
      a: 'When the stock ends at or above $50',
      x: ['When the stock ends below $45', 'Only when the stock rises sharply'],
      why: 'Both puts expire worthless above the short strike.',
    },
    {
      q: 'What usually goes with the high probability of profit?',
      a: 'Losses that are much larger than the gains',
      x: ['Losses that are smaller than the gains', 'No risk of assignment'],
      why: 'In this example, one full loss cancels a little more than three full wins.',
    },
  ],
  'bear-call-spreads': [
    {
      q: 'What does the long call do in a bear call spread?',
      a: 'It limits the loss if the stock rises sharply',
      x: ['It adds to the profit if the stock falls', 'It removes the need for margin or collateral'],
      why: 'Without it, a short call has unlimited risk.',
    },
    {
      q: 'You sell a $70 call and buy a $75 call for a credit of $1.50. Where is the breakeven?',
      a: '$71.50',
      x: ['$70.00', '$73.50', '$68.50'],
      why: 'Short strike + credit: 70 + 1.50.',
    },
    {
      q: 'When is early assignment of the short call most likely?',
      a: 'The day before an ex-dividend date, when it is in the money',
      x: ['Right after the spread is opened', 'When the stock is far below the strike'],
      why: 'Call holders may exercise in order to collect the dividend.',
    },
  ],
  'iron-condors': [
    {
      q: 'What is an iron condor made of?',
      a: 'A bull put spread and a bear call spread',
      x: ['Two bull call spreads', 'A straddle and a collar'],
      why: 'It collects two credits and profits when the stock stays between the short strikes.',
    },
    {
      q: 'Each side is $5 wide and the total credit is $1.80. What is the maximum loss per share?',
      a: '$3.20',
      x: ['$8.20', '$1.80', '$6.40'],
      why: 'Only one side can lose at expiration: 5 − 1.80 = 3.20.',
    },
    {
      q: 'Which development helps an iron condor?',
      a: 'A quiet market and falling implied volatility',
      x: ['A sharp move in either direction', 'Rising implied volatility'],
      why: 'The position is short gamma and short vega, and earns time decay.',
    },
  ],
  'iron-butterflies': [
    {
      q: 'Where does an iron butterfly reach its maximum profit?',
      a: 'Exactly at the center strike',
      x: ['Anywhere between the wings', 'Beyond the wings'],
      why: 'Both short options share that strike, so the full credit is kept only there.',
    },
    {
      q: 'The center strike is $100 and the credit is $6. Where are the breakevens?',
      a: '$94 and $106',
      x: ['$97 and $103', '$88 and $112'],
      why: 'Center strike plus and minus the credit.',
    },
    {
      q: 'How does it compare with an iron condor on the same stock?',
      a: 'A larger credit and a narrower area of full profit',
      x: ['A smaller credit and a wider area of full profit', 'The same credit and no risk'],
      why: 'Selling at the money brings in more premium and demands more precision.',
    },
  ],
  straddles: [
    {
      q: 'You buy a $100 call for $3 and a $100 put for $2.70. Where are the breakevens?',
      a: '$94.30 and $105.70',
      x: ['$97.30 and $103.00', '$97.00 and $102.70'],
      why: 'The total premium of $5.70 is added to and subtracted from the strike.',
    },
    {
      q: 'What has to happen for a long straddle to profit?',
      a: 'The stock moves more than option prices already expect',
      x: ['The stock moves in the direction you predicted', 'The stock stays still'],
      why: 'Direction does not matter. The size of the move does.',
    },
    {
      q: 'What limits the risk of a short straddle?',
      a: 'Nothing, unless protective wings are added',
      x: ['The premium received', 'The time to expiration'],
      why: 'Adding wings turns it into an iron butterfly with a defined maximum loss.',
    },
  ],
  strangles: [
    {
      q: 'How does a long strangle differ from a long straddle?',
      a: 'It uses two out-of-the-money strikes and costs less',
      x: ['It uses one strike and costs more', 'It has unlimited risk'],
      why: 'The lower price comes with a need for a larger move.',
    },
    {
      q: 'You buy a $95 put and a $105 call for $2 in total. Where are the breakevens?',
      a: '$93 and $107',
      x: ['$95 and $105', '$97 and $103'],
      why: 'Put strike − total premium, and call strike + total premium.',
    },
    {
      q: 'The stock ends at $101. What happens to that strangle?',
      a: 'It loses the full $2',
      x: ['It breaks even', 'It gains $1'],
      why: 'Both options expire worthless between the strikes.',
    },
  ],
  'calendar-spreads': [
    {
      q: 'What is a calendar spread?',
      a: 'Selling a near-term option and buying a later one at the same strike',
      x: ['Buying two options with the same expiration', 'Selling a later option and buying a near-term one'],
      why: 'The near-term option decays faster than the one you own.',
    },
    {
      q: 'Where would you like the stock at the near-term expiration?',
      a: 'Near the strike',
      x: ['Far above the strike', 'Far below the strike'],
      why: 'The short option expires with little value, and the long one keeps the most.',
    },
    {
      q: 'How does falling implied volatility affect the spread?',
      a: 'It hurts, because the spread is long vega',
      x: ['It helps, because one option is short', 'It has no effect'],
      why: 'The later option has more vega than the near-term one.',
    },
  ],
  'diagonal-spreads': [
    {
      q: 'What makes a spread diagonal?',
      a: 'Both the strikes and the expirations differ',
      x: ['Only the strikes differ', 'Only the expirations differ'],
      why: 'It combines a vertical spread and a calendar spread.',
    },
    {
      q: 'A long in-the-money call plus a short near-term call works like which strategy?',
      a: 'A covered call with less capital',
      x: ['A protective put', 'A long straddle'],
      why: 'The long call stands in for the shares.',
    },
    {
      q: 'The dollar loss is limited. Why can the position still be risky?',
      a: 'A decline can cost a large share of the money invested',
      x: ['The loss can exceed the debit by ten times', 'The long call has no value from the start'],
      why: 'A smaller stake can still be lost almost completely.',
    },
  ],
  'ratio-spreads': [
    {
      q: 'What creates the unlimited risk in a 1×2 call ratio spread?',
      a: 'One of the two short calls is uncovered',
      x: ['The long call expires first', 'The debit can grow'],
      why: 'The long call covers one short call. The second has nothing behind it.',
    },
    {
      q: 'Where is its maximum profit?',
      a: 'At the strike of the short calls',
      x: ['Far above all strikes', 'At zero'],
      why: 'There the long call has gained the most, and the short calls expire worthless.',
    },
    {
      q: 'How should such a position be sized?',
      a: 'For the loss in a sharp rally',
      x: ['For the maximum profit', 'By the size of the debit'],
      why: 'The small debit hides the real risk, which lies above the upper breakeven.',
    },
  ],
  backspreads: [
    {
      q: 'What is a 1×2 call backspread?',
      a: 'Selling one call and buying two at a higher strike',
      x: ['Buying one call and selling two at a higher strike', 'Buying one call and one put'],
      why: 'The second version is the ratio spread, its mirror image.',
    },
    {
      q: 'Where does it lose the most?',
      a: 'At the strike of the long calls at expiration',
      x: ['After a very large rally', 'After a collapse to zero'],
      why: 'The short call has cost money there, and the long calls are still worthless.',
    },
    {
      q: 'Which view does it suit?',
      a: 'A large, fast move is coming',
      x: ['The stock will drift slowly higher', 'The stock will not move'],
      why: 'It is long gamma and pays time decay while it waits.',
    },
  ],
  'synthetic-positions': [
    {
      q: 'Which pair makes synthetic long stock?',
      a: 'A long call and a short put at the same strike',
      x: ['A long put and a short call at the same strike', 'A long call and a long put at the same strike'],
      why: 'Together they gain and lose dollar for dollar with the shares.',
    },
    {
      q: 'How much downside risk does synthetic long stock have?',
      a: 'The same as owning the shares',
      x: ['Only the net premium', 'None, because options limit risk'],
      why: 'The short put carries the whole decline.',
    },
    {
      q: 'Why do a covered call and a short put at the same strike have the same shape?',
      a: 'Put-call parity links calls, puts and stock',
      x: ['It is a coincidence', 'Both are sold by the same broker'],
      why: 'Each can be rebuilt from the others.',
    },
  ],
};
