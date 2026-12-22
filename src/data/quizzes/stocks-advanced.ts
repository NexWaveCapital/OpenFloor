/** Self-check questions for the advanced stock lessons. */
import type { QuizItem } from '../../lib/quiz';

export const stocksAdvanced: Record<string, QuizItem[]> = {
  'institutional-ownership': [
    {
      q: 'A fund’s Form 13F for the quarter ending September 30 appears on November 14. What does it show?',
      a: 'Its long positions on September 30, which may have changed since',
      x: ['Its positions on November 14', 'All its trades during the quarter', 'Its long and short positions on September 30'],
      why: 'A 13F is a snapshot of long positions at the end of the quarter. It leaves out shorts, trades within the quarter and anything that happened afterwards.',
    },
    {
      q: 'A company has 49.5 million shares outstanding, and insiders who rarely sell hold 8.9 million. Institutions hold 31.7 million. What share of the float is that?',
      a: 'About 78%',
      x: ['About 64%', 'About 18%', 'About 82%'],
      why: 'The float is 49.5 − 8.9 = 40.6 million shares, and 31.7 ÷ 40.6 is 78%. Dividing by all shares outstanding would give 64%.',
    },
    {
      q: 'A holder wants to sell 2,970,000 shares and stay below 15% of a daily volume of 450,000. How long does it take?',
      a: 'About 44 trading days',
      x: ['About 7 trading days', 'About 20 trading days', 'About 15 trading days'],
      why: '15% of 450,000 is 67,500 shares a day, and 2,970,000 ÷ 67,500 = 44. Selling the whole position quickly would push the price down.',
    },
    {
      q: 'Which filing suggests that a new 7% holder may try to influence the company?',
      a: 'Schedule 13D',
      x: ['Schedule 13G', 'Form 13F', 'Form 4'],
      why: 'Holders above 5% who may seek influence file a 13D, which states their purpose. Passive holders can use the shorter 13G.',
    },
  ],
  'sector-rotation': [
    {
      q: 'What must be true of a market for a strength-based rotation rule to beat an equal mix?',
      a: 'Sectors that led recently must tend to keep leading for a while',
      x: ['All sectors must rise together', 'The economy must be in recession', 'Sector returns must be random from month to month'],
      why: 'The rule buys past leaders. In the simulated market without persistence it lagged the equal mix in 85 of 100 runs, because trading costs and bigger swings remained.',
    },
    {
      q: 'Why is a rotation plan based on business-cycle phases hard to follow in real time?',
      a: 'Turning points are identified months later, and the sector pattern is weak',
      x: ['Sector funds do not exist for most sectors', 'Regulators do not allow it', 'Defensive sectors always lead'],
      why: 'The recession that began in December 2007 was announced in December 2008. Research also found no systematic sector performance by phase.',
    },
    {
      q: 'A sector returned +7% over six months while the index returned +5%. What is its relative strength over the period?',
      a: '+2 points',
      x: ['+7 points', '+12 points', '−2 points'],
      why: 'Relative strength compares with the index: 7 − 5 = 2 points. A sector can also have negative relative strength while its price rises.',
    },
  ],
  'market-breadth': [
    {
      q: 'An index rises 0.4% while eight of its ten members fall. How is that possible?',
      a: 'The two rising stocks have large weights',
      x: ['The index must contain an error', 'The index is equal-weighted', 'Falling stocks are removed from the index each day'],
      why: 'A cap-weighted index gives the largest companies the most influence. The equal-weighted average of the same stocks was −0.45% in the example.',
    },
    {
      q: 'Today 320 stocks rose and 180 fell. What happens to the advance-decline line?',
      a: 'It rises by 140',
      x: ['It rises by 320', 'It falls by 180', 'It is reset to 140'],
      why: 'The line adds advances minus declines, 320 − 180 = 140, to its running total.',
    },
    {
      q: 'The index makes a new high and the advance-decline line does not. What does that tell you?',
      a: 'Fewer stocks are carrying the advance',
      x: ['The index will fall within days', 'The index is wrong', 'Most stocks are at new highs'],
      why: 'It is a breadth divergence. It describes a narrow market and gives no date for a reversal. Narrow markets can last a long time.',
    },
  ],
  'relative-strength': [
    {
      q: 'The index falls 5% and a stock falls 2%. What does the stock’s relative strength line do?',
      a: 'It rises',
      x: ['It falls', 'It stays level', 'It cannot be calculated on a falling day'],
      why: 'The line is the stock divided by the index: 0.98 ÷ 0.95 is above 1. A relative strength line can rise while the price falls.',
    },
    {
      q: 'A stock with a beta of 1.8 gains 18% while the index gains 10%. How much is left after taking out beta?',
      a: '0 points',
      x: ['8 points', '18 points', '1.8 points'],
      why: 'Beta alone explains 1.8 × 10% = 18%. The stock only amplified the market, and it would be expected to do the same on the way down.',
    },
    {
      q: 'When have the worst crashes of momentum strategies happened?',
      a: 'When the market rebounded after a long decline',
      x: ['At the end of calm rising markets', 'In months with few trades', 'Whenever interest rates rise'],
      why: 'Fourteen of the 15 worst months followed two-year market declines. In spring 2009 past losers gained 163% while past winners gained 8%.',
    },
  ],
  correlation: [
    {
      q: 'The market’s volatility rises from 12% to 40% and nothing changes at the companies. What happens to correlations between stocks?',
      a: 'They rise, because the shared market part grows',
      x: ['They fall, because prices move more', 'They stay the same', 'They become negative'],
      why: 'Correlation depends on how large the shared part is compared with each stock’s own movement. In the simulation the average went from 0.31 to 0.76.',
    },
    {
      q: 'A stock has a correlation of 0.6 with the index. How much of its variance comes from the market?',
      a: '36%',
      x: ['60%', '40%', '64%'],
      why: 'R-squared is the correlation squared: 0.6 × 0.6 = 0.36. The other 64% belongs to the company and its industry.',
    },
    {
      q: 'Stocks each have 35% volatility and a correlation of 0.6 with each other. What is the lowest volatility a portfolio of many of them can reach?',
      a: 'About 27%',
      x: ['About 5%', '0%', 'About 12%'],
      why: 'The limit is volatility × √correlation = 35% × 0.775 = 27.1%. Adding more of the same kind of stock cannot remove what they share.',
    },
    {
      q: 'Why should correlation be measured on returns and not on prices?',
      a: 'Any two stocks with a long upward trend have correlated prices',
      x: ['Prices are not published for all stocks', 'Returns are always positive', 'Correlation cannot be calculated on prices'],
      why: 'A shared upward drift makes price levels look related even if the daily moves have nothing in common.',
    },
  ],
  'advanced-valuation': [
    {
      q: 'The safe rate is 4%, the equity risk premium 5% and beta 1.1. What is the cost of equity?',
      a: '9.5%',
      x: ['9.0%', '10.1%', '5.5%'],
      why: 'Cost of equity = 4% + 1.1 × 5% = 9.5%. Blending in the cheaper after-tax debt brings the total cost of capital to about 9.0%.',
    },
    {
      q: 'A company earns 20.6% on invested capital and reinvests 32.6% of its profit. What growth does that support?',
      a: 'About 6.7% a year',
      x: ['About 20.6% a year', 'About 32.6% a year', 'About 12% a year'],
      why: 'Growth = reinvestment × return = 0.326 × 20.6% = 6.7%. A forecast of 10% needs more investment or a higher return on it.',
    },
    {
      q: 'A company earns 6% on new investments and its cost of capital is 9%. What does faster growth do to its value?',
      a: 'It lowers the value',
      x: ['It raises the value', 'It has no effect', 'It raises the value only if earnings per share grow'],
      why: 'Each dollar invested earns less than investors require. Earnings can still grow while value is destroyed.',
    },
    {
      q: 'Three cases value a share at $20.55, $32.97 and $47.81, with chances of 30%, 50% and 20%. What is the expected value?',
      a: '$32.21',
      x: ['$33.78', '$32.97', '$47.81'],
      why: '0.3 × 20.55 + 0.5 × 32.97 + 0.2 × 47.81 = 32.21. A simple average of the three would ignore how likely each one is.',
    },
  ],
  'earnings-analysis': [
    {
      q: 'A company beats EPS by three cents, but operating income is below the estimate. What should you check first?',
      a: 'The tax rate and the share count',
      x: ['The dividend', 'The stock’s 52-week high', 'The number of analysts'],
      why: 'Below operating income, only interest, tax and shares are left. In the example, a low tax rate and buybacks turned a three-cent miss into a three-cent beat.',
    },
    {
      q: 'Net income is 100, operating cash flow is 126.8 and average assets are 760. What is the accrual ratio, and is it a warning?',
      a: '−3.5%, and it is a healthy sign',
      x: ['+3.5%, and it is a warning', '−26.8%, and it is a warning', '+16.7%, and it is a healthy sign'],
      why: '(100 − 126.8) ÷ 760 = −3.5%. Cash came in ahead of profit. A large positive ratio would mean that profit has not turned into cash.',
    },
    {
      q: 'Why can a stock fall after a company beats the estimate?',
      a: 'The guidance for coming quarters was below what the market expected',
      x: ['Beats are not allowed to move the price', 'The stock always falls after earnings', 'The estimate is published after the report'],
      why: 'The price reflects years of expected profit. A lower outlook touches all of them, while one quarter is a small part.',
    },
    {
      q: 'What does recent research say about prices drifting after an earnings surprise?',
      a: 'It is disputed, especially for large stocks',
      x: ['It is guaranteed for 60 days', 'It was never found in any study', 'It exists only in large stocks'],
      why: 'Older studies found a drift. One recent study finds that it has been gone from large stocks since about 2006, and others disagree.',
    },
  ],
  'portfolio-construction': [
    {
      q: 'Five stocks have equal weights, and one is far more volatile than the others. What is true of its share of the risk?',
      a: 'It is well above 20%',
      x: ['It is exactly 20%', 'It is below 20%', 'It cannot be measured'],
      why: 'Equal money is not equal risk. In the example the chip maker had 20% of the money and 37.6% of the risk.',
    },
    {
      q: 'Five holdings of $20,000. One doubles and the others do not move. What is its weight now?',
      a: '33.3%',
      x: ['40%', '25%', '20%'],
      why: '$40,000 out of $120,000 is one third. The total also grew, so the weight does not double.',
    },
    {
      q: 'What did research find when it compared 14 optimization models with equal weights?',
      a: 'None beat equal weights consistently',
      x: ['All of them won clearly', 'Optimizers need only two years of data', 'Equal weights lost in every data set'],
      why: 'Errors in the estimated returns outweigh the benefit of optimizing. The authors estimated that about 3,000 months of data would be needed for 25 assets.',
    },
  ],
  'hedging-a-stock-portfolio': [
    {
      q: 'A $250,000 portfolio has a beta of 1.15. How much of the index does it behave like?',
      a: '$287,500',
      x: ['$250,000', '$217,391', '$37,500'],
      why: '250,000 × 1.15 = 287,500. This is the amount to hedge if you want to remove all of the market exposure.',
    },
    {
      q: 'One investor sells part of the stocks, another shorts index futures for the same exposure. When does the futures hedge do better?',
      a: 'When the stocks beat what their beta predicts',
      x: ['Whenever the market falls', 'Whenever the market rises', 'Always'],
      why: 'Both have the same market exposure. The hedge keeps the stock-specific result at full size, which helps if the picks are good and hurts if they are bad.',
    },
    {
      q: 'The index falls 3% and then rises 3.09%, back to its start. What does a fund with −1 times the daily return do over the two days?',
      a: 'It loses a little',
      x: ['It is exactly unchanged', 'It gains a little', 'It gains 3%'],
      why: '1.03 × (1 − 0.0309) is about 0.998. The daily reset makes the fund drift when the index swings back and forth.',
    },
    {
      q: 'A portfolio has 20% volatility and a correlation of 0.70 with the index. What volatility is left after a full hedge?',
      a: 'About 14%',
      x: ['0%', 'About 6%', 'About 20%'],
      why: '20% × √(1 − 0.70²) = 14.3%. A hedge removes only what the portfolio shares with the index.',
    },
  ],
  'position-sizing-for-stock-traders': [
    {
      q: 'The four limits allow 250, 300, 6,000 and 66 shares. How many do you buy?',
      a: '66',
      x: ['250', 'The average of the four', '300'],
      why: 'The smallest limit wins. Here it is the gap limit: a failed trial could open the stock 60% lower, far below any stop.',
    },
    {
      q: 'Why can the risk-to-stop rule lead to too much money in one stock?',
      a: 'A tight stop divides the risk by a small number',
      x: ['It ignores the entry price', 'It rounds up', 'It uses the average volume'],
      why: 'With a $4 stop on an $80 stock, 1% risk of a $50,000 account allows 125 shares, or $10,000. A maximum weight limits that.',
    },
    {
      q: 'You hold 60 shares bought at $50 with a stop at $46. You add 60 at $53 and raise the stop for all to $49.50. What is at risk now?',
      a: '$240, the same as before',
      x: ['$480', '$420', '$120'],
      why: 'The average cost is $51.50, so 120 × $2.00 = $240. Before, it was 60 × $4.00 = $240.',
    },
    {
      q: 'A stop order is set at $23 and the stock opens at $10. What price do you get?',
      a: 'About $10',
      x: ['$23', '$16.50', 'The trade is canceled'],
      why: 'A stop becomes a market order once triggered and fills at the next available price. Only a smaller position limits this loss.',
    },
  ],
  'algorithmic-trading': [
    {
      q: 'What does an execution algorithm decide?',
      a: 'How to split and time an order that has already been decided',
      x: ['Which stocks to buy', 'What a company is worth', 'When to pay dividends'],
      why: 'Execution algorithms aim for low trading costs. Strategy algorithms decide what to trade.',
    },
    {
      q: 'Why does a TWAP order take a larger share of the volume at midday than at the open?',
      a: 'Its slices are equal while market volume is lower at midday',
      x: ['It trades faster at midday', 'Exchanges give it priority at midday', 'It stops at the open'],
      why: 'Equal slices meet a U-shaped volume pattern. In the example the share went from 2.7% to 7.7%. A VWAP order follows the pattern and stays near 5%.',
    },
    {
      q: 'What was missing at Knight Capital in August 2012?',
      a: 'Controls that would have stopped the faulty orders',
      x: ['Customers', 'A fast enough computer', 'A license to trade'],
      why: 'Old code sent more than 4 million orders in 45 minutes and lost over $460 million. Limits on orders, positions and losses exist for this case.',
    },
    {
      q: 'You buy 200 shares of a stock that trades 2.4 million a day. What is likely to be your largest trading cost?',
      a: 'The bid-ask spread',
      x: ['Market impact', 'The cost of co-located servers', 'Exchange membership'],
      why: 'At less than 0.01% of the day’s volume, such an order hardly moves the price. Impact matters for orders that are large compared with volume.',
    },
  ],
  backtesting: [
    {
      q: 'You test a rule that buys the biggest losers, using only stocks that still trade today. What is the likely error?',
      a: 'The result is too good, because failed companies are missing',
      x: ['The result is too bad, because losers are excluded', 'There is no error if ten years are used', 'The result is too good, because dividends are missing'],
      why: 'This is survivorship bias. In the simulation the same rule returned 10.7% a year on survivors and 4.5% with every company included.',
    },
    {
      q: 'Which list should a test of large stocks use in 2015?',
      a: 'The index members as they were in 2015',
      x: ['Today’s index members', 'The 40 largest companies today', 'Only companies that existed in both years'],
      why: 'Today’s list contains knowledge of who became successful. In the example, picking the future’s largest companies returned 36.5% a year with no rule at all.',
    },
    {
      q: 'Results for the quarter ending September 30 were published on November 5. When may a backtest use them?',
      a: 'From November 5 at the earliest',
      x: ['From September 30', 'From October 1', 'At any time during the year'],
      why: 'Before publication nobody could have traded on them. Using them earlier is look-ahead bias.',
    },
    {
      q: 'You run your test program with random stock picks and they beat the market by 6% a year. What does this suggest?',
      a: 'The data or the program is biased',
      x: ['Random picking works', 'The market is inefficient', 'Costs are too high'],
      why: 'Random picks should earn about the average return less costs. If they do much better, every other result from the same setup is suspect too.',
    },
  ],
  'trading-systems': [
    {
      q: 'Which of these is a complete trading system?',
      a: 'Rules for universe, entry, exit, size, limits and execution',
      x: ['A signal that says when to buy', 'A list of favorite stocks', 'A broker’s research report'],
      why: 'An entry signal leaves open how many shares to buy, which of several signals to take, when to sell and what happens when the market falls.',
    },
    {
      q: 'In the example, removing the sector limit raised the return in one market and lowered it in another. What should you conclude?',
      a: 'One test is not enough to drop a safety rule',
      x: ['The limit should be dropped', 'The second market is wrong', 'Sector limits always raise returns'],
      why: 'Changing a rule because it cost money in one history fits the system to that history.',
    },
    {
      q: 'The best tenth of the trades made 212R and the whole system 120R. What follows?',
      a: 'Without those few trades the system would have lost money',
      x: ['The other trades made 332R', 'Most trades were winners', 'The system should trade only its best tenth'],
      why: 'The other nine tenths lost 92R together. You cannot know in advance which trades will be large, so skipping signals is costly.',
    },
    {
      q: 'What happened to the trend system in simulated markets without trends?',
      a: 'It earned much less than simply holding the stocks',
      x: ['It earned the same as with trends', 'It avoided all drawdowns', 'It doubled its return'],
      why: 'It returned 3.2% a year on average against 8.2% for holding. The rules depend on trends and cannot create them.',
    },
  ],
};
