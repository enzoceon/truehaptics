import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * OCEANBLADE COLLECTION - 1520 presets (190/category)
 * 8 themes × 10 motifs × 19 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "ocean_sword" as any, slug: "swrd", label: "Ocean Sword", desc: "water blade slash" },
  { category: "ocean_trident_deep" as any, slug: "trid", label: "Ocean Trident", desc: "deep sea weapon thrust" },
  { category: "ocean_whip" as any, slug: "whip", label: "Ocean Whip", desc: "water tendril lash" },
  { category: "ocean_spear" as any, slug: "sper", label: "Ocean Spear", desc: "current piercing point" },
  { category: "ocean_shield_deep" as any, slug: "shld", label: "Ocean Shield", desc: "water wall defense" },
  { category: "ocean_hammer" as any, slug: "hamm", label: "Ocean Hammer", desc: "wave crushing blow" },
  { category: "ocean_axe" as any, slug: "axe", label: "Ocean Axe", desc: "tidal cleaving force" },
  { category: "ocean_dagger" as any, slug: "dagr", label: "Ocean Dagger", desc: "quick water stab" },
];

const motifs: M[] = [
  { slug: "m0", label: "Bloom", pattern: [48,11,15,25,37,4,4,18,26,32,48,11,15,25], desc: "bloom variation 1" },
  { slug: "m1", label: "Crash", pattern: [6,20,28,34,50,13,17,27,39,6,6], desc: "crash variation 2" },
  { slug: "m2", label: "Flow", pattern: [19,29,41,8,8,22,30,36,52,15,19,29,41,8], desc: "flow variation 3" },
  { slug: "m3", label: "Burst", pattern: [32,38,54,17,21,31,43,10,10,24,32], desc: "burst variation 4" },
  { slug: "m4", label: "Tremor", pattern: [45,12,12,26,34,5,56,19,23,33,45,12,12,26], desc: "tremor variation 5" },
  { slug: "m5", label: "Ripple", pattern: [3,21,25,35,47,14,14,28,36,7,3], desc: "ripple variation 6" },
  { slug: "m6", label: "Flash", pattern: [16,30,38,9,5,23,27,37,49,16,16,30,38,9], desc: "flash variation 7" },
  { slug: "m7", label: "Surge", pattern: [29,4,51,18,18,32,40,11,7,25,29], desc: "surge variation 8" },
  { slug: "m8", label: "Glide", pattern: [42,13,9,27,31,6,53,20,20,34,42,13,9,27], desc: "glide variation 9" },
  { slug: "m9", label: "Rumble", pattern: [55,22,22,36,44,15,11,29,33,8,55], desc: "rumble variation 10" },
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

export const oceanbladePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ocb-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);