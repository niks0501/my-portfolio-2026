export const RECEIPT_TTL_MS = 300_000;

export function formatPokeCount(count: number): string {
  return count.toLocaleString('en-US');
}

export function formatPokeLabel(count: number | null): string {
  return count === 1 ? 'Poke' : 'Pokes';
}

export function isReceiptExpired(
  createdAtMs: number,
  nowMs: number = Date.now(),
): boolean {
  return nowMs - createdAtMs >= RECEIPT_TTL_MS;
}

export function changedDigitFlags(
  prevText: string,
  nextText: string,
): boolean[] {
  const nextChars = Array.from(nextText).reverse();
  return nextChars.map(
    (char, index) =>
      char !== ',' && char !== prevText[prevText.length - 1 - index],
  );
}

export function createRequestKey(): string {
  const bytes = new Uint8Array(18);
  crypto.getRandomValues(bytes);
  let hex = '';
  for (const byte of bytes) {
    hex += byte.toString(16).padStart(2, '0');
  }
  return hex;
}
