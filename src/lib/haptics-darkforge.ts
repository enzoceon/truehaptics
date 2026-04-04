import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * DARKFORGE COLLECTION - 1440 presets (180/category)
 * 8 themes × 12 motifs × 15 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "dark_crucible" as any, slug: "cruc", label: "Dark Crucible", desc: "shadow metal cauldron" },
  { category: "dark_bellows" as any, slug: "bell", label: "Dark Bellows", desc: "air pump shadow" },
  { category: "dark_quench" as any, slug: "qnch", label: "Dark Quench", desc: "cooling shadow steel" },
  { category: "dark_slag" as any, slug: "slag", label: "Dark Slag", desc: "waste shadow material" },
  { category: "dark_tongs" as any, slug: "tong", label: "Dark Tongs", desc: "gripping shadow tool" },
  { category: "dark_mold" as any, slug: "mold", label: "Dark Mold", desc: "casting shadow form" },
  { category: "dark_temper" as any, slug: "temp", label: "Dark Temper", desc: "heat treat shadow" },
  { category: "dark_weld" as any, slug: "weld", label: "Dark Weld", desc: "fusion shadow join" },
];

const motifs: M[] = [
  { slug: "m0", label: "Wave", pattern: [20,31,42,10,9,24,31,38,53,17,20,31,42,10], desc: "wave variation 1" },
  { slug: "m1", label: "Strike", pattern: [33,5,55,19,22,33,44,12,11,26,33], desc: "strike variation 2" },
  { slug: "m2", label: "Drift", pattern: [46,14,13,28,35,7,57,21,24,35,46,14,13,28], desc: "drift variation 3" },
  { slug: "m3", label: "Echo", pattern: [4,23,26,37,48,16,15,30,37,9,4], desc: "echo variation 4" },
  { slug: "m4", label: "Bloom", pattern: [17,32,39,11,6,25,28,4,50,18,17,32,39,11], desc: "bloom variation 5" },
  { slug: "m5", label: "Crash", pattern: [30,6,52,20,19,34,41,13,8,27,30], desc: "crash variation 6" },
  { slug: "m6", label: "Flow", pattern: [43,15,10,29,32,8,54,22,21,36,43,15,10,29], desc: "flow variation 7" },
  { slug: "m7", label: "Burst", pattern: [56,24,23,38,45,17,12,31,34,10,56], desc: "burst variation 8" },
  { slug: "m8", label: "Tremor", pattern: [14,33,36,12,3,26,25,5,47,19,14,33,36,12], desc: "tremor variation 9" },
  { slug: "m9", label: "Ripple", pattern: [27,7,49,21,16,35,38,14,5,28,27], desc: "ripple variation 10" },
  { slug: "m10", label: "Flash 10", pattern: [40,16,7,30,29,9,51,23,18,37,40,16,7,30], desc: "flash variation 11" },
  { slug: "m11", label: "Surge 11", pattern: [53,25,20,4,42,18,9,32,31,11,53], desc: "surge variation 12" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.686 },
  { slug: "g2", label: "Feather", scale: 0.871 },
  { slug: "g3", label: "Light", scale: 1.057 },
  { slug: "g4", label: "Soft", scale: 1.243 },
  { slug: "g5", label: "Gentle", scale: 1.429 },
  { slug: "g6", label: "Mild", scale: 1.614 },
  { slug: "g7", label: "Moderate", scale: 1.8 },
  { slug: "g8", label: "Medium", scale: 1.986 },
  { slug: "g9", label: "Standard", scale: 2.171 },
  { slug: "g10", label: "Balanced", scale: 2.357 },
  { slug: "g11", label: "Firm", scale: 2.543 },
  { slug: "g12", label: "Strong", scale: 2.729 },
  { slug: "g13", label: "Heavy", scale: 2.914 },
  { slug: "g14", label: "Intense", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const darkforgePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `dkf-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);