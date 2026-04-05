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
  { slug: "fissureooze", label: "Fissure Ooze", pattern: [34,21,56,35,23,14,45,28,12,7,34,21,56,35], desc: "toxin seeping from a newly split crack" },
  { slug: "toxinbloom", label: "Toxin Bloom", pattern: [47,30,14,9,36,23,3,37,25,16,47], desc: "poison cloud expanding in a sudden flower" },
  { slug: "fangjab", label: "Fang Jab", pattern: [5,4,27,18,49,32,16,11,38,25,5,4,27,18], desc: "precise puncture carrying a fast venom hit" },
  { slug: "glandpressure", label: "Gland Pressure", pattern: [18,13,40,27,7,6,29,20,51,34,18], desc: "toxic sac tightening before release" },
  { slug: "coiltighten", label: "Coil Tighten", pattern: [31,22,53,36,20,15,42,29,9,8,31,22,53,36], desc: "serpentine hold constricting with intent" },
  { slug: "causticmist", label: "Caustic Mist", pattern: [44,31,11,10,33,24,55,38,22,17,44], desc: "burning vapor settling over the ground" },
  { slug: "barbskip", label: "Barb Skip", pattern: [57,5,24,19,46,33,13,12,35,26,57,5,24,19], desc: "small poisoned spine flicking across the skin" },
  { slug: "spitarc", label: "Spit Arc", pattern: [15,14,37,28,4,7,26,21,48,35,15], desc: "projected venom tracing a curved attack line" },
  { slug: "venomcrawl", label: "Venom Crawl", pattern: [28,23,50,37,17,16,39,30,6,9,28,23,50,37], desc: "slow creeping poison working through the seam" },
  { slug: "antidoserush", label: "Antidose Rush", pattern: [41,32,8,11,30,25,52,4,19,18,41], desc: "counter-agent racing to outrun the toxin" },
  { slug: "nightrattle", label: "Night Rattle", pattern: [54,6,21,20,43,34,10,13,32,27,54,6,21,20], desc: "warning shake from something venomous in the dark" },
  { slug: "poisontide", label: "Poison Tide", pattern: [12,15,34,29,56,8,23,22,45,36,12], desc: "broad toxic wash rolling through the rift" },
  { slug: "stingrecoil", label: "Sting Recoil", pattern: [25,24,47,38,14,17,36,31,3,10,25,24,47,38], desc: "sharp retreat after a fully delivered strike" },
  { slug: "serpentwick", label: "Serpent Wick", pattern: [38,33,5,12,27,26,49,5,16,19,38], desc: "thin poisonous line burning like a fuse" },
  { slug: "acidundertow", label: "Acid Undertow", pattern: [51,7,18,21,40,35,7,14,29,28,51,7,18,21], desc: "corrosive current dragging from underneath" },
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