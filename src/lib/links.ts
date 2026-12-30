import type { TradeId } from '../data/types.ts';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link that respects the configured base path. */
export function href(trade: TradeId | '', path = ''): string {
  const [p = '', hash] = path.split('#');
  const [clean = '', query] = p.split('?');
  const parts = [trade, clean].filter(Boolean).join('/');
  return `${base}/${parts}${parts ? '/' : ''}${query ? '?' + query : ''}${hash ? '#' + hash : ''}`;
}
/** Phone link. A placeholder number such as (402) XXX-XXXX cannot be dialed, so it goes to the contact page. */
export function callHref(t: { id: TradeId; phone: string }): string {
  const digits = t.phone.replace(/\D/g, '');
  return digits.length === 10 ? `tel:+1${digits}` : href(t.id, 'contact');
}
