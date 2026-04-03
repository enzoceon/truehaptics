import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * THUNDERPEAK COLLECTION - 192 unique haptic presets
 * 8 themes x 6 motifs x 4 grades = 192 (24/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "thunder_summit" as any, slug: "summit_bolt", label: "Summit Bolt", desc: "lightning at peak" },
  { category: "thunder_ridge" as any, slug: "ridge_flash", label: "Ridge Flash", desc: "ridgeline electric arc" },
  { category: "thunder_gorge" as any, slug: "gorge_boom", label: "Gorge Boom", desc: "canyon thunder echo" },
  { category: "thunder_spire" as any, slug: "spire_crack", label: "Spire Crack", desc: "rock spire splitting" },
  { category: "thunder_cliff" as any, slug: "cliff_roar", label: "Cliff Roar", desc: "cliffside thunder roll" },
  { category: "thunder_basin" as any, slug: "basin_rumble", label: "Basin Rumble", desc: "deep basin resonance" },
  { category: "thunder_crag" as any, slug: "crag_strike", label: "Crag Strike", desc: "jagged peak impact" },
  { category: "thunder_mesa" as any, slug: "mesa_echo", label: "Mesa Echo", desc: "flat-top reverberation" },
];

const motifs: M[] = [
  { slug: "bolt", label: "Bolt", desc: "lightning strike", pattern: [3,45,50,8,30,12,18,20] },
  { slug: "roll", label: "Roll", desc: "distant rumble", pattern: [10,30,15,25,20,20,25,15,30,10] },
  { slug: "crack", label: "Crack", desc: "splitting air", pattern: [60,5,40,8,25,12,15,18] },
  { slug: "flash", label: "Flash", desc: "instant bright", pattern: [5,80,3,60,5,40,3,20] },
  { slug: "cascade-t", label: "Cascade", desc: "rolling thunder", pattern: [8,20,12,18,18,15,25,12,35,8,45,5] },
  { slug: "rumble-t", label: "Rumble", desc: "deep thunder", pattern: [20,8,25,6,30,5,35,4,40,3,45,2] },
];

const grades: G[] = [
  { slug: "spark", label: "Spark", vib: 0.5, gap: 1.85 },
  { slug: "arc", label: "Arc", vib: 0.82, gap: 1.38 },
  { slug: "surge-t", label: "Surge", vib: 1.2, gap: 0.95 },
  { slug: "storm-t", label: "Storm", vib: 1.65, gap: 0.65 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const thunderPeakPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `thp-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
