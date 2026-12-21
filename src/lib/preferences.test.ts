import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lineCount, maxLines, minLines } from './engraving.ts';
import {
  linesKey,
  portraitKey,
  readLines,
  readPrint,
  remember,
} from './preferences.ts';

// Stands in for localStorage, which keeps its values across a reload.
class MemoryStore {
  values = new Map<string, string>();
  getItem(key: string) {
    return this.values.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

const blocked = {
  getItem(): string | null {
    throw new Error('blocked');
  },
  setItem() {
    throw new Error('blocked');
  },
};

const intent =
  'Visitor asked that portrait and frame-source choices survive a refresh';

test(`${intent}: saved choices are read back after a reload`, () => {
  const store = new MemoryStore();
  remember(portraitKey, 'print', store);
  remember(linesKey, '22', store);
  assert.equal(readPrint(store), true);
  assert.equal(readLines(store), 22);
  remember(portraitKey, 'color', store);
  assert.equal(readPrint(store), false);
});

test(`${intent}: a first visit shows the color portrait and default lines`, () => {
  const store = new MemoryStore();
  assert.equal(readPrint(store), false);
  assert.equal(readLines(store), lineCount);
});

test(`${intent}: invalid stored values fall back to the defaults`, () => {
  const store = new MemoryStore();
  remember(portraitKey, 'sepia', store);
  assert.equal(readPrint(store), false);
  for (const bad of ['999', '13', 'abc', '11', '50', '', '22.5']) {
    remember(linesKey, bad, store);
    assert.equal(readLines(store), lineCount, bad);
  }
  for (const edge of [minLines, maxLines]) {
    remember(linesKey, String(edge), store);
    assert.equal(readLines(store), edge);
  }
});

test(`${intent}: blocked storage never breaks the controls`, () => {
  assert.equal(readPrint(blocked), false);
  assert.equal(readLines(blocked), lineCount);
  assert.doesNotThrow(() => remember(linesKey, '22', blocked));
});

test(`${intent}: reading without localStorage does not throw`, () => {
  assert.doesNotThrow(() => readLines());
  assert.doesNotThrow(() => readPrint());
});
