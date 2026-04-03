import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * GLACIALRIFT COLLECTION - 192 unique haptic presets
 * 8 themes x 6 motifs x 4 grades = 192 (24/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "glacial_crevasse_rift" as any, slug: "crev_deep", label: "Crevasse Deep", desc: "ice gap depth" },
  { category: "glacial_serac" as any, slug: "serac_tower", label: "Serac Tower", desc: "ice pillar block" },
  { category: "glacial_moraine" as any, slug: "mor_pile", label: "Moraine Pile", desc: "debris deposit" },
  { category: "glacial_erratic" as any, slug: "err_stone", label: "Erratic Stone", desc: "displaced boulder" },
  { category: "glacial_cirque" as any, slug: "cirque_bowl", label: "Cirque Bowl", desc: "mountain amphitheater" },
  { category: "glacial_drumlin" as any, slug: "drum_hill", label: "Drumlin Hill", desc: "elongated mound" },
  { category: "glacial_esker" as any, slug: "esker_ridge", label: "Esker Ridge", desc: "winding gravel ridge" },
  { category: "glacial_kettle" as any, slug: "kettle_lake", label: "Kettle Lake", desc: "ice-formed depression" },
];

const motifs: M[] = [
  { slug: "calve", label: "Calve", desc: "ice breaking off", pattern: [5,30,40,8,25,12,15,18,8,25] },
  { slug: "grind-g", label: "Grind", desc: "ice on rock", pattern: [10,8,12,6,15,5,18,4,22,3,25,2,28,2] },
  { slug: "crack-g", label: "Crack", desc: "ice splitting", pattern: [3,50,45,5,30,10,18,15] },
  { slug: "slide-g", label: "Slide", desc: "ice sheet moving", pattern: [8,15,10,13,12,11,15,10,18,8,20,6] },
  { slug: "melt", label: "Melt", desc: "thawing ice", pattern: [3,20,3,22,3,25,3,28,3,30,3,35] },
  { slug: "freeze", label: "Freeze", desc: "water to ice", pattern: [15,12,12,14,10,16,8,18,6,20,5,22] },
];

const grades: G[] = [
  { slug: "frost-g", label: "Frost", vib: 0.5, gap: 1.88 },
  { slug: "ice-g", label: "Ice", vib: 0.82, gap: 1.38 },
  { slug: "glacier-g", label: "Glacier", vib: 1.2, gap: 0.92 },
  { slug: "iceage", label: "Ice Age", vib: 1.7, gap: 0.5 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const glacialRiftPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `glr-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
