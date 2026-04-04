import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * STORMVEIL COLLECTION - 1584 presets (176/category)
 * 9 themes × 11 motifs × 16 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "storm_gale" as any, slug: "gale", label: "Storm Gale", desc: "howling gale wind" },
  { category: "storm_squall" as any, slug: "squall", label: "Storm Squall", desc: "sudden wind burst" },
  { category: "storm_cyclone" as any, slug: "cyclone", label: "Storm Cyclone", desc: "rotating wind fury" },
  { category: "storm_downdraft" as any, slug: "downd", label: "Downdraft", desc: "falling air column" },
  { category: "storm_updraft" as any, slug: "updr", label: "Updraft", desc: "rising thermal lift" },
  { category: "storm_front" as any, slug: "front", label: "Storm Front", desc: "approaching weather wall" },
  { category: "storm_cell" as any, slug: "cell", label: "Storm Cell", desc: "concentrated energy mass" },
  { category: "storm_eye" as any, slug: "eye", label: "Storm Eye", desc: "calm center void" },
  { category: "storm_tail" as any, slug: "tail", label: "Storm Tail", desc: "trailing wind fade" },
];

const motifs: M[] = [
  { slug: "m0", label: "Echo", pattern: [36,21,3,35,25,14,47,28,14,7,36,21,3], desc: "echo variation 1" },
  { slug: "m1", label: "Bloom", pattern: [49,30,16,9,38,23,5,37,27,16,49,30,16,9,38,23], desc: "bloom variation 2" },
  { slug: "m2", label: "Crash", pattern: [7,4,29,18,51,32,18,11,40,25,7,4,29], desc: "crash variation 3" },
  { slug: "m3", label: "Flow", pattern: [20,13,42,27,9,6,31,20,53,34,20,13,42,27,9,6], desc: "flow variation 4" },
  { slug: "m4", label: "Burst", pattern: [33,22,55,36,22,15,44,29,11,8,33,22,55], desc: "burst variation 5" },
  { slug: "m5", label: "Tremor", pattern: [46,31,13,10,35,24,57,38,24,17,46,31,13,10,35,24], desc: "tremor variation 6" },
  { slug: "m6", label: "Ripple", pattern: [4,5,26,19,48,33,15,12,37,26,4,5,26], desc: "ripple variation 7" },
  { slug: "m7", label: "Flash", pattern: [17,14,39,28,6,7,28,21,50,35,17,14,39,28,6,7], desc: "flash variation 8" },
  { slug: "m8", label: "Surge", pattern: [30,23,52,37,19,16,41,30,8,9,30,23,52], desc: "surge variation 9" },
  { slug: "m9", label: "Glide", pattern: [43,32,10,11,32,25,54,4,21,18,43,32,10,11,32,25], desc: "glide variation 10" },
  { slug: "m10", label: "Rumble 10", pattern: [56,6,23,20,45,34,12,13,34,27,56,6,23], desc: "rumble variation 11" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.673 },
  { slug: "g2", label: "Feather", scale: 0.847 },
  { slug: "g3", label: "Light", scale: 1.02 },
  { slug: "g4", label: "Soft", scale: 1.193 },
  { slug: "g5", label: "Gentle", scale: 1.367 },
  { slug: "g6", label: "Mild", scale: 1.54 },
  { slug: "g7", label: "Moderate", scale: 1.713 },
  { slug: "g8", label: "Medium", scale: 1.887 },
  { slug: "g9", label: "Standard", scale: 2.06 },
  { slug: "g10", label: "Balanced", scale: 2.233 },
  { slug: "g11", label: "Firm", scale: 2.407 },
  { slug: "g12", label: "Strong", scale: 2.58 },
  { slug: "g13", label: "Heavy", scale: 2.753 },
  { slug: "g14", label: "Intense", scale: 2.927 },
  { slug: "g15", label: "Powerful", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const stormveilPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `stv-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);