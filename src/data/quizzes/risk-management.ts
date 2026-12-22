import type { QuizItem } from '../../lib/quiz';

export const riskManagement: Record<string, QuizItem[]> = {
  'risk-per-trade': [
    {
      q: 'You buy 200 shares at $40 with a stop at $38. What is the planned risk, before costs?',
      a: '$400',
      x: ['$8,000', '$200', '$7,600'],
      why: 'Risk is the distance to the stop times the quantity: $2 × 200. The position value of $8,000 is a different number.',
    },
    {
      q: 'You always risk 1% of current equity. What happens to the dollar risk during a drawdown?',
      a: 'It shrinks',
      x: ['It grows', 'It stays the same'],
      why: 'One percent of a smaller account is a smaller amount, which slows the decline.',
    },
    {
      q: 'A trade planned to lose $200 loses $260. How is that recorded?',
      a: '−1.3R',
      x: ['−1.0R', '−0.77R', '−2.6R'],
      why: 'Result ÷ planned risk: −260 ÷ 200 = −1.3R.',
    },
  ],
  'position-sizing': [
    {
      q: 'You will risk $300. Entry is $60 and the stop is $57.50. How many shares?',
      a: '120',
      x: ['5', '100', '300'],
      why: 'Risk budget ÷ stop distance: $300 ÷ $2.50 = 120.',
    },
    {
      q: 'The answer to a futures sizing sum is 2.8 contracts. How many do you trade?',
      a: '2',
      x: ['3', '2.8', '28'],
      why: 'Round down, so the loss at the stop stays within the budget.',
    },
    {
      q: 'What should decide the size of a position?',
      a: 'The stop distance and a fixed risk budget',
      x: ['How confident you feel', 'How much buying power is left'],
      why: 'Conviction is not a measurement. The loss at the stop is.',
    },
  ],
  'stop-loss-placement': [
    {
      q: 'In which order do you decide?',
      a: 'Stop first, then size',
      x: ['Size first, then the stop that fits it', 'Both after the entry'],
      why: 'The stop belongs where the idea is wrong. The size then adapts to that distance.',
    },
    {
      q: 'What is ATR used for when placing a stop?',
      a: 'To check that the stop is outside normal noise',
      x: ['To predict where price will turn', 'To replace the need for a level'],
      why: 'A stop closer than ordinary movement will be hit by chance.',
    },
    {
      q: 'Price is close to your stop. Which change is acceptable?',
      a: 'None that moves the stop further away',
      x: ['A wider stop, if you still like the trade', 'Removing the stop until price recovers'],
      why: 'Stops move only in the trade’s favor. Widening one turns a planned loss into an open one.',
    },
  ],
  'risk-reward-ratio': [
    {
      q: 'Entry $50, stop $48, target $56. What is the reward-to-risk ratio?',
      a: '3',
      x: ['2', '6', '0.33'],
      why: '(56 − 50) ÷ (50 − 48) = 6 ÷ 2 = 3.',
    },
    {
      q: 'Which win rate breaks even at 1:2, before costs?',
      a: '33.3%',
      x: ['50%', '66.7%', '25%'],
      why: 'Break-even win rate = 1 ÷ (1 + payoff) = 1 ÷ 3.',
    },
    {
      q: 'You move the target twice as far away. What usually happens to the win rate?',
      a: 'It falls',
      x: ['It rises', 'It stays the same'],
      why: 'Price reaches a distant target less often before it hits the stop.',
    },
  ],
  'leverage-and-margin-risk': [
    {
      q: 'You buy $20,000 of stock with $10,000 of your own money. The stock falls 20%. What have you lost on your money?',
      a: '40%',
      x: ['20%', '10%', '80%'],
      why: 'The loss is $4,000 on $10,000 of equity.',
    },
    {
      q: 'What must a broker do before it sells your positions to cover a margin shortfall?',
      a: 'Nothing: it may act without contacting you',
      x: ['Wait five business days', 'Ask which positions you prefer to sell'],
      why: 'The margin agreement allows it, and the firm chooses what to sell.',
    },
    {
      q: 'Can you lose more than you deposited in a margin account?',
      a: 'Yes',
      x: ['No', 'Only if you trade options'],
      why: 'You owe the loan whatever happens to the shares that were bought with it.',
    },
  ],
  expectancy: [
    {
      q: 'Ten trades total +1.7R. What is the expectancy?',
      a: '+0.17R per trade',
      x: ['+1.7R per trade', '+17R per trade'],
      why: 'Add up all results and divide by the number of trades.',
    },
    {
      q: 'A strategy loses 0.1R on the average trade. Which way of sizing makes it profitable?',
      a: 'None',
      x: ['Doubling after each loss', 'Risking less after each win', 'Risking more on every trade'],
      why: 'Sizing changes how fast the account falls and how the path looks. It cannot change a negative average.',
    },
    {
      q: 'A round trip costs $15. For which planned risk is the cost the heaviest?',
      a: '$100',
      x: ['$500', '$1,000'],
      why: '$15 is 0.15R on a $100 risk and only 0.03R on a $500 risk.',
    },
    {
      q: 'After ten trades your average is +0.17R. What can you conclude?',
      a: 'Very little, because the uncertainty is far larger than the average',
      x: ['The strategy works', 'The strategy should be traded at double size'],
      why: 'With ten trades, the standard error is about 0.5R, several times the average.',
    },
  ],
  'win-rate-and-payoff': [
    {
      q: 'What is the break-even win rate at a payoff ratio of 3?',
      a: '25%',
      x: ['33%', '50%', '75%'],
      why: '1 ÷ (1 + 3) = 25%, before costs.',
    },
    {
      q: 'Two strategies have the same expectancy. One wins 75% of the time and the other 30%. How do they differ?',
      a: 'The second has longer losing streaks and deeper drawdowns',
      x: ['The first earns more over time', 'They feel the same to trade'],
      why: 'The average outcome is equal. The path to it is very different.',
    },
    {
      q: 'What does a high win rate often hide?',
      a: 'Rare losses that are much larger than the wins',
      x: ['A payoff ratio above 2', 'Very low trading costs'],
      why: 'Fading moves or selling options wins often, until one large loss arrives.',
    },
  ],
  'drawdowns-and-recovery': [
    {
      q: 'An account falls 20%. What gain brings it back to its peak?',
      a: '25%',
      x: ['20%', '40%', '22%'],
      why: '0.20 ÷ (1 − 0.20) = 25%.',
    },
    {
      q: 'You double the risk per trade from 1% to 2%. What happens to the typical drawdown?',
      a: 'It roughly doubles',
      x: ['It stays the same', 'It is cut in half'],
      why: 'In the simulation, it went from 12% to 23%.',
    },
    {
      q: 'Your account is down 12%, and testing showed typical drawdowns of 12%. What does this suggest?',
      a: 'The drawdown is within the normal range',
      x: ['The strategy has stopped working', 'It is time to double the size'],
      why: 'Compare with what testing showed before you decide that something is broken.',
    },
  ],
  'daily-loss-limits': [
    {
      q: 'Your daily limit is 3R. Closed trades stand at −2R and an open trade risks 1R. May you open another?',
      a: 'No, open risk counts toward the limit',
      x: ['Yes, because only −2R has been lost', 'Yes, at half size'],
      why: 'If the open trade is stopped out, the day is already at −3R.',
    },
    {
      q: 'What did the simulation show for a perfectly disciplined trader?',
      a: 'The limit costs a little and removes the worst days',
      x: ['The limit raises the average result', 'The limit has no effect'],
      why: 'It skips some good trades. It pays off for traders whose decisions get worse after losses.',
    },
    {
      q: 'What is the strongest way to make a daily limit hold?',
      a: 'Let the platform block new orders',
      x: ['Promise yourself to stop', 'Raise the limit on bad days'],
      why: 'A rule that you can break in the moment tends to be broken in the moment.',
    },
  ],
  'correlation-risk': [
    {
      q: 'Five equal positions have a correlation of 0.7 with each other. How many independent positions is that like?',
      a: 'About 1.3',
      x: ['About 5', 'About 3.5'],
      why: '5 ÷ (1 + 4 × 0.7) = 5 ÷ 3.8 ≈ 1.3.',
    },
    {
      q: 'What tends to happen to correlations between stocks in a sharp market fall?',
      a: 'They rise',
      x: ['They fall to zero', 'They turn negative'],
      why: 'Diversification weakens when it is needed most.',
    },
    {
      q: 'Two stocks in one industry give the same signal, and your group limit allows 1% more risk. What is a sound choice?',
      a: 'Take both at 0.5% each',
      x: ['Take both at 1% each', 'Take both at 2% each to diversify'],
      why: 'Splitting keeps the market risk the same and lowers the damage from a surprise at one company.',
    },
  ],
  'portfolio-heat': [
    {
      q: 'What is portfolio heat?',
      a: 'The loss if every open stop were hit at once',
      x: ['The total value of all positions', 'The largest loss of the past year'],
      why: 'It shows how much is at risk right now, across all positions.',
    },
    {
      q: 'You bought at $50, price is $56 and the stop is at $52. You hold 400 shares. What is the heat, measured from the current price?',
      a: '$1,600',
      x: ['$0', '$2,400', '$800'],
      why: '(56 − 52) × 400 = $1,600. Measured from the entry, none of the original capital is at risk.',
    },
    {
      q: 'What does heat leave out?',
      a: 'Losses from gaps beyond the stops',
      x: ['Positions with stops above the entry', 'Short positions'],
      why: 'It assumes that every stop fills at its price, so add an allowance for positions held overnight.',
    },
  ],
  'gap-and-overnight-risk': [
    {
      q: 'You buy at $36.46 with a stop at $35.90. The stock opens at $35.20. What is the loss in R?',
      a: 'About 2.25R',
      x: ['1R', 'About 0.5R', 'About 5R'],
      why: '$1.26 lost ÷ $0.56 planned = 2.25.',
    },
    {
      q: 'Two trades both risk 1%. One has a stop $0.50 away and the other $2.00 away. Which one loses more in a 10% gap?',
      a: 'The one with the $0.50 stop, because its position is larger',
      x: ['The one with the $2.00 stop', 'Both lose 1%'],
      why: 'A tight stop allows a bigger position, and a gap hits the whole position value.',
    },
    {
      q: 'Which choice truly limits the loss while you keep the full position?',
      a: 'Buying a protective put',
      x: ['A stop-limit order', 'A tighter stop'],
      why: 'The put gives the right to sell at its strike, wherever the stock opens.',
    },
  ],
  'slippage-and-liquidity-risk': [
    {
      q: 'The best offer is $20.02. Your order fills at an average of $20.05. What is the slippage per share?',
      a: '$0.03',
      x: ['$20.05', '$0.07', 'Zero'],
      why: 'It is the difference between the price you expected and the price you got.',
    },
    {
      q: 'You hold 200,000 shares of a stock that trades 400,000 a day, and you want to be at most 10% of volume. How long does it take to sell?',
      a: '5 days',
      x: ['Half a day', '2 days', '20 days'],
      why: '10% of 400,000 is 40,000 shares a day, and 200,000 ÷ 40,000 = 5.',
    },
    {
      q: 'What happened to many stocks on the afternoon of May 6, 2010?',
      a: 'Liquidity vanished, and some trades took place at absurd prices',
      x: ['Trading was calm all day', 'Exchanges closed at noon'],
      why: 'More than 20,000 trades were executed over 60% away from values moments before.',
    },
  ],
  'event-risk': [
    {
      q: 'A stock at $80 is expected to move 8% on earnings. You want to lose at most about $500 on such a move. How many shares?',
      a: '78',
      x: ['250', '500', '625'],
      why: '8% of $80 is $6.40, and $500 ÷ $6.40 ≈ 78.',
    },
    {
      q: 'When should you decide whether to hold through an earnings report?',
      a: 'Before you enter the trade',
      x: ['A minute before the report', 'After the report'],
      why: 'With a position open and the clock running, the decision is harder and usually worse.',
    },
    {
      q: 'What protects against an event that is on no calendar?',
      a: 'Low leverage and a cap on each position',
      x: ['A tight stop', 'Reading more news'],
      why: 'In January 2015, stops on the Swiss franc were useless because there were almost no prices in between.',
    },
  ],
  'tail-risk': [
    {
      q: 'What are fat tails?',
      a: 'Extreme moves happen more often than a normal curve predicts',
      x: ['Markets rise more often than they fall', 'Large companies are riskier than small ones'],
      why: 'Models based on the bell curve badly understate the chance of extreme days.',
    },
    {
      q: 'A fund has gained 2% a month for two years without a loss. What should you ask?',
      a: 'What kind of day would cause a large loss?',
      x: ['How fast can I invest more?', 'Which month was the best?'],
      why: 'Strategies that hide a rare large loss look perfect until it arrives.',
    },
    {
      q: 'An account of $100,000 controls $220,000 of stocks and futures. What does a 20% fall in all of it cost?',
      a: '44% of the account',
      x: ['20% of the account', '10% of the account'],
      why: '20% of $220,000 is $44,000.',
    },
  ],
  'risk-of-ruin': [
    {
      q: 'What decides the risk of ruin for a strategy with an advantage?',
      a: 'Above all, the risk per trade',
      x: ['The time of day', 'The number of indicators'],
      why: 'At a 52% win rate on even bets, going from 2% to 10% risk raises it from about 2% to about 45%.',
    },
    {
      q: 'What is the long-run risk of ruin without any advantage?',
      a: '100%',
      x: ['50%', '0%, if the bets are small'],
      why: 'Smaller bets only make it take longer.',
    },
    {
      q: 'How do sensible traders treat the full Kelly fraction?',
      a: 'As a limit to stay far below',
      x: ['As the recommended size', 'As a minimum'],
      why: 'It assumes that you know your odds exactly, and it comes with very deep drawdowns.',
    },
  ],
};
