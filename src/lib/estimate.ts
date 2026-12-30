/**
 * Declarative ballpark pricing. A trade describes its questions as data, and
 * this file turns the answers into a price range. No trade-specific code here.
 */
export type Range = readonly [low: number, high: number];

export type EstimateField =
  | { type: 'count'; id: string; label: string; min: number; max: number; value: number; each: Range }
  | { type: 'slider'; id: string; label: string; min: number; max: number; step: number; value: number; unit: string; each: Range }
  | { type: 'choice'; id: string; label: string; value: string; options: { id: string; label: string; times?: number; add?: Range }[] };

export interface EstimateMode {
  id: string;
  label: string;
  /** Smallest job price, so tiny jobs never quote at $0. */
  minimum: Range;
  /** Matching service id, used to prefill the quote form. */
  service: string;
  fields: EstimateField[];
}
export type Answers = Record<string, number | string>;

export function defaults(mode: EstimateMode): Answers {
  return Object.fromEntries(mode.fields.map((f) => [f.id, f.value]));
}

const round = (n: number) => {
  const step = n < 2000 ? 25 : n < 20000 ? 100 : 500;
  return Math.round(n / step) * step;
};

/** Returns null when nothing has been selected yet (all quantities are zero). */
export function estimate(mode: EstimateMode, answers: Answers): Range | null {
  let low = 0, high = 0, times = 1;
  let quantity = 0, hasQuantity = false;
  for (const f of mode.fields) {
    const v = answers[f.id] ?? f.value;
    if (f.type === 'choice') {
      const o = f.options.find((x) => x.id === v) ?? f.options[0]!;
      times *= o.times ?? 1;
      if (o.add) { low += o.add[0]; high += o.add[1]; }
    } else {
      const n = Math.min(f.max, Math.max(f.min, Number(v) || 0));
      hasQuantity = true;
      quantity += n;
      low += n * f.each[0];
      high += n * f.each[1];
    }
  }
  if (hasQuantity && quantity === 0) return null;
  return [round(Math.max(low * times, mode.minimum[0])), round(Math.max(high * times, mode.minimum[1]))];
}

export const money = (n: number) => '$' + n.toLocaleString('en-US');

/** Plain-language summary carried over to the quote form. */
export function summarize(mode: EstimateMode, answers: Answers): string {
  const parts = mode.fields.flatMap((f) => {
    const v = answers[f.id] ?? f.value;
    if (f.type === 'choice') return [`${f.label}: ${f.options.find((o) => o.id === v)?.label ?? ''}`];
    if (!Number(v)) return [];
    return [f.type === 'slider' ? `${f.label}: ${Number(v).toLocaleString('en-US')} ${f.unit}` : `${f.label}: ${v}`];
  });
  return `${mode.label}. ${parts.join('; ')}.`;
}
