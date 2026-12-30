import type { Trade, TradeId } from '../types.ts';
import { painter } from './painter.ts';
import { roofer } from './roofer.ts';
import { contractor } from './contractor.ts';

/** Order here is the order in the switch. To add a trade, write one file and list it. */
export const trades: Trade[] = [painter, roofer, contractor];
export const tradeById = Object.fromEntries(trades.map((t) => [t.id, t])) as Record<TradeId, Trade>;

/** Pages that exist for every trade. The switch keeps you on the same page across trades. */
export const sharedPages = ['services', 'gallery', 'reviews', 'about', 'contact', 'quote', 'faq', 'areas', 'commercial', 'estimate'];
export const tradePaths = () => trades.map((t) => ({ params: { trade: t.id }, props: { t } }));
