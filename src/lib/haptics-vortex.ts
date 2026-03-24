import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * VORTEX COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Spiraling, dynamic patterns of energy and motion.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "gravity", slug: "black-hole", label: "Black Hole", desc: "event horizon gravity well" },
  { category: "elemental", slug: "lightning", label: "Lightning", desc: "atmospheric electrical discharge" },
  { category: "clockwork", slug: "pendulum", label: "Pendulum", desc: "hypnotic swinging weight" },
  { category: "primal", slug: "stampede", label: "Stampede", desc: "thundering herd across plains" },
  { category: "gravity", slug: "orbit", label: "Orbit", desc: "satellite orbital mechanics" },
  { category: "elemental", slug: "tornado", label: "Tornado", desc: "funnel cloud destruction" },
  { category: "clockwork", slug: "escapement", label: "Escapement", desc: "precision tick-tock mechanism" },
  { category: "primal", slug: "predator", label: "Predator", desc: "apex predator hunting sequence" },
  { category: "gravity", slug: "tidal", label: "Tidal", desc: "gravitational pull of the moon" },
  { category: "elemental", slug: "geyser", label: "Geyser", desc: "pressurized water eruption" },
  { category: "clockwork", slug: "automaton", label: "Automaton", desc: "mechanical figure coming to life" },
  { category: "primal", slug: "roar", label: "Roar", desc: "territorial beast challenge" },
];

const motifs: Motif[] = [
  {
    slug: "vortex-spiral",
    label: "Spiral",
    desc: "matter spiraling inward with increasing velocity",
    pattern: [
      5, 50, 8, 45, 10, 40, 13, 35, 16, 30, 20, 25, 25, 20, 30, 16,
      38, 12, 48, 8, 60, 5, 75, 3, 90, 2,
    ],
  },
  {
    slug: "vortex-cascade",
    label: "Cascade",
    desc: "waterfall of energy tumbling through layers",
    pattern: [
      40, 10, 35, 15, 30, 10, 25, 20, 35, 8, 30, 15, 25, 10, 20, 20,
      30, 8, 25, 12, 20, 10, 15, 18, 25, 8, 20, 12,
    ],
  },
  {
    slug: "vortex-tremor",
    label: "Tremor",
    desc: "deep underground vibration building to surface quake",
    pattern: [
      3, 30, 3, 28, 4, 25, 5, 22, 6, 20, 8, 18, 10, 15, 13, 12,
      18, 10, 25, 8, 35, 5, 50, 3, 70, 3, 90, 3, 110, 5,
    ],
  },
  {
    slug: "vortex-ricochet",
    label: "Ricochet",
    desc: "energy bouncing off surfaces at increasing speed",
    pattern: [
      45, 60, 35, 45, 28, 35, 22, 28, 18, 22, 15, 18, 12, 14, 10, 11,
      8, 8, 6, 6, 5, 5, 4, 4, 3, 3,
    ],
  },
  {
    slug: "vortex-surge",
    label: "Surge",
    desc: "massive power surge through electrical grid",
    pattern: [
      5, 100, 80, 5, 3, 80, 60, 8, 5, 60, 90, 3, 2, 50, 70, 5,
      3, 40, 100, 3, 2, 30, 80, 5, 5, 20, 110, 3,
    ],
  },
  {
    slug: "vortex-orbit",
    label: "Orbit",
    desc: "objects caught in gravitational orbit patterns",
    pattern: [
      20, 60, 15, 40, 20, 60, 18, 35, 22, 55, 20, 30, 25, 50, 22, 28,
      28, 45, 25, 25, 30, 40, 28, 22,
    ],
  },
  {
    slug: "vortex-collapse",
    label: "Collapse",
    desc: "structure failing and crumbling inward",
    pattern: [
      50, 30, 45, 25, 55, 20, 48, 18, 60, 15, 52, 12, 65, 10, 58, 8,
      75, 5, 65, 5, 80, 3, 70, 3, 90, 3, 100, 5, 60, 10, 30, 20, 15, 35,
    ],
  },
];

const grades: Grade[] = [
  { slug: "drift", label: "Drift", vib: 0.5, gap: 1.85 },
  { slug: "flow", label: "Flow", vib: 0.72, gap: 1.4 },
  { slug: "rush", label: "Rush", vib: 1.0, gap: 1.0 },
  { slug: "torrent", label: "Torrent", vib: 1.35, gap: 0.72 },
  { slug: "maelstrom", label: "Maelstrom", vib: 1.8, gap: 0.52 },
  { slug: "oblivion", label: "Oblivion", vib: 2.35, gap: 0.36 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.019 + mi * 0.014;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const vortexPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `vtx-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
