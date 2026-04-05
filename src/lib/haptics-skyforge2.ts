import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SKYFORGE2 COLLECTION - 1694 presets (154/category)
 * 11 themes × 14 motifs × 11 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "sky_anvil" as any, slug: "sanv", label: "Sky Anvil", desc: "cloud metal shaping" },
  { category: "sky_hammer_forge" as any, slug: "shmr", label: "Sky Hammer", desc: "thunder forging blow" },
  { category: "sky_bellows" as any, slug: "sbel", label: "Sky Bellows", desc: "wind pump blast" },
  { category: "sky_crucible" as any, slug: "scru", label: "Sky Crucible", desc: "high altitude melt" },
  { category: "sky_quench_forge" as any, slug: "sqnc", label: "Sky Quench", desc: "rain cooling metal" },
  { category: "sky_spark" as any, slug: "sspk", label: "Sky Spark", desc: "lightning striking metal" },
  { category: "sky_mold" as any, slug: "smld", label: "Sky Mold", desc: "cloud shaped cast" },
  { category: "sky_polish" as any, slug: "spol", label: "Sky Polish", desc: "wind buffed surface" },
  { category: "sky_edge" as any, slug: "sedg", label: "Sky Edge", desc: "sharp altitude blade" },
  { category: "sky_temper_forge" as any, slug: "stmp", label: "Sky Temper", desc: "storm hardening" },
  { category: "sky_weld" as any, slug: "swld", label: "Sky Weld", desc: "lightning fusion joint" },
];

const motifs: M[] = [
  { slug: "anvilgust", label: "Anvil Gust", pattern: [55,6,22,20,44,34,11,13,33,27,55], desc: "high-altitude forge wind sweeping the work face" },
  { slug: "bellowsdraft", label: "Bellows Draft", pattern: [13,15,35,29,57,8,24,22,46,36,13,15,35,29], desc: "compressed sky air feeding a hotter core" },
  { slug: "cruciblelift", label: "Crucible Lift", pattern: [26,24,48,38,15,17,37,31,4,10,26], desc: "molten charge rising under a storm pull" },
  { slug: "quenchrain", label: "Quench Rain", pattern: [39,33,6,12,28,26,50,5,17,19,39,33,6,12], desc: "cool rain locking in the forged edge" },
  { slug: "stormtemper", label: "Storm Temper", pattern: [52,7,19,21,41,35,8,14,30,28,52], desc: "hardening metal with charged weather pressure" },
  { slug: "sparkshower", label: "Spark Shower", pattern: [10,16,32,30,54,9,21,23,43,37,10,16,32,30], desc: "bright metal fragments scattering through cloud" },
  { slug: "cloudweld", label: "Cloud Weld", pattern: [23,25,45,4,12,18,34,32,56,11,23], desc: "seam fusion sealed in thin cold air" },
  { slug: "airhammer", label: "Air Hammer", pattern: [36,34,3,13,25,27,47,6,14,20,36,34,3,13], desc: "repeated shaping blows landing from overhead" },
  { slug: "stratoshinge", label: "Stratos Hinge", pattern: [49,8,16,22,38,36,5,15,27,29,49], desc: "large skyborne joint flexing into place" },
  { slug: "thunderstamp", label: "Thunder Stamp", pattern: [7,17,29,31,51,10,18,24,40,38,7,17,29,31], desc: "die mark driven into steel by electric force" },
  { slug: "vaporcast", label: "Vapor Cast", pattern: [20,26,42,5,9,19,31,33,53,12,20], desc: "new form poured and cooled inside cloud vapor" },
  { slug: "skyfile", label: "Sky File", pattern: [33,35,55,14,22,28,44,7,11,21,33,35,55,14], desc: "fine finishing passes sharpening the forged line" },
  { slug: "updraftpress", label: "Updraft Press", pattern: [46,9,13,23,35,37,57,16,24,30,46], desc: "rising air forcing the work into shape" },
  { slug: "lightningseam", label: "Lightning Seam", pattern: [4,18,26,32,48,11,15,25,37,4,4,18,26,32], desc: "bright join stitched shut with a crack of current" },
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

export const skyforge2Presets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `skf-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);