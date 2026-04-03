import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CORALDEEP COLLECTION - 180 unique haptic presets
 * 9 themes x 5 motifs x 4 grades = 180 (20/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "coral_lagoon" as any, slug: "lagoon_hum", label: "Lagoon Hum", desc: "shallow reef vibration" },
  { category: "coral_atoll" as any, slug: "atoll_pulse", label: "Atoll Pulse", desc: "ring reef rhythm" },
  { category: "coral_trench" as any, slug: "trench_flow", label: "Trench Flow", desc: "deep current pull" },
  { category: "coral_polyp" as any, slug: "polyp_bloom", label: "Polyp Bloom", desc: "coral organism growth" },
  { category: "coral_shoal" as any, slug: "shoal_drift", label: "Shoal Drift", desc: "fish school movement" },
  { category: "coral_kelp" as any, slug: "kelp_sway", label: "Kelp Sway", desc: "underwater forest wave" },
  { category: "coral_anemone" as any, slug: "anem_pulse", label: "Anemone Pulse", desc: "tentacle rhythm" },
  { category: "coral_barnacle" as any, slug: "barn_click", label: "Barnacle Click", desc: "shell snap feedback" },
  { category: "coral_urchin" as any, slug: "urchin_spike", label: "Urchin Spike", desc: "spine movement" },
];

const motifs: M[] = [
  { slug: "wave-c", label: "Tidal Wave", desc: "ocean pulse", pattern: [8,30,12,25,18,20,25,15,18,20,12,25,8,30] },
  { slug: "bubble-c", label: "Bubble Rise", desc: "air ascending", pattern: [3,40,5,35,8,30,12,25,18,20] },
  { slug: "current", label: "Current", desc: "water flow", pattern: [10,15,10,15,12,14,14,12,16,10,18,8] },
  { slug: "depth", label: "Depth Pulse", desc: "pressure wave", pattern: [20,40,18,38,15,35,12,32,10,30] },
  { slug: "flutter", label: "Fin Flutter", desc: "fish movement", pattern: [3,8,5,6,3,8,5,6,8,5,10,4,12,3] },
];

const grades: G[] = [
  { slug: "shallow-c", label: "Shallow", vib: 0.5, gap: 1.9 },
  { slug: "mid-c", label: "Mid-depth", vib: 0.85, gap: 1.35 },
  { slug: "deep-c", label: "Deep", vib: 1.25, gap: 0.9 },
  { slug: "abyssal-c", label: "Abyssal", vib: 1.7, gap: 0.55 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const coralDeepPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `crd-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
