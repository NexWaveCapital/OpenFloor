import type { QuizItem } from '../../lib/quiz';

export const stocks: Record<string, QuizItem[]> = {
  'what-is-a-stock': [
    {
      q: 'What do you own when you hold a share of common stock?',
      a: 'A slice of the company, with a claim on what is left after others are paid',
      x: ['A loan to the company with fixed interest', 'A right to have your money returned on request'],
      why: 'Shareholders are owners. They come after lenders, and their return is not promised.',
    },
    {
      q: 'Company A trades at $400 a share and company B at $25. Which one is larger?',
      a: 'You cannot tell from the share price',
      x: ['Company A', 'Company B'],
      why: 'Size is share price × shares outstanding. B may have far more shares.',
    },
    {
      q: 'What is the most a buyer of shares, without borrowing, can lose?',
      a: 'Everything invested',
      x: ['Half of the amount invested', 'Nothing, if the company pays dividends'],
      why: 'A share can fall to zero if the company fails.',
    },
  ],
  'how-companies-issue-shares': [
    {
      q: 'A company with 100 million shares sells 25 million new ones. You own 1 million. What is your new stake?',
      a: '0.8%',
      x: ['1.0%', '1.25%', '0.75%'],
      why: '1 million ÷ 125 million = 0.8%. The new shares diluted your 1% stake.',
    },
    {
      q: 'What does a 2-for-1 split do to the value of the company?',
      a: 'Nothing',
      x: ['It doubles it', 'It halves it'],
      why: 'You have twice as many shares at about half the price.',
    },
    {
      q: 'Earnings per share rose 5% while total profit was flat. What might explain it?',
      a: 'The company bought back shares',
      x: ['The company issued shares', 'The company raised its dividend'],
      why: 'The same profit divided by fewer shares gives a higher EPS, with no growth in the business.',
    },
  ],
  'stock-exchanges': [
    {
      q: 'A stock is listed on the New York Stock Exchange. Where can it trade?',
      a: 'On many exchanges and off-exchange venues',
      x: ['Only on the New York Stock Exchange', 'Only at the company’s own office'],
      why: 'Listing and trading are separate. U.S. venues are tied together by the national best bid and offer.',
    },
    {
      q: 'Who runs the closing auction that sets the official closing price?',
      a: 'The listing exchange',
      x: ['The largest broker', 'The SEC'],
      why: 'The auction price is widely used for valuing funds and calculating indexes.',
    },
    {
      q: 'Why do OTC and microcap stocks need extra care?',
      a: 'Information is limited, trading is thin and manipulation is easier',
      x: ['They cannot be sold once bought', 'They pay no dividends by law'],
      why: 'They do not have to meet the listing standards of a major exchange.',
    },
  ],
  'common-and-preferred-stock': [
    {
      q: 'A company is liquidated. Who is paid last?',
      a: 'Common stockholders',
      x: ['Preferred stockholders', 'Lenders', 'Suppliers'],
      why: 'Creditors come first, then preferred stock, then common stock.',
    },
    {
      q: 'What usually happens to preferred stock prices when interest rates rise?',
      a: 'They fall',
      x: ['They rise', 'They do not change'],
      why: 'Fixed dividends are worth less when new investments pay more, just as with bonds.',
    },
    {
      q: 'What does “cumulative” mean for a preferred stock?',
      a: 'Missed dividends must be paid before common stock gets any',
      x: ['Dividends grow every year', 'Holders receive extra votes over time'],
      why: 'With non-cumulative preferred stock, a skipped dividend is gone for good.',
    },
  ],
  'etfs-and-index-funds': [
    {
      q: 'How does trading an ETF differ from trading a mutual fund?',
      a: 'ETF shares trade on an exchange all day',
      x: ['ETF shares trade once a day at NAV', 'ETFs cannot be sold short'],
      why: 'Mutual fund orders are filled at the net asset value calculated after the close.',
    },
    {
      q: 'What keeps an ETF’s price close to the value of its holdings?',
      a: 'Authorized participants who create and redeem shares',
      x: ['A daily price set by the fund manager', 'A rule against trading above NAV'],
      why: 'When price and NAV drift apart, these firms can profit by closing the gap.',
    },
    {
      q: 'A 2× ETF is held for a year in a choppy market that ends flat. What is likely?',
      a: 'It has lost money',
      x: ['It has doubled', 'It is flat as well'],
      why: 'Leveraged funds reset daily, and repeated ups and downs wear their value down.',
    },
  ],
  'market-capitalization': [
    {
      q: 'A stock costs $25 and has 2 billion shares outstanding. What is its market cap?',
      a: '$50 billion',
      x: ['$25 billion', '$5 billion', '$12.5 billion'],
      why: 'Price × shares outstanding: $25 × 2 billion = $50 billion.',
    },
    {
      q: 'In a cap-weighted index, which companies move the index most?',
      a: 'The largest ones',
      x: ['Those with the highest share price', 'Those with the most trades'],
      why: 'Weights follow market cap. The Dow is the well-known exception, since it is weighted by price.',
    },
    {
      q: 'What tends to be true of smaller companies compared with large ones?',
      a: 'Their shares are less liquid and more volatile',
      x: ['Their shares always return more', 'Their shares have narrower spreads'],
      why: 'Fewer buyers and sellers mean wider spreads and larger price swings.',
    },
  ],
  dividends: [
    {
      q: 'You buy a stock on its ex-dividend date. Do you receive that dividend?',
      a: 'No',
      x: ['Yes', 'Only half of it'],
      why: 'You must own the shares before the ex-dividend date.',
    },
    {
      q: 'A stock at $60 pays $2.40 a year. What is its dividend yield?',
      a: '4%',
      x: ['2.4%', '25%', '6%'],
      why: 'Annual dividend ÷ price: 2.40 ÷ 60 = 4%.',
    },
    {
      q: 'Why can an unusually high yield be a warning?',
      a: 'The price may have fallen because investors expect a cut',
      x: ['High yields are illegal', 'High-yield stocks cannot be sold'],
      why: 'Yield rises when price falls. Check whether earnings and cash cover the payment.',
    },
  ],
  'trading-versus-investing': [
    {
      q: 'Where do long-term stock returns mostly come from?',
      a: 'The growth of the businesses',
      x: ['Good timing of entries', 'Frequent trading'],
      why: 'Over short periods, results depend on reading price moves better than others, after costs.',
    },
    {
      q: 'You hold a U.S. stock for eight months and sell at a gain. How is the gain generally taxed?',
      a: 'As ordinary income',
      x: ['At the lower long-term rate', 'It is tax-free'],
      why: 'Gains on positions held for a year or less are short-term gains. This is general information, not tax advice.',
    },
    {
      q: 'A trade goes wrong and you decide to “hold it as an investment”. What is the problem?',
      a: 'The time frame changed to avoid taking a loss',
      x: ['Investments cannot be held at a loss', 'Brokers do not allow it'],
      why: 'Each position needs a clear time frame from the start. A failed trade rarely meets the test for an investment.',
    },
  ],
  'long-and-short-positions': [
    {
      q: 'You sell a stock short at $40. What is the most you can gain per share, before costs?',
      a: '$40',
      x: ['$80', 'There is no limit', '$20'],
      why: 'The best case is that the stock goes to zero and you buy it back for nothing.',
    },
    {
      q: 'What is the maximum loss on a short stock position?',
      a: 'There is no upper limit',
      x: ['The sale price', 'The margin deposit'],
      why: 'A stock can rise without limit, and you must buy it back at whatever price it reaches.',
    },
    {
      q: 'The stock you are short pays a dividend. What happens?',
      a: 'You pay it to the lender of the shares',
      x: ['You receive it', 'Nothing, because shorts are exempt'],
      why: 'The lender is owed the dividend, and it comes out of your account.',
    },
  ],
  'stock-order-types': [
    {
      q: 'What does a good-’til-canceled order need from you?',
      a: 'A regular check, because it can fill weeks later',
      x: ['A new password each day', 'A higher commission every morning'],
      why: 'A forgotten order can be triggered long after your reasons for it have gone.',
    },
    {
      q: 'You buy at $50 with a $3 trailing stop. Price rises to $58 and then falls. Where is the stop?',
      a: '$55',
      x: ['$47', '$50', '$58'],
      why: 'The stop follows the highest price by $3 and does not move down again.',
    },
    {
      q: 'What does a one-cancels-other order do?',
      a: 'When either the stop or the target fills, the other is removed',
      x: ['It cancels all your open orders', 'It fills both orders at once'],
      why: 'It lets you set the full exit plan at the time of entry.',
    },
  ],
  'fundamental-analysis': [
    {
      q: 'Where can you read a U.S. company’s 10-K for free?',
      a: 'On the SEC’s EDGAR website',
      x: ['Only through a paid data service', 'Only at the annual meeting'],
      why: 'Annual and quarterly reports are public filings.',
    },
    {
      q: 'What does fundamental analysis study?',
      a: 'The business behind the shares',
      x: ['The shape of the price chart', 'The number of trades per minute'],
      why: 'It looks at growth, profitability, financial health and the price paid for them.',
    },
    {
      q: 'How can a short-term trader use fundamentals?',
      a: 'To know the catalysts and risks behind a chart',
      x: ['To avoid using a stop', 'To find the exact high of the day'],
      why: 'Knowing when earnings are due, or that debt is high, matters even for a trade of a few days.',
    },
  ],
  'financial-statements': [
    {
      q: 'Which statement shows assets and debts on one particular date?',
      a: 'The balance sheet',
      x: ['The income statement', 'The cash flow statement'],
      why: 'The other two cover a period, such as a quarter or a year.',
    },
    {
      q: 'Why can a company report a profit and still run short of cash?',
      a: 'Sales are counted when they are made, not when customers pay',
      x: ['Profit is always an estimate made by analysts', 'Cash is not part of the accounts'],
      why: 'This is accrual accounting. The cash flow statement shows the difference.',
    },
    {
      q: 'What should you look for when a company highlights an “adjusted” figure?',
      a: 'Which costs were left out, compared with the standard figure',
      x: ['Nothing, because adjusted figures are audited', 'Whether the figure is rounded'],
      why: 'Adjusted numbers can be useful, and the company chooses what to exclude.',
    },
  ],
  'revenue-earnings-and-eps': [
    {
      q: 'Revenue is $200 million and net income is $20 million. What is the net margin?',
      a: '10%',
      x: ['20%', '1%', '90%'],
      why: 'Net income ÷ revenue: 20 ÷ 200 = 10%.',
    },
    {
      q: 'What does diluted EPS include that basic EPS does not?',
      a: 'Shares that options and convertible securities could add',
      x: ['Next year’s expected profit', 'Dividends paid to preferred holders of other companies'],
      why: 'It shows profit per share if those claims became shares.',
    },
    {
      q: 'A company beats estimates and its stock falls 8%. What is a likely reason?',
      a: 'Its outlook for the coming quarters disappointed',
      x: ['The exchange made an error', 'Stocks always fall after earnings'],
      why: 'Guidance often matters more than the quarter that has already ended.',
    },
  ],
  'p-e-and-peg-ratios': [
    {
      q: 'A stock costs $60 and earned $3 per share. What is its trailing P/E?',
      a: '20',
      x: ['180', '3', '57'],
      why: 'Price ÷ EPS: 60 ÷ 3 = 20.',
    },
    {
      q: 'A cyclical company shows a very low P/E at the top of its cycle. What does that often mean?',
      a: 'Earnings are at a peak and may fall',
      x: ['The stock is certain to be cheap', 'The company has no debt'],
      why: 'The ratio looks low because current earnings are unusually high.',
    },
    {
      q: 'Why do two websites show different PEG ratios for the same stock?',
      a: 'They use different growth rates',
      x: ['PEG changes by the minute at random', 'One of them uses the bond price'],
      why: 'PEG = P/E ÷ growth, and there are several growth figures to choose from.',
    },
  ],
  'balance-sheets': [
    {
      q: 'Assets are $500 million and liabilities are $300 million. What is shareholders’ equity?',
      a: '$200 million',
      x: ['$800 million', '$300 million', '$500 million'],
      why: 'Assets = liabilities + equity, so equity is the difference.',
    },
    {
      q: 'What does a current ratio below 1 tell you?',
      a: 'Bills due within a year exceed the assets meant to cover them',
      x: ['The company has no debt', 'The company is profitable'],
      why: 'It is a question about short-term payments, and the normal level differs by industry.',
    },
    {
      q: 'Why read return on equity together with debt?',
      a: 'Heavy borrowing can raise it without a better business',
      x: ['Debt is part of equity', 'High debt always lowers it'],
      why: 'Less equity in the denominator makes the ratio look higher, along with the risk.',
    },
  ],
  'cash-flow': [
    {
      q: 'Operating cash flow is $80 million and capital spending is $30 million. What is free cash flow?',
      a: '$50 million',
      x: ['$110 million', '$80 million', '$30 million'],
      why: 'Free cash flow = operating cash flow − capital expenditures.',
    },
    {
      q: 'Profit has grown for three years and operating cash flow has not. What should you do?',
      a: 'Find out why, since it is a warning sign',
      x: ['Ignore it, since profit matters more', 'Assume it is a printing error'],
      why: 'Unpaid invoices or aggressive accounting can lift profit without bringing in cash.',
    },
    {
      q: 'Why is depreciation added back in the cash flow statement?',
      a: 'It lowered profit without using cash',
      x: ['It is a cash payment to suppliers', 'It is a kind of income'],
      why: 'The cash was spent when the asset was bought, not when its cost is spread over the years.',
    },
  ],
  'company-valuation': [
    {
      q: 'Market cap is $900 million, debt $200 million and cash $100 million. What is the enterprise value?',
      a: '$1,000 million',
      x: ['$1,200 million', '$800 million', '$900 million'],
      why: 'Market cap + debt − cash: 900 + 200 − 100 = 1,000.',
    },
    {
      q: 'What part of a discounted cash flow model often makes up most of the value?',
      a: 'The terminal value',
      x: ['The first year’s cash flow', 'The current dividend'],
      why: 'It stands for all years after the forecast, so small changes in its assumptions move the result a lot.',
    },
    {
      q: 'What makes a comparison of multiples useful?',
      a: 'Choosing companies that are truly similar',
      x: ['Choosing the most expensive companies', 'Using as many industries as possible'],
      why: 'Differences in growth, margins and risk explain many differences in multiples.',
    },
  ],
  'technical-analysis-for-stocks': [
    {
      q: 'A chart shows a stock dropping 75% in one day with no news. What should you check first?',
      a: 'Whether the prices are adjusted for a split',
      x: ['Whether the market was open', 'Whether the stock pays a dividend'],
      why: 'A 4-for-1 split looks like a 75% crash on unadjusted data.',
    },
    {
      q: 'In which order should you read the charts?',
      a: 'Index, sector, then the stock',
      x: ['Stock, then nothing else', 'Smallest timeframe first'],
      why: 'Most stocks move with their market and sector much of the time.',
    },
    {
      q: 'Why does it matter whether a chart includes extended hours?',
      a: 'Highs, lows and VWAP can be different',
      x: ['The company name changes', 'Volume is counted twice'],
      why: 'Two people can discuss “today’s high” and mean different prices.',
    },
  ],
  candlesticks: [
    {
      q: 'A stock closed at $50, opens today at $54 and closes at $52. What color is the candle, and what is the daily change?',
      a: 'A down candle, and a gain on the day',
      x: ['An up candle, and a gain on the day', 'A down candle, and a loss on the day'],
      why: 'The candle compares the close with the open. The daily change compares it with yesterday’s close.',
    },
    {
      q: 'After earnings, a candle closes near its low on heavy volume. What does it show?',
      a: 'Buyers did not support the higher prices of the day',
      x: ['Buyers accepted the new price', 'Nothing, because volume was high'],
      why: 'A close high in the range on heavy volume would have shown acceptance.',
    },
    {
      q: 'What should follow a warning from a single candle?',
      a: 'Waiting for the next bars to confirm it',
      x: ['An immediate trade at full size', 'Changing to another chart type'],
      why: 'One bar is a small piece of evidence and often means nothing.',
    },
  ],
  'support-and-resistance': [
    {
      q: 'A stock stalls at $80 four times while its lows keep rising. What does that show?',
      a: 'Buyers are paying more each time, so pressure is building',
      x: ['The stock can never pass $80', 'Sellers are gaining control'],
      why: 'Rising lows under a flat ceiling show demand getting closer to the sellers’ price.',
    },
    {
      q: 'Why treat a level as a zone?',
      a: 'Price often overshoots an exact number by a little',
      x: ['Exact prices are not allowed on charts', 'Zones make stops unnecessary'],
      why: 'Rules based on one exact price get shaken out by normal noise.',
    },
    {
      q: 'What is a common role for resistance after price has broken above it?',
      a: 'It acts as support when price returns',
      x: ['It disappears from the chart', 'It moves up with the price'],
      why: 'Those who missed the breakout often buy when price comes back to the level.',
    },
  ],
  'trend-analysis': [
    {
      q: 'A stock is flat while its index falls 6%. What does the relative-strength line do?',
      a: 'It rises',
      x: ['It falls', 'It stays flat'],
      why: 'The line divides the stock by the index. A smaller denominator lifts the ratio.',
    },
    {
      q: 'Is relative strength the same as the RSI indicator?',
      a: 'No, one compares with an index and the other with the stock’s own past',
      x: ['Yes, they are two names for one thing', 'No, RSI is used only for bonds'],
      why: 'The similar names cause a lot of confusion.',
    },
    {
      q: 'What does relative strength say about the future?',
      a: 'Nothing for certain, since it describes the past',
      x: ['That the stock will keep winning', 'That the stock must fall soon'],
      why: 'It shows where demand has been. The benchmark you choose also affects the picture.',
    },
  ],
  'moving-averages': [
    {
      q: 'What describes a long-term uptrend best?',
      a: 'Price above a rising 200-day average',
      x: ['Price above a falling 200-day average', 'Price crossing a flat 200-day average'],
      why: 'Position and slope should agree. A flat average means there is no trend.',
    },
    {
      q: 'What is a golden cross?',
      a: 'The 50-day average crossing above the 200-day',
      x: ['The 200-day average crossing above the 50-day', 'Price crossing above the 50-day average'],
      why: 'It confirms a rise that has already happened, often well above the low.',
    },
    {
      q: 'Price crosses a flat average five times in nine sessions. What is this called?',
      a: 'A whipsaw',
      x: ['A breakout', 'A divergence', 'A squeeze'],
      why: 'Averages give poor signals in a market with no direction.',
    },
  ],
  vwap: [
    {
      q: 'Why do many stock traders watch VWAP?',
      a: 'Large investors measure their own trading against it',
      x: ['Exchanges use it as a price limit', 'It predicts the closing price'],
      why: 'A buyer who paid less than VWAP did better than the average trade of the day.',
    },
    {
      q: 'Price is above a VWAP anchored to the last earnings report. What does that mean?',
      a: 'The average buyer since the report is in profit',
      x: ['The report was better than expected', 'The stock is overvalued'],
      why: 'An anchored VWAP is the average price paid since the chosen event.',
    },
    {
      q: 'When is VWAP least reliable?',
      a: 'In thinly traded stocks',
      x: ['In very large stocks', 'On days with news'],
      why: 'A few trades can move it when there is little other volume.',
    },
  ],
  'volume-analysis': [
    {
      q: 'What is relative volume?',
      a: 'Today’s volume compared with the stock’s own average',
      x: ['Volume compared with the largest stock in the index', 'The number of shares outstanding'],
      why: 'A reading of 3 means three times the usual activity.',
    },
    {
      q: 'Which pattern is seen as healthy for a breakout?',
      a: 'Heavy volume on the break and light volume on the pullback',
      x: ['Light volume on the break and heavy volume on the pullback', 'No volume on either'],
      why: 'It shows eager buyers on the way up and few sellers on the way back.',
    },
    {
      q: 'Volume triples on the day a stock joins an index. What does that say about opinions on the company?',
      a: 'Very little, since index funds had to buy',
      x: ['That investors love the company', 'That insiders are selling'],
      why: 'Some volume is mechanical. Index changes, expirations and splits are typical causes.',
    },
  ],
  'breakouts-and-reversals': [
    {
      q: 'A breakout happens on volume well below average. How should you see it?',
      a: 'With suspicion',
      x: ['As stronger than usual', 'As proof of a new trend'],
      why: 'Few traders took part, so there may be little demand at the higher price.',
    },
    {
      q: 'Where does the protective stop for a breakout from a base usually belong?',
      a: 'Back inside the base',
      x: ['Far below the whole chart', 'Above the breakout price'],
      why: 'A return into the base says that the breakout has failed.',
    },
    {
      q: 'Which event usually confirms a top?',
      a: 'A break of the swing low after a lower high',
      x: ['One down day', 'The first new high'],
      why: 'A top forms in stages: a warning, a low, a lower high and then the break.',
    },
  ],
  'gap-trading': [
    {
      q: 'What is the most common reason for a large gap in one stock?',
      a: 'An earnings release while the market was closed',
      x: ['A change in the tick size', 'The start of a new month'],
      why: 'News arrives between sessions, and the stock opens at a new price.',
    },
    {
      q: 'A stock gaps up and never trades below the low of its first 30 minutes. What does that suggest?',
      a: 'The gap is holding',
      x: ['The gap is fading', 'Trading was halted'],
      why: 'Buyers kept defending the opening range, which is typical of a gap-and-go day.',
    },
    {
      q: 'What makes the first minutes after a gap expensive to trade?',
      a: 'Wide spreads and fast moves',
      x: ['Higher taxes', 'A ban on limit orders'],
      why: 'There is also the chance of a trading pause, during which no order can be filled.',
    },
  ],
  'day-trading-and-swing-trading': [
    {
      q: 'Which risk does a swing trader carry that a day trader avoids?',
      a: 'Overnight gaps',
      x: ['Slippage', 'Losing trades'],
      why: 'Day trades are closed before the session ends. Swing trades stay open through the news in between.',
    },
    {
      q: 'You tighten a stop from $2 to $1 and keep the dollar risk. What happens to the position?',
      a: 'It doubles, and normal noise stops you out more often',
      x: ['It halves, and stop-outs become rare', 'It stays the same'],
      why: 'Size = risk ÷ stop distance, so half the distance means twice the shares.',
    },
    {
      q: 'What does the SEC say about new day traders?',
      a: 'They typically suffer severe losses in their first months',
      x: ['They usually make a profit within weeks', 'They must hold a license'],
      why: 'Many never reach profitability. Testing on paper with realistic costs comes first.',
    },
  ],
};
