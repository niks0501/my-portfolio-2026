import assert from 'node:assert/strict';
import { test } from 'node:test';
import { themeReveal } from './themeReveal.ts';

const intent =
  'Owner asked for a pleasant transition when switching between the Ink and Paper themes';

test(`${intent}: the new theme grows as a circle from the toggle`, () => {
  assert.deepEqual(themeReveal(0, 0, 300, 400, false)?.clipPath, [
    'circle(0px at 0px 0px)',
    'circle(500px at 0px 0px)',
  ]);
});

test(`${intent}: the circle always reaches the farthest corner`, () => {
  const reveal = themeReveal(1200, 30, 1280, 720, false);
  assert.equal(
    reveal?.clipPath[1],
    'circle(1384.2326394071192px at 1200px 30px)',
  );
});

test(`${intent}: it eases over 560ms on the site curve`, () => {
  assert.deepEqual(themeReveal(5, 5, 100, 100, false)?.timing, {
    duration: 560,
    easing: 'cubic-bezier(0.2, 0.73, 0.19, 1)',
  });
});

test(`${intent}: reduced motion switches instantly`, () => {
  assert.equal(themeReveal(10, 10, 100, 100, true), null);
});
