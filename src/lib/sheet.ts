// Same curve as the --ease token in global.css; WAAPI cannot read CSS variables.
export const sheetEase = 'cubic-bezier(0.2, 0.73, 0.19, 1)';
export const scrimColor = 'rgb(0 0 0 / 0.4)';
export type SheetPhase = 'open' | 'close';
export interface SheetMotion {
  panel: Keyframe[];
  scrim: Keyframe[];
  timing: { duration: number; easing: string };
}

const clear = 'rgb(0 0 0 / 0)';

export function sheetMotion(phase: SheetPhase, reduced: boolean): SheetMotion {
  const opening = phase === 'open';
  const faded = reduced
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [
        { opacity: 0, transform: `scale(${opening ? 0.96 : 0.98})` },
        { opacity: 1, transform: 'scale(1)' },
      ];
  const scrim = [{ backgroundColor: clear }, { backgroundColor: scrimColor }];
  const timing = opening
    ? {
        duration: reduced ? 160 : 340,
        easing: reduced ? 'ease-out' : sheetEase,
      }
    : {
        duration: reduced ? 120 : 180,
        easing: reduced ? 'ease-in' : 'cubic-bezier(0.4, 0, 1, 1)',
      };
  return {
    panel: opening ? faded : [...faded].reverse(),
    scrim: opening ? scrim : [...scrim].reverse(),
    timing,
  };
}
