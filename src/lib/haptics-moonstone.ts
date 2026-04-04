import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MOONSTONE COLLECTION - 1690 presets (169/category)
 * 10 themes × 13 motifs × 13 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "moon_crescent" as any, slug: "cres", label: "Crescent Moon", desc: "thin lunar arc" },
  { category: "moon_gibbous" as any, slug: "gibb", label: "Gibbous Moon", desc: "nearly full glow" },
  { category: "moon_eclipse_dark" as any, slug: "ecl", label: "Moon Eclipse", desc: "shadow crossing" },
  { category: "moon_halo" as any, slug: "halo", label: "Moon Halo", desc: "ring around moon" },
  { category: "moon_phase" as any, slug: "phas", label: "Moon Phase", desc: "cycle transition" },
  { category: "moon_crater" as any, slug: "crat", label: "Moon Crater", desc: "impact depression" },
  { category: "moon_mare" as any, slug: "mare", label: "Moon Mare", desc: "dark lunar sea" },
  { category: "moon_regolith" as any, slug: "rego", label: "Regolith", desc: "lunar dust layer" },
  { category: "moon_earthshine" as any, slug: "erth", label: "Earthshine", desc: "reflected earth light" },
  { category: "moon_perigee" as any, slug: "peri", label: "Perigee Moon", desc: "closest approach pulse" },
];

const motifs: M[] = [
  { slug: "m0", label: "Cascade", pattern: [43,16,10,30,32,9,54,23,21,37,43,16,10,30,32,9], desc: "cascade variation 1" },
  { slug: "m1", label: "Spiral", pattern: [56,25,23,4,45,18,12,32,34,11,56,25,23], desc: "spiral variation 2" },
  { slug: "m2", label: "Snap", pattern: [14,34,36,13,3,27,25,6,47,20,14,34,36,13,3,27], desc: "snap variation 3" },
  { slug: "m3", label: "Swell", pattern: [27,8,49,22,16,36,38,15,5,29,27,8,49], desc: "swell variation 4" },
  { slug: "m4", label: "Fade", pattern: [40,17,7,31,29,10,51,24,18,38,40,17,7,31,29,10], desc: "fade variation 5" },
  { slug: "m5", label: "Pulse", pattern: [53,26,20,5,42,19,9,33,31,12,53,26,20], desc: "pulse variation 6" },
  { slug: "m6", label: "Wave", pattern: [11,35,33,14,55,28,22,7,44,21,11,35,33,14,55,28], desc: "wave variation 7" },
  { slug: "m7", label: "Strike", pattern: [24,9,46,23,13,37,35,16,57,30,24,9,46], desc: "strike variation 8" },
  { slug: "m8", label: "Drift", pattern: [37,18,4,32,26,11,48,25,15,4,37,18,4,32,26,11], desc: "drift variation 9" },
  { slug: "m9", label: "Echo", pattern: [50,27,17,6,39,20,6,34,28,13,50,27,17], desc: "echo variation 10" },
  { slug: "m10", label: "Bloom 10", pattern: [8,36,30,15,52,29,19,8,41,22,8,36,30,15,52,29], desc: "bloom variation 11" },
  { slug: "m11", label: "Crash 11", pattern: [21,10,43,24,10,38,32,17,54,31,21,10,43], desc: "crash variation 12" },
  { slug: "m12", label: "Flow 12", pattern: [34,19,56,33,23,12,45,26,12,5,34,19,56,33,23,12], desc: "flow variation 13" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.717 },
  { slug: "g2", label: "Feather", scale: 0.933 },
  { slug: "g3", label: "Light", scale: 1.15 },
  { slug: "g4", label: "Soft", scale: 1.367 },
  { slug: "g5", label: "Gentle", scale: 1.583 },
  { slug: "g6", label: "Mild", scale: 1.8 },
  { slug: "g7", label: "Moderate", scale: 2.017 },
  { slug: "g8", label: "Medium", scale: 2.233 },
  { slug: "g9", label: "Standard", scale: 2.45 },
  { slug: "g10", label: "Balanced", scale: 2.667 },
  { slug: "g11", label: "Firm", scale: 2.883 },
  { slug: "g12", label: "Strong", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const moonstonePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mns-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);