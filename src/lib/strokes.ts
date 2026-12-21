// One stable drawing per project slug. Each is a visual metaphor, not a measurement.
// Coordinates share a 96 x 40 box so every mark lines up beside a name.
export type Stroke = {
  d: string;
  // "tube" is three parallel lines; "line" is one thin line.
  kind: 'tube' | 'line';
};

export const STROKE_BOX = { width: 96, height: 40 } as const;

const tube = (d: string): Stroke => ({ d, kind: 'tube' });
const line = (d: string): Stroke => ({ d, kind: 'line' });

export const strokes: Record<string, { label: string; paths: Stroke[] }> = {
  // A closed loop: one farm cycle.
  'pig-sikap': {
    label: 'a closed loop, one farm cycle',
    paths: [tube('M16 20C16 4 80 4 80 20C80 36 16 36 16 20Z')],
  },
  // Two arcs with a gap: an offline scan that syncs later.
  caneguard: {
    label: 'two arcs with a gap, an offline scan and a later sync',
    paths: [tube('M9 30C13 6 32 6 38 26'), tube('M58 26C64 6 83 6 87 30')],
  },
  // Retry paths converge on one payment.
  'porsca-pos': {
    label: 'three retry paths converging on one payment',
    paths: [
      line('M6 7C32 7 42 20 60 20'),
      line('M6 33C32 33 42 20 60 20'),
      line('M6 20H60'),
      tube('M60 20H90'),
    ],
  },
  // A stroke that doubles back: undo.
  dirty2data: {
    label: 'a stroke that doubles back, an undo',
    paths: [tube('M10 10H66A10 10 0 0 1 66 30H28')],
  },
  // Steps from request through approval to release.
  'lumbangan-system': {
    label: 'three steps from request to release',
    paths: [tube('M8 33H30V20H52V7H88')],
  },
  // Two strands that cross over and under: timetable constraints.
  'enrollment-management-system': {
    label: 'two woven strands, timetable constraints',
    paths: [
      tube('M8 9C28 9 28 31 48 31C68 31 68 9 88 9'),
      tube('M8 31C28 31 28 9 48 9C68 9 68 31 88 31'),
      tube('M48 31C68 31 68 9 88 9'),
    ],
  },
  // Separated waves: resumable audio chunks.
  'whisper-transcriber': {
    label: 'three separate waves, resumable audio chunks',
    paths: [
      tube('M6 20C8 5 12 5 14 20S20 35 22 20'),
      tube('M37 20C39 5 43 5 45 20S51 35 53 20'),
      tube('M68 20C70 5 74 5 76 20S82 35 84 20'),
    ],
  },
};

export const hasStroke = (slug: string) => slug in strokes;
