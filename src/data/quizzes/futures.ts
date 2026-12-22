import type { QuizItem } from '../../lib/quiz';

export const futures: Record<string, QuizItem[]> = {
  'what-are-futures': [
    {
      q: 'What does selling a futures contract commit you to?',
      a: 'Delivering or settling at expiration on the agreed terms, unless you close the position first',
      x: ['Nothing, since only the buyer has an obligation', 'Paying the full contract value on the day you sell'],
      why: 'Both sides of a futures contract have an obligation. Most traders end it early with an offsetting trade.',
    },
    {
      q: 'A contract has a point value of $5 and a tick size of 0.25. What is one tick worth?',
      a: '$1.25',
      x: ['$0.25', '$5.00', '$20.00'],
      why: 'Tick value = point value × tick size: $5 × 0.25 = $1.25.',
    },
    {
      q: 'Which figure shows the real size of your exposure?',
      a: 'The notional value of the contract',
      x: ['The margin you deposited', 'The commission you paid'],
      why: 'Gains and losses follow the full notional value. Margin is only a deposit against them.',
    },
  ],
  'history-of-futures-markets': [
    {
      q: 'Which problem were early futures markets built to solve?',
      a: 'Producers and buyers needed to fix a price before the goods were ready',
      x: ['Governments wanted to set food prices', 'Investors wanted a faster way to buy company shares'],
      why: 'Hedgers wanted certainty about future prices. Speculators supplied the other side of those trades.',
    },
    {
      q: 'Which agency has been the federal regulator of U.S. futures markets since 1975?',
      a: 'The CFTC',
      x: ['The SEC', 'The Federal Reserve', 'FINRA'],
      why: 'The Commodity Futures Trading Commission regulates futures. The NFA supervises member firms.',
    },
    {
      q: 'What did standardization, margin and clearing have in common?',
      a: 'Each was added to fix a real failure of private forward contracts',
      x: ['Each was designed to raise prices for speculators', 'Each arrived together with electronic trading'],
      why: 'Private deals suffered from disputes, defaults and terms nobody else would take over. Each step fixed one of those problems.',
    },
  ],
  'exchanges-and-clearing': [
    {
      q: 'After your futures trade is matched, who is on the other side of your contract?',
      a: 'The clearing house',
      x: ['The trader whose order matched yours', 'Your broker'],
      why: 'Through novation, the clearing house becomes the buyer to every seller and the seller to every buyer.',
    },
    {
      q: 'Is money in a U.S. futures account covered by SIPC?',
      a: 'No, although brokers must keep customer funds separate from their own',
      x: ['Yes, up to the same limit as a stock account', 'Yes, but only for index futures'],
      why: 'SIPC covers securities accounts. Futures customers rely on the segregation of funds instead.',
    },
    {
      q: 'What should you check before you deposit money with a futures broker in the U.S.?',
      a: 'Its registration with the CFTC and its NFA membership',
      x: ['Its number of social media followers', 'Whether it promises to refund losses'],
      why: 'Registration can be checked for free in the NFA’s public database. A promise to refund losses is a warning sign.',
    },
  ],
  'standardized-contracts': [
    {
      q: 'Which term of a futures contract is left for buyers and sellers to agree?',
      a: 'The price',
      x: ['The quantity in one contract', 'The last trading day', 'The quality of the goods'],
      why: 'The exchange fixes everything except the price, so every contract of the same month is identical.',
    },
    {
      q: 'How does a trader usually get out of a futures position?',
      a: 'By making the opposite trade in the same contract month',
      x: ['By asking the original counterparty to cancel', 'By waiting for the exchange to buy it back'],
      why: 'Identical contracts and a central counterparty mean that an offsetting trade closes the position.',
    },
    {
      q: 'Why does a hedge with standard contracts still leave some risk?',
      a: 'Local prices do not move exactly in line with the futures price',
      x: ['The contract size changes every day', 'The clearing house can cancel hedges'],
      why: 'The remaining difference between the local price and the futures price is called basis risk.',
    },
  ],
  'futures-versus-stocks': [
    {
      q: 'What is the most basic difference between a share and a futures contract?',
      a: 'A share is ownership, while a futures contract is an obligation that expires',
      x: ['A share can lose value, while a futures contract cannot', 'A share trades on an exchange, while a futures contract does not'],
      why: 'You can hold a share for decades. Every futures contract has a last trading day.',
    },
    {
      q: 'Why does the same market move have a larger effect on a futures account?',
      a: 'The deposit is small compared with the value of the contract',
      x: ['Futures prices always move faster than stock prices', 'Futures losses are counted twice'],
      why: 'That is leverage: the same dollar gain or loss arrives on much less capital.',
    },
    {
      q: 'What do you need to borrow in order to sell a futures contract short?',
      a: 'Nothing',
      x: ['The underlying shares', 'The full notional value in cash'],
      why: 'Opening a short future is as simple as opening a long one. The possible loss is still unlimited.',
    },
  ],
  'futures-versus-options': [
    {
      q: 'Which position has a loss capped at the amount paid on day one?',
      a: 'A long option',
      x: ['A long futures contract', 'A short futures contract', 'A short uncovered call'],
      why: 'The buyer of an option can lose the premium and no more. Futures losses grow with every tick.',
    },
    {
      q: 'What happens to a futures position as time passes and price stays the same?',
      a: 'It loses nothing to time decay',
      x: ['It loses time value faster near expiration', 'It gains time value every day'],
      why: 'Time decay is a feature of options. A futures contract has no time value to lose.',
    },
    {
      q: 'What do you receive when you exercise an option on a futures contract?',
      a: 'A position in the underlying futures contract',
      x: ['Cash equal to the premium', 'Shares of an index fund'],
      why: 'Exercise creates a leveraged futures position, with margin and daily settlement from then on.',
    },
  ],
  'contract-specifications': [
    {
      q: 'Where do you find the authoritative terms of a futures contract?',
      a: 'On the exchange’s specification page for that contract',
      x: ['On any chart of the contract', 'In a trading forum'],
      why: 'Other sites can be out of date or wrong. The exchange writes the rules.',
    },
    {
      q: 'Which statement about last trading days is correct?',
      a: 'The rule differs from contract to contract',
      x: ['Every contract ends on the third Friday', 'Every contract ends on the last day of its month'],
      why: 'Crude oil, for example, stops trading in the month before its contract month.',
    },
    {
      q: 'What should you do with the specifications before you place a trade?',
      a: 'Use them to turn the planned move and the stop into dollars',
      x: ['Use them to predict the direction of price', 'Nothing, because brokers do this for you'],
      why: 'Contract size and tick value tell you what a move against you will cost.',
    },
  ],
  'tick-size': [
    {
      q: 'A contract has a tick size of 0.25. How many ticks is a move of 3 points?',
      a: '12',
      x: ['3', '0.75', '75'],
      why: 'Ticks = price move ÷ tick size: 3 ÷ 0.25 = 12.',
    },
    {
      q: 'What happens to an order at a price between two ticks?',
      a: 'It is rejected',
      x: ['It waits until price reaches it', 'It is filled at the better of the two prices'],
      why: 'The tick size is the smallest step the contract can trade in, so prices off that grid do not exist.',
    },
    {
      q: 'Why does it help to count the spread and other costs in ticks?',
      a: 'It shows how much of a small target the costs use up',
      x: ['It makes the costs smaller', 'It is required by the exchange'],
      why: 'With an eight-tick target, costs of two ticks take a quarter of the gain before you start.',
    },
  ],
  'tick-value': [
    {
      q: 'Point value is $50 and tick size is 0.25. What is the tick value?',
      a: '$12.50',
      x: ['$50.00', '$2.50', '$200.00'],
      why: 'Tick value = point value × tick size: $50 × 0.25 = $12.50.',
    },
    {
      q: 'You will risk $200. Your stop is 20 ticks away and each tick is worth $1.25. How many contracts can you trade?',
      a: '8',
      x: ['10', '16', '160'],
      why: 'Risk per contract is 20 × $1.25 = $25, and $200 ÷ $25 = 8 contracts.',
    },
    {
      q: 'What is the best way to compare how lively two contracts are?',
      a: 'By their typical daily move in dollars',
      x: ['By the number of ticks they move', 'By the size of their price'],
      why: 'Ticks are worth different amounts in different contracts, so only dollars can be compared.',
    },
  ],
  'point-value': [
    {
      q: 'You are long 3 contracts with a point value of $5. Price rises 8 points. What is the gain?',
      a: '$120',
      x: ['$40', '$24', '$15'],
      why: 'Points × point value × contracts: 8 × $5 × 3 = $120.',
    },
    {
      q: 'What does one “point” mean?',
      a: 'One unit of the price quote, which differs between markets',
      x: ['One dollar in every market', 'One percent of the contract value'],
      why: 'A point in an index and a point in crude oil are very different amounts of money.',
    },
    {
      q: 'How does a Micro contract usually differ from its larger version?',
      a: 'It trades at the same price level with a smaller point value',
      x: ['It trades at a tenth of the price', 'It has no margin requirement'],
      why: 'The quote is the same. The dollar value of each point is usually one tenth, though not always.',
    },
  ],
  'notional-value': [
    {
      q: 'Price is 6,000 and the point value is $5. What is the notional value of two contracts?',
      a: '$60,000',
      x: ['$30,000', '$12,000', '$6,000'],
      why: 'Price × point value × contracts: 6,000 × $5 × 2 = $60,000.',
    },
    {
      q: 'An account of $20,000 holds futures with a notional value of $60,000. How much exposure does it carry?',
      a: 'Three times its equity',
      x: ['One third of its equity', 'Exactly its equity'],
      why: 'Notional value ÷ equity = 60,000 ÷ 20,000 = 3. A 5% market move changes the account by about 15%.',
    },
    {
      q: 'What do your gains and losses track?',
      a: 'The notional value',
      x: ['The margin deposit', 'The open interest'],
      why: 'A 1% move is 1% of the full contract value, whatever deposit you made.',
    },
  ],
  'initial-and-maintenance-margin': [
    {
      q: 'What is futures margin?',
      a: 'A good-faith deposit that backs your obligation',
      x: ['A loan from the broker', 'A down payment on the goods'],
      why: 'Nothing is borrowed and nothing is bought with it. It covers possible losses.',
    },
    {
      q: 'Initial margin is $2,000 and maintenance margin is $1,800. Your balance falls to $1,700. How much must you add?',
      a: '$300',
      x: ['$100', '$200', '$1,800'],
      why: 'A margin call restores the balance to the initial level: $2,000 − $1,700 = $300.',
    },
    {
      q: 'What can a broker do when your account falls below the required margin?',
      a: 'Close your positions without waiting for you',
      x: ['Only send a reminder', 'Cancel the loss'],
      why: 'Brokers may liquidate at once, and you still owe any negative balance.',
    },
  ],
  leverage: [
    {
      q: 'Your futures have a notional value of four times your equity. The market falls 5%. What happens to the account?',
      a: 'It falls about 20%',
      x: ['It falls about 5%', 'It falls about 1.25%'],
      why: 'Account move = market move × effective leverage: 5% × 4 = 20%.',
    },
    {
      q: 'What is effective leverage?',
      a: 'Notional value divided by the equity in the account',
      x: ['The most the margin rules allow', 'The margin divided by the notional value'],
      why: 'Margin rules set a maximum. Effective leverage is what you actually carry.',
    },
    {
      q: 'Can a futures trader lose more than the money deposited?',
      a: 'Yes, because gaps can carry price past any stop',
      x: ['No, the broker absorbs anything beyond the deposit', 'Only when trading options on futures'],
      why: 'A gap can produce a loss larger than the account, and the trader owes the difference.',
    },
  ],
  'mark-to-market': [
    {
      q: 'What does daily mark-to-market do?',
      a: 'It moves the day’s gains and losses between accounts in cash',
      x: ['It changes the final profit of a trade', 'It closes every position at the end of the day'],
      why: 'Positions are revalued at the settlement price. Only the timing of the cash changes, and the total stays the same.',
    },
    {
      q: 'What is the cash that moves between accounts each day called?',
      a: 'Variation margin',
      x: ['Initial margin', 'The basis', 'Premium'],
      why: 'Variation margin is the daily payment from losing positions to winning ones.',
    },
    {
      q: 'You hold a losing position that you believe will recover. What can still force you out?',
      a: 'A margin call after daily settlement',
      x: ['Nothing, until the contract expires', 'A rise in open interest'],
      why: 'Losses are taken from your cash every day, so you can run out of margin long before you are proved right.',
    },
  ],
  expiration: [
    {
      q: 'Which months do stock index futures such as the E-mini S&P 500 use?',
      a: 'March, June, September and December',
      x: ['Every month of the year', 'January, April, July and October'],
      why: 'Index futures follow the quarterly cycle: H, M, U and Z.',
    },
    {
      q: 'Why do brokers close retail positions in some contracts before first notice day?',
      a: 'To avoid physical delivery',
      x: ['To avoid paying dividends', 'To reduce open interest'],
      why: 'After first notice day, holders of long positions can be assigned delivery, which retail traders cannot handle.',
    },
    {
      q: 'What did crude oil show in April 2020?',
      a: 'A price near expiration can even settle below zero',
      x: ['Expiring contracts always rise', 'Exchanges cancel contracts in a crisis'],
      why: 'The expiring contract settled at a negative price, because holders had nowhere to store the oil.',
    },
  ],
  settlement: [
    {
      q: 'How does a cash-settled contract end?',
      a: 'With a payment based on a reference price',
      x: ['With delivery of the goods to a warehouse', 'With a new contract for the next month'],
      why: 'No goods change hands. The final difference is paid in cash.',
    },
    {
      q: 'What is the final settlement price of the E-mini S&P 500 based on?',
      a: 'The opening prices of the index’s stocks on the third Friday',
      x: ['Thursday’s closing price of the index', 'The average price of the last month'],
      why: 'The special opening quotation can be far from Thursday’s close, so holding into it adds risk.',
    },
    {
      q: 'What happens to the futures price and the underlying price at expiration?',
      a: 'They come together',
      x: ['They move furthest apart', 'The futures price falls to zero'],
      why: 'This convergence is what makes futures dependable as hedging tools.',
    },
  ],
  'contract-rollover': [
    {
      q: 'What does rolling a position mean?',
      a: 'Closing the expiring contract and opening the same position in a later month',
      x: ['Doubling the position before expiration', 'Taking delivery and selling the goods'],
      why: 'Contracts expire, so a trader who wants to stay in the market must move to a later month.',
    },
    {
      q: 'What is the advantage of rolling with a calendar spread order?',
      a: 'Both legs are done at once, so price cannot move in between',
      x: ['It avoids all commissions', 'It guarantees a profit on the roll'],
      why: 'Trading the legs one at a time leaves you exposed for a moment. The spread order removes that risk.',
    },
    {
      q: 'The next month trades 30 points higher than the expiring one. Is that a cost of rolling?',
      a: 'No, the difference reflects the cost of carry between the two dates',
      x: ['Yes, it is a loss of 30 points on the day', 'Yes, it is a fee paid to the exchange'],
      why: 'You sell at the lower price and buy at the higher one, but the two contracts have different fair values.',
    },
  ],
  'futures-order-types': [
    {
      q: 'What happens to a market order on CME Globex if it cannot fill within the protection range?',
      a: 'The rest becomes a limit order at the edge of the range',
      x: ['It fills at any price', 'The whole order is canceled'],
      why: 'Protection ranges prevent fills at absurd prices, at the cost of a possible partial fill.',
    },
    {
      q: 'What is the main danger of a stop-limit order as a protective stop?',
      a: 'Price can move past the limit and leave you in the trade',
      x: ['It always fills at a worse price than a stop order', 'It cannot be used outside regular hours'],
      why: 'The limit controls the price and gives up certainty of getting out.',
    },
    {
      q: 'Why does it matter where a trailing stop is held?',
      a: 'If it sits on your platform, it may not work when the connection fails',
      x: ['The exchange charges more for it', 'It must be renewed every hour'],
      why: 'Many brackets and trailing stops are managed by the platform or broker, not by the exchange.',
    },
  ],
  'market-depth': [
    {
      q: 'What does market depth tell you?',
      a: 'How much size is resting at each price behind the best quotes',
      x: ['How far price has moved today', 'How many traders are online'],
      why: 'Depth decides how far a larger order will move the price.',
    },
    {
      q: 'Offers are 5 contracts at 100.00 and 20 at 100.25. You buy 10 at market. What is your average price?',
      a: '100.125',
      x: ['100.00', '100.25', '100.20'],
      why: 'Five fill at 100.00 and five at 100.25, which averages 100.125.',
    },
    {
      q: 'Why should displayed orders be read with care?',
      a: 'They can be canceled at any moment, and some size is hidden',
      x: ['They are shown with a delay of a day', 'They include only orders from small traders'],
      why: 'The book shows intentions, not commitments. Iceberg orders show only part of their size.',
    },
  ],
  'the-dom': [
    {
      q: 'Price touches your limit buy order and bounces, and you are not filled. What is the likely reason?',
      a: 'Other orders at that price were ahead of yours in the queue',
      x: ['Your order was too small', 'Limit orders fill only at the close'],
      why: 'Under first in, first out, earlier orders at the same price are filled first.',
    },
    {
      q: 'What happens to your place in the queue when you change the price of an order?',
      a: 'You go to the back of the queue at the new price',
      x: ['You keep your place', 'You move to the front'],
      why: 'An order at a new price is treated as a new arrival there.',
    },
    {
      q: 'Why does the DOM of a futures contract show the whole visible book?',
      a: 'Each futures contract trades in one central order book',
      x: ['All brokers share their private orders', 'It combines the books of several exchanges'],
      why: 'Stocks trade on many venues at once. A futures contract has a single book.',
    },
  ],
  'time-and-sales': [
    {
      q: 'What does a row in time and sales show?',
      a: 'A completed trade with its time, price and size',
      x: ['An order that is waiting to fill', 'A forecast of the next price'],
      why: 'The tape lists trades that have happened. Resting orders appear in the DOM.',
    },
    {
      q: 'Several prints appear in the same instant at rising prices. What is this called?',
      a: 'A sweep',
      x: ['A rollover', 'A spread', 'An iceberg'],
      why: 'One aggressive order has taken the offers at several prices in a row.',
    },
    {
      q: 'A very large buy print appears. What does it tell you about the buyer’s reason?',
      a: 'Nothing for certain',
      x: ['That price is about to rise', 'That an institution is bullish'],
      why: 'It could be a hedge, the end of a short position or one leg of a spread. Watch what price does next.',
    },
  ],
  'volume-in-futures': [
    {
      q: 'One trader buys 3 contracts from another. How much is added to volume?',
      a: '3',
      x: ['6', '1', '0'],
      why: 'Each contract that changes hands counts once, not once for each side.',
    },
    {
      q: 'What should you compare a bar’s volume with?',
      a: 'The usual volume at that time of day',
      x: ['The volume of the first bar of the session', 'The open interest'],
      why: 'Volume follows a daily pattern, so a busy bar at 3 a.m. may be small by midday standards.',
    },
    {
      q: 'Why can volume in a contract drop sharply a week before it expires?',
      a: 'Trading has moved to the next contract month',
      x: ['Interest in the market has collapsed', 'The exchange limits the size of orders'],
      why: 'Around the roll, activity shifts to the next month while total activity stays similar.',
    },
  ],
  'open-interest': [
    {
      q: 'A buyer opens a new long and a seller opens a new short. What happens to open interest?',
      a: 'It rises by one for each contract',
      x: ['It stays the same', 'It rises by two for each contract'],
      why: 'Each open contract has one long and one short, so a new pair adds one contract.',
    },
    {
      q: 'Price rises while open interest falls. What does this suggest?',
      a: 'Traders closing short positions may be driving the move',
      x: ['New buyers and new sellers are entering', 'The contract is being delisted'],
      why: 'Falling open interest means both sides of trades are closing. In a rally, that points to short covering.',
    },
    {
      q: 'What does the CFTC’s weekly COT report show?',
      a: 'Which types of traders hold the open interest',
      x: ['The orders waiting in the book', 'Forecasts by large banks'],
      why: 'It breaks down positions by trader category as of each Tuesday.',
    },
  ],
  'bid-and-ask-volume': [
    {
      q: 'A trade takes place at the offer. How is its volume classed?',
      a: 'As ask volume, started by a buyer',
      x: ['As bid volume, started by a seller', 'As neutral volume'],
      why: 'The aggressor crossed the spread to buy, so the trade counts as buyer-initiated.',
    },
    {
      q: 'Ask volume is far larger than bid volume, and price does not rise. What does that suggest?',
      a: 'Resting sellers are absorbing the aggressive buying',
      x: ['The data must be wrong', 'There are more buyers than sellers'],
      why: 'Every trade has a buyer and a seller. Aggression shows urgency, and price shows who is winning.',
    },
    {
      q: 'What does a platform do if a trade carries no aggressor label?',
      a: 'It compares the trade price with the bid and the offer',
      x: ['It leaves the trade out', 'It counts the trade on both sides'],
      why: 'The side is inferred, which is why different platforms can show slightly different numbers.',
    },
  ],
  delta: [
    {
      q: 'A bar has ask volume of 700 and bid volume of 450. What is its delta?',
      a: '+250',
      x: ['−250', '+1,150', '+700'],
      why: 'Delta = ask volume − bid volume: 700 − 450 = +250.',
    },
    {
      q: 'Can a bar close higher with negative delta?',
      a: 'Yes, because resting buy orders can absorb the selling and lift price',
      x: ['No, that is impossible', 'Only on the day of expiration'],
      why: 'Passive orders move price as well, so delta and the candle often disagree.',
    },
    {
      q: 'Why compare delta with the bar’s total volume?',
      a: 'A delta of +200 means more on 1,000 contracts than on 20,000',
      x: ['Delta is always half of volume', 'The exchange requires it'],
      why: 'Even strong bars trade heavily on both sides, so the share matters more than the raw number.',
    },
  ],
  'cumulative-volume-delta': [
    {
      q: 'What is cumulative volume delta?',
      a: 'A running total of each bar’s delta',
      x: ['The largest delta of the day', 'The average volume of all bars'],
      why: 'Each bar’s delta is added to the total so far.',
    },
    {
      q: 'Price makes a higher high and cumulative delta makes a lower high. What is this?',
      a: 'A divergence: less aggressive buying took part in the new high',
      x: ['A confirmed signal to sell at once', 'An error in the data'],
      why: 'It is a warning about participation. Timing should wait for price to confirm.',
    },
    {
      q: 'Two platforms show CVD at +4,000 and −1,500 for the same session. What is a likely reason?',
      a: 'They started the running total at different times',
      x: ['One of them shows a different market', 'CVD is random'],
      why: 'The level depends on the starting point, so compare the shape of the line.',
    },
  ],
  'footprint-charts': [
    {
      q: 'What does a footprint chart add to a normal bar?',
      a: 'Bid volume and ask volume at every price inside it',
      x: ['The names of the traders', 'The orders waiting above and below'],
      why: 'It shows what traded at each price and on which side. Resting orders are not part of it.',
    },
    {
      q: 'Ask volume at a price is compared with which figure to find a buying imbalance?',
      a: 'Bid volume one tick lower',
      x: ['Bid volume at the same price', 'Ask volume one tick higher'],
      why: 'Buyers at the offer and sellers at the bid meet diagonally, one tick apart.',
    },
    {
      q: 'What are stacked imbalances?',
      a: 'Imbalances on the same side at several prices in a row',
      x: ['Two footprints drawn on top of each other', 'Large orders waiting in the book'],
      why: 'They show one side being aggressive across a range of prices.',
    },
  ],
  'volume-profile': [
    {
      q: 'What does a volume profile display?',
      a: 'How much volume traded at each price',
      x: ['How much volume traded in each hour', 'How many orders are waiting at each price'],
      why: 'Volume bars under a chart are sorted by time. A profile sorts the same volume by price.',
    },
    {
      q: 'A profile has two busy areas with a thin area between them. What does it describe?',
      a: 'A market that accepted one price area and then moved to another',
      x: ['A market with no trades that day', 'An error in the row size'],
      why: 'Price crossed the thin area quickly and found agreement again on the other side.',
    },
    {
      q: 'What should you do with profile levels from last month’s contract after a roll?',
      a: 'Shift or rebuild them for the new contract',
      x: ['Use them unchanged', 'Double them'],
      why: 'The new contract trades at a different price because of the cost of carry.',
    },
  ],
  'vwap-for-futures-traders': [
    {
      q: 'Why can two futures traders see different VWAP lines for the same day?',
      a: 'One starts it at the evening open and the other at 9:30 a.m.',
      x: ['VWAP depends on the size of the account', 'Exchanges publish several versions'],
      why: 'Futures trade almost around the clock, so the starting point has to be chosen.',
    },
    {
      q: 'Price keeps pulling back to a rising VWAP and holding above it. What does that suggest?',
      a: 'A trending session',
      x: ['A balanced session', 'A holiday session'],
      why: 'In a balanced session, price tends to cross a flat VWAP again and again.',
    },
    {
      q: 'Is the daily settlement price of most equity index futures the session VWAP?',
      a: 'No, it uses a VWAP of a 30-second window',
      x: ['Yes, they are always the same', 'No, it is the last traded price'],
      why: 'Settlement uses a short window near the end of the stock session, a separate calculation from the indicator.',
    },
  ],
  'market-profile': [
    {
      q: 'What do single prints in a market profile mark?',
      a: 'Prices that the market moved through quickly',
      x: ['Prices with the most trading', 'Prices where the exchange paused'],
      why: 'Only one half-hour period traded there, a sign of a fast move.',
    },
    {
      q: 'What does range extension show?',
      a: 'Price moved beyond the first hour’s range',
      x: ['The session lasted longer than usual', 'The tick size was increased'],
      why: 'It shows which side took control after the initial balance was set.',
    },
    {
      q: 'How should day types such as “trend day” be used?',
      a: 'As descriptions of a finished session',
      x: ['As forecasts for the next session', 'As rules set by the exchange'],
      why: 'The type is only certain after the close.',
    },
  ],
  'value-area': [
    {
      q: 'About how much of a session’s volume or time does the value area hold?',
      a: '70%',
      x: ['50%', '95%', '30%'],
      why: 'It is built outward from the point of control until about 70% is included.',
    },
    {
      q: 'The market opens inside yesterday’s value area. What does that suggest?',
      a: 'Balance, at least to begin with',
      x: ['A certain trend day', 'A gap that must be filled'],
      why: 'Opening outside value raises the question of whether the new prices will be accepted.',
    },
    {
      q: 'Why can a time-based and a volume-based value area differ?',
      a: 'Heavy trading may take place in a short time',
      x: ['They use different contracts', 'One of them ignores the point of control'],
      why: 'A burst of volume counts a lot in one method and very little in the other.',
    },
  ],
  'point-of-control': [
    {
      q: 'What is the point of control?',
      a: 'The price with the most volume or time in a profile',
      x: ['The average price of the session', 'The highest price of the session'],
      why: 'The average price is VWAP. The POC is the busiest single price.',
    },
    {
      q: 'What is a naked POC?',
      a: 'An earlier session’s POC that price has not revisited',
      x: ['A POC with no volume', 'A POC outside regular hours'],
      why: 'Traders use it as a reference level. Nothing forces price to return to it.',
    },
    {
      q: 'Price moved up two hours ago, but the developing POC is still at the old level. Why?',
      a: 'Volume has not yet built up enough at the new prices',
      x: ['The chart has stopped updating', 'The POC never moves during a session'],
      why: 'The developing POC can lag for hours, because the old price keeps its lead in volume.',
    },
  ],
  'initial-balance': [
    {
      q: 'What is the initial balance for equity index futures?',
      a: 'The range from 9:30 to 10:30 a.m. Eastern',
      x: ['The range of the first five minutes', 'The overnight range'],
      why: 'It is the first hour of regular trading, the first two half-hour periods of a profile.',
    },
    {
      q: 'What does an unusually narrow initial balance suggest?',
      a: 'More room for the day’s range to extend',
      x: ['The session will end early', 'Price must fall'],
      why: 'It says something about possible movement and nothing about direction.',
    },
    {
      q: 'Price breaks above the initial balance and falls back inside within minutes. How is this read?',
      a: 'As a rejection of the higher prices',
      x: ['As acceptance of the higher prices', 'As a new initial balance'],
      why: 'Acceptance needs time and volume beyond the range.',
    },
  ],
  'opening-range': [
    {
      q: 'What is the trade-off with a shorter opening range?',
      a: 'Earlier signals, and more false ones',
      x: ['Later signals, and more reliable ones', 'Fewer signals, and lower costs'],
      why: 'Five minutes of data sets a narrow range that ordinary noise can break.',
    },
    {
      q: 'What suggests that a break of the opening range is being accepted?',
      a: 'Closes beyond the range with follow-through',
      x: ['One quick tick beyond the range', 'A fall in volume to zero'],
      why: 'A fast return inside the range points to a failed break.',
    },
    {
      q: 'Which extra levels do futures traders compare with the opening range?',
      a: 'The overnight high and low',
      x: ['The highest price ever', 'The strike prices of the week'],
      why: 'Futures trade overnight, so the session begins with a range that already exists.',
    },
  ],
  'globex-and-regular-trading-hours': [
    {
      q: 'When does the Monday session of equity index futures begin?',
      a: 'On Sunday at 6:00 p.m. Eastern',
      x: ['On Monday at 9:30 a.m. Eastern', 'On Monday at midnight'],
      why: 'Trades after the evening reopen belong to the next day’s session.',
    },
    {
      q: 'Why does a regular-hours chart show gaps that a full-session chart does not?',
      a: 'It leaves out the overnight trading',
      x: ['It uses a different contract', 'It shows only closing prices'],
      why: 'The overnight move is still real. The chart jumps over it.',
    },
    {
      q: 'What is different about the overnight market?',
      a: 'Volume and depth are thinner',
      x: ['Margin is not needed', 'Prices cannot move more than 1%'],
      why: 'Fewer participants mean that orders move price more easily and stops can slip further.',
    },
  ],
  'contango-and-backwardation': [
    {
      q: 'Later months trade above the front month. What is this called?',
      a: 'Contango',
      x: ['Backwardation', 'Convergence', 'Open interest'],
      why: 'Backwardation is the opposite, with later months below the front month.',
    },
    {
      q: 'What usually lies behind backwardation in a commodity?',
      a: 'Tight supply right now',
      x: ['Very cheap storage', 'A large surplus'],
      why: 'Buyers pay extra to have the commodity today.',
    },
    {
      q: 'A trader holds a long position in contango and rolls every month. What is the usual effect?',
      a: 'The position does worse than the front-month price suggests',
      x: ['The position gains on every roll', 'The roll has no effect'],
      why: 'The trader keeps moving into a higher-priced contract that then slides down toward the spot price.',
    },
  ],
  'basis-and-spreads': [
    {
      q: 'What does the fair value of an index future include, besides the index itself?',
      a: 'Interest minus dividends until expiration',
      x: ['The expected profit of the buyer', 'Yesterday’s volume'],
      why: 'Buying the future delays payment, which saves interest, and gives up the dividends.',
    },
    {
      q: 'What risk does a hedger keep after removing price risk?',
      a: 'Basis risk',
      x: ['Dividend risk', 'No risk at all'],
      why: 'The local price and the futures price do not move exactly together.',
    },
    {
      q: 'How should the two legs of a spread between different markets be sized?',
      a: 'By notional value',
      x: ['One contract against one contract, always', 'By the number of ticks in each quote'],
      why: 'Contracts of different sizes would leave one leg dominating the trade.',
    },
  ],
};
