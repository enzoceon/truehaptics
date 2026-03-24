import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SYNTHWAVE DRIVE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "synthwave_drive_cat" as any, slug: "retro_bass", label: "Retro Bass", desc: "deep analog synth" },
  { category: "synthwave_drive_cat" as any, slug: "arp_sequence", label: "Arp Sequence", desc: "arpeggiated pattern" },
  { category: "synthwave_drive_cat" as any, slug: "drum_machine", label: "Drum Machine", desc: "electronic beat" },
  { category: "synthwave_drive_cat" as any, slug: "synth_pad", label: "Synth Pad", desc: "ambient wash" },
  { category: "synthwave_drive_cat" as any, slug: "vocoder", label: "Vocoder", desc: "robot voice filter" },
  { category: "synthwave_drive_cat" as any, slug: "laser_harp", label: "Laser Harp", desc: "beam instrument" },
  { category: "synthwave_drive_cat" as any, slug: "tape_rewind", label: "Tape Rewind", desc: "cassette reverse" },
  { category: "synthwave_drive_cat" as any, slug: "vinyl_crackle", label: "Vinyl Crackle", desc: "warm analog noise" },
  { category: "synthwave_drive_cat" as any, slug: "neon_sunset", label: "Neon Sunset", desc: "gradient pulse" },
  { category: "synthwave_drive_cat" as any, slug: "chrome_ride", label: "Chrome Ride", desc: "highway cruise" },
  { category: "synthwave_drive_cat" as any, slug: "grid_line", label: "Grid Line", desc: "perspective rush" },
  { category: "synthwave_drive_cat" as any, slug: "outrun", label: "Outrun", desc: "high speed escape" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22, 31, 17, 28, 26, 46, 34, 57, 39],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [7, 117, 70, 5, 46, 4, 118, 7, 67, 7, 28, 10, 13, 14, 32, 16, 34, 25, 35, 11, 28, 26, 36, 17],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [14, 28, 24, 27, 38, 30, 49, 16, 16, 9, 33, 19, 23, 19, 17, 14, 44, 21, 31, 23, 30, 6, 14, 30, 43, 12, 31, 19],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [25, 7, 14, 5, 41, 28, 50, 7, 28, 23, 14, 11, 14, 13, 14, 17, 43, 21],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [3, 64, 57, 7, 54, 7, 101, 8, 91, 6, 55, 5, 73, 5, 23, 13, 11, 27, 27, 20, 13, 30],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [19, 48, 51, 12, 49, 19, 11, 9, 6, 18, 36, 13, 36, 19, 26, 39, 18, 30, 29, 3, 43, 6, 23, 25, 5, 13, 8, 30, 32, 31, 39, 29],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.49, gap: 1.82 },
  { slug: "murmur", label: "Murmur", vib: 0.89, gap: 1.55 },
  { slug: "steady", label: "Steady", vib: 1.24, gap: 1.18 },
  { slug: "surge", label: "Surge", vib: 1.8, gap: 1.03 },
  { slug: "fury", label: "Fury", vib: 1.96, gap: 0.79 },
  { slug: "apex", label: "Apex", vib: 2.44, gap: 0.43 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const synthwave_drivePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `syn-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);