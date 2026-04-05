import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * NIGHTBLOOM COLLECTION - 1680 presets (168/category)
 * 10 themes × 7 motifs × 24 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "night_jasmine" as any, slug: "njas", label: "Night Jasmine", desc: "fragrant night flower" },
  { category: "night_cereus" as any, slug: "ncer", label: "Night Cereus", desc: "moonlit cactus bloom" },
  { category: "night_lily" as any, slug: "nlly", label: "Night Lily", desc: "pale night petal" },
  { category: "night_orchid" as any, slug: "norc", label: "Night Orchid", desc: "dark exotic bloom" },
  { category: "night_primrose" as any, slug: "npri", label: "Night Primrose", desc: "evening opening flower" },
  { category: "night_dahlia" as any, slug: "ndah", label: "Night Dahlia", desc: "dark layered petals" },
  { category: "night_lotus" as any, slug: "nlot", label: "Night Lotus", desc: "midnight water bloom" },
  { category: "night_magnolia" as any, slug: "nmag", label: "Night Magnolia", desc: "large night blossom" },
  { category: "night_wisteria" as any, slug: "nwis", label: "Night Wisteria", desc: "hanging night cascade" },
  { category: "night_peony" as any, slug: "npeo", label: "Night Peony", desc: "full dark rose bloom" },
];

const motifs: M[] = [
  { slug: "petalunfurl", label: "Petal Unfurl", pattern: [39,16,6,30,28,9,50,23,17,37,39,16], desc: "midnight petals opening without a sound" },
  { slug: "moonnectar", label: "Moon Nectar", pattern: [52,25,19,4,41,18,8,32,30,11,52,25,19,4,41], desc: "sweet nocturnal drip gathering in the cup" },
  { slug: "duskperfume", label: "Dusk Perfume", pattern: [10,34,32,13,54,27,21,6,43,20,10,34], desc: "scent spreading through the evening air" },
  { slug: "shadowpollen", label: "Shadow Pollen", pattern: [23,8,45,22,12,36,34,15,56,29,23,8,45,22,12], desc: "dark pollen drifting from a late bloom" },
  { slug: "stemsway", label: "Stem Sway", pattern: [36,17,3,31,25,10,47,24,14,38,36,17], desc: "slender stalk bending in the night breeze" },
  { slug: "dewblink", label: "Dew Blink", pattern: [49,26,16,5,38,19,5,33,27,12,49,26,16,5,38], desc: "small drops catching moonlight in brief flashes" },
  { slug: "midnightcanopy", label: "Midnight Canopy", pattern: [7,35,29,14,51,28,18,7,40,21,7,35], desc: "dense tangle of flowers closing over the dark" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.613 },
  { slug: "g2", label: "Feather", scale: 0.726 },
  { slug: "g3", label: "Light", scale: 0.839 },
  { slug: "g4", label: "Soft", scale: 0.952 },
  { slug: "g5", label: "Gentle", scale: 1.065 },
  { slug: "g6", label: "Mild", scale: 1.178 },
  { slug: "g7", label: "Moderate", scale: 1.291 },
  { slug: "g8", label: "Medium", scale: 1.404 },
  { slug: "g9", label: "Standard", scale: 1.517 },
  { slug: "g10", label: "Balanced", scale: 1.63 },
  { slug: "g11", label: "Firm", scale: 1.743 },
  { slug: "g12", label: "Strong", scale: 1.857 },
  { slug: "g13", label: "Heavy", scale: 1.97 },
  { slug: "g14", label: "Intense", scale: 2.083 },
  { slug: "g15", label: "Powerful", scale: 2.196 },
  { slug: "g16", label: "Deep", scale: 2.309 },
  { slug: "g17", label: "Massive", scale: 2.422 },
  { slug: "g18", label: "Colossal", scale: 2.535 },
  { slug: "g19", label: "Extreme", scale: 2.648 },
  { slug: "g20", label: "Ultra", scale: 2.761 },
  { slug: "g21", label: "Mega", scale: 2.874 },
  { slug: "g22", label: "Titan", scale: 2.987 },
  { slug: "g23", label: "Supreme", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const nightbloomPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ntb-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);