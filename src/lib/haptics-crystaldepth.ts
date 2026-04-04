import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CRYSTALDEPTH COLLECTION - 1680 presets (168/category)
 * 10 themes × 12 motifs × 14 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "crys_geode" as any, slug: "geod", label: "Crystal Geode", desc: "hollow crystal sphere" },
  { category: "crys_vug" as any, slug: "vug", label: "Crystal Vug", desc: "cavity crystal growth" },
  { category: "crys_druse" as any, slug: "drus", label: "Crystal Druse", desc: "coating crystal layer" },
  { category: "crys_phantom" as any, slug: "phan", label: "Phantom Crystal", desc: "ghost inclusion form" },
  { category: "crys_scepter" as any, slug: "scep", label: "Crystal Scepter", desc: "crowned crystal point" },
  { category: "crys_twin" as any, slug: "twin", label: "Crystal Twin", desc: "mirror crystal pair" },
  { category: "crys_cluster" as any, slug: "clus", label: "Crystal Cluster", desc: "grouped crystal mass" },
  { category: "crys_needle" as any, slug: "need", label: "Crystal Needle", desc: "thin crystal spike" },
  { category: "crys_plate" as any, slug: "plat", label: "Crystal Plate", desc: "flat crystal sheet" },
  { category: "crys_window" as any, slug: "wind", label: "Crystal Window", desc: "transparent crystal face" },
];

const motifs: M[] = [
  { slug: "m0", label: "Rumble", pattern: [41,16,8,30,30,9,52,23,19,37,41], desc: "rumble variation 1" },
  { slug: "m1", label: "Cascade", pattern: [54,25,21,4,43,18,10,32,32,11,54,25,21,4], desc: "cascade variation 2" },
  { slug: "m2", label: "Spiral", pattern: [12,34,34,13,56,27,23,6,45,20,12], desc: "spiral variation 3" },
  { slug: "m3", label: "Snap", pattern: [25,8,47,22,14,36,36,15,3,29,25,8,47,22], desc: "snap variation 4" },
  { slug: "m4", label: "Swell", pattern: [38,17,5,31,27,10,49,24,16,38,38], desc: "swell variation 5" },
  { slug: "m5", label: "Fade", pattern: [51,26,18,5,40,19,7,33,29,12,51,26,18,5], desc: "fade variation 6" },
  { slug: "m6", label: "Pulse", pattern: [9,35,31,14,53,28,20,7,42,21,9], desc: "pulse variation 7" },
  { slug: "m7", label: "Wave", pattern: [22,9,44,23,11,37,33,16,55,30,22,9,44,23], desc: "wave variation 8" },
  { slug: "m8", label: "Strike", pattern: [35,18,57,32,24,11,46,25,13,4,35], desc: "strike variation 9" },
  { slug: "m9", label: "Drift", pattern: [48,27,15,6,37,20,4,34,26,13,48,27,15,6], desc: "drift variation 10" },
  { slug: "m10", label: "Echo 10", pattern: [6,36,28,15,50,29,17,8,39,22,6], desc: "echo variation 11" },
  { slug: "m11", label: "Bloom 11", pattern: [19,10,41,24,8,38,30,17,52,31,19,10,41,24], desc: "bloom variation 12" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.7 },
  { slug: "g2", label: "Feather", scale: 0.9 },
  { slug: "g3", label: "Light", scale: 1.1 },
  { slug: "g4", label: "Soft", scale: 1.3 },
  { slug: "g5", label: "Gentle", scale: 1.5 },
  { slug: "g6", label: "Mild", scale: 1.7 },
  { slug: "g7", label: "Moderate", scale: 1.9 },
  { slug: "g8", label: "Medium", scale: 2.1 },
  { slug: "g9", label: "Standard", scale: 2.3 },
  { slug: "g10", label: "Balanced", scale: 2.5 },
  { slug: "g11", label: "Firm", scale: 2.7 },
  { slug: "g12", label: "Strong", scale: 2.9 },
  { slug: "g13", label: "Heavy", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const crystaldepthPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `crd2-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);