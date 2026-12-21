export const lineCount = 28;
export const minLines = 12;
export const maxLines = 48;

export function engraving(lines: number, open: boolean) {
  const paths = [];
  for (let line = 0; line < lines; line++) {
    const u = line / (lines - 1);
    const points = [];
    for (let i = 0; i < 240; i++) {
      const theta = (i * Math.PI) / 120;
      const x = Math.cos(theta),
        y = Math.sin(theta);
      const inner = open
        ? 0.23 + 0.047 * Math.cos(3 * theta)
        : 1 / ((x / 0.48) ** 20 + (y / 0.56) ** 20) ** 0.05;
      const outer =
        0.85 + 0.098 * Math.sin(3 * theta + 0.4) + 0.04 * Math.cos(5 * theta);
      const spacing = u + 0.66 * u * (1 - u) * Math.sin(3 * theta + 4 * u);
      const r = 490 * (inner + spacing * (outer - inner));
      points.push(Math.round(500 + r * x), Math.round(500 + r * y));
    }
    paths.push('M' + points.join(' ') + 'Z');
  }
  return paths.join('');
}
