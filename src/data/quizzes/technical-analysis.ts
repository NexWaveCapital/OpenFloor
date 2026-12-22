import type { QuizItem } from '../../lib/quiz';

export const technicalAnalysis: Record<string, QuizItem[]> = {
  'chart-types': [
    {
      q: 'What does a line chart leave out compared with candlesticks?',
      a: 'The open, high and low of each period',
      x: ['The closing prices', 'The dates'],
      why: 'A line chart usually joins closing prices only.',
    },
    {
      q: 'Which four prices make up a bar?',
      a: 'Open, high, low and close',
      x: ['Bid, ask, high and low', 'Open, close, average and volume'],
      why: 'OHLC bars and candlesticks both draw these four prices.',
    },
    {
      q: 'You switch from a daily to a five-minute chart of the same stock. What changes?',
      a: 'The picture, because each bar now covers a different period',
      x: ['The actual prices traded', 'Nothing at all'],
      why: 'The same trades can look like a trend on one chart and a range on another.',
    },
  ],
  'candlestick-basics': [
    {
      q: 'What does a long upper wick show?',
      a: 'Price went higher and was pushed back down',
      x: ['Price closed at its high', 'There was no trading at the top'],
      why: 'Sellers rejected the higher prices before the period ended.',
    },
    {
      q: 'A candle has almost no body. What does that mean?',
      a: 'The open and the close were nearly equal',
      x: ['There was almost no volume', 'The market was closed'],
      why: 'Such a candle is called a doji. It shows balance for that period.',
    },
    {
      q: 'Where does a hammer carry the most information?',
      a: 'After a decline, at a level that matters',
      x: ['Anywhere on the chart', 'In the middle of a quiet range'],
      why: 'The same shape means little without the context of what came before.',
    },
  ],
  'price-action': [
    {
      q: 'What is an impulse leg?',
      a: 'A strong move in the direction of the trend',
      x: ['A small move against the trend', 'A gap that has been filled'],
      why: 'Trends alternate between impulse legs and pullbacks.',
    },
    {
      q: 'Bars get smaller, overlap more and show longer upper wicks near a high. What does this suggest?',
      a: 'The advance is tiring',
      x: ['The advance is speeding up', 'The data is delayed'],
      why: 'Progress is getting harder, and sellers are answering each push.',
    },
    {
      q: 'What are indicators such as moving averages made from?',
      a: 'Price, and sometimes volume',
      x: ['News reports', 'The order book of the next day'],
      why: 'They summarize what bars already show, so reading price comes first.',
    },
  ],
  'market-structure-basics': [
    {
      q: 'What is market structure on a chart?',
      a: 'The pattern of swing highs and swing lows',
      x: ['The list of companies in an index', 'The number of bars per day'],
      why: 'Rising swings, falling swings and level swings describe the three states of a market.',
    },
    {
      q: 'What confirms a break of structure?',
      a: 'Follow-through after the level gives way',
      x: ['A single tick beyond the level', 'A quiet day'],
      why: 'Many breaks reverse within a bar or two.',
    },
    {
      q: 'When should you choose between trend and range tactics?',
      a: 'After you have named the state of the market',
      x: ['Before looking at the chart', 'Only at the end of the year'],
      why: 'A tactic that works in one state usually loses in the other.',
    },
  ],
  'higher-highs-and-higher-lows': [
    {
      q: 'Swing highs are 50, 54, 57 and swing lows are 46, 49, 52. What is the state?',
      a: 'An uptrend',
      x: ['A downtrend', 'A range'],
      why: 'Both the highs and the lows are rising.',
    },
    {
      q: 'After a lower high, price falls below the last swing low. What has happened to the uptrend?',
      a: 'It has ended by definition',
      x: ['It has been confirmed', 'Nothing yet'],
      why: 'An uptrend needs higher lows, and this low is lower.',
    },
    {
      q: 'Why mark swing points with a fixed rule?',
      a: 'So that you do not fit the chart to your opinion',
      x: ['So that more signals appear', 'Because platforms demand it'],
      why: 'Without a rule it is easy to skip the swing that contradicts you.',
    },
  ],
  'support-and-resistance-levels': [
    {
      q: 'What creates support at a price where a market turned before?',
      a: 'Orders and memories of traders who acted there',
      x: ['A rule set by the exchange', 'The number of bars on the chart'],
      why: 'Some buyers regret missing the last low, and others defend positions opened there.',
    },
    {
      q: 'Which level is likely to matter most?',
      a: 'One with several strong reactions on a weekly chart',
      x: ['One touched once on a one-minute chart', 'One drawn at the current price'],
      why: 'Touches, the strength of reactions, volume and timeframe all add weight.',
    },
    {
      q: 'Support at 40 breaks, and price later rises back to 40. What should you watch for?',
      a: 'Sellers appearing there, since support can turn into resistance',
      x: ['An automatic rebound to the old high', 'Nothing, since the level is gone'],
      why: 'Buyers who are now losing often sell when they can get out at their entry price.',
    },
  ],
  'supply-and-demand': [
    {
      q: 'What marks a demand zone?',
      a: 'A tight base followed by a sharp rise on volume',
      x: ['A long flat period with no reaction', 'A new low on heavy volume'],
      why: 'The sudden departure shows that buyers overwhelmed the sellers there.',
    },
    {
      q: 'A zone has been visited four times. How does that change it?',
      a: 'It becomes weaker, because the waiting orders are being used up',
      x: ['It becomes stronger with every visit', 'It has no effect'],
      why: 'The first return is usually the most interesting one.',
    },
    {
      q: 'Price closes clearly below a demand zone. What do you do with the zone?',
      a: 'Remove it',
      x: ['Move it lower so that it fits', 'Double its height'],
      why: 'It has failed. Adjusting it afterwards only hides the failure.',
    },
  ],
  'trend-identification': [
    {
      q: 'Which three tests does the lesson combine?',
      a: 'Structure, slope and position',
      x: ['News, volume and price', 'Open, high and low'],
      why: 'Swing points, the direction of an average, and price compared with that average.',
    },
    {
      q: 'Structure is rising, the average is flat and price crosses it often. What is likely?',
      a: 'A range or a turning point',
      x: ['A strong uptrend', 'A strong downtrend'],
      why: 'When the tests disagree, there is no clear trend.',
    },
    {
      q: 'Why choose the length of the average in advance?',
      a: 'Otherwise you can always find a length that fits your opinion',
      x: ['Longer averages cost more', 'The length changes the prices'],
      why: 'Changing the length until it agrees with you is a form of confirmation bias.',
    },
  ],
  'trendlines-and-channels': [
    {
      q: 'How is a trendline drawn in an uptrend?',
      a: 'Along the swing lows',
      x: ['Along the swing highs', 'Through the middle of the bars'],
      why: 'In a downtrend it joins the swing highs.',
    },
    {
      q: 'Which trendline is more reliable?',
      a: 'One with three or more touches and a moderate slope',
      x: ['One with two touches and a very steep slope', 'One that cuts through several bars'],
      why: 'Very steep lines rarely last, and two points can always be joined.',
    },
    {
      q: 'Price closes below a rising trendline. What does that show?',
      a: 'The pace has changed, and the trend may or may not be over',
      x: ['A downtrend has begun for certain', 'The line was drawn upside down'],
      why: 'The swing structure decides whether the trend has reversed.',
    },
  ],
  'breakouts-and-retests': [
    {
      q: 'What makes a breakout more convincing?',
      a: 'A close beyond the level on rising volume',
      x: ['A brief spike beyond the level', 'A narrow bar on low volume'],
      why: 'Closing beyond the level shows that the new prices were accepted.',
    },
    {
      q: 'What is the drawback of waiting for a retest?',
      a: 'The move may leave without you',
      x: ['The stop has to be wider', 'It is not allowed on daily charts'],
      why: 'You get a better price and a tighter stop, and you miss the moves that never come back.',
    },
    {
      q: 'Price breaks above a range and closes back inside the next day. What often follows?',
      a: 'A sharp move in the other direction',
      x: ['An immediate return above the range', 'A trading halt'],
      why: 'Buyers of the breakout are trapped, and their selling adds to the move.',
    },
  ],
  reversals: [
    {
      q: 'What confirms a double top?',
      a: 'A break of the low between the two highs',
      x: ['The second high itself', 'A gap up'],
      why: 'Until that low gives way, the pattern is only a range.',
    },
    {
      q: 'What do double tops, triple tops and head and shoulders have in common?',
      a: 'A failed attempt to make progress, then a break of support',
      x: ['They all need exactly three months', 'They only appear in stocks'],
      why: 'The number of attempts differs. The logic is the same.',
    },
    {
      q: 'Where does a stop for a trade on a top pattern belong?',
      a: 'Where the pattern is proven wrong',
      x: ['At the projected target', 'Exactly at the neckline'],
      why: 'For a short trade that is usually above the last high of the pattern.',
    },
  ],
  gaps: [
    {
      q: 'What is a gap on a chart?',
      a: 'A range of prices where no trades took place',
      x: ['A day with low volume', 'A missing date'],
      why: 'It is usually created by news between two sessions.',
    },
    {
      q: 'Which gap is most likely to start a new move?',
      a: 'One that leaves a base on heavy volume',
      x: ['A small one in the middle of a range', 'One on a day without news and with low volume'],
      why: 'That is a breakaway gap. Common gaps inside a range often fill.',
    },
    {
      q: 'You hold a stock with a stop at $30. It closes at $31 and opens at $27. Where does the stop fill?',
      a: 'Near $27',
      x: ['At $30', 'At $31'],
      why: 'Nothing traded between $31 and $27, so the stop could not be filled in between.',
    },
  ],
  'moving-averages-explained': [
    {
      q: 'What happens when you lengthen a moving average?',
      a: 'It becomes smoother and slower',
      x: ['It becomes faster', 'It stops lagging'],
      why: 'Each new price has less influence on a longer average.',
    },
    {
      q: 'Can a moving average turn before price does?',
      a: 'No, it is calculated from past prices',
      x: ['Yes, that is its purpose', 'Only if it is short enough'],
      why: 'Every moving average lags. It confirms what price has already done.',
    },
    {
      q: 'In which market do crossovers give the most false signals?',
      a: 'In a range',
      x: ['In a long uptrend', 'In a long downtrend'],
      why: 'The averages flatten and cross back and forth without a move that follows.',
    },
  ],
  'ema-and-sma': [
    {
      q: 'How does an EMA differ from an SMA of the same length?',
      a: 'It gives recent closes more weight',
      x: ['It ignores recent closes', 'It uses volume'],
      why: 'That makes it turn a little sooner, and whipsaw a little more.',
    },
    {
      q: 'What is the multiplier of a 9-period EMA?',
      a: '0.20',
      x: ['0.09', '0.11', '0.90'],
      why: '2 ÷ (length + 1) = 2 ÷ 10 = 0.20.',
    },
    {
      q: 'Which one is better?',
      a: 'Neither: pick one, test it and stay with it',
      x: ['The EMA, because it has no lag', 'The SMA, because it is always more accurate'],
      why: 'Their differences are small compared with the effect of using either one consistently.',
    },
  ],
  'reading-volume': [
    {
      q: 'What does light volume on a pullback in an uptrend suggest?',
      a: 'Few holders are eager to sell',
      x: ['The trend is over', 'Buyers have lost all interest for good'],
      why: 'Heavy selling on the pullback would be the warning.',
    },
    {
      q: 'Price makes a new high while volume fades. How is this read?',
      a: 'As a warning that fewer traders support the move',
      x: ['As a sign of rising strength', 'As proof of a reversal'],
      why: 'It is a reason for caution. Price can still go higher.',
    },
    {
      q: 'What is climax volume?',
      a: 'An extreme burst after a long move, often near its end',
      x: ['The first bar of any trend', 'Volume on a holiday'],
      why: 'It can mark exhaustion, especially when a quiet base follows.',
    },
  ],
  'volume-profile-basics': [
    {
      q: 'What does price often do at a low-volume node?',
      a: 'It moves through quickly',
      x: ['It stops for hours', 'It cannot trade there'],
      why: 'Little business was done there before, so there is little interest in slowing price down.',
    },
    {
      q: 'What is the value area?',
      a: 'The prices around the point of control that hold about 70% of the volume',
      x: ['The prices above the close', 'The highest 30% of prices'],
      why: 'It shows where most of the trading was done.',
    },
    {
      q: 'Which setting can change the point of control?',
      a: 'The period and the row height',
      x: ['The color scheme', 'The size of your account'],
      why: 'Different periods and groupings produce different profiles, so choose them on purpose.',
    },
  ],
  'market-profile-basics': [
    {
      q: 'What does each letter in a market profile stand for?',
      a: 'One 30-minute period in which that price traded',
      x: ['One large trader', 'One thousand shares'],
      why: 'Prices with many letters were traded in many periods of the day.',
    },
    {
      q: 'What does a tail of single letters at the top of a profile show?',
      a: 'High prices were quickly rejected',
      x: ['High prices were widely accepted', 'The session was very long'],
      why: 'Price spent only one period there before sellers pushed it down.',
    },
    {
      q: 'What is trading beyond the first hour’s range called?',
      a: 'Range extension',
      x: ['Point of control', 'Value area'],
      why: 'It shows that new buyers or sellers entered after the first hour.',
    },
  ],
  'vwap-explained': [
    {
      q: '100 shares trade at $10 and 300 shares at $12. What is the VWAP?',
      a: '$11.50',
      x: ['$11.00', '$12.00', '$10.50'],
      why: '(100 × 10 + 300 × 12) ÷ 400 = 4,600 ÷ 400 = $11.50.',
    },
    {
      q: 'Why does VWAP hardly move late in the day?',
      a: 'Each new trade is small compared with the volume so far',
      x: ['The exchange fixes it at noon', 'It uses only morning trades'],
      why: 'It is a running average over the whole session.',
    },
    {
      q: 'On a strong trend day, what is price likely to do?',
      a: 'Stay on one side of VWAP for hours',
      x: ['Cross VWAP every few minutes', 'Close exactly at VWAP'],
      why: 'Frequent crosses are typical of a balanced day.',
    },
  ],
  'rsi-and-macd': [
    {
      q: 'RSI is above 70 in a strong uptrend. What does that mean?',
      a: 'Recent moves have been mostly upward, and they may continue',
      x: ['Price must fall now', 'Volume is above average'],
      why: '“Overbought” describes a one-sided move. In strong trends it can last for weeks.',
    },
    {
      q: 'What does MACD measure?',
      a: 'The gap between two exponential moving averages',
      x: ['The number of rising days', 'The volume at each price'],
      why: 'It grows when the faster average pulls away from the slower one.',
    },
    {
      q: 'Price makes a higher high and RSI makes a lower high. What should you do?',
      a: 'Note the weaker momentum and wait for price to confirm',
      x: ['Sell at once', 'Ignore it, because RSI cannot diverge'],
      why: 'Divergence can persist through several highs before anything happens.',
    },
  ],
  'volatility-indicators': [
    {
      q: 'What are standard Bollinger Bands made of?',
      a: 'A 20-period average plus and minus two standard deviations',
      x: ['The highest and lowest price of the year', 'Two moving averages of volume'],
      why: 'The bands widen when closes vary more and narrow when they vary less.',
    },
    {
      q: 'The bands become very narrow. What does this tell you?',
      a: 'Volatility is low, and a larger move may follow in either direction',
      x: ['Price is about to rise', 'Price is about to fall'],
      why: 'A squeeze says nothing about direction.',
    },
    {
      q: 'How is ATR most useful to a trader?',
      a: 'As a yardstick for stop distance and size',
      x: ['As a buy and sell signal', 'As a measure of company value'],
      why: 'It shows how far the market normally moves in one bar.',
    },
  ],
  'fibonacci-retracements': [
    {
      q: 'A swing runs from 100 up to 150. Where is the 38.2% retracement?',
      a: '130.90',
      x: ['119.10', '138.20', '111.80'],
      why: '150 − (50 × 0.382) = 150 − 19.10 = 130.90.',
    },
    {
      q: 'Why do these levels sometimes seem to work?',
      a: 'Many traders are watching them',
      x: ['Markets follow a law of nature', 'Exchanges place orders there'],
      why: 'There is no proof that the ratios have a power of their own.',
    },
    {
      q: 'How should a retracement level be used?',
      a: 'As a place to watch for confirmation from price',
      x: ['As an automatic order', 'As a replacement for a stop'],
      why: 'It is stronger when other evidence, such as earlier support, lies at the same price.',
    },
  ],
  'multi-timeframe-analysis': [
    {
      q: 'What is the higher timeframe mainly used for?',
      a: 'Direction and key levels',
      x: ['Exact entry timing', 'Counting ticks'],
      why: 'The lower timeframe is for timing, and the middle one is for setups.',
    },
    {
      q: 'You use a daily chart for direction. Which chart suits the next step down?',
      a: 'About an hourly chart',
      x: ['A one-minute chart', 'Another daily chart'],
      why: 'Steps of roughly four to six times keep the charts different and still connected.',
    },
    {
      q: 'The timeframes disagree. What does that call for?',
      a: 'Patience and smaller size',
      x: ['Searching for a chart that agrees with you', 'Doubling the position'],
      why: 'Disagreement is common. Decide which level would settle the question.',
    },
  ],
  'trading-session-analysis': [
    {
      q: 'Which part of the regular session is usually the quietest?',
      a: 'Midday',
      x: ['The first half hour', 'The last half hour'],
      why: 'Volume and range are largest near the open and pick up again into the close.',
    },
    {
      q: 'What often happens to the first break of the opening range?',
      a: 'It fails',
      x: ['It runs until the close', 'It triggers a halt'],
      why: 'Time spent outside the range says more than the first touch beyond it.',
    },
    {
      q: 'Which levels frame a new session before it starts?',
      a: 'Yesterday’s high, low and close, and the overnight range',
      x: ['The high and low of five years ago', 'The prices of other companies'],
      why: 'Traders compare the open with these levels to judge whether the market is in or out of balance.',
    },
  ],
};
