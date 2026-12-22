/** Self-check questions for the advanced options lessons. */
import type { QuizItem } from '../../lib/quiz';

export const optionsAdvanced: Record<string, QuizItem[]> = {
  'multi-leg-strategy-analysis': [
    {
      q: 'Long 1 call at 100, short 2 at 105, long 1 at 112. How much does the value at expiration change per $1 between $105 and $112?',
      a: '−$100',
      x: ['+$100', '−$200', '$0'],
      why: 'In that zone one long call and two short calls are in the money: 1 − 2 = −1 call, or −$100 for each dollar.',
    },
    {
      q: 'The same position costs $0.88. Where is its largest loss?',
      a: 'Above $112, a loss of $288',
      x: ['Below $100, a loss of $88', 'At $105, a loss of $412', 'It has no loss above $112'],
      why: 'At $112 the gain of $4.12 at the peak has shrunk by $7.00, which leaves −$2.88. The upper wing is wider than the lower one.',
    },
    {
      q: 'Why should a position with four contracts be entered as one order with a net limit price?',
      a: 'Filling one leg first leaves an unplanned position',
      x: ['Exchanges reject single options', 'It removes commissions', 'It guarantees the midpoint'],
      why: 'If the market moves between fills, you hold something you did not plan. This is legging risk.',
    },
    {
      q: 'With 28 of 30 days gone, the profit at $105 is $257. On the first day it is about zero. Why?',
      a: 'The short options keep their time value until near expiration',
      x: ['The strikes change over time', 'Volatility always falls', 'The premium is paid at the end'],
      why: 'The peak in the payoff diagram exists only at expiration. Before that, the two short 105 calls still have extrinsic value.',
    },
  ],
  'volatility-trading': [
    {
      q: 'Implied volatility is 25%. About how large a daily move does that price in?',
      a: '1.6%',
      x: ['25%', '0.1%', '4.0%'],
      why: '25% ÷ √252 = 1.57%. A hedged long straddle needs moves of about this size to pay for its time decay.',
    },
    {
      q: 'You buy a straddle at 25% implied volatility and hedge it daily. The stock realizes 30%, and vega is $23 per point. What is the average result?',
      a: 'About +$115',
      x: ['About −$115', 'About +$23', 'Exactly zero'],
      why: 'Average result ≈ vega × (realized − implied) = 23 × 5 = $115. A single month can still end in a loss.',
    },
    {
      q: 'Realized volatility equals the implied volatility you paid. What can you say about a single hedged month?',
      a: 'It can end with a gain or a loss, depending on when the moves come',
      x: ['It must end at exactly zero', 'It always loses', 'It always gains'],
      why: 'In the simulation results ran from −$177 to +$174 with an average near zero. Moves near the strike late in the option’s life count the most.',
    },
    {
      q: 'Why have index options been more expensive on average than later volatility justified?',
      a: 'Buyers pay sellers to carry the risk of a crash',
      x: ['Exchanges set the prices', 'Sellers are not allowed to hedge', 'Volatility never rises'],
      why: 'This is the variance risk premium. The income is steady, and the losses come in the worst weeks.',
    },
  ],
  'skew-and-term-structure': [
    {
      q: 'In a typical index skew, which option has the highest implied volatility?',
      a: 'A put far below the market',
      x: ['A call far above the market', 'The at-the-money call', 'All have the same'],
      why: 'Demand for protection and the speed of falling markets raise the price of low strikes.',
    },
    {
      q: 'The 25-delta call has 22.9% implied volatility and the 25-delta put 27.7%. What is the risk reversal (call minus put)?',
      a: '−4.8 points',
      x: ['+4.8 points', '50.6 points', '−27.7 points'],
      why: '22.9 − 27.7 = −4.8. Some sources subtract the other way around, so check the convention.',
    },
    {
      q: '30-day volatility is 17.0% and 60-day volatility is 18.2%. What is implied for days 31 to 60 alone?',
      a: 'About 19.3%',
      x: ['About 18.2%', 'About 17.6%', 'About 1.2%'],
      why: 'Variance adds up over time: √((0.182² × 60 − 0.170² × 30) ÷ 30) = 19.3%. The second period must be above the 60-day average.',
    },
    {
      q: 'Short-dated volatility is far above long-dated volatility. What does that usually show?',
      a: 'Stress or a known event in the near future',
      x: ['A calm market', 'A pricing error', 'That long-dated options have expired'],
      why: 'The curve is inverted. The market expects large moves soon and quieter conditions later.',
    },
  ],
  'portfolio-greeks': [
    {
      q: 'A position has a delta of 546 in a $60 stock with beta 1.1. The index fund is at $600. What is the beta-weighted delta?',
      a: '60 index shares',
      x: ['546 index shares', '600 index shares', '5 index shares'],
      why: '546 × 1.1 × 60 ÷ 600 = 60. Both would gain about $360 if the index rose 1%.',
    },
    {
      q: 'Why is adding the raw deltas of a $60 stock and a $600 fund misleading?',
      a: 'One share of each is a different amount of money and market risk',
      x: ['Delta is always negative for stocks', 'Funds have no delta', 'Deltas cannot be larger than 1'],
      why: 'Delta counts shares. Price and beta turn shares into comparable dollars of market exposure.',
    },
    {
      q: 'Delta predicts a loss of $10,070 in a 10% fall, and full revaluation gives $12,271. What explains the difference?',
      a: 'Negative gamma',
      x: ['Positive theta', 'A beta of zero', 'Commissions'],
      why: 'Delta grows as the market falls when gamma is negative. Greeks describe small moves, so large ones need a full revaluation.',
    },
    {
      q: 'Which pair of changes belongs together in a realistic stress test?',
      a: 'Index down and volatility up',
      x: ['Index down and volatility down', 'Index up and volatility up 15 points', 'Index unchanged and beta zero'],
      why: 'Implied volatility usually jumps when stock indexes fall. Testing price alone misses part of the loss.',
    },
  ],
  'gamma-exposure': [
    {
      q: 'Dealers are long gamma and the market rises. What do they do to stay neutral?',
      a: 'They sell the underlying',
      x: ['They buy the underlying', 'They do nothing', 'They exercise their options'],
      why: 'Their delta grows as the market rises, so they sell. This works against the move.',
    },
    {
      q: 'What does open interest not tell you?',
      a: 'Whether dealers are long or short the contracts',
      x: ['How many contracts are open', 'Which strikes have the most contracts', 'The contract’s expiration date'],
      why: 'Most public gamma figures assume the sign. In the example, changing the assumption for calls moved the total from +$97 million to −$2,791 million.',
    },
    {
      q: 'What is the zero-gamma level?',
      a: 'The index level where the estimated total changes sign',
      x: ['The strike with no open interest', 'The price at which options expire', 'The day’s opening price'],
      why: 'In theory dealer hedging calms the market on one side of it and amplifies moves on the other. It is only as good as the assumptions behind it.',
    },
  ],
  'dealer-positioning-concepts': [
    {
      q: 'A dealer has sold calls and hedged with stock. The stock rises. What must the dealer do?',
      a: 'Buy more stock',
      x: ['Sell stock', 'Buy puts', 'Nothing until expiration'],
      why: 'The delta of the calls rises, so the hedge must grow. Buying after a rise and selling after a fall is the behavior of short gamma.',
    },
    {
      q: 'What is charm?',
      a: 'The change in delta as time passes',
      x: ['The change in delta when volatility changes', 'The change in price for a $1 move', 'The interest on the hedge'],
      why: 'Near expiration, in-the-money deltas drift toward 1 and out-of-the-money deltas toward 0. The effect of volatility on delta is vanna.',
    },
    {
      q: 'A dealer sold 10,000 puts whose delta goes from −0.060 to −0.129 because volatility rose. The stock has not moved. What happens to the hedge?',
      a: 'The dealer sells another 69,000 shares short',
      x: ['The dealer buys back 69,000 shares', 'Nothing changes without a price move', 'The dealer sells 690 shares'],
      why: '10,000 contracts are 1,000,000 shares. The hedge goes from 60,000 to 129,000 shares short.',
    },
    {
      q: 'What did research find about stock prices on option expiration days?',
      a: 'They close near strikes more often than usual, with a small average effect',
      x: ['They always close exactly at a strike', 'They fall by 5% on average', 'There is no effect at all'],
      why: 'The study estimated that returns were altered by at least 0.165% on average, which is about 17 cents on a $100 stock.',
    },
  ],
  'options-flow-interpretation': [
    {
      q: 'An alert shows 3,000 February 55 calls bought. At the same second, 3,000 February 60 calls were sold. What is it most likely?',
      a: 'A bull call spread',
      x: ['Two unrelated bets', 'A covered call', 'A protective put'],
      why: 'Two legs of the same size at the same second belong together. The gain is limited at $60, and the cost is far below the headline number.',
    },
    {
      q: 'A contract had 350 open. 2,000 trade at the ask in the morning and 2,000 at the bid in the afternoon. The next day 385 are open. What happened?',
      a: 'Most of the position was opened and closed the same day',
      x: ['4,000 new contracts were opened', 'The trades were canceled', 'The contracts were exercised'],
      why: 'If the morning trade were still open, open interest would be near 2,350. The buyer has already left.',
    },
    {
      q: '1,500 puts are bought while 150,000 shares of the stock trade at the same moment. What is a likely explanation?',
      a: 'Someone bought stock together with protection',
      x: ['Someone expects a crash', 'A dealer made an error', 'The puts are being exercised'],
      why: '1,500 puts cover exactly 150,000 shares. A protective put belongs to an investor who wants the stock to rise.',
    },
    {
      q: 'Which put-call data had value for predicting returns in the research?',
      a: 'Volume opened by buyers, which was not public',
      x: ['Total volume on the public tape', 'Open interest from last month', 'The number of alerts'],
      why: 'Pan and Poteshman used records that separate opening purchases from everything else. The public figures mix them together.',
    },
  ],
  'hedging-with-options': [
    {
      q: 'A $240,000 portfolio has a beta of 1.1. One index option covers $60,000. How many contracts cover it?',
      a: '4.4, so 4 or 5',
      x: ['4.0 exactly', '2.2, so 2', '44'],
      why: '240,000 × 1.1 = 264,000, and 264,000 ÷ 60,000 = 4.4. Ignoring beta would leave the portfolio short of cover.',
    },
    {
      q: 'You buy puts 5% below the market and the index falls exactly 5%. How do you do compared with having no hedge?',
      a: 'Worse, by the premium',
      x: ['Better, by the premium', 'The same', 'You have no loss at all'],
      why: 'The puts expire at the money and pay nothing. The first 5% is the deductible, and the premium comes on top.',
    },
    {
      q: 'What does a put spread give up compared with a plain put?',
      a: 'Protection below the lower strike',
      x: ['All gains above today’s price', 'Protection for the first 5%', 'The right to close early'],
      why: 'The sold put stops the gains of the hedge in a deep fall. At −20% the spread left a loss of $31,440 against $20,992 for the put.',
    },
    {
      q: 'In the ten-year simulation, which investor had a higher return and a smaller drawdown than the one who bought puts every quarter?',
      a: 'The one with 70% in the index and 30% in Treasury bills',
      x: ['The one with 100% in the index', 'None of them', 'The one who bought twice as many puts'],
      why: 'Constant protection costs about 7% a year before payouts, and each new put starts a new deductible. Holding less stock is often the cheaper hedge.',
    },
  ],
  'earnings-strategies-and-risks': [
    {
      q: 'You own a straddle over earnings that cost $662, and the stock moves 5%. What is the likely result the next morning in the example?',
      a: 'A loss of more than $100',
      x: ['A gain of about $500', 'Exactly break even', 'A loss of $662'],
      why: 'The options had priced a larger move. With volatility back at 30%, the straddle needs a move of about 6.5% to break even.',
    },
    {
      q: 'If options price the earnings move correctly, which structure has the best average result before costs?',
      a: 'None. All average about zero',
      x: ['The iron condor', 'The long straddle', 'The calendar'],
      why: 'Structures change how gains and losses are distributed. An edge needs a better view of the size or direction of the move.',
    },
    {
      q: 'Seven-day options have 60% implied volatility, and ordinary volatility is 30%. What does the extra volatility stand for?',
      a: 'One night’s earnings move of about 7.4%',
      x: ['A 60% move on the report', 'A mistake by market makers', 'Interest rates'],
      why: 'Subtracting six ordinary days from the variance leaves the event: √(0.00542) = 7.4% for one standard deviation.',
    },
    {
      q: 'Which mistake did researchers find among individual investors trading options around earnings?',
      a: 'They held their options too long after the news',
      x: ['They closed too early', 'They traded too few contracts', 'They avoided weekly options'],
      why: 'They also overpaid for volatility and paid wide spreads. On average they lost 5% to 9%.',
    },
  ],
  'assignment-and-expiration-risk': [
    {
      q: 'You are short a 100 put and long a 95 put. The stock closes at $98 on expiration day. What do you hold on Monday?',
      a: '100 shares bought at $100, with no protection',
      x: ['Nothing, the spread has ended', 'A short stock position', 'Only the 95 put'],
      why: 'The 100 put is assigned and the 95 put expires. A gap to $91 turned a "maximum" loss of $321 into $721.',
    },
    {
      q: 'A short call has $0.49 of extrinsic value. Tomorrow the stock goes ex-dividend for $0.75. What should you expect?',
      a: 'Assignment today is likely',
      x: ['Assignment is impossible before expiration', 'The call will expire tonight', 'You will receive the dividend'],
      why: 'The owner gives up $0.49 of extrinsic value to collect $0.75. When the dividend is larger, exercising is rational.',
    },
    {
      q: 'Your short 100 put closes out of the money at $100.20. Bad news comes at 4:40 p.m. Eastern Time. Can you still be assigned?',
      a: 'Yes, owners can exercise until 5:30 p.m.',
      x: ['No, options end at 4:00 p.m.', 'No, the put was out of the money at the close', 'Only if you agree'],
      why: 'Owners can give instructions after the close. The result for you is known only the next morning.',
    },
    {
      q: 'What is special about the settlement of traditional monthly S&P 500 options?',
      a: 'They stop trading the day before, and the value comes from opening prices',
      x: ['They deliver 500 stocks', 'They settle at Thursday’s close', 'They can be exercised at any time'],
      why: 'An option that looks safe on Thursday can settle in the money on Friday morning, and there is no way to trade it in between.',
    },
  ],
  'risk-and-reward-modeling': [
    {
      q: 'An iron condor has a 64% chance of profit and is priced at 25% volatility. If volatility really is 25%, what is the expected value before costs?',
      a: 'About zero',
      x: ['+$153', '+$98', '−$347'],
      why: 'At the priced volatility, larger average losses cancel the higher win rate. An edge needs a different and better view.',
    },
    {
      q: 'What did adding fat tails do to the short strangle in the example?',
      a: 'It won more often, and its worst 1% became much worse',
      x: ['It won less often, and its worst 1% improved', 'It had no effect', 'It removed all losses'],
      why: 'Most months are calm, so the win rate rose from 68% to 75%. The average of the worst 1% went from −$1,444 to −$2,625.',
    },
    {
      q: 'Where does the probability of profit on a broker’s screen come from?',
      a: 'Option prices',
      x: ['A forecast by analysts', 'The broker’s past clients', 'The company’s earnings'],
      why: 'It is a risk-neutral probability derived from the market’s prices, so using it with the same prices always gives about zero.',
    },
    {
      q: 'Which number should decide the size of the position?',
      a: 'The worst case',
      x: ['The expected value', 'The win rate', 'The credit received'],
      why: 'A positive average helps only if you survive the bad months. With 1% risk on $50,000, one condor with $347 at risk fits.',
    },
  ],
  'options-strategy-backtesting': [
    {
      q: 'A put-selling test covers five quiet years and shows a drawdown of 4%. What is missing?',
      a: 'A market crash',
      x: ['More winning trades', 'A higher win rate', 'A shorter test period'],
      why: 'With the full ten years, including a fall of about 26% in a month, the drawdown was 19.4%. Sellers’ losses come in crashes.',
    },
    {
      q: 'When a test sells an option, which price is a cautious assumption?',
      a: 'The bid',
      x: ['The ask', 'The last trade of the day', 'The midpoint plus a cent'],
      why: 'A seller who trades immediately gets the bid. If a strategy works only at the midpoint, it does not work.',
    },
    {
      q: 'Moving the first trade by a few days changed the return from 4.9% to 8.3% a year. How should you deal with that?',
      a: 'Test all start days and report the range',
      x: ['Choose the best start day', 'Ignore it', 'Test only one day'],
      why: 'The difference is luck: how much of the crash fell into one option’s life. Choosing the best day is overfitting.',
    },
    {
      q: 'Puts 8% below the market won in 98% of the months. How did they do overall in the example?',
      a: 'Barely better than Treasury bills, with a 14% drawdown',
      x: ['Better than every other strike', 'They never lost money', 'Better than the index'],
      why: 'The premium was tiny and the rare losses were large. Win rate is a poor way to rank option strategies.',
    },
  ],
};
