import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, estimate, summarize, type EstimateMode } from '../src/lib/estimate.ts';
import { trades } from '../src/data/trades/index.ts';

const mode: EstimateMode = {
  id: 'm', label: 'Test', service: 's', minimum: [100, 200],
  fields: [
    { type: 'count', id: 'n', label: 'Rooms', min: 0, max: 5, value: 1, each: [500, 1000] },
    { type: 'choice', id: 'c', label: 'Level', value: 'a', options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B', times: 2, add: [100, 100] }] },
  ],
};

test('multiplies quantities by rate, then applies add-ons and multipliers', () => {
  assert.deepEqual(estimate(mode, { n: 2, c: 'a' }), [1000, 2000]);
  assert.deepEqual(estimate(mode, { n: 2, c: 'b' }), [2200, 4200]);
});
test('returns null when nothing is selected', () => {
  assert.equal(estimate(mode, { n: 0, c: 'b' }), null);
});
test('never goes below the minimum and clamps out-of-range input', () => {
  assert.deepEqual(estimate({ ...mode, minimum: [900, 1500] }, { n: 1, c: 'a' }), [900, 1500]);
  assert.deepEqual(estimate(mode, { n: 99, c: 'a' }), estimate(mode, { n: 5, c: 'a' }));
});
test('summary skips zero quantities', () => {
  assert.equal(summarize(mode, { n: 0, c: 'b' }), 'Test. Level: B.');
});
test('trade content is internally consistent', () => {
  for (const t of trades) {
    const ids = new Set(t.services.map((s) => s.id));
    for (const m of t.estimate.modes) {
      assert.ok(ids.has(m.service), `${t.id}: estimate mode ${m.id} points at a missing service`);
      const r = estimate(m, defaults(m));
      assert.ok(r && r[0] < r[1], `${t.id}: ${m.id} has a bad default range`);
    }
    for (const r of t.reviews) assert.ok(ids.has(r.service), `${t.id}: review by ${r.name} has a missing service`);
    for (const x of t.quote.extras) if (x.alert) assert.ok(x.options.includes(x.alert.on));
  }
});
