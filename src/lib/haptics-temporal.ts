import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "warp_time", slug: "rewind", label: "Rewind", desc: "time flowing backward" },
  { category: "warp_time", slug: "fast-forward", label: "Fast Forward", desc: "accelerated time" },
  { category: "paradox", slug: "loop", label: "Loop", desc: "repeating time cycle" },
  { category: "paradox", slug: "branch", label: "Branch", desc: "timeline splitting" },
  { category: "epoch", slug: "ice-age", label: "Ice Age", desc: "glacial era chill" },
  { category: "epoch", slug: "bronze-age", label: "Bronze Age", desc: "ancient metalwork era" },
  { category: "moment", slug: "frozen-sec", label: "Frozen Second", desc: "time standing still" },
  { category: "moment", slug: "deja-vu", label: "Deja Vu", desc: "repeated experience" },
];

const motifs: M[] = [
  { slug: "tmp-tick", label: "Time Tick", desc: "temporal marker pulse", pattern: [5, 30, 5, 30, 5, 30, 8, 25, 12, 20] },
  { slug: "tmp-dilate", label: "Dilation", desc: "time stretching", pattern: [10, 20, 10, 25, 10, 30, 10, 40, 10, 55, 10, 75] },
  { slug: "tmp-collapse", label: "Collapse", desc: "time folding inward", pattern: [40, 50, 35, 40, 30, 30, 25, 20, 20, 12, 15, 6] },
  { slug: "tmp-rift", label: "Time Rift", desc: "temporal tear opening", pattern: [3, 20, 5, 15, 10, 10, 25, 5, 50, 3, 80, 2] },
  { slug: "tmp-echo-t", label: "Time Echo", desc: "past reverberating", pattern: [20, 30, 18, 35, 15, 40, 12, 50, 8, 65] },
  { slug: "tmp-flux", label: "Flux Wave", desc: "temporal instability", pattern: [8, 12, 15, 8, 8, 12, 20, 6, 8, 12, 25, 4] },
  { slug: "tmp-chrono", label: "Chronoshift", desc: "sudden time jump", pattern: [3, 80, 40, 5, 35, 10, 3, 80, 45, 5] },
  { slug: "tmp-entropy", label: "Entropy", desc: "order decaying", pattern: [25, 15, 22, 18, 18, 22, 14, 28, 10, 35, 6, 45] },
  { slug: "tmp-quantum", label: "Quantum Tick", desc: "planck-scale pulse", pattern: [2, 8, 2, 8, 3, 7, 3, 7, 4, 6, 4, 6, 5, 5] },
  { slug: "tmp-sundial-t", label: "Shadow Move", desc: "gnomon shadow shifting", pattern: [8, 60, 10, 55, 12, 50, 14, 45, 16, 40] },
  { slug: "tmp-hourglass", label: "Hourglass", desc: "sand grain falling", pattern: [3, 15, 3, 15, 3, 15, 3, 15, 3, 15, 3, 15, 3, 15] },
  { slug: "tmp-age", label: "Age Forward", desc: "rapid aging pulse", pattern: [10, 20, 12, 18, 15, 15, 20, 12, 28, 8, 38, 5] },
  { slug: "tmp-reborn", label: "Rebirth", desc: "cycle restart", pattern: [40, 30, 30, 25, 20, 20, 10, 15, 5, 10, 3, 60, 15, 40, 25, 30] },
  { slug: "tmp-stasis", label: "Stasis Field", desc: "frozen in time", pattern: [20, 80, 20, 80, 20, 80, 20, 80] },
];

const grades: G[] = [
  { slug: "nanosec", label: "Nanosecond", vib: 0.42, gap: 2.1 },
  { slug: "millisec", label: "Millisecond", vib: 0.65, gap: 1.55 },
  { slug: "second", label: "Second", vib: 0.85, gap: 1.18 },
  { slug: "minute-g", label: "Minute", vib: 1.0, gap: 1.0 },
  { slug: "hour-g", label: "Hour", vib: 1.35, gap: 0.72 },
  { slug: "eon", label: "Eon", vib: 1.9, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.017 + mi * 0.01;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const temporalPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `tmp-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} scale`,
    }))
  )
);
