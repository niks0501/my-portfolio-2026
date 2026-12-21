import { sheetEase } from './sheet.ts';

export interface ThemeReveal {
  clipPath: string[];
  timing: { duration: number; easing: string };
}

// Returns null when motion is reduced: the theme then switches instantly.
export function themeReveal(
  x: number,
  y: number,
  width: number,
  height: number,
  reduced: boolean,
): ThemeReveal | null {
  if (reduced) return null;
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  return {
    clipPath: [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${radius}px at ${x}px ${y}px)`,
    ],
    timing: { duration: 560, easing: sheetEase },
  };
}
