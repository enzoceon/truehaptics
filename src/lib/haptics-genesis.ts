import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * GENESIS COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Creation myths x birth of worlds, life, and consciousness.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "ancient", slug: "pyramid", label: "Pyramid", desc: "monumental stone construction" },
  { category: "dream", slug: "lucid", label: "Lucid", desc: "conscious awareness within dream" },
  { category: "forge", slug: "damascus", label: "Damascus", desc: "legendary steel folding technique" },
  { category: "tempest", slug: "hurricane", label: "Hurricane", desc: "category 5 cyclone fury" },
  { category: "ancient", slug: "oracle", label: "Oracle", desc: "prophetic vision revelation" },
  { category: "dream", slug: "nightmare", label: "Nightmare", desc: "sleep paralysis terror" },
  { category: "forge", slug: "anvil", label: "Anvil", desc: "white-hot metal shaping" },
  { category: "tempest", slug: "monsoon", label: "Monsoon", desc: "seasonal deluge arrival" },
  { category: "ancient", slug: "colosseum", label: "Colosseum", desc: "gladiatorial combat arena" },
  { category: "dream", slug: "dxjx-vu", label: "Dxjx Vu", desc: "uncanny moment of recognition" },
  { category: "forge", slug: "crucible", label: "Crucible", desc: "extreme heat transformation" },
  { category: "tempest", slug: "blizzard", label: "Blizzard", desc: "whiteout winter storm" },
];

const motifs: Motif[] = [
  {
    slug: "genesis-birth",
    label: "Birth",
    desc: "emergence of something entirely new from nothing",
    pattern: [
      2, 200, 3, 150, 5, 100, 8, 80, 12, 60, 18, 45, 25, 35, 35, 25,
      48, 18, 65, 12, 85, 8, 60, 15, 40, 25, 25, 40,
    ],
  },
  {
    slug: "genesis-evolution",
    label: "Evolution",
    desc: "gradual transformation through countless iterations",
    pattern: [
      5, 40, 5, 38, 6, 36, 7, 34, 8, 32, 10, 30, 12, 28, 14, 26,
      17, 24, 20, 22, 24, 20, 28, 18, 33, 16, 38, 14, 44, 12,
    ],
  },
  {
    slug: "genesis-catalyst",
    label: "Catalyst",
    desc: "single moment that triggers irreversible chain reaction",
    pattern: [
      3, 100, 3, 80, 3, 60, 80, 3, 60, 5, 45, 8, 35, 5, 50, 3,
      40, 5, 55, 3, 45, 5, 60, 3, 50, 5, 65, 5, 50, 8, 35, 12,
    ],
  },
  {
    slug: "genesis-convergence",
    label: "Convergence",
    desc: "separate forces merging into unified whole",
    pattern: [
      10, 60, 15, 50, 10, 55, 20, 40, 12, 48, 25, 35, 15, 42, 30, 28,
      18, 36, 35, 22, 22, 30, 40, 18, 28, 25, 45, 12,
    ],
  },
  {
    slug: "genesis-resonance",
    label: "Resonance",
    desc: "harmonic frequency building to structural transformation",
    pattern: [
      10, 30, 10, 30, 12, 28, 12, 28, 15, 25, 15, 25, 18, 22, 18, 22,
      22, 18, 22, 18, 28, 15, 28, 15, 35, 12, 35, 12,
    ],
  },
  {
    slug: "genesis-chrysalis",
    label: "Chrysalis",
    desc: "complete metamorphosis within protective cocoon",
    pattern: [
      20, 40, 18, 38, 16, 35, 14, 30, 12, 28, 10, 25, 8, 22,
      3, 120,
      15, 20, 20, 18, 28, 15, 38, 12, 50, 10, 65, 8, 45, 15,
    ],
  },
  {
    slug: "genesis-big-bang",
    label: "Big Bang",
    desc: "universe-creating explosion from infinite density",
    pattern: [
      2, 80, 2, 60, 3, 40, 3, 30,
      120, 2, 100, 3, 80, 3, 110, 2, 90, 3, 120, 2,
      70, 5, 50, 8, 35, 12, 22, 18, 15, 25, 10, 35, 5, 50, 3, 80,
    ],
  },
];

const grades: Grade[] = [
  { slug: "seed", label: "Seed", vib: 0.5, gap: 1.95 },
  { slug: "sprout", label: "Sprout", vib: 0.72, gap: 1.45 },
  { slug: "bloom", label: "Bloom", vib: 1.0, gap: 1.0 },
  { slug: "flourish", label: "Flourish", vib: 1.35, gap: 0.72 },
  { slug: "apex", label: "Apex", vib: 1.8, gap: 0.5 },
  { slug: "transcend", label: "Transcend", vib: 2.35, gap: 0.36 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.018;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const genesisPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `gen-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
