import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SPIRALCORE COLLECTION - 1710 presets (190/category)
 * 9 themes × 10 motifs × 19 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "spiral_helix" as any, slug: "helx", label: "Spiral Helix", desc: "double helix spin" },
  { category: "spiral_fibonacci" as any, slug: "fibo", label: "Fibonacci Spiral", desc: "golden ratio curve" },
  { category: "spiral_galaxy_arm" as any, slug: "galx", label: "Galaxy Arm", desc: "cosmic arm sweep" },
  { category: "spiral_whirlpool" as any, slug: "whrl", label: "Whirlpool", desc: "water funnel spin" },
  { category: "spiral_nautilus" as any, slug: "naut", label: "Nautilus", desc: "shell curve growth" },
  { category: "spiral_tornado" as any, slug: "torn", label: "Spiral Tornado", desc: "funnel wind twist" },
  { category: "spiral_spring" as any, slug: "sprg", label: "Spiral Spring", desc: "coiled metal bounce" },
  { category: "spiral_vine" as any, slug: "vine", label: "Spiral Vine", desc: "climbing plant twist" },
  { category: "spiral_dna" as any, slug: "dna", label: "DNA Spiral", desc: "genetic helix turn" },
];

const motifs: M[] = [
  { slug: "m0", label: "Pulse", pattern: [18,31,40,10,7,24,29,38,51,17,18,31,40,10,7], desc: "pulse variation 1" },
  { slug: "m1", label: "Wave", pattern: [31,5,53,19,20,33,42,12,9,26,31,5], desc: "wave variation 2" },
  { slug: "m2", label: "Strike", pattern: [44,14,11,28,33,7,55,21,22,35,44,14,11,28,33], desc: "strike variation 3" },
  { slug: "m3", label: "Drift", pattern: [57,23,24,37,46,16,13,30,35,9,57,23], desc: "drift variation 4" },
  { slug: "m4", label: "Echo", pattern: [15,32,37,11,4,25,26,4,48,18,15,32,37,11,4], desc: "echo variation 5" },
  { slug: "m5", label: "Bloom", pattern: [28,6,50,20,17,34,39,13,6,27,28,6], desc: "bloom variation 6" },
  { slug: "m6", label: "Crash", pattern: [41,15,8,29,30,8,52,22,19,36,41,15,8,29,30], desc: "crash variation 7" },
  { slug: "m7", label: "Flow", pattern: [54,24,21,38,43,17,10,31,32,10,54,24], desc: "flow variation 8" },
  { slug: "m8", label: "Burst", pattern: [12,33,34,12,56,26,23,5,45,19,12,33,34,12,56], desc: "burst variation 9" },
  { slug: "m9", label: "Tremor", pattern: [25,7,47,21,14,35,36,14,3,28,25,7], desc: "tremor variation 10" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.644 },
  { slug: "g2", label: "Feather", scale: 0.789 },
  { slug: "g3", label: "Light", scale: 0.933 },
  { slug: "g4", label: "Soft", scale: 1.078 },
  { slug: "g5", label: "Gentle", scale: 1.222 },
  { slug: "g6", label: "Mild", scale: 1.367 },
  { slug: "g7", label: "Moderate", scale: 1.511 },
  { slug: "g8", label: "Medium", scale: 1.656 },
  { slug: "g9", label: "Standard", scale: 1.8 },
  { slug: "g10", label: "Balanced", scale: 1.944 },
  { slug: "g11", label: "Firm", scale: 2.089 },
  { slug: "g12", label: "Strong", scale: 2.233 },
  { slug: "g13", label: "Heavy", scale: 2.378 },
  { slug: "g14", label: "Intense", scale: 2.522 },
  { slug: "g15", label: "Powerful", scale: 2.667 },
  { slug: "g16", label: "Deep", scale: 2.811 },
  { slug: "g17", label: "Massive", scale: 2.956 },
  { slug: "g18", label: "Colossal", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const spiralcorePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `spc-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);