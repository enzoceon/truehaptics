import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * LABYRINTH MAZE COLLECTION - 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "labyrinth_maze_cat" as any, slug: "dead_end", label: "Dead End", desc: "path termination" },
  { category: "labyrinth_maze_cat" as any, slug: "turn_left", label: "Turn Left", desc: "direction choice" },
  { category: "labyrinth_maze_cat" as any, slug: "intersection", label: "Intersection", desc: "multiple path junction" },
  { category: "labyrinth_maze_cat" as any, slug: "backtrack", label: "Backtrack", desc: "retracing steps" },
  { category: "labyrinth_maze_cat" as any, slug: "false_wall", label: "False Wall", desc: "hidden passage" },
  { category: "labyrinth_maze_cat" as any, slug: "center_reach", label: "Center Reach", desc: "goal achievement" },
  { category: "labyrinth_maze_cat" as any, slug: "thread_follow", label: "Thread Follow", desc: "lifeline guidance" },
  { category: "labyrinth_maze_cat" as any, slug: "trap_door", label: "Trap Door", desc: "floor collapse" },
  { category: "labyrinth_maze_cat" as any, slug: "mirror_hall", label: "Mirror Hall", desc: "reflection confusion" },
  { category: "labyrinth_maze_cat" as any, slug: "slide_wall", label: "Sliding Wall", desc: "maze reconfiguration" },
  { category: "labyrinth_maze_cat" as any, slug: "exit_light", label: "Exit Light", desc: "escape beacon" },
  { category: "labyrinth_maze_cat" as any, slug: "maze_shift", label: "Maze Shift", desc: "layout transformation" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [35, 37, 44, 27, 32, 30, 33, 36, 35, 4, 55, 6, 45, 41, 33, 29, 53, 3, 42, 6, 53, 50, 50, 23, 10, 21, 37, 8, 21, 30, 22, 14, 5, 19, 35, 45, 25, 39],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [36, 34, 54, 9, 46, 15, 55, 12, 30, 29, 30, 20, 29, 36, 22, 9, 42, 11, 34, 17, 6, 45, 50, 11, 19, 11, 29, 33, 55, 25, 26, 33],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [15, 59, 14, 36, 22, 41, 30, 22, 41, 40, 55, 38, 51, 41, 67, 24, 75, 3, 70, 10, 42, 10, 69, 3, 97, 3, 43, 3, 103, 3, 69, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [13, 5, 41, 19, 22, 29, 12, 26, 21, 16, 21, 12, 44, 24, 24, 24, 50, 30, 26, 24, 23, 27],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [34, 40, 36, 27, 5, 14, 14, 50, 50, 32, 41, 50, 56, 29, 47, 41, 9, 11, 30, 4, 37, 39, 34, 35, 24, 35, 40, 19, 55, 16],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [54, 37, 49, 49, 42, 42, 11, 8, 31, 41, 34, 45, 25, 28, 13, 5, 8, 28, 31, 49, 34, 37, 53, 5, 7, 24],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [9, 39, 14, 42, 20, 32, 29, 36, 19, 47, 42, 26, 37, 30, 63, 44, 59, 8, 51, 19, 53, 16, 40, 3, 69, 22, 100, 16],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.49, gap: 1.81 },
  { slug: "murmur", label: "Murmur", vib: 0.89, gap: 1.48 },
  { slug: "steady", label: "Steady", vib: 1.34, gap: 1.23 },
  { slug: "surge", label: "Surge", vib: 1.59, gap: 0.91 },
  { slug: "fury", label: "Fury", vib: 2.18, gap: 0.53 },
  { slug: "apex", label: "Apex", vib: 2.38, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const labyrinth_mazePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `lab-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);