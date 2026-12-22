import type { QuizItem } from '../../lib/quiz';

export const psychology: Record<string, QuizItem[]> = {
  'trading-discipline': [
    {
      q: 'You followed the plan on 32 of 40 trades. What is your adherence?',
      a: '80%',
      x: ['32%', '8%', '125%'],
      why: '32 ÷ 40 = 80%. Tracking it turns discipline into something you can improve.',
    },
    {
      q: 'Trades by the plan make money, and trades against it lose. What needs work?',
      a: 'Following the rules',
      x: ['The strategy', 'The indicators'],
      why: 'The strategy is doing its job. The rule breaks are giving the money back.',
    },
    {
      q: 'Which of these is an if-then plan?',
      a: 'If my day reaches −3R, then I close the platform',
      x: ['I will be more disciplined', 'I want to lose less this month'],
      why: 'It names the moment and the action, so nothing is left to decide under pressure.',
    },
  ],
  'emotional-decision-making': [
    {
      q: 'What did the study of 80 day traders find?',
      a: 'Stronger emotional reactions, to gains as well as losses, went with worse results',
      x: ['Only reactions to losses mattered', 'One personality type did best'],
      why: 'It found no special trader personality, which suggests that very different people can learn to do it.',
    },
    {
      q: 'You feel a strong urge to move your stop. What comes first?',
      a: 'Hands off the keyboard, and name the feeling',
      x: ['Move it a little', 'Ask a chat room'],
      why: 'A pause of about two minutes is enough for most impulses to pass.',
    },
    {
      q: 'Which question helps most in the middle of a trade?',
      a: 'Would I take this trade now if I had no position?',
      x: ['How much have I lost so far?', 'What did I pay?'],
      why: 'It removes the influence of the position you already hold.',
    },
  ],
  'fear-and-greed': [
    {
      q: 'Your plan targets 2R, and your average winner is 1.1R. What does this suggest?',
      a: 'Fear is closing winners early',
      x: ['Greed is holding winners too long', 'Stops are too wide'],
      why: 'Compare planned and actual exits to see how much it costs you.',
    },
    {
      q: 'Your largest trades have your worst average result. What is probably choosing the size?',
      a: 'Enthusiasm',
      x: ['The position size formula', 'The stop distance'],
      why: 'Fixed risk per trade keeps the feeling about a setup out of the size.',
    },
    {
      q: 'A sentiment index shows extreme greed. What does it tell you about timing?',
      a: 'Little, since a greedy market can stay greedy for months',
      x: ['Sell today', 'Buy today'],
      why: 'It describes the present mood. It is not a dependable signal.',
    },
  ],
  fomo: [
    {
      q: 'The plan was to buy at $50 with a stop at $48 and a target at $56. You buy at $53 instead. What happens to the payoff?',
      a: 'It falls from 3 to 0.6',
      x: ['It stays at 3', 'It rises to 5'],
      why: 'Risk is now $5 and reward $3. You need to win 63% of the time instead of 25%.',
    },
    {
      q: 'What is a chase limit?',
      a: 'The furthest price past the entry at which you still take the trade',
      x: ['The number of trades per day', 'The largest loss you accept'],
      why: 'Setting it in advance turns a missed trade into a decision that has already been made.',
    },
    {
      q: 'A message says “last chance, do not miss this”. What is that urgency?',
      a: 'A warning sign',
      x: ['A buy signal', 'A legal requirement'],
      why: 'Pressure to act at once is a common tool in fraud. A good opportunity survives an hour of checking.',
    },
  ],
  'revenge-trading': [
    {
      q: 'Which three signs mark revenge trading?',
      a: 'Shorter gaps between trades, larger size and weaker reasons',
      x: ['Longer gaps, smaller size and better reasons', 'More research, fewer trades and wider stops'],
      why: 'Spotting the pattern after the second trade can save most of the damage.',
    },
    {
      q: 'Is a loss recovered today worth more than one recovered next month?',
      a: 'No, the account has no memory of the day',
      x: ['Yes, because the day ends at zero', 'Yes, because taxes are lower'],
      why: 'The wish to end the day at zero is what makes revenge trades so tempting.',
    },
    {
      q: 'You notice that you have just made two revenge trades. What is best?',
      a: 'Stop trading for the day',
      x: ['Make one careful trade to recover', 'Switch to another market'],
      why: 'The best available result from here is no further damage.',
    },
  ],
  overtrading: [
    {
      q: 'What did Barber and Odean find about the households that traded most?',
      a: 'They earned far less than the market after costs',
      x: ['They beat the market', 'They earned the same as everyone else'],
      why: 'The most active group earned 11.4% a year while the market returned 17.9%.',
    },
    {
      q: 'Four round trips a day at $3 each, on 250 days, in a $10,000 account. What is the yearly cost?',
      a: '30% of the account',
      x: ['3% of the account', '12% of the account'],
      why: '4 × $3 × 250 = $3,000.',
    },
    {
      q: 'Your setup did not appear today, and you did not trade. How do you record the day?',
      a: 'As a day on which you followed the plan',
      x: ['As a wasted day', 'As a loss'],
      why: 'Doing nothing is the right action when there is no setup.',
    },
  ],
  impatience: [
    {
      q: 'The plan needs a close above $50. At 3:20 p.m. the price is $50.15. What do you do?',
      a: 'Wait for the close',
      x: ['Buy now to get a better price', 'Buy half now'],
      why: 'Early entries collect every false start that the confirmation rule filters out.',
    },
    {
      q: 'You took a trade from a daily chart. Which chart should you use to manage it?',
      a: 'The daily chart',
      x: ['The one-minute chart', 'The five-minute chart'],
      why: 'On a smaller chart there is always a reason to get out.',
    },
    {
      q: 'Your setup appears about 60 times a year. How many signals should you expect in a week?',
      a: 'About one, with some weeks at zero',
      x: ['About five', 'Exactly one every week'],
      why: '60 ÷ 52 ≈ 1.2, and random spacing leaves about three weeks in ten without a signal.',
    },
  ],
  'confirmation-bias': [
    {
      q: 'The daily chart does not support your idea, so you look at smaller ones until one does. What is this?',
      a: 'Confirmation bias',
      x: ['Multi-timeframe analysis', 'Backtesting'],
      why: 'Proper multi-timeframe work uses the same charts in the same order every time.',
    },
    {
      q: 'Which statement works as an invalidation?',
      a: 'I am wrong if price closes below $46.20',
      x: ['I am wrong if the mood changes', 'I am wrong if I lose confidence'],
      why: 'It can be seen on a chart and leaves no room for later explanations.',
    },
    {
      q: 'How do you test fairly whether a pattern works?',
      a: 'Mark every match in a fixed period, including the failures',
      x: ['Collect the ten best examples', 'Ask traders who use it'],
      why: 'Looking for examples will always find them.',
    },
  ],
  'loss-aversion': [
    {
      q: 'About how strongly do losses weigh compared with equal gains, in the 1992 study?',
      a: 'About twice as strongly',
      x: ['The same', 'About half as strongly', 'About ten times as strongly'],
      why: 'The median estimate was 2.25. Later estimates vary, and the direction is consistent.',
    },
    {
      q: 'What is the disposition effect?',
      a: 'Selling winners and keeping losers',
      x: ['Selling losers and keeping winners', 'Buying only what others buy'],
      why: 'Terrance Odean found it in 10,000 brokerage accounts.',
    },
    {
      q: 'You own two stocks at $50 and must sell one. You paid $40 for the first and $60 for the second. What matters, taxes aside?',
      a: 'Which one you would rather buy at $50 today',
      x: ['Which one shows a gain', 'Which one you have held longer'],
      why: 'The market does not know what you paid.',
    },
  ],
  'recency-bias': [
    {
      q: 'When did investors in the surveys expect the highest returns?',
      a: 'After the market had already risen',
      x: ['After the market had fallen', 'At random times'],
      why: 'Their expectations followed the recent past.',
    },
    {
      q: 'Your strategy wins 45% of the time and has just lost five in a row. What is the chance that the next trade wins?',
      a: '45%',
      x: ['More than 45%, because a win is due', 'Less than 45%, because it has gone cold'],
      why: 'If trades are independent, they have no memory. Both other answers read too much into a short run.',
    },
    {
      q: 'You switch every quarter to the strategy that did best last quarter. What is the likely effect?',
      a: 'You tend to join after good phases and leave after bad ones',
      x: ['You always hold the best strategy', 'Your costs fall'],
      why: 'It is the strategy version of buying high and selling low.',
    },
  ],
  overconfidence: [
    {
      q: 'What did the study comparing men and women find?',
      a: 'The group that traded more lowered its returns more',
      x: ['Trading more raised returns', 'Both groups traded equally'],
      why: 'Men traded 45% more, and the extra trading cost them performance.',
    },
    {
      q: 'Trades you rated “70% sure” win 42% of the time, and so do your doubtful trades. What follows?',
      a: 'Your feeling of certainty should not affect the size',
      x: ['You should bet more when you are sure', 'You should stop using stops'],
      why: 'The calibration log shows that your confidence carries no information.',
    },
    {
      q: 'When is overconfidence most dangerous?',
      a: 'Right after a winning streak',
      x: ['Right after a losing streak', 'Before the first trade of your life'],
      why: 'Results are good, and size tends to creep up just before a normal run of losses.',
    },
  ],
  'risk-tolerance': [
    {
      q: 'Someone can afford to lose $30,000 and would lose sleep at $4,500. What is the working limit?',
      a: '$4,500',
      x: ['$30,000', '$17,250', '$34,500'],
      why: 'Use the lower of what you can afford and what you can bear.',
    },
    {
      q: 'What is the best evidence of your willingness to take risk?',
      a: 'What you did in past losses',
      x: ['The answer you give in a good year', 'Your age'],
      why: 'Most people overestimate their tolerance until they have had a real loss.',
    },
    {
      q: 'After six good months you feel able to risk more. How should you treat that feeling?',
      a: 'With caution, since profits quiet fear without changing the risk',
      x: ['As proof that your tolerance has grown', 'As a reason to double the size'],
      why: 'Review tolerance when your life changes, not when your balance does.',
    },
  ],
  'pre-market-routines': [
    {
      q: 'What is better than a prediction before the open?',
      a: 'Two or three if-then scenarios',
      x: ['A strong opinion', 'A forecast from a chat room'],
      why: 'A scenario tells you what to do. An opinion gives you something to defend.',
    },
    {
      q: 'Which part of the routine should come before any chart?',
      a: 'A check of your own state and the calendar',
      x: ['Yesterday’s profit and loss', 'A scan of social media'],
      why: 'Both can change whether you should trade at all today.',
    },
    {
      q: 'You overslept and had no time for the routine. What does the rule say?',
      a: 'No trades today',
      x: ['Trade at double speed', 'Trade only the first five minutes'],
      why: 'Without the routine, you would be making the plan while prices move.',
    },
  ],
  'keeping-a-trading-journal': [
    {
      q: 'You risked $150 and made $285 after costs. What is the result in R?',
      a: '+1.9R',
      x: ['+0.53R', '+2.85R', '+1.35R'],
      why: 'Result ÷ planned risk: 285 ÷ 150 = 1.9.',
    },
    {
      q: 'Which field cannot be found in your broker’s records?',
      a: 'Whether you followed the plan',
      x: ['The exit price', 'The date'],
      why: 'Reasons and rule breaks exist only if you write them down.',
    },
    {
      q: 'You group 60 trades in ten ways, and Tuesdays look terrible. What should you do?',
      a: 'Treat it as a question for the next trades',
      x: ['Never trade on a Tuesday again', 'Double the size on other days'],
      why: 'With enough groupings, something will look special by accident.',
    },
  ],
  'handling-losing-streaks': [
    {
      q: 'A strategy wins 45% of the time. How likely are six or more losses in a row within 100 trades?',
      a: 'More likely than not',
      x: ['Almost impossible', 'About 5%'],
      why: 'The chance is about 73%.',
    },
    {
      q: 'All six losing trades followed the plan, and each lost about 1R. What does that suggest?',
      a: 'Bad luck: continue',
      x: ['A broken strategy: replace it', 'Bad execution: change platforms'],
      why: 'Rule breaks or losses much larger than 1R would point to a real problem.',
    },
    {
      q: 'When should you go back to normal size after cutting it?',
      a: 'After a set number of trades by the plan, whatever their result',
      x: ['After the next win', 'Once the loss has been recovered'],
      why: 'Waiting for a win makes your size depend on luck.',
    },
  ],
  'process-over-outcome': [
    {
      q: 'Which trade is the most dangerous to your habits?',
      a: 'A rule break that made money',
      x: ['A rule break that lost money', 'A trade by the plan that lost money'],
      why: 'It teaches you that breaking the rules works, and the next one will be larger.',
    },
    {
      q: 'What is outcome bias?',
      a: 'Judging a decision by its result',
      x: ['Preferring trades with a large payoff', 'Expecting outcomes to repeat'],
      why: 'A good decision can lose, and a bad one can win.',
    },
    {
      q: 'After how many trades is it reasonable to judge the strategy by its results?',
      a: '100 or more',
      x: ['One', 'Five'],
      why: 'With fewer trades, chance has more influence than the strategy.',
    },
  ],
};
