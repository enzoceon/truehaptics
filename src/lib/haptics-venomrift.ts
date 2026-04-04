import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VENOMRIFT COLLECTION - 1650 presets (165/category)
 * 10 themes × 15 motifs × 11 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "venom_fissure" as any, slug: "fiss", label: "Venom Fissure", desc: "toxic crack opening" },
  { category: "venom_pool" as any, slug: "pool", label: "Venom Pool", desc: "poison liquid collect" },
  { category: "venom_drip" as any, slug: "drip", label: "Venom Drip", desc: "toxic drop fall" },
  { category: "venom_mist" as any, slug: "mist", label: "Venom Mist", desc: "poison gas cloud" },
  { category: "venom_sting" as any, slug: "stng", label: "Venom Sting", desc: "sharp toxic pierce" },
  { category: "venom_coil" as any, slug: "coil", label: "Venom Coil", desc: "serpent wrap squeeze" },
  { category: "venom_spit" as any, slug: "spit", label: "Venom Spit", desc: "projected poison arc" },
  { category: "venom_gland" as any, slug: "glnd", label: "Venom Gland", desc: "toxin production pulse" },
  { category: "venom_barb" as any, slug: "barb", label: "Venom Barb", desc: "toxic spine jab" },
  { category: "venom_antidote" as any, slug: "anti", label: "Antidote Pulse", desc: "cure wave release" },
];

const motifs: M[] = [
  { slug: "m0", label: "Drift", pattern: [34,21,56,35,23,14,45,28,12,7,34,21,56,35], desc: "drift variation 1" },
  { slug: "m1", label: "Echo", pattern: [47,30,14,9,36,23,3,37,25,16,47], desc: "echo variation 2" },
  { slug: "m2", label: "Bloom", pattern: [5,4,27,18,49,32,16,11,38,25,5,4,27,18], desc: "bloom variation 3" },
  { slug: "m3", label: "Crash", pattern: [18,13,40,27,7,6,29,20,51,34,18], desc: "crash variation 4" },
  { slug: "m4", label: "Flow", pattern: [31,22,53,36,20,15,42,29,9,8,31,22,53,36], desc: "flow variation 5" },
  { slug: "m5", label: "Burst", pattern: [44,31,11,10,33,24,55,38,22,17,44], desc: "burst variation 6" },
  { slug: "m6", label: "Tremor", pattern: [57,5,24,19,46,33,13,12,35,26,57,5,24,19], desc: "tremor variation 7" },
  { slug: "m7", label: "Ripple", pattern: [15,14,37,28,4,7,26,21,48,35,15], desc: "ripple variation 8" },
  { slug: "m8", label: "Flash", pattern: [28,23,50,37,17,16,39,30,6,9,28,23,50,37], desc: "flash variation 9" },
  { slug: "m9", label: "Surge", pattern: [41,32,8,11,30,25,52,4,19,18,41], desc: "surge variation 10" },
  { slug: "m10", label: "Glide 10", pattern: [54,6,21,20,43,34,10,13,32,27,54,6,21,20], desc: "glide variation 11" },
  { slug: "m11", label: "Rumble 11", pattern: [12,15,34,29,56,8,23,22,45,36,12], desc: "rumble variation 12" },
  { slug: "m12", label: "Cascade 12", pattern: [25,24,47,38,14,17,36,31,3,10,25,24,47,38], desc: "cascade variation 13" },
  { slug: "m13", label: "Spiral 13", pattern: [38,33,5,12,27,26,49,5,16,19,38], desc: "spiral variation 14" },
  { slug: "m14", label: "Snap 14", pattern: [51,7,18,21,40,35,7,14,29,28,51,7,18,21], desc: "snap variation 15" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.76 },
  { slug: "g2", label: "Feather", scale: 1.02 },
  { slug: "g3", label: "Light", scale: 1.28 },
  { slug: "g4", label: "Soft", scale: 1.54 },
  { slug: "g5", label: "Gentle", scale: 1.8 },
  { slug: "g6", label: "Mild", scale: 2.06 },
  { slug: "g7", label: "Moderate", scale: 2.32 },
  { slug: "g8", label: "Medium", scale: 2.58 },
  { slug: "g9", label: "Standard", scale: 2.84 },
  { slug: "g10", label: "Balanced", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const venomriftPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vnr-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);