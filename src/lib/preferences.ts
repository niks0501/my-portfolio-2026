import { lineCount, minLines, maxLines } from './engraving.ts';

export const portraitKey = 'portfolio:portrait';
export const linesKey = 'portfolio:engraving-lines';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

// Merely reading `localStorage` throws when storage is blocked, and it is a
// ReferenceError outside browsers.
function browserStorage(): Store | undefined {
  try {
    return localStorage;
  } catch {
    return undefined;
  }
}

export function readPrint(store: Store | undefined = browserStorage()) {
  try {
    return store?.getItem(portraitKey) === 'print';
  } catch {
    return false;
  }
}

// The control moves in steps of two from minLines, so other values would be
// unreachable by it and are treated as corrupt.
export function readLines(store: Store | undefined = browserStorage()) {
  try {
    const stored = Number(store?.getItem(linesKey));
    if (
      Number.isInteger(stored) &&
      stored >= minLines &&
      stored <= maxLines &&
      (stored - minLines) % 2 === 0
    )
      return stored;
  } catch {
    /* Blocked storage falls back to the default. */
  }
  return lineCount;
}

export function remember(
  key: string,
  value: string,
  store: Store | undefined = browserStorage(),
) {
  try {
    store?.setItem(key, value);
  } catch {
    /* Quota or blocked storage must not break the control. */
  }
}
