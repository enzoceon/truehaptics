import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VOIDSTORM2 COLLECTION - 1680 presets (168/category)
 * 10 themes × 8 motifs × 21 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "void_thunder" as any, slug: "vthr", label: "Void Thunder", desc: "empty space crack" },
  { category: "void_lightning" as any, slug: "vltn", label: "Void Lightning", desc: "dark energy bolt" },
  { category: "void_rain" as any, slug: "vran", label: "Void Rain", desc: "null particle fall" },
  { category: "void_hail" as any, slug: "vhal", label: "Void Hail", desc: "solid void pellets" },
  { category: "void_wind" as any, slug: "vwnd", label: "Void Wind", desc: "nothingness current" },
  { category: "void_frost" as any, slug: "vfrs", label: "Void Frost", desc: "absolute zero chill" },
  { category: "void_mist" as any, slug: "vmst", label: "Void Mist", desc: "dark vapor cloud" },
  { category: "void_surge" as any, slug: "vsrg", label: "Void Surge", desc: "emptiness wave rush" },
  { category: "void_crack" as any, slug: "vcrk", label: "Void Crack", desc: "reality fracture line" },
  { category: "void_bloom" as any, slug: "vblm", label: "Void Bloom", desc: "dark flower opening" },
];

const motifs: M[] = [
  { slug: "nullstrike", label: "Null Strike", pattern: [32,21,54,35,21,14,43,28,10,7,32,21,54,35,21], desc: "void impact tearing through silence" },
  { slug: "darkdrift", label: "Dark Drift", pattern: [45,30,12,9,34,23,56,37,23,16,45,30], desc: "slow movement through starless emptiness" },
  { slug: "vacuumecho", label: "Vacuum Echo", pattern: [3,4,25,18,47,32,14,11,36,25,3,4,25,18,47], desc: "a return pulse from absolute absence" },
  { slug: "starlessbloom", label: "Starless Bloom", pattern: [16,13,38,27,5,6,27,20,49,34,16,13], desc: "dark flare opening where light cannot live" },
  { slug: "rupturering", label: "Rupture Ring", pattern: [29,22,51,36,18,15,40,29,7,8,29,22,51,36,18], desc: "circular fracture spreading through the void" },
  { slug: "etherflow", label: "Ether Flow", pattern: [42,31,9,10,31,24,53,38,20,17,42,31], desc: "silent current moving across unreal space" },
  { slug: "abyssburst", label: "Abyss Burst", pattern: [55,5,22,19,44,33,11,12,33,26,55,5,22,19,44], desc: "compressed darkness erupting all at once" },
  { slug: "staticrift", label: "Static Rift", pattern: [13,14,35,28,57,7,24,21,46,35,13,14], desc: "charged split trembling at the edge of reality" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.63 },
  { slug: "g2", label: "Feather", scale: 0.76 },
  { slug: "g3", label: "Light", scale: 0.89 },
  { slug: "g4", label: "Soft", scale: 1.02 },
  { slug: "g5", label: "Gentle", scale: 1.15 },
  { slug: "g6", label: "Mild", scale: 1.28 },
  { slug: "g7", label: "Moderate", scale: 1.41 },
  { slug: "g8", label: "Medium", scale: 1.54 },
  { slug: "g9", label: "Standard", scale: 1.67 },
  { slug: "g10", label: "Balanced", scale: 1.8 },
  { slug: "g11", label: "Firm", scale: 1.93 },
  { slug: "g12", label: "Strong", scale: 2.06 },
  { slug: "g13", label: "Heavy", scale: 2.19 },
  { slug: "g14", label: "Intense", scale: 2.32 },
  { slug: "g15", label: "Powerful", scale: 2.45 },
  { slug: "g16", label: "Deep", scale: 2.58 },
  { slug: "g17", label: "Massive", scale: 2.71 },
  { slug: "g18", label: "Colossal", scale: 2.84 },
  { slug: "g19", label: "Extreme", scale: 2.97 },
  { slug: "g20", label: "Ultra", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const voidstorm2Presets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vs2-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);