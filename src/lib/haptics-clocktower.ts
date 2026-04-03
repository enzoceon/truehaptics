import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "horology", slug: "escapement", label: "Escapement", desc: "precision gear release" },
  { category: "horology", slug: "mainspring", label: "Mainspring", desc: "coiled energy source" },
  { category: "sundial", slug: "gnomon", label: "Gnomon", desc: "shadow-casting pointer" },
  { category: "sundial", slug: "hour-line", label: "Hour Line", desc: "solar time marking" },
  { category: "carillon", slug: "bell-chime", label: "Bell Chime", desc: "tuned bell sequence" },
  { category: "carillon", slug: "hammer-strike", label: "Hammer Strike", desc: "bell hammer impact" },
  { category: "chronograph", slug: "stopwatch", label: "Stopwatch", desc: "precision timing click" },
  { category: "chronograph", slug: "split-time", label: "Split Time", desc: "lap time marker" },
];

const motifs: M[] = [
  { slug: "clk-tick", label: "Tick Tock", desc: "steady clock ticking", pattern: [8, 45, 8, 45, 8, 45, 8, 45, 8, 45] },
  { slug: "clk-chime", label: "Hour Chime", desc: "hourly bell tone", pattern: [35, 120, 30, 130, 25, 140, 35, 120] },
  { slug: "clk-wind", label: "Wind Up", desc: "winding mechanism", pattern: [5, 12, 6, 11, 7, 10, 8, 9, 9, 8, 10, 7] },
  { slug: "clk-gear", label: "Gear Mesh", desc: "interlocking gears", pattern: [4, 8, 6, 6, 4, 8, 6, 6, 4, 8, 6, 6] },
  { slug: "clk-cuckoo", label: "Cuckoo Call", desc: "cuckoo clock bird", pattern: [20, 80, 25, 80, 20, 300, 20, 80, 25, 80] },
  { slug: "clk-pendulum", label: "Pendulum Arc", desc: "weighted pendulum swing", pattern: [15, 90, 12, 95, 15, 90, 12, 95] },
  { slug: "clk-alarm", label: "Alarm Ring", desc: "alarm bell ringing", pattern: [12, 18, 12, 18, 12, 18, 12, 18, 12, 18, 12, 18] },
  { slug: "clk-quarter", label: "Quarter Strike", desc: "quarter hour mark", pattern: [25, 60, 20, 65, 25, 60] },
  { slug: "clk-spring", label: "Spring Release", desc: "coil spring unwinding", pattern: [30, 15, 25, 18, 20, 22, 15, 28, 10, 35] },
  { slug: "clk-crown", label: "Crown Turn", desc: "watch crown rotation", pattern: [3, 10, 3, 10, 3, 10, 3, 10, 3, 10, 3, 10, 3, 10] },
  { slug: "clk-balance", label: "Balance Wheel", desc: "oscillating balance wheel", pattern: [6, 14, 8, 12, 6, 14, 8, 12, 6, 14] },
];

const grades: G[] = [
  { slug: "quartz", label: "Quartz", vib: 0.5, gap: 1.9 },
  { slug: "manual", label: "Manual", vib: 0.75, gap: 1.4 },
  { slug: "automatic", label: "Automatic", vib: 1.0, gap: 1.0 },
  { slug: "tourbillon", label: "Tourbillon", vib: 1.35, gap: 0.72 },
  { slug: "atomic", label: "Atomic", vib: 1.85, gap: 0.42 },
  { slug: "perpetual", label: "Perpetual", vib: 2.3, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.011;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const clocktowerPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `clk-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} precision`,
    }))
  )
);
