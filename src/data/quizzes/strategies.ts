import type { QuizItem } from '../../lib/quiz';

export const strategies: Record<string, QuizItem[]> = {
  'what-makes-a-trading-strategy': [
    {
      q: 'Which entry rule is testable?',
      a: 'Buy when the close is above the highest high of the last 20 days',
      x: ['Buy when the stock looks strong', 'Buy when momentum feels right'],
      why: 'Two people would mark the same bars on the chart. The other rules depend on opinion.',
    },
    {
      q: 'What is an edge?',
      a: 'A positive average result per trade after costs',
      x: ['A win rate above 50%', 'A strategy that never has a losing month'],
      why: 'It should also have a reason behind it. Losing periods are part of every strategy.',
    },
    {
      q: 'Which question is missing: what to trade, when to enter, when to exit if wrong, when to exit if right?',
      a: 'How much to risk',
      x: ['Which news site to read', 'Which platform to use'],
      why: 'Without a size rule, one trade can undo the other four answers.',
    },
  ],
  'entry-exit-and-invalidation-rules': [
    {
      q: 'What should be decided first?',
      a: 'The price at which the idea is wrong',
      x: ['The number of shares', 'The profit you want'],
      why: 'The invalidation point sets the stop, and the stop sets the size.',
    },
    {
      q: 'What did the same entry with different exit rules show?',
      a: 'Results from a small loss to a large gain',
      x: ['Almost identical results', 'That exits do not matter'],
      why: 'They ranged from −0.70R to +8.63R in the lesson’s example.',
    },
    {
      q: 'Which exit suits a mean-reversion trade?',
      a: 'A target at the average',
      x: ['A wide trailing stop that lets the trade run for months', 'No exit until the next signal'],
      why: 'The idea is that price returns to its average. Once it has, the reason for the trade is gone.',
    },
  ],
  'choosing-a-timeframe': [
    {
      q: 'Costs are $0.02 per share. On which trade do they weigh the most?',
      a: 'One with a $0.10 stop',
      x: ['One with a $1.00 stop', 'One with a $5.00 stop'],
      why: 'They are 20% of a $0.10 risk and 2% of a $1.00 risk.',
    },
    {
      q: 'A typical one-day move is $2. What is a typical four-day move, using the square root of time?',
      a: '$4',
      x: ['$8', '$2', '$16'],
      why: 'The square root of 4 is 2, so the move doubles.',
    },
    {
      q: 'A day trade is losing at the close. You decide to call it a swing trade. What is wrong with that?',
      a: 'The timeframe changed to avoid taking the loss',
      x: ['Swing trades are illegal in day-trading accounts', 'Nothing, if the stock is good'],
      why: 'The stop and size were planned for another trade.',
    },
  ],
  'trend-following': [
    {
      q: 'What does the result of a trend-following strategy usually depend on?',
      a: 'A few large winners',
      x: ['A high win rate', 'Many small winners'],
      why: 'Most trades can lose, so missing one big trend changes the whole result.',
    },
    {
      q: 'Which market causes the most losses?',
      a: 'One that moves sideways',
      x: ['One that rises steadily', 'One that falls steadily'],
      why: 'Signals reverse again and again, and each one costs a small loss.',
    },
    {
      q: 'How do trend followers make losing stretches survivable?',
      a: 'Small equal risk across many different markets',
      x: ['Larger positions after each loss', 'Taking profits early'],
      why: 'Some markets may trend while others do not.',
    },
  ],
  'breakout-trading': [
    {
      q: 'Where does the stop of a breakout trade belong?',
      a: 'Where the escape from the range has clearly failed',
      x: ['Exactly at the breakout level', 'At a round dollar amount of loss'],
      why: 'Price often tests the level again, so a stop right there is hit by ordinary movement.',
    },
    {
      q: 'What do you give up by waiting for a retest?',
      a: 'The strongest moves, which never come back',
      x: ['The closer stop', 'The better price'],
      why: 'A retest entry has a better price and a closer stop when it happens at all.',
    },
    {
      q: 'A breakout came on nearly three times normal volume. Will it work?',
      a: 'It may still fail',
      x: ['Yes, volume guarantees it', 'No, high volume is a bad sign'],
      why: 'Volume supports a breakout. One of the losing trades in the lesson came on 2.75 times normal volume.',
    },
  ],
  'pullback-trading': [
    {
      q: 'Which three definitions does a pullback rule need?',
      a: 'Trend, pullback and resumption signal',
      x: ['News, volume and price', 'Support, resistance and VWAP'],
      why: 'Without a resumption signal, you are only buying a falling price.',
    },
    {
      q: 'Why does the stop go below the low of the pullback?',
      a: 'A new low means that the pause has become something else',
      x: ['It is always the cheapest place', 'The exchange requires it'],
      why: 'That is where the idea of a pause in a trend is wrong.',
    },
    {
      q: 'Half of the trades lost, and the rule still made money. How?',
      a: 'Winners were about twice the size of losses',
      x: ['Losses were not counted', 'The size was doubled after each loss'],
      why: 'Four of eight trades failed in the example, for a total of +4.16R.',
    },
  ],
  'range-trading': [
    {
      q: 'When may you treat a market as a range?',
      a: 'After at least two touches of each side',
      x: ['After one quiet day', 'As soon as a moving average is flat'],
      why: 'Both edges need evidence before you can trade between them.',
    },
    {
      q: 'Price is in the middle of the range. What do you do?',
      a: 'Nothing',
      x: ['Buy half a position', 'Sell short'],
      why: 'There the distance to the target is no larger than the distance to the stop.',
    },
    {
      q: 'The range breaks and your stop is hit. What next?',
      a: 'Take the loss and stop trading the old levels',
      x: ['Buy again at the same level', 'Move the stop and wait'],
      why: 'Every range ends one day. The old edge may now work from the other side.',
    },
  ],
  'mean-reversion': [
    {
      q: 'What is the typical pattern of results?',
      a: 'Many small wins and a few large losses',
      x: ['Few large wins and many small losses', 'Wins and losses of equal size'],
      why: 'The large losses arrive when a range turns into a trend.',
    },
    {
      q: 'Why does this strategy need a fixed stop more than most?',
      a: 'Its own logic says to hold or buy more as the loss grows',
      x: ['It trades more often', 'Its winners are too large'],
      why: 'The further price falls, the “cheaper” it looks by the rule.',
    },
    {
      q: 'RSI has been above 70 for two weeks in a strong uptrend. What does that show?',
      a: 'Overbought can persist',
      x: ['A fall must follow this week', 'The indicator is broken'],
      why: 'In the lesson, seven shorts in a row failed in a trending market.',
    },
  ],
  'momentum-trading': [
    {
      q: 'How does momentum differ from trend following?',
      a: 'It ranks markets against each other',
      x: ['It uses no price data', 'It buys what has fallen the most'],
      why: 'Trend following judges each market on its own.',
    },
    {
      q: 'Over which horizon does research support momentum?',
      a: '3 to 12 months',
      x: ['A few minutes', '10 years'],
      why: 'Part of the effect tends to reverse over longer periods.',
    },
    {
      q: 'When did momentum strategies have their worst losses?',
      a: 'In sharp rebounds after large declines',
      x: ['In steady uptrends', 'In quiet summers'],
      why: 'The past losers rose fastest, and the strategy was short them or did not own them.',
    },
  ],
  'opening-range-breakouts': [
    {
      q: 'What happens to a breakout rule on a balanced day?',
      a: 'It can lose on both sides',
      x: ['It wins on both sides', 'It never triggers'],
      why: 'Price leaves the range, comes back, and leaves on the other side. A daily trade limit caps the damage.',
    },
    {
      q: 'What does a closer stop change?',
      a: 'Winners get larger in R, with more losing trades and higher cost per R',
      x: ['Winners get larger in R, with no drawback', 'The win rate rises'],
      why: 'Ordinary movement hits a close stop more often, and fixed costs are a bigger part of a small risk.',
    },
    {
      q: 'A rule made money in six example sessions. What does that prove?',
      a: 'Nothing about future profit',
      x: ['That the rule has an edge', 'That it works in every market'],
      why: 'Six sessions can show how a rule behaves. Hundreds are needed to measure it.',
    },
  ],
  'vwap-strategies': [
    {
      q: 'Price crosses a flat VWAP many times. Which type of rule suits this session?',
      a: 'Reversion toward VWAP',
      x: ['Pullbacks in the direction of the slope', 'Neither can be tried'],
      why: 'Many crosses and a flat line mark a balanced day.',
    },
    {
      q: 'Why should you not run the pullback and the reversion rule on the same signal?',
      a: 'They call for opposite trades',
      x: ['VWAP can be used only once a day', 'They need different brokers'],
      why: 'One joins the move and the other fades it.',
    },
    {
      q: 'What happened to the reversion rule on the trending day?',
      a: 'It lost several R',
      x: ['It made its best result', 'It gave no signals'],
      why: 'It made +5.07R on a balanced day and lost 3.82R on the trending one.',
    },
  ],
  'gap-strategies': [
    {
      q: 'A stock closed at $50, opens at $53, and its ATR is $2. How large is the gap?',
      a: '1.5 ATR',
      x: ['3 ATR', '0.67 ATR', '6 ATR'],
      why: '$3 ÷ $2 = 1.5. Measuring in ATRs allows a comparison between stocks.',
    },
    {
      q: 'Which gap suits a fade best?',
      a: 'A small one without news',
      x: ['A large one after strong earnings', 'Any gap, because all gaps fill'],
      why: 'News gaps have a reason to continue. “Gaps fill” ignores how long it takes and what the exceptions cost.',
    },
    {
      q: 'Why wait for a break of the opening range before you act?',
      a: 'It avoids some full losses, for a slightly worse price',
      x: ['It always gives a better price', 'Orders are not accepted before it'],
      why: 'The confirmation costs a little on good days.',
    },
  ],
  'writing-a-trading-plan': [
    {
      q: 'Which line belongs in a plan?',
      a: 'Risk 0.5% of equity per trade, at most 3 trades a day',
      x: ['Be careful with risk', 'Trade only the best setups'],
      why: 'A rule without a number cannot be checked.',
    },
    {
      q: 'You lost four trades in a row on Wednesday and want to change the entry rule. When do you do it?',
      a: 'At the next scheduled review',
      x: ['Right away', 'After the next winning trade'],
      why: 'Changes made under stress tend to react to noise.',
    },
    {
      q: 'Which change may be made at once?',
      a: 'Lowering the daily loss limit',
      x: ['Raising the risk per trade', 'Adding a new market'],
      why: 'Tightening a safety limit is the exception to the review rule.',
    },
  ],
  'backtesting-basics': [
    {
      q: 'A signal uses today’s closing price. At which price should the test fill the order?',
      a: 'The next available price, such as tomorrow’s open',
      x: ['Today’s open', 'Today’s low'],
      why: 'You cannot trade on information before it exists. That error turned 5.3% a year into 19.8% in the lesson.',
    },
    {
      q: 'What should you write down before looking at any result?',
      a: 'The question, the rules and the dates',
      x: ['The profit you expect', 'The best settings'],
      why: 'Otherwise it is easy to adjust them until the result looks good.',
    },
    {
      q: 'What can a backtest do reliably?',
      a: 'Reject an idea',
      x: ['Promise future profits', 'Remove the need for risk limits'],
      why: 'An idea that fails on past data can be dropped. One that passes still has to prove itself on new data.',
    },
  ],
  'forward-testing-and-paper-trading': [
    {
      q: 'What makes a forward test stronger than a backtest?',
      a: 'The prices did not exist when the rules were written',
      x: ['It uses more data', 'It has no costs'],
      why: 'Rules cannot have been fitted to prices that came later.',
    },
    {
      q: 'What does paper trading hide?',
      a: 'Emotion, queue position and slippage',
      x: ['Entry signals', 'The size of the stop'],
      why: 'Simulated fills are often better than real ones, and simulated losses do not hurt.',
    },
    {
      q: 'After 30 paper trades you have a small loss. What can you judge fairly?',
      a: 'How well you followed the rules',
      x: ['Whether the strategy has an edge', 'What next year will bring'],
      why: 'With 30 trades, good strategies often show a loss and poor ones a profit.',
    },
  ],
  'strategy-performance-metrics': [
    {
      q: 'A strategy wins 80% of the time. What do you need to know next?',
      a: 'The average win and the average loss',
      x: ['The name of the strategy', 'Nothing, 80% is enough'],
      why: 'A win rate means nothing without the payoff ratio.',
    },
    {
      q: 'A strategy that sells insurance-like options has a very high Sharpe ratio. What may be missing from it?',
      a: 'The rare large loss that has not happened yet',
      x: ['The average return', 'The monthly variation'],
      why: 'The ratio compares return with past variation and is silent about disasters that are not in the data.',
    },
    {
      q: 'The average trade is +0.20R with a standard error of 0.15R. How strong is the evidence?',
      a: 'Weak, since the average is only 1.3 standard errors above zero',
      x: ['Strong, since the average is positive', 'It proves the strategy loses'],
      why: 'A common minimum is about 2 standard errors, and more if you tried many rules.',
    },
  ],
  'overfitting-and-curve-fitting': [
    {
      q: 'You test 80 rules and pick the best. What should you expect from it later?',
      a: 'Worse results than in the test',
      x: ['The same results', 'Better results'],
      why: 'The best of many tests always contains luck. On random prices, a Sharpe ratio of 1.15 turned into −0.19.',
    },
    {
      q: 'Which finding is the most reassuring?',
      a: 'Settings from 40 to 60 days all work about equally well',
      x: ['Only the 47-day setting works', 'Seven filters together remove every loss'],
      why: 'A stable range suggests a real effect. A single sharp peak suggests a coincidence.',
    },
    {
      q: 'You tested a rule on held-back data, adjusted it, and tested on the same data again. What is the problem?',
      a: 'The held-back data is no longer unseen',
      x: ['The rule has too few settings', 'Nothing, more tests are always better'],
      why: 'Each look at the data lets you fit to it. Count every trial.',
    },
  ],
};
