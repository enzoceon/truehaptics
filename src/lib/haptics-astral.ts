import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ASTRAL COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Cosmic consciousness and astral projection experiences.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "neon", slug: "synthwave", label: "Synthwave", desc: "80s retro-futuristic energy" },
  { category: "tectonic", slug: "fault-line", label: "Fault Line", desc: "continental plate collision" },
  { category: "orchestral", slug: "crescendo", label: "Crescendo", desc: "full orchestra building to climax" },
  { category: "martial", slug: "kung-fu", label: "Kung Fu", desc: "precise martial arts strikes" },
  { category: "neon", slug: "arcade", label: "Arcade", desc: "retro arcade cabinet atmosphere" },
  { category: "tectonic", slug: "sinkhole", label: "Sinkhole", desc: "ground suddenly giving way" },
  { category: "orchestral", slug: "overture", label: "Overture", desc: "grand opening performance" },
  { category: "martial", slug: "duel", label: "Duel", desc: "honorable one-on-one combat" },
  { category: "neon", slug: "laser-grid", label: "Laser Grid", desc: "security laser maze navigation" },
  { category: "tectonic", slug: "tsunami", label: "Tsunami", desc: "massive seismic sea wave" },
  { category: "orchestral", slug: "finale", label: "Finale", desc: "triumphant closing movement" },
  { category: "martial", slug: "zen-strike", label: "Zen Strike", desc: "single perfect focused blow" },
];

const motifs: Motif[] = [
  {
    slug: "astral-ascend",
    label: "Ascend",
    desc: "consciousness rising above physical form",
    pattern: [
      5, 40, 8, 35, 12, 30, 15, 28, 20, 25, 25, 22, 30, 20, 35, 18,
      40, 16, 45, 14, 50, 12, 55, 10, 50, 15, 40, 20,
    ],
  },
  {
    slug: "astral-portal",
    label: "Portal",
    desc: "dimensional gateway opening and stabilizing",
    pattern: [
      3, 10, 5, 8, 8, 6, 12, 5, 18, 5, 25, 5, 35, 5, 45, 5,
      45, 5, 45, 5, 45, 5, 45, 5, 35, 8, 25, 12, 15, 18,
    ],
  },
  {
    slug: "astral-wave",
    label: "Wave",
    desc: "cosmic energy wave washing through dimensions",
    pattern: [
      10, 20, 15, 18, 22, 15, 30, 12, 40, 10, 50, 8, 55, 8, 50, 10,
      40, 12, 30, 15, 22, 18, 15, 20, 10, 25, 8, 30,
    ],
  },
  {
    slug: "astral-meditation",
    label: "Meditation",
    desc: "deep transcendental awareness state",
    pattern: [
      8, 60, 8, 58, 8, 56, 10, 54, 10, 52, 10, 50, 12, 48, 12, 46,
      12, 48, 10, 50, 10, 52, 8, 54, 8, 56, 8, 60,
    ],
  },
  {
    slug: "astral-nebula",
    label: "Nebula",
    desc: "drifting through luminous cosmic gas clouds",
    pattern: [
      5, 50, 8, 40, 5, 55, 10, 35, 8, 45, 12, 30, 10, 40, 15, 28,
      12, 38, 18, 25, 15, 35, 10, 45, 8, 50, 5, 60,
    ],
  },
  {
    slug: "astral-chakra",
    label: "Chakra",
    desc: "seven energy centers activating in sequence",
    pattern: [
      10, 30, 12, 28, 15, 25, 18, 22, 22, 20, 28, 18, 35, 15,
      40, 20, 35, 25, 28, 30, 22, 35, 18, 40, 12, 50,
    ],
  },
  {
    slug: "astral-phoenix",
    label: "Phoenix",
    desc: "death by fire and glorious rebirth from ashes",
    pattern: [
      40, 10, 35, 12, 30, 15, 25, 20, 20, 28, 15, 35, 10, 50, 5, 80,
      3, 120, 5, 60, 10, 40, 18, 30, 28, 22, 40, 15, 55, 10, 75, 5,
    ],
  },
];

const grades: Grade[] = [
  { slug: "ethereal", label: "Ethereal", vib: 0.48, gap: 2.0 },
  { slug: "spectral", label: "Spectral", vib: 0.7, gap: 1.5 },
  { slug: "astral", label: "Astral", vib: 1.0, gap: 1.0 },
  { slug: "cosmic", label: "Cosmic", vib: 1.35, gap: 0.72 },
  { slug: "celestial", label: "Celestial", vib: 1.8, gap: 0.5 },
  { slug: "divine", label: "Divine", vib: 2.4, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.017;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const astralPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ast-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
