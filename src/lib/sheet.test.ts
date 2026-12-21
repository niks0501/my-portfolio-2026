import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sheetMotion } from './sheet.ts';

const intent =
  'Owner asked for the All sections menu to open as a centered modal with Apple-style motion';

test(`${intent}: it opens from slightly smaller and fully transparent to full size`, () => {
  const { panel, timing } = sheetMotion('open', false);
  assert.equal(panel[0]!.opacity, 0);
  assert.equal(panel[0]!.transform, 'scale(0.96)');
  assert.equal(panel.at(-1)!.opacity, 1);
  assert.equal(panel.at(-1)!.transform, 'scale(1)');
  assert.equal(timing.easing, 'cubic-bezier(0.2, 0.73, 0.19, 1)');
});

test(`${intent}: closing is a faster fade than opening`, () => {
  for (const reduced of [false, true]) {
    const open = sheetMotion('open', reduced);
    const close = sheetMotion('close', reduced);
    assert.ok(close.timing.duration < open.timing.duration);
    assert.equal(close.panel.at(-1)!.opacity, 0);
  }
});

test(`${intent}: reduced motion fades only, with no scale`, () => {
  for (const phase of ['open', 'close'] as const) {
    for (const frame of sheetMotion(phase, true).panel)
      assert.equal('transform' in frame, false);
  }
  const open = sheetMotion('open', true).panel;
  assert.equal(open[0]!.opacity, 0);
  assert.equal(open.at(-1)!.opacity, 1);
});

test(`${intent}: the scrim fades in behind the panel and out on close`, () => {
  const open = sheetMotion('open', false).scrim;
  assert.equal(open[0]!.backgroundColor, 'rgb(0 0 0 / 0)');
  assert.equal(open.at(-1)!.backgroundColor, 'rgb(0 0 0 / 0.4)');
  const close = sheetMotion('close', false).scrim;
  assert.equal(close[0]!.backgroundColor, 'rgb(0 0 0 / 0.4)');
  assert.equal(close.at(-1)!.backgroundColor, 'rgb(0 0 0 / 0)');
});
