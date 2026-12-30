/** Carries answers from the estimator, checklists and hero form into the quote form. Stays in this browser tab. */
export interface Handoff { trade: string; service?: string; note?: string; name?: string; phone?: string }
const KEY = 'quote-handoff';
export function save(h: Handoff) { try { sessionStorage.setItem(KEY, JSON.stringify(h)); } catch { /* storage blocked: the form simply starts empty */ } }
export function load(trade: string): Handoff | null {
  try {
    const h = JSON.parse(sessionStorage.getItem(KEY) || 'null') as Handoff | null;
    return h?.trade === trade ? h : null;
  } catch { return null; }
}
export function clear() { try { sessionStorage.removeItem(KEY); } catch { /* nothing to clear */ } }
