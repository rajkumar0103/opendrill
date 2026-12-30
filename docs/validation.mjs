// OpenDrill display validation: significant figures, no false precision.
export function sig(value, figures = 4) {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  const digits = Math.max(0, figures - 1 - Math.floor(Math.log10(Math.abs(value))));
  return Number(value.toFixed(Math.min(digits, 4))).toLocaleString("en-US", { maximumFractionDigits: 4 });
}
export const display = {
  pressurePsi: v => sig(v, 4),
  densityPpg: v => Number.isFinite(v) ? v.toFixed(2) : "—",
  volumeBbl: v => sig(v, 4),
  ratio: v => sig(v, 3),
};
export function assertCounts(actual, expected) {
  for (const [k, v] of Object.entries(expected)) {
    if (actual[k] !== v) throw new Error(`Count drift: ${k} expected ${v}, got ${actual[k]}`);
  }
  return true;
}
export const EXPECTED_COUNTS = { calculators: 89, interviewQuestions: 96, references: 100, academyChapters: 31 };
