import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * IRONHEART COLLECTION - 1700 presets (170/category)
 * 10 themes × 10 motifs × 17 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "iron_anvil" as any, slug: "anvil", label: "Iron Anvil", desc: "hammered metal ring" },
  { category: "iron_chain" as any, slug: "chain", label: "Iron Chain", desc: "linked chain rattle" },
  { category: "iron_helm" as any, slug: "helm", label: "Iron Helm", desc: "armored head guard" },
  { category: "iron_shield" as any, slug: "shield", label: "Iron Shield", desc: "defensive barrier clang" },
  { category: "iron_gate" as any, slug: "gate", label: "Iron Gate", desc: "fortress gate grind" },
  { category: "iron_crown" as any, slug: "crown", label: "Iron Crown", desc: "ruler's metal crown" },
  { category: "iron_bell" as any, slug: "bell", label: "Iron Bell", desc: "tower bell toll" },
  { category: "iron_cage" as any, slug: "cage", label: "Iron Cage", desc: "cage bar vibration" },
  { category: "iron_rail" as any, slug: "rail", label: "Iron Rail", desc: "rail track hum" },
  { category: "iron_bolt" as any, slug: "bolt", label: "Iron Bolt", desc: "bolt lock snap" },
];

const motifs: M[] = [
  { slug: "m0", label: "Flow", pattern: [52,11,19,25,41,4,8,18,30,32,52,11], desc: "flow variation 1" },
  { slug: "m1", label: "Burst", pattern: [10,20,32,34,54,13,21,27,43,6,10,20,32,34,54], desc: "burst variation 2" },
  { slug: "m2", label: "Tremor", pattern: [23,29,45,8,12,22,34,36,56,15,23,29], desc: "tremor variation 3" },
  { slug: "m3", label: "Ripple", pattern: [36,38,3,17,25,31,47,10,14,24,36,38,3,17,25], desc: "ripple variation 4" },
  { slug: "m4", label: "Flash", pattern: [49,12,16,26,38,5,5,19,27,33,49,12], desc: "flash variation 5" },
  { slug: "m5", label: "Surge", pattern: [7,21,29,35,51,14,18,28,40,7,7,21,29,35,51], desc: "surge variation 6" },
  { slug: "m6", label: "Glide", pattern: [20,30,42,9,9,23,31,37,53,16,20,30], desc: "glide variation 7" },
  { slug: "m7", label: "Rumble", pattern: [33,4,55,18,22,32,44,11,11,25,33,4,55,18,22], desc: "rumble variation 8" },
  { slug: "m8", label: "Cascade", pattern: [46,13,13,27,35,6,57,20,24,34,46,13], desc: "cascade variation 9" },
  { slug: "m9", label: "Spiral", pattern: [4,22,26,36,48,15,15,29,37,8,4,22,26,36,48], desc: "spiral variation 10" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.662 },
  { slug: "g2", label: "Feather", scale: 0.825 },
  { slug: "g3", label: "Light", scale: 0.988 },
  { slug: "g4", label: "Soft", scale: 1.15 },
  { slug: "g5", label: "Gentle", scale: 1.313 },
  { slug: "g6", label: "Mild", scale: 1.475 },
  { slug: "g7", label: "Moderate", scale: 1.637 },
  { slug: "g8", label: "Medium", scale: 1.8 },
  { slug: "g9", label: "Standard", scale: 1.963 },
  { slug: "g10", label: "Balanced", scale: 2.125 },
  { slug: "g11", label: "Firm", scale: 2.288 },
  { slug: "g12", label: "Strong", scale: 2.45 },
  { slug: "g13", label: "Heavy", scale: 2.613 },
  { slug: "g14", label: "Intense", scale: 2.775 },
  { slug: "g15", label: "Powerful", scale: 2.938 },
  { slug: "g16", label: "Deep", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const ironheartPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `irh-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);