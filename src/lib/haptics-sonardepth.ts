import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SONAR DEPTH COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "sonar_depth_cat" as any, slug: "ping_send", label: "Ping Send", desc: "outgoing pulse" },
  { category: "sonar_depth_cat" as any, slug: "echo_return", label: "Echo Return", desc: "reflected signal" },
  { category: "sonar_depth_cat" as any, slug: "depth_read", label: "Depth Read", desc: "distance calculation" },
  { category: "sonar_depth_cat" as any, slug: "school_detect", label: "School Detect", desc: "fish group" },
  { category: "sonar_depth_cat" as any, slug: "bottom_map", label: "Bottom Map", desc: "seafloor contour" },
  { category: "sonar_depth_cat" as any, slug: "wreck_locate", label: "Wreck Locate", desc: "structure identification" },
  { category: "sonar_depth_cat" as any, slug: "sub_track", label: "Sub Track", desc: "vessel following" },
  { category: "sonar_depth_cat" as any, slug: "thermocline", label: "Thermocline", desc: "temperature layer" },
  { category: "sonar_depth_cat" as any, slug: "cavitation", label: "Cavitation", desc: "bubble formation" },
  { category: "sonar_depth_cat" as any, slug: "whale_song", label: "Whale Song", desc: "biological signal" },
  { category: "sonar_depth_cat" as any, slug: "multibeam", label: "Multibeam", desc: "wide area sweep" },
  { category: "sonar_depth_cat" as any, slug: "side_scan", label: "Side Scan", desc: "lateral imaging" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39, 59, 39],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [13, 34, 6, 37, 17, 42, 22, 45, 34, 35, 30, 15, 56, 21, 69, 18, 60, 17, 69, 32, 34, 3, 60, 33],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [4, 71, 52, 6, 98, 5, 120, 6, 45, 7, 70, 3, 69, 6, 11, 26, 35, 13, 36, 29, 19, 19, 27, 29, 10, 10, 16, 23],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [4, 55, 11, 27, 21, 37, 24, 37, 38, 24, 25, 45, 49, 11, 39, 10, 22, 18, 81, 32, 62, 20, 64, 5],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [60, 12, 12, 25, 10, 6, 36, 11, 50, 50, 18, 17, 57, 4, 45, 31, 16, 34, 44, 37, 60, 22, 36, 21, 20, 6, 16, 36, 57, 22, 27, 48, 25, 29],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [34, 14, 40, 8, 16, 20, 43, 23, 23, 10, 38, 22, 27, 23, 17, 13, 43, 21, 42, 26, 28, 23, 26, 15, 23, 27],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.6, gap: 1.87 },
  { slug: "murmur", label: "Murmur", vib: 1.03, gap: 1.61 },
  { slug: "steady", label: "Steady", vib: 1.47, gap: 1.25 },
  { slug: "surge", label: "Surge", vib: 1.76, gap: 1.07 },
  { slug: "fury", label: "Fury", vib: 2.37, gap: 0.61 },
  { slug: "apex", label: "Apex", vib: 2.47, gap: 0.58 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const sonar_depthPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `son-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);