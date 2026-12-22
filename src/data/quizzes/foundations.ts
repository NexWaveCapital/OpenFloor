import type { QuizItem } from '../../lib/quiz';

export const foundations: Record<string, QuizItem[]> = {
  'what-is-a-financial-market': [
    {
      q: 'What does a financial market do?',
      a: 'It matches buyers and sellers and records the price they agree on',
      x: ['It sets a fair price for every asset each morning', 'It guarantees that investors make a profit'],
      why: 'Prices come from the orders of buyers and sellers. Nobody sets them centrally.',
    },
    {
      q: 'You buy a share because you expect it to rise. What does the seller believe?',
      a: 'Something different, or they would not sell at that price',
      x: ['The same as you', 'Nothing, since shares are sold by the exchange'],
      why: 'Every trade has a counterparty with their own reasons. It is worth asking what they might know.',
    },
    {
      q: 'Which of these is an asset class?',
      a: 'Commodities',
      x: ['Limit orders', 'Brokers', 'Exchanges'],
      why: 'Asset classes are groups such as stocks, bonds, currencies, commodities and derivatives.',
    },
  ],
  'primary-and-secondary-markets': [
    {
      q: 'You buy shares of a large company through your broker. How much of your money goes to the company?',
      a: 'None',
      x: ['All of it', 'Half of it', 'Only the commission'],
      why: 'That is a secondary-market trade. The money goes to the investor who sold the shares.',
    },
    {
      q: 'Which transaction takes place in the primary market?',
      a: 'A company sells new shares in an IPO',
      x: ['One investor sells shares to another', 'A trader closes a short position'],
      why: 'In the primary market, new securities are created and the issuer receives the money.',
    },
    {
      q: 'Why does an active secondary market help companies that want to raise money?',
      a: 'Investors pay more for securities that they can easily sell again',
      x: ['The company earns a fee on every trade', 'It removes the need for underwriters'],
      why: 'Being able to sell later makes new issues more attractive, which lowers the cost of raising money.',
    },
  ],
  'exchanges-and-market-participants': [
    {
      q: 'Which job belongs to an exchange?',
      a: 'Matching orders in a public order book',
      x: ['Holding your personal account', 'Recommending which shares to buy'],
      why: 'Your broker holds the account. The exchange runs the market, publishes prices and enforces its rules.',
    },
    {
      q: 'Who oversees the U.S. futures markets at the federal level?',
      a: 'The CFTC',
      x: ['The SEC', 'FINRA'],
      why: 'The SEC oversees securities such as stocks, and the CFTC oversees futures.',
    },
    {
      q: 'Which firm is involved after a trade has been made?',
      a: 'A clearing house',
      x: ['An underwriter', 'A rating agency'],
      why: 'The clearing house stands between the two sides and makes sure that both are paid.',
    },
  ],
  'retail-and-institutional-traders': [
    {
      q: 'Why do large institutions split their orders?',
      a: 'One big order would move the price against them',
      x: ['The law limits every order to 100 shares', 'Small orders are free of commission'],
      why: 'Size is a disadvantage when you need to trade quickly, so big orders are worked over hours or days.',
    },
    {
      q: 'What is a real advantage of a retail trader?',
      a: 'Being small enough to enter and leave without moving the price',
      x: ['Faster access to news', 'Better computers'],
      why: 'Flexibility and patience are the edge of a small account. Speed and information are not.',
    },
    {
      q: 'Whose money does an institutional trader usually trade?',
      a: 'Money that belongs to clients or members',
      x: ['Only their own savings', 'Money borrowed from the exchange'],
      why: 'Pension funds, mutual funds and insurers invest for other people.',
    },
  ],
  'market-makers': [
    {
      q: 'How does a market maker earn money?',
      a: 'From the spread between the prices at which it buys and sells',
      x: ['From a share of its customers’ profits', 'From dividends on every stock it quotes'],
      why: 'It buys at the bid and sells at the ask many times, in return for being ready to trade.',
    },
    {
      q: 'What is a market maker’s main risk?',
      a: 'Holding a position while price moves against it',
      x: ['Running out of customers at noon', 'Being forced to charge a wider spread'],
      why: 'This is called inventory risk. Quoting both sides means sometimes being left with the wrong one.',
    },
    {
      q: 'Markets become fast and uncertain. What usually happens to spreads?',
      a: 'They widen',
      x: ['They narrow', 'They stay the same by law'],
      why: 'More risk for the market maker means a larger price for providing immediate trades.',
    },
  ],
  'brokers-and-clearing-houses': [
    {
      q: 'A U.S. stock trade is made on Tuesday. When does it settle?',
      a: 'On Wednesday',
      x: ['On Tuesday', 'On Thursday', 'After one week'],
      why: 'U.S. stocks settle one business day after the trade, known as T+1.',
    },
    {
      q: 'Your shares lose half of their value. What does SIPC pay?',
      a: 'Nothing',
      x: ['The full loss', 'Half of the loss'],
      why: 'SIPC replaces missing assets when a broker fails, up to set limits. It never covers market losses.',
    },
    {
      q: 'What does a central counterparty do?',
      a: 'It becomes the buyer to every seller and the seller to every buyer',
      x: ['It gives trading advice to both sides', 'It decides the opening price'],
      why: 'That way, neither side depends on whether the other one can pay.',
    },
  ],
  'bid-ask-spread-and-liquidity': [
    {
      q: 'The quote is $20.00 bid and $20.04 ask. At what price can you sell right now?',
      a: '$20.00',
      x: ['$20.04', '$20.02'],
      why: 'You sell at the bid and buy at the ask. The four-cent difference is a cost.',
    },
    {
      q: 'Stock A costs $10 with a 5-cent spread. Stock B costs $200 with a 10-cent spread. Which is cheaper to trade?',
      a: 'Stock B, because its spread is a smaller share of the price',
      x: ['Stock A, because 5 cents is less than 10', 'They cost the same'],
      why: 'Compare percentages: 0.5% for A and 0.05% for B.',
    },
    {
      q: 'What does market depth decide?',
      a: 'How much you can trade near the quoted price',
      x: ['How long the market stays open', 'How much interest you pay'],
      why: 'With little depth, a larger order reaches worse prices. The difference is slippage.',
    },
  ],
  'market-limit-and-stop-orders': [
    {
      q: 'Which order guarantees that you will not pay more than a set price?',
      a: 'A limit order to buy',
      x: ['A market order to buy', 'A stop order to buy'],
      why: 'A limit order controls the price, at the risk of not being filled.',
    },
    {
      q: 'You own a stock at $50 with a stop order at $48. It opens the next day at $44. At about what price do you sell?',
      a: '$44',
      x: ['$48', '$50', 'You do not sell'],
      why: 'The stop becomes a market order at the open and fills near the price available then.',
    },
    {
      q: 'What can go wrong with a stop-limit order in a falling market?',
      a: 'Price can drop past the limit, and you still hold the stock',
      x: ['It fills far below the limit', 'It turns into a short position'],
      why: 'The limit prevents a bad fill by allowing no fill at all.',
    },
  ],
  'price-discovery': [
    {
      q: 'Good news about a large company becomes public. How long does its share price usually take to react?',
      a: 'Seconds',
      x: ['About a week', 'Until the next earnings report'],
      why: 'In liquid markets, public information is absorbed almost at once.',
    },
    {
      q: 'What is the purpose of an opening auction?',
      a: 'To gather orders and find one price for all of them',
      x: ['To sell shares that nobody wanted', 'To let the exchange choose the price'],
      why: 'Concentrating orders in one moment gives a more reliable price than many small trades.',
    },
    {
      q: 'What keeps the price of the same share close to equal on different venues?',
      a: 'Arbitrage between the venues',
      x: ['A daily meeting of the exchanges', 'A legal price limit'],
      why: 'Traders buy where it is cheaper and sell where it is dearer until the gap closes.',
    },
  ],
  'volume-and-volatility': [
    {
      q: 'A stock trades 6 million shares today. Is that a lot?',
      a: 'It depends on its average daily volume',
      x: ['Yes, anything above 1 million is a lot', 'No, anything below 10 million is little'],
      why: 'Volume only means something when it is compared with what is normal for that market.',
    },
    {
      q: 'Daily volatility is 1%. What is the approximate annual volatility?',
      a: '16%',
      x: ['252%', '12%', '1%'],
      why: 'Volatility grows with the square root of time: 1% × 15.9 ≈ 16%.',
    },
    {
      q: 'Volatility doubles, and you want the same dollar risk. What should you do?',
      a: 'Trade smaller and allow a wider stop',
      x: ['Trade larger with the same stop', 'Keep the size and tighten the stop'],
      why: 'Larger normal swings need more room, so the size has to come down to keep the risk equal.',
    },
  ],
  'bull-bear-and-sideways-markets': [
    {
      q: 'By a common rule of thumb, how far must a broad index fall for a bear market?',
      a: '20%',
      x: ['5%', '10%', '50%'],
      why: 'A fall of 20% or more over at least two months is the usual definition. A 10% fall is often called a correction.',
    },
    {
      q: 'Which pattern marks an uptrend?',
      a: 'Higher highs and higher lows',
      x: ['Lower highs and lower lows', 'Equal highs and equal lows'],
      why: 'Each push goes further than the last, and each pullback ends higher.',
    },
    {
      q: 'The hourly chart falls while the weekly chart rises. Which is right?',
      a: 'Both, because the condition depends on the timeframe',
      x: ['Only the hourly chart', 'Only the weekly chart'],
      why: 'Always say which timeframe you mean when you call a market bullish or bearish.',
    },
  ],
  'market-structure': [
    {
      q: 'What is the NBBO?',
      a: 'The best displayed bid and offer across U.S. exchanges',
      x: ['The average price of the day', 'A list of the largest brokers'],
      why: 'It is the reference price against which your fills can be checked.',
    },
    {
      q: 'How does trading in one futures contract differ from trading in a U.S. stock?',
      a: 'The future trades in one central order book',
      x: ['The future trades on many venues at once', 'The future has no order book'],
      why: 'U.S. stocks trade across exchanges, alternative systems and wholesalers. A futures contract has a single book.',
    },
    {
      q: 'Where do spot currencies trade?',
      a: 'Over the counter, with no single official price',
      x: ['On one global exchange', 'Only at central banks'],
      why: 'Banks and dealers quote their own prices, so quotes can differ slightly between them.',
    },
  ],
  'trading-sessions-and-market-hours': [
    {
      q: 'What are regular trading hours for U.S. stocks, in Eastern Time?',
      a: '9:30 a.m. to 4:00 p.m.',
      x: ['8:00 a.m. to 5:00 p.m.', '9:00 a.m. to 3:00 p.m.'],
      why: 'Trading before and after these hours is called extended-hours trading.',
    },
    {
      q: 'When is stock trading usually busiest?',
      a: 'Near the open and near the close',
      x: ['Around midday', 'Evenly through the day'],
      why: 'Volume and volatility follow a U shape, with a quiet middle of the day.',
    },
    {
      q: 'Which order type makes most sense in extended hours?',
      a: 'A limit order',
      x: ['A market order', 'A large market order split in two'],
      why: 'Spreads are wide and depth is thin, so you want control over the price. Many brokers accept only limit orders then.',
    },
  ],
  'economic-indicators': [
    {
      q: 'Inflation comes in at 3.0%, and forecasts were 3.0%. What is the usual first reaction?',
      a: 'A small one, because the number was expected',
      x: ['A large one, because 3.0% is above 2%', 'None, because trading is halted'],
      why: 'Prices respond to the surprise compared with the forecast, and to the details.',
    },
    {
      q: 'What is a leading indicator?',
      a: 'One that tends to turn before the economy does',
      x: ['One that is published first each month', 'One that confirms a change afterwards'],
      why: 'Lagging indicators, such as the unemployment rate, confirm a change later.',
    },
    {
      q: 'At what time are many major U.S. reports released?',
      a: '8:30 a.m. Eastern',
      x: ['9:30 a.m. Eastern', 'Noon Eastern', '4:00 p.m. Eastern'],
      why: 'Futures and currencies react immediately, an hour before the stock market opens.',
    },
  ],
  'gdp-inflation-and-employment': [
    {
      q: 'GDP grows 0.5% in one quarter. What is the approximate annualized rate?',
      a: '2.0%',
      x: ['0.5%', '1.5%', '6.0%'],
      why: 'U.S. headlines give the rate that would result if the quarter’s pace lasted a whole year.',
    },
    {
      q: 'Which inflation measure does the Federal Reserve use for its 2% goal?',
      a: 'The PCE price index',
      x: ['The CPI', 'The producer price index', 'The price of gold'],
      why: 'Both CPI and PCE measure consumer prices, but the goal is defined in terms of PCE.',
    },
    {
      q: 'What do “core” inflation measures leave out?',
      a: 'Food and energy',
      x: ['Housing and cars', 'Imports', 'Wages'],
      why: 'Food and energy prices swing a lot, so core measures give a steadier picture of the trend.',
    },
  ],
  'the-federal-reserve-and-interest-rates': [
    {
      q: 'What is the Fed’s main policy tool?',
      a: 'The target range for the federal funds rate',
      x: ['The daily closing level of the stock market', 'The price of Treasury bills set by law'],
      why: 'It steers this short-term rate, which influences borrowing costs across the economy.',
    },
    {
      q: 'Why do higher interest rates tend to weigh on stock prices?',
      a: 'Future profits are worth less today',
      x: ['Companies must stop paying dividends', 'Exchanges raise their fees'],
      why: 'A higher discount rate lowers the present value of future cash flows.',
    },
    {
      q: 'The Fed leaves rates unchanged and stocks move sharply. What might explain it?',
      a: 'The statement changed what investors expect next',
      x: ['The decision was kept secret', 'Stocks always fall on Fed days'],
      why: 'Markets react to the expected path of rates, so words and projections matter as much as the decision.',
    },
  ],
  'central-bank-policy': [
    {
      q: 'What does “hawkish” mean?',
      a: 'Leaning toward tighter policy',
      x: ['Leaning toward easier policy', 'Refusing to comment'],
      why: 'Hawks worry more about inflation. Doves lean toward lower rates.',
    },
    {
      q: 'The policy rate is 4% and inflation is 3%. What is the real interest rate?',
      a: 'About 1%',
      x: ['About 7%', 'About 4%', 'About −1%'],
      why: 'Real rate ≈ nominal rate − inflation: 4% − 3% = 1%.',
    },
    {
      q: 'What is quantitative easing?',
      a: 'A central bank buying assets to lower longer-term rates',
      x: ['A central bank selling its bonds', 'A cut in the number of policy meetings'],
      why: 'It uses the balance sheet and not the policy rate. Shrinking the balance sheet is called quantitative tightening.',
    },
  ],
  'global-financial-markets': [
    {
      q: 'Which period is often the busiest for currency trading?',
      a: 'The overlap of London and New York',
      x: ['The Tokyo lunch break', 'The hour after New York closes'],
      why: 'Two of the largest financial centers are open at the same time.',
    },
    {
      q: 'A U.S. investor’s European fund rises 5% in euros while the euro falls 5% against the dollar. What is the result in dollars?',
      a: 'About zero',
      x: ['About +10%', 'About +5%', 'About −10%'],
      why: 'A foreign return combines the local return with the currency move, and here they cancel.',
    },
    {
      q: 'How can an event in Asia reach U.S. stock prices before the New York open?',
      a: 'Through index futures, which trade overnight',
      x: ['It cannot', 'Through the previous day’s closing auction'],
      why: 'Futures and currencies trade almost around the clock and carry the news into the opening price.',
    },
  ],
  'asset-class-correlations': [
    {
      q: 'Two assets have a correlation of +1. What does that tell you?',
      a: 'Their returns move in the same direction in a fixed proportion',
      x: ['They move by the same amount', 'One causes the other to move'],
      why: 'Correlation says nothing about size or cause. One could move three times as much as the other.',
    },
    {
      q: 'What should correlation be calculated from?',
      a: 'Returns',
      x: ['Prices', 'Trading volume'],
      why: 'Two rising price series look related even when their daily changes have nothing in common.',
    },
    {
      q: 'You hold three positions that are highly correlated. How should you treat them?',
      a: 'As close to one larger bet',
      x: ['As three independent bets', 'As a hedge against each other'],
      why: 'They tend to win and lose together, so they offer little diversification.',
    },
  ],
};
