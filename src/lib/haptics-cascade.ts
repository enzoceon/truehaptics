import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "waterfall", slug: "niagara", label: "Niagara", desc: "thundering curtain of water" },
  { category: "waterfall", slug: "angel-falls", label: "Angel Falls", desc: "world's tallest free-falling water" },
  { category: "rapids", slug: "white-water", label: "White Water", desc: "churning river rapids" },
  { category: "rapids", slug: "class-five", label: "Class Five", desc: "extreme whitewater rapids" },
  { category: "stream_flow", slug: "brook", label: "Brook", desc: "gentle babbling brook" },
  { category: "stream_flow", slug: "creek-bed", label: "Creek Bed", desc: "water over smooth stones" },
  { category: "delta_water", slug: "estuary", label: "Estuary", desc: "river meeting the sea" },
  { category: "delta_water", slug: "mangrove", label: "Mangrove", desc: "tidal water through root systems" },
  { category: "fjord", slug: "glacier-melt", label: "Glacier Melt", desc: "ancient ice becoming water" },
  { category: "fjord", slug: "deep-channel", label: "Deep Channel", desc: "narrow deep water passage" },
];

const motifs: M[] = [
  { slug: "csc-plunge", label: "Plunge", desc: "water falling from great height", pattern: [5, 15, 8, 12, 15, 10, 25, 8, 40, 5, 65, 3, 90, 5] },
  { slug: "csc-eddy", label: "Eddy", desc: "circular water current", pattern: [10, 15, 13, 13, 16, 11, 19, 10, 16, 11, 13, 13, 10, 15, 13, 13] },
  { slug: "csc-torrent", label: "Torrent", desc: "overwhelming water volume", pattern: [35, 8, 40, 6, 45, 5, 50, 4, 55, 3, 50, 4, 45, 5, 40, 6] },
  { slug: "csc-ripple", label: "Ripple", desc: "concentric waves spreading outward", pattern: [3, 25, 5, 30, 3, 35, 5, 40, 3, 45, 5, 50, 3, 55] },
  { slug: "csc-cascade-fall", label: "Cascade Fall", desc: "water stepping down rock tiers", pattern: [20, 10, 25, 12, 30, 14, 35, 16, 40, 18, 35, 16, 30, 14] },
  { slug: "csc-undertow", label: "Undertow", desc: "powerful subsurface water pull", pattern: [15, 20, 20, 25, 25, 30, 30, 35, 25, 30, 20, 25, 15, 20] },
  { slug: "csc-spillway", label: "Spillway", desc: "controlled water overflow release", pattern: [8, 40, 12, 35, 18, 30, 25, 25, 35, 20, 48, 15, 35, 20] },
  { slug: "csc-mist-cloud", label: "Mist Cloud", desc: "fine water droplets suspended in air", pattern: [3, 20, 2, 22, 3, 18, 2, 24, 3, 20, 2, 22, 3, 18, 2, 24] },
  { slug: "csc-hydraulic", label: "Hydraulic", desc: "powerful water pressure force", pattern: [50, 10, 45, 12, 55, 8, 48, 10, 60, 6, 50, 10, 45, 12] },
  { slug: "csc-spring", label: "Spring Source", desc: "water emerging from underground", pattern: [3, 50, 5, 40, 8, 35, 12, 30, 18, 25, 25, 20, 35, 15, 25, 20] },
];

const grades: G[] = [
  { slug: "trickle", label: "Trickle", vib: 0.52, gap: 1.85 },
  { slug: "flow", label: "Flow", vib: 0.76, gap: 1.38 },
  { slug: "current", label: "Current", vib: 1.0, gap: 1.0 },
  { slug: "flood", label: "Flood", vib: 1.42, gap: 0.68 },
  { slug: "deluge", label: "Deluge", vib: 2.05, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.014;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const cascadePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `csc-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
