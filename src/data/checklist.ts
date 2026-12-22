/** The pre-trade checklist: shown as an interactive list and as a printable sheet. */
export interface ChecklistGroup {
  title: string;
  items: { text: string; href?: string; lesson?: string }[];
}

export const preTradeChecklist: ChecklistGroup[] = [
  {
    title: 'Me',
    items: [
      { text: 'I am rested and calm, and I am not trying to win back a loss.', href: '/psychology/revenge-trading/', lesson: 'Revenge trading' },
      { text: 'I am inside my daily loss limit and my maximum number of trades.', href: '/risk-management/daily-loss-limits/', lesson: 'Daily loss limits' },
    ],
  },
  {
    title: 'The market',
    items: [
      { text: 'I know which reports, earnings or decisions are due before I plan to exit.', href: '/risk-management/event-risk/', lesson: 'Event risk' },
      { text: 'The spread and the volume are normal for this market.', href: '/risk-management/slippage-and-liquidity-risk/', lesson: 'Slippage and liquidity risk' },
    ],
  },
  {
    title: 'The trade',
    items: [
      { text: 'This is a setup from my written plan, and I can name it.', href: '/strategies/writing-a-trading-plan/', lesson: 'Writing a trading plan' },
      { text: 'The entry signal has happened. I am not early, and I am not chasing.', href: '/psychology/fomo/', lesson: 'FOMO' },
      { text: 'I know the price that proves the idea wrong.', href: '/strategies/entry-exit-and-invalidation-rules/', lesson: 'Entry, exit and invalidation rules' },
      { text: 'I have thought of one good reason for the opposite trade.', href: '/psychology/confirmation-bias/', lesson: 'Confirmation bias' },
    ],
  },
  {
    title: 'Risk and orders',
    items: [
      { text: 'The size comes from the stop distance and my risk per trade.', href: '/tools/position-size-calculator/', lesson: 'Position size calculator' },
      { text: 'Total open risk stays within my limit, counting related positions together.', href: '/risk-management/portfolio-heat/', lesson: 'Portfolio heat' },
      { text: 'The stop goes in with the entry, and the exit rule is written down.', href: '/risk-management/stop-loss-placement/', lesson: 'Stop-loss placement' },
      { text: 'I can accept the full planned loss, and a larger one if price gaps.', href: '/risk-management/gap-and-overnight-risk/', lesson: 'Gap and overnight risk' },
    ],
  },
];
