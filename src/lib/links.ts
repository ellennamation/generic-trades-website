import type { TradeId } from '../data/types.ts';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link that respects the configured base path. */
export function href(trade: TradeId | '', path = ''): string {
  const [p = '', hash] = path.split('#');
  const [clean = '', query] = p.split('?');
  const parts = [trade, clean].filter(Boolean).join('/');
  return `${base}/${parts}${parts ? '/' : ''}${query ? '?' + query : ''}${hash ? '#' + hash : ''}`;
}
export const tel = (phone: string) => 'tel:+1' + phone.replace(/\D/g, '');
