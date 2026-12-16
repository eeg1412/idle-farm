import test from 'node:test';
import assert from 'node:assert/strict';
import { viewportLayout } from '../src/platform/layout.ts';

test('portrait and landscape both fill the whole viewport and keep the safe-area insets', () => {
  const insets = { left: 20, right: 20, top: 24, bottom: 12 };
  const portrait = viewportLayout(390, 844, insets);
  assert.deepEqual({ x: portrait.x, y: portrait.y, width: portrait.width, height: portrait.height },
    { x: 0, y: 0, width: 390, height: 844 });
  const landscape = viewportLayout(844, 390, insets);
  assert.deepEqual({ x: landscape.x, y: landscape.y, width: landscape.width, height: landscape.height },
    { x: 0, y: 0, width: 844, height: 390 });
  assert.equal(landscape.inset, insets);
});
