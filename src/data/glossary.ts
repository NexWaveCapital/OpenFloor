/**
 * Glossary of terms used across the academy. Definitions are original and written for
 * beginners. `lesson` points to the lesson that explains a term in depth, when one exists.
 */
export type GlossaryCategory = 'Markets' | 'Economy' | 'Stocks' | 'Options' | 'Futures' | 'Technical analysis' | 'Risk';

export interface GlossaryTerm {
  id: string;
  term: string;
  category: GlossaryCategory;
  definition: string;
  lesson?: string;
  also?: string[];
}

export const glossary: GlossaryTerm[] = [
  // Markets
  { id: 'financial-market', term: 'Financial market', category: 'Markets', definition: 'Any venue, physical or electronic, where buyers and sellers agree prices for financial assets such as stocks, bonds, currencies, commodities and derivatives.', lesson: 'foundations/what-is-a-financial-market' },
  { id: 'asset-class', term: 'Asset class', category: 'Markets', definition: 'A group of assets that behave in similar ways and follow similar rules, such as stocks, bonds, currencies, commodities or derivatives.', lesson: 'foundations/what-is-a-financial-market' },
  { id: 'primary-market', term: 'Primary market', category: 'Markets', definition: 'Where new securities are sold for the first time, so the issuing company or government receives the money. An IPO is a primary-market sale.', lesson: 'foundations/primary-and-secondary-markets' },
  { id: 'secondary-market', term: 'Secondary market', category: 'Markets', definition: 'Where existing securities trade between investors. Nearly all day-to-day trading happens here; the issuer receives nothing from these trades.', lesson: 'foundations/primary-and-secondary-markets' },
  { id: 'exchange', term: 'Exchange', category: 'Markets', definition: 'An organized marketplace with published rules where orders are matched and trades are reported, such as a stock or futures exchange.', lesson: 'foundations/exchanges-and-market-participants' },
  { id: 'otc', term: 'Over-the-counter (OTC)', category: 'Markets', definition: 'Trading done directly between two parties or through dealers, rather than on an exchange. Most currency and many bond trades are OTC.', lesson: 'foundations/market-structure' },
  { id: 'broker', term: 'Broker', category: 'Markets', definition: 'A firm that holds your account and sends your orders to a market on your behalf.', lesson: 'foundations/brokers-and-clearing-houses' },
  { id: 'clearing-house', term: 'Clearing house', category: 'Markets', definition: 'An organization that stands between buyer and seller after a trade, guaranteeing that each side is paid. It collects margin to cover the risk.', lesson: 'foundations/brokers-and-clearing-houses' },
  { id: 'market-maker', term: 'Market maker', category: 'Markets', definition: 'A firm that continuously quotes both a bid and an ask, ready to buy or sell, and earns the spread in return for providing liquidity.', lesson: 'foundations/market-makers' },
  { id: 'bid', term: 'Bid', category: 'Markets', definition: 'The highest price a buyer is currently willing to pay. It is the price you receive if you sell immediately.', lesson: 'foundations/bid-ask-spread-and-liquidity' },
  { id: 'ask', term: 'Ask (offer)', category: 'Markets', definition: 'The lowest price a seller is currently willing to accept. It is the price you pay if you buy immediately.', lesson: 'foundations/bid-ask-spread-and-liquidity' },
  { id: 'spread', term: 'Spread (bid-ask)', category: 'Markets', definition: 'The difference between the ask and the bid. Crossing it is a cost paid on every trade that executes immediately.', lesson: 'foundations/bid-ask-spread-and-liquidity' },
  { id: 'liquidity', term: 'Liquidity', category: 'Markets', definition: 'How easily you can buy or sell a meaningful amount without moving the price much. Liquid markets have narrow spreads and plenty of size near the best prices.', lesson: 'foundations/bid-ask-spread-and-liquidity' },
  { id: 'market-depth', term: 'Market depth', category: 'Markets', definition: 'The quantity of orders waiting at each price behind the best bid and ask. More depth means larger orders move the price less.', lesson: 'foundations/bid-ask-spread-and-liquidity', also: ['Order book'] },
  { id: 'slippage', term: 'Slippage', category: 'Markets', definition: 'The difference between the price you expected and the price you were filled at, usually caused by thin liquidity or fast markets.', lesson: 'foundations/bid-ask-spread-and-liquidity' },
  { id: 'price-discovery', term: 'Price discovery', category: 'Markets', definition: 'The process by which buying and selling turns new information into a market price.', lesson: 'foundations/price-discovery' },
  { id: 'market-order', term: 'Market order', category: 'Markets', definition: 'An order to buy or sell immediately at the best available price. It almost always fills, but the price is not guaranteed.', lesson: 'foundations/market-limit-and-stop-orders' },
  { id: 'limit-order', term: 'Limit order', category: 'Markets', definition: 'An order to buy at or below, or sell at or above, a set price. The price is guaranteed but a fill is not.', lesson: 'foundations/market-limit-and-stop-orders' },
  { id: 'stop-order', term: 'Stop order', category: 'Markets', definition: 'An order that becomes a market order once the price reaches a chosen stop level. Often used to limit losses; it can fill beyond the stop.', lesson: 'foundations/market-limit-and-stop-orders', also: ['Stop-loss order'] },
  { id: 'stop-limit-order', term: 'Stop-limit order', category: 'Markets', definition: 'An order that becomes a limit order once the stop price is reached. It caps the fill price but may not fill at all.', lesson: 'foundations/market-limit-and-stop-orders' },
  { id: 'gap', term: 'Gap', category: 'Markets', definition: 'A jump in price from one level to another with no trading in between, often between one session’s close and the next session’s open.', lesson: 'foundations/market-limit-and-stop-orders' },
  { id: 'volume', term: 'Volume', category: 'Markets', definition: 'The number of shares or contracts traded over a period. It shows how much participation stands behind a price move.', lesson: 'foundations/volume-and-volatility' },
  { id: 'volatility', term: 'Volatility', category: 'Markets', definition: 'How much and how quickly a price moves. Higher volatility means larger swings in both directions.', lesson: 'foundations/volume-and-volatility' },
  { id: 'bull-market', term: 'Bull market', category: 'Markets', definition: 'A market in a sustained rising trend. For broad stock indexes it is often described as a rise of 20% or more from a recent low.', lesson: 'foundations/bull-bear-and-sideways-markets' },
  { id: 'bear-market', term: 'Bear market', category: 'Markets', definition: 'A market in a sustained falling trend. In stocks it is often described as a fall of 20% or more from a recent high.', lesson: 'foundations/bull-bear-and-sideways-markets' },
  { id: 'sideways-market', term: 'Sideways market', category: 'Markets', definition: 'A market moving back and forth between a rough floor and ceiling without lasting progress in either direction.', lesson: 'foundations/bull-bear-and-sideways-markets', also: ['Range', 'Consolidation'] },
  { id: 'underwriter', term: 'Underwriter', category: 'Markets', definition: 'An investment bank that manages a new issue of securities, such as an IPO: preparing the offering, gathering demand, recommending a price and selling the shares.', lesson: 'foundations/primary-and-secondary-markets' },
  { id: 'alternative-trading-system', term: 'Alternative trading system (ATS)', category: 'Markets', definition: 'An electronic venue, run by a broker-dealer, that matches buyers and sellers like an exchange without being registered as one. Many do not display orders before trading.', lesson: 'foundations/market-structure', also: ['Dark pool'] },
  { id: 'nbbo', term: 'National best bid and offer (NBBO)', category: 'Markets', definition: 'The highest displayed bid and lowest displayed offer for a U.S. stock across all exchanges. It is the reference price for judging fills.', lesson: 'foundations/market-structure' },
  { id: 'retail-investor', term: 'Retail investor', category: 'Markets', definition: 'An individual buying and selling with their own money through a brokerage account, usually in small size.', lesson: 'foundations/retail-and-institutional-traders', also: ['Retail trader'] },
  { id: 'institutional-investor', term: 'Institutional investor', category: 'Markets', definition: 'An organization that invests large amounts, such as a pension fund, mutual fund, insurer, endowment or hedge fund.', lesson: 'foundations/retail-and-institutional-traders' },
  { id: 'payment-for-order-flow', term: 'Payment for order flow', category: 'Markets', definition: 'Payment a market maker makes to a broker for routing customer orders to it. Brokers must still seek best execution for those orders.', lesson: 'foundations/market-makers' },
  { id: 'best-execution', term: 'Best execution', category: 'Markets', definition: 'A broker’s duty to seek the most favorable terms reasonably available for a customer’s order, considering price, speed and likelihood of a fill.', lesson: 'foundations/market-makers' },
  { id: 'circuit-breaker', term: 'Circuit breaker', category: 'Markets', definition: 'A rule that pauses trading after a very large price move, either in one stock or across the whole market.', lesson: 'foundations/price-discovery', also: ['Trading halt', 'Limit Up-Limit Down'] },
  { id: 'extended-hours-trading', term: 'Extended-hours trading', category: 'Markets', definition: 'Trading before the regular session opens or after it closes. Liquidity is usually thinner, spreads wider and many brokers accept only limit orders.', lesson: 'foundations/trading-sessions-and-market-hours', also: ['Pre-market', 'After-hours'] },
  { id: 'sipc', term: 'SIPC', category: 'Markets', definition: 'The Securities Investor Protection Corporation. If a U.S. member broker fails with customer assets missing, it protects up to set limits. It never covers market losses.', lesson: 'foundations/brokers-and-clearing-houses' },
  { id: 'beta', term: 'Beta', category: 'Markets', definition: 'How much a stock has tended to move relative to a benchmark index. A beta of 1.2 means about 1.2% for each 1% move in the index.', lesson: 'foundations/volume-and-volatility' },
  { id: 'underlying', term: 'Underlying', category: 'Markets', definition: 'The asset whose price a derivative, such as an option or futures contract, is based on.' },
  { id: 'settlement', term: 'Settlement', category: 'Markets', definition: 'Completing a trade by exchanging cash and the asset, or, for derivatives at expiration, by delivering the underlying or paying a cash amount.', lesson: 'foundations/brokers-and-clearing-houses' },

  // Economy
  { id: 'economic-indicator', term: 'Economic indicator', category: 'Economy', definition: 'A statistic that describes part of the economy, such as output, prices, jobs or spending, published on a regular schedule.', lesson: 'foundations/economic-indicators' },
  { id: 'gdp', term: 'Gross domestic product (GDP)', category: 'Economy', definition: 'The value of the final goods and services produced in a country. Growth is usually reported after inflation (real GDP) and, in the U.S., at an annualized rate.', lesson: 'foundations/gdp-inflation-and-employment', also: ['Real GDP'] },
  { id: 'inflation', term: 'Inflation', category: 'Economy', definition: 'The rate at which the general level of prices rises, reducing what a unit of money can buy.', lesson: 'foundations/gdp-inflation-and-employment' },
  { id: 'cpi', term: 'Consumer Price Index (CPI)', category: 'Economy', definition: 'A monthly U.S. measure of changes in the prices urban households pay for goods and services, published by the Bureau of Labor Statistics.', lesson: 'foundations/gdp-inflation-and-employment' },
  { id: 'pce-price-index', term: 'PCE price index', category: 'Economy', definition: 'A measure of the prices of personal consumption expenditures, published by the Bureau of Economic Analysis. The Federal Reserve’s 2% inflation goal is defined using it.', lesson: 'foundations/gdp-inflation-and-employment' },
  { id: 'core-inflation', term: 'Core inflation', category: 'Economy', definition: 'Inflation excluding food and energy, whose prices swing sharply. Used as a guide to the underlying trend.', lesson: 'foundations/gdp-inflation-and-employment' },
  { id: 'nonfarm-payrolls', term: 'Nonfarm payrolls', category: 'Economy', definition: 'The monthly change in the number of U.S. payroll jobs outside farming, from the BLS payroll survey. The headline number in the jobs report.', lesson: 'foundations/gdp-inflation-and-employment' },
  { id: 'unemployment-rate', term: 'Unemployment rate', category: 'Economy', definition: 'The share of the labor force that is out of work, available and looking for a job. In the U.S. it comes from the BLS household survey.', lesson: 'foundations/gdp-inflation-and-employment' },
  { id: 'initial-jobless-claims', term: 'Initial jobless claims', category: 'Economy', definition: 'Weekly count of new filings for unemployment benefits, published by the U.S. Department of Labor every Thursday. Watched as an early sign of labor-market change.', lesson: 'foundations/gdp-inflation-and-employment', also: ['Weekly claims'] },
  { id: 'federal-reserve', term: 'Federal Reserve (the Fed)', category: 'Economy', definition: 'The central bank of the United States: a Board of Governors, twelve regional Reserve Banks and the Federal Open Market Committee.', lesson: 'foundations/the-federal-reserve-and-interest-rates' },
  { id: 'fomc', term: 'Federal Open Market Committee (FOMC)', category: 'Economy', definition: 'The Fed committee that sets U.S. monetary policy: seven governors plus five Reserve Bank presidents, meeting eight times a year on schedule.', lesson: 'foundations/the-federal-reserve-and-interest-rates' },
  { id: 'federal-funds-rate', term: 'Federal funds rate', category: 'Economy', definition: 'The interest rate banks charge each other for overnight loans of reserves. The FOMC sets a target range for it, which anchors other short-term rates.', lesson: 'foundations/the-federal-reserve-and-interest-rates', also: ['Fed funds rate'] },
  { id: 'basis-point', term: 'Basis point', category: 'Economy', definition: 'One hundredth of a percentage point (0.01%). A rate cut from 4.50% to 4.25% is a 25 basis point cut.', lesson: 'foundations/the-federal-reserve-and-interest-rates', also: ['bp'] },
  { id: 'bond-yield', term: 'Bond yield', category: 'Economy', definition: 'The annual return a bond pays if bought at today’s price and held to maturity. Yields rise when bond prices fall, and fall when prices rise.', lesson: 'foundations/the-federal-reserve-and-interest-rates', also: ['Yield'] },
  { id: 'central-bank', term: 'Central bank', category: 'Economy', definition: 'The institution that manages a country’s or region’s money and banking system and sets monetary policy, such as the Fed, the ECB or the Bank of Japan.', lesson: 'foundations/central-bank-policy' },
  { id: 'monetary-policy', term: 'Monetary policy', category: 'Economy', definition: 'A central bank’s decisions about interest rates, its balance sheet and its guidance, aimed at goals such as stable prices and employment.', lesson: 'foundations/central-bank-policy' },
  { id: 'quantitative-easing', term: 'Quantitative easing (QE)', category: 'Economy', definition: 'Large-scale bond buying by a central bank to push down longer-term interest rates. The reverse, shrinking the holdings, is quantitative tightening (QT).', lesson: 'foundations/central-bank-policy', also: ['Quantitative tightening (QT)'] },
  { id: 'forward-guidance', term: 'Forward guidance', category: 'Economy', definition: 'A central bank’s communication about the likely future path of its policy, used to influence longer-term rates today.', lesson: 'foundations/central-bank-policy' },
  { id: 'real-interest-rate', term: 'Real interest rate', category: 'Economy', definition: 'An interest rate minus inflation. It shows how restrictive or stimulative a given nominal rate really is.', lesson: 'foundations/central-bank-policy' },
  { id: 'hawkish-and-dovish', term: 'Hawkish and dovish', category: 'Economy', definition: 'Shorthand for central bank leanings: hawkish favors tighter policy to fight inflation, dovish favors easier policy to support growth and jobs.', lesson: 'foundations/central-bank-policy', also: ['Hawkish', 'Dovish'] },
  { id: 'carry-trade', term: 'Carry trade', category: 'Economy', definition: 'Borrowing in a low-interest-rate currency to invest in a higher-yielding one. It earns the rate difference but can lose heavily if the exchange rate moves against it.', lesson: 'foundations/central-bank-policy' },
  { id: 'currency-risk', term: 'Currency risk', category: 'Economy', definition: 'The chance that exchange-rate moves change the value of an investment priced in another currency.', lesson: 'foundations/global-financial-markets', also: ['Exchange-rate risk'] },

  // Stocks
  { id: 'stock', term: 'Stock', category: 'Stocks', definition: 'A security representing part ownership of a company. Also called equity or shares.', lesson: 'stocks/what-is-a-stock' },
  { id: 'share', term: 'Share', category: 'Stocks', definition: 'One unit of a company’s stock.', lesson: 'stocks/what-is-a-stock' },
  { id: 'ipo', term: 'Initial public offering (IPO)', category: 'Stocks', definition: 'The first sale of a company’s shares to the public, after which they can trade on an exchange.', lesson: 'foundations/primary-and-secondary-markets' },
  { id: 'market-capitalization', term: 'Market capitalization', category: 'Stocks', definition: 'Share price multiplied by shares outstanding: the market’s total value for a company’s equity.', lesson: 'stocks/what-is-a-stock', also: ['Market cap'] },
  { id: 'dividend', term: 'Dividend', category: 'Stocks', definition: 'A payment a company makes to shareholders, usually from profits. Dividends are decided by the board and are never guaranteed.', lesson: 'stocks/what-is-a-stock' },
  { id: 'long-position', term: 'Long position', category: 'Stocks', definition: 'Owning an asset, or a contract that gains when its price rises.', lesson: 'stocks/what-is-a-stock' },
  { id: 'short-position', term: 'Short position', category: 'Stocks', definition: 'A position that gains when price falls, for example selling borrowed shares to buy them back later. Losses on a short can exceed the amount received.' },
  { id: 'etf', term: 'Exchange-traded fund (ETF)', category: 'Stocks', definition: 'A fund that holds a basket of assets and trades on an exchange like a single stock.' },
  { id: 'index-fund', term: 'Index fund', category: 'Stocks', definition: 'A fund designed to track a market index by holding the securities in it.' },
  { id: 'eps', term: 'Earnings per share (EPS)', category: 'Stocks', definition: 'A company’s net profit divided by its number of shares outstanding.' },
  { id: 'pe-ratio', term: 'Price-to-earnings ratio (P/E)', category: 'Stocks', definition: 'Share price divided by earnings per share. It shows how many dollars investors pay for each dollar of annual earnings.' },

  // Options
  { id: 'option', term: 'Option', category: 'Options', definition: 'A contract giving its buyer the right, but not the obligation, to buy or sell an underlying asset at a set price until a set date.', lesson: 'options/what-are-options' },
  { id: 'call-option', term: 'Call option', category: 'Options', definition: 'An option giving the right to buy the underlying at the strike price. Its value rises as the underlying rises.', lesson: 'options/what-are-options' },
  { id: 'put-option', term: 'Put option', category: 'Options', definition: 'An option giving the right to sell the underlying at the strike price. Its value rises as the underlying falls.', lesson: 'options/what-are-options' },
  { id: 'strike-price', term: 'Strike price', category: 'Options', definition: 'The fixed price at which an option holder can buy (call) or sell (put) the underlying.', lesson: 'options/what-are-options' },
  { id: 'expiration', term: 'Expiration', category: 'Options', definition: 'The last date an option can be exercised, or the date a futures contract stops trading and settles.', lesson: 'options/what-are-options' },
  { id: 'premium', term: 'Premium', category: 'Options', definition: 'The price of an option, paid by the buyer to the seller. Quoted per share for equity options.', lesson: 'options/what-are-options' },
  { id: 'contract-multiplier', term: 'Contract multiplier', category: 'Options', definition: 'The number that converts a quoted price into the contract’s dollar value. Standard U.S. equity options use 100.', lesson: 'options/what-are-options' },
  { id: 'exercise', term: 'Exercise', category: 'Options', definition: 'Using the right an option grants: buying the underlying with a call, or selling it with a put, at the strike price.', lesson: 'options/what-are-options' },
  { id: 'assignment', term: 'Assignment', category: 'Options', definition: 'The notice an option seller receives when a buyer exercises, obliging the seller to fulfil the contract.', lesson: 'options/what-are-options' },
  { id: 'intrinsic-value', term: 'Intrinsic value', category: 'Options', definition: 'The amount an option would be worth if exercised now: underlying minus strike for a call, strike minus underlying for a put, and never less than zero.' },
  { id: 'extrinsic-value', term: 'Extrinsic value', category: 'Options', definition: 'The part of an option’s price above its intrinsic value, reflecting time left and expected volatility. Also called time value.' },
  { id: 'in-the-money', term: 'In the money (ITM)', category: 'Options', definition: 'An option with intrinsic value: a call with a strike below the underlying price, or a put with a strike above it.' },
  { id: 'at-the-money', term: 'At the money (ATM)', category: 'Options', definition: 'An option whose strike is at or very near the current price of the underlying.' },
  { id: 'out-of-the-money', term: 'Out of the money (OTM)', category: 'Options', definition: 'An option with no intrinsic value: a call with a strike above the underlying, or a put with a strike below it.' },
  { id: 'open-interest', term: 'Open interest', category: 'Options', definition: 'The number of option or futures contracts that are open and not yet closed, exercised or expired.' },
  { id: 'delta', term: 'Delta', category: 'Options', definition: 'How much an option’s price is expected to change for a $1 move in the underlying, with everything else unchanged.' },
  { id: 'gamma', term: 'Gamma', category: 'Options', definition: 'How much an option’s delta changes for a $1 move in the underlying.' },
  { id: 'theta', term: 'Theta', category: 'Options', definition: 'How much an option’s price is expected to change from the passage of one day, with everything else unchanged. Usually negative for buyers.' },
  { id: 'vega', term: 'Vega', category: 'Options', definition: 'How much an option’s price is expected to change for a one-point change in implied volatility.' },
  { id: 'implied-volatility', term: 'Implied volatility (IV)', category: 'Options', definition: 'The volatility the market is pricing into an option, worked out backwards from the option’s price.' },

  // Futures
  { id: 'futures-contract', term: 'Futures contract', category: 'Futures', definition: 'A standardized exchange-traded agreement to buy or sell a set quantity of an asset at an agreed price on a future date. Both sides are obligated.', lesson: 'futures/what-are-futures' },
  { id: 'tick-size', term: 'Tick size', category: 'Futures', definition: 'The smallest price increment a contract can trade in.', lesson: 'futures/what-are-futures' },
  { id: 'tick-value', term: 'Tick value', category: 'Futures', definition: 'The dollar gain or loss per contract for a one-tick move: point value times tick size.', lesson: 'futures/what-are-futures' },
  { id: 'point-value', term: 'Point value', category: 'Futures', definition: 'The dollar gain or loss per contract for a one-point move in price. Also called the multiplier.', lesson: 'futures/what-are-futures' },
  { id: 'notional-value', term: 'Notional value', category: 'Futures', definition: 'The full market value a derivative position controls, such as price times point value for one futures contract.', lesson: 'futures/what-are-futures' },
  { id: 'initial-margin', term: 'Initial margin', category: 'Futures', definition: 'The deposit required to open a futures position, set by the exchange and often raised by brokers. It is collateral, not a down payment.', lesson: 'futures/what-are-futures' },
  { id: 'maintenance-margin', term: 'Maintenance margin', category: 'Futures', definition: 'The minimum account equity that must be kept while a position is open. Falling below it triggers a margin call.', lesson: 'futures/what-are-futures' },
  { id: 'margin-call', term: 'Margin call', category: 'Futures', definition: 'A demand from a broker to add funds or reduce positions because account equity has fallen below the required margin.' },
  { id: 'mark-to-market', term: 'Mark-to-market', category: 'Futures', definition: 'The daily settlement of gains and losses on open futures positions, moving cash between accounts at each settlement price.', lesson: 'futures/what-are-futures' },
  { id: 'rollover', term: 'Rollover', category: 'Futures', definition: 'Closing a position in an expiring futures contract and opening the same position in a later month.' },
  { id: 'contango', term: 'Contango', category: 'Futures', definition: 'When futures for later delivery trade at higher prices than nearer contracts or the spot price.' },
  { id: 'backwardation', term: 'Backwardation', category: 'Futures', definition: 'When futures for later delivery trade at lower prices than nearer contracts or the spot price.' },
  { id: 'dom', term: 'Depth of market (DOM)', category: 'Futures', definition: 'A ladder display of resting buy and sell orders at each price level, used to see liquidity and place orders.' },
  { id: 'volume-profile', term: 'Volume profile', category: 'Futures', definition: 'A chart of how much volume traded at each price over a period, rather than at each point in time.' },
  { id: 'point-of-control', term: 'Point of control (POC)', category: 'Futures', definition: 'The price with the most traded volume in a volume or market profile.' },
  { id: 'value-area', term: 'Value area', category: 'Futures', definition: 'The price range where a set share of volume, commonly about 70%, traded during a period.' },

  // Technical analysis
  { id: 'candlestick', term: 'Candlestick', category: 'Technical analysis', definition: 'A chart bar showing the open, high, low and close for a period. The body spans open to close; the wicks show the high and low.' },
  { id: 'support', term: 'Support', category: 'Technical analysis', definition: 'A price area where buying has repeatedly stopped a decline.' },
  { id: 'resistance', term: 'Resistance', category: 'Technical analysis', definition: 'A price area where selling has repeatedly stopped an advance.' },
  { id: 'trend', term: 'Trend', category: 'Technical analysis', definition: 'The general direction of price over a period. An uptrend makes higher highs and higher lows; a downtrend makes lower highs and lower lows.' },
  { id: 'moving-average', term: 'Moving average', category: 'Technical analysis', definition: 'The average price over a rolling number of periods, used to smooth price and show its direction.' },
  { id: 'vwap', term: 'VWAP', category: 'Technical analysis', definition: 'Volume-weighted average price: the average price of all trades in a period, weighted by how much traded at each price.' },
  { id: 'rsi', term: 'Relative Strength Index (RSI)', category: 'Technical analysis', definition: 'A momentum indicator from 0 to 100 that compares the size of recent gains with recent losses.' },
  { id: 'macd', term: 'MACD', category: 'Technical analysis', definition: 'Moving average convergence divergence: an indicator built from the difference between two exponential moving averages.' },

  // Risk
  { id: 'position-sizing', term: 'Position sizing', category: 'Risk', definition: 'Choosing how many shares or contracts to trade so that hitting the stop loses a planned amount.', lesson: 'risk-management/position-sizing' },
  { id: 'risk-per-trade', term: 'Risk per trade', category: 'Risk', definition: 'The amount, often a percentage of the account, that a trader accepts losing if a trade reaches its stop.', lesson: 'risk-management/position-sizing' },
  { id: 'leverage', term: 'Leverage', category: 'Risk', definition: 'Controlling a position larger than the money committed to it. It magnifies gains and losses alike.', lesson: 'futures/what-are-futures' },
  { id: 'drawdown', term: 'Drawdown', category: 'Risk', definition: 'A fall in account value from a peak to a later low, usually stated as a percentage of the peak.', lesson: 'risk-management/position-sizing' },
  { id: 'risk-reward-ratio', term: 'Risk-reward ratio', category: 'Risk', definition: 'The planned loss on a trade compared with its planned gain, such as risking $100 to make $200.' },
  { id: 'expectancy', term: 'Expectancy', category: 'Risk', definition: 'The average amount a strategy makes or loses per trade over many trades: win rate times average win, minus loss rate times average loss.' },
  { id: 'correlation', term: 'Correlation', category: 'Risk', definition: 'A number from −1 to +1 that describes how consistently two assets’ returns move together. It changes over time and is not a measure of cause.', lesson: 'foundations/asset-class-correlations' },
  { id: 'diversification', term: 'Diversification', category: 'Risk', definition: 'Spreading money across investments that do not all move together, so that losses in one may be offset by others. It reduces risk but does not eliminate it.', lesson: 'foundations/asset-class-correlations' },
];

export const glossaryById = new Map(glossary.map((t) => [t.id, t]));

export const glossaryCategories: GlossaryCategory[] = ['Markets', 'Economy', 'Stocks', 'Options', 'Futures', 'Technical analysis', 'Risk'];
