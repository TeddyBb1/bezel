/**
 * Bezel — WCAG contrast check for the token pairs that carry text or
 * meaningful borders. Run: npm run check:contrast
 * Fails (exit 1) if any pair drops below its required ratio.
 */

// ---- OKLCH → sRGB ----------------------------------------------------
function oklchToSrgb(L, C, Hdeg) {
  const h = (Hdeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  return [
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => Math.min(1, Math.max(0, v))); // linear sRGB, clamped
}

function relLuminance([r, g, b]) {
  // inputs are already linear
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(fg, bg) {
  const l1 = relLuminance(oklchToSrgb(...fg));
  const l2 = relLuminance(oklchToSrgb(...bg));
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

// ---- Token values (mirror tokens.css) --------------------------------
const T = {
  g100: [0.945, 0.004, 82], g300: [0.72, 0.005, 78], g400: [0.62, 0.006, 78],
  g500: [0.52, 0.006, 76], g600: [0.45, 0.006, 76], g850: [0.215, 0.005, 75],
  g900: [0.19, 0.005, 75], g925: [0.17, 0.005, 75], g950: [0.145, 0.004, 75],
  g0: [0.99, 0.002, 85], g50: [0.97, 0.003, 85], g100L: [0.945, 0.004, 82],
  signal500: [0.68, 0.17, 45], signal600: [0.62, 0.17, 45], signal700: [0.52, 0.16, 45],
  ok500: [0.7, 0.13, 155], ok700: [0.53, 0.12, 155],
  caution500: [0.8, 0.13, 90], caution700: [0.52, 0.11, 88],
  fault500: [0.64, 0.19, 25], fault600: [0.5, 0.18, 25], fault700: [0.44, 0.17, 25],
  // Slate theme
  s0: [0.99, 0.004, 255], s50: [0.97, 0.006, 255], s100: [0.945, 0.01, 255],
  s300: [0.72, 0.016, 255], s400: [0.62, 0.018, 255], s600: [0.45, 0.02, 255],
  s850: [0.215, 0.016, 255], s925: [0.17, 0.013, 255], s950: [0.145, 0.011, 255],
  teal500: [0.76, 0.12, 185], teal600: [0.58, 0.12, 190], teal700: [0.5, 0.11, 190],
};

// ---- Pairs: [label, fg, bg, required] --------------------------------
const checks = [
  // dark theme text
  ["dark text-primary / raised", T.g100, T.g850, 4.5],
  ["dark text-muted / raised", T.g300, T.g850, 4.5],
  ["dark text-faint / raised", T.g400, T.g850, 4.5],
  ["dark text-faint / page", T.g400, T.g925, 4.5],
  ["dark text-primary / well", T.g100, T.g950, 4.5],
  ["dark text-on-accent / signal-500", T.g950, T.signal500, 4.5],
  ["dark text-on-danger / fault-600", T.g0, T.fault600, 4.5],
  ["dark text-on-danger / fault-700 (hover)", T.g0, T.fault700, 4.5],
  ["dark text-accent / raised", T.signal500, T.g850, 4.5],
  ["dark status ok text / raised", T.ok500, T.g850, 4.5],
  ["dark status caution text / raised", T.caution500, T.g850, 4.5],
  ["dark status fault text / raised", T.fault500, T.g850, 4.5],
  // light theme text
  ["light text-primary / page", T.g850, T.g50, 4.5],
  ["light text-muted / page", T.g600, T.g50, 4.5],
  ["light text-faint / page", T.g500, T.g50, 4.5],
  ["light text-primary / raised", T.g850, T.g0, 4.5],
  ["light text-on-accent / signal-600", T.g950, T.signal600, 4.5],
  ["light text-accent / raised", T.signal700, T.g0, 4.5],
  ["light status ok text / raised", T.ok700, T.g0, 4.5],
  ["light status caution text / raised", T.caution700, T.g0, 4.5],
  ["light status fault text / raised", T.fault600, T.g0, 4.5],
  // meaningful borders (WCAG 1.4.11 non-text: 3.0)
  ["dark fault border (invalid input) / well", T.fault500, T.g950, 3.0],
  ["dark focus ring / page", T.signal500, T.g925, 3.0],
  ["light focus ring / page", T.signal600, T.g50, 3.0],
  ["light fault border / well", T.fault500, T.g100L, 3.0],
  // Slate theme — dark
  ["slate dark text-primary / raised", T.s100, T.s850, 4.5],
  ["slate dark text-muted / raised", T.s300, T.s850, 4.5],
  ["slate dark text-faint / page", T.s400, T.s925, 4.5],
  ["slate dark text-on-accent / teal-500", T.s950, T.teal500, 4.5],
  ["slate dark text-accent / raised", T.teal500, T.s850, 4.5],
  ["slate dark focus ring / page", T.teal500, T.s925, 3.0],
  // Slate theme — light
  ["slate light text-primary / page", T.s850, T.s50, 4.5],
  ["slate light text-muted / page", T.s600, T.s50, 4.5],
  ["slate light text-on-accent / teal-600", T.s950, T.teal600, 4.5],
  ["slate light text-accent / raised", T.teal700, T.s0, 4.5],
  ["slate light focus ring / page", T.teal600, T.s50, 3.0],
];

let failed = 0;
for (const [label, fg, bg, min] of checks) {
  const r = ratio(fg, bg);
  const pass = r >= min;
  if (!pass) failed++;
  console.log(`${pass ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)} (min ${min})  ${label}`);
}

console.log(failed === 0 ? "\nAll contrast checks pass." : `\n${failed} check(s) FAILED.`);
process.exit(failed === 0 ? 0 : 1);
