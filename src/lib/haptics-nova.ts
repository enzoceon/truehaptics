import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * NOVA COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Explosive, celestial patterns of creation and destruction.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "steampunk", slug: "clockwork", label: "Clockwork", desc: "intricate mechanical timepieces" },
  { category: "underwater", slug: "coral", label: "Coral", desc: "living reef ecosystem pulses" },
  { category: "cyberpunk", slug: "neon", label: "Neon", desc: "rain-soaked neon city streets" },
  { category: "desert", slug: "mirage", label: "Mirage", desc: "heat shimmer desert illusions" },
  { category: "steampunk", slug: "airship", label: "Airship", desc: "dirigible engine thrum" },
  { category: "underwater", slug: "whale-song", label: "Whale Song", desc: "deep ocean whale communication" },
  { category: "cyberpunk", slug: "hack", label: "Hack", desc: "digital intrusion sequence" },
  { category: "desert", slug: "oasis", label: "Oasis", desc: "desert spring discovery" },
  { category: "steampunk", slug: "forge", label: "Forge", desc: "blacksmith hammer and anvil" },
  { category: "underwater", slug: "trench", label: "Trench", desc: "hadal zone pressure crush" },
  { category: "cyberpunk", slug: "augment", label: "Augment", desc: "cybernetic enhancement activation" },
  { category: "desert", slug: "scorpion", label: "Scorpion", desc: "desert predator strike sequence" },
];

const motifs: Motif[] = [
  {
    slug: "nova-supernova",
    label: "Supernova",
    desc: "star collapsing inward then exploding outward",
    pattern: [
      5, 20, 8, 18, 12, 15, 18, 12, 25, 10, 35, 8, 48, 5, 65, 3,
      120, 3, 80, 5, 50, 8, 30, 12, 18, 20, 10, 30, 5, 50,
    ],
  },
  {
    slug: "nova-binary",
    label: "Binary",
    desc: "two stars orbiting each other in decaying spiral",
    pattern: [
      20, 40, 25, 35, 20, 40, 30, 30, 20, 40, 35, 25, 20, 40, 40, 20,
      20, 35, 45, 15, 25, 30, 50, 12, 30, 25, 55, 8,
    ],
  },
  {
    slug: "nova-quasar",
    label: "Quasar",
    desc: "impossibly bright energy beam from galactic core",
    pattern: [
      3, 5, 5, 5, 8, 5, 12, 4, 18, 4, 25, 3, 35, 3, 50, 3, 70, 3, 90, 3,
      110, 4, 90, 5, 70, 6, 50, 8, 35, 10, 25, 15,
    ],
  },
  {
    slug: "nova-nebula",
    label: "Nebula",
    desc: "gas cloud slowly forming new stars",
    pattern: [
      5, 80, 3, 60, 8, 70, 5, 50, 10, 60, 8, 40, 15, 50, 10, 35,
      20, 40, 15, 30, 25, 35, 18, 25, 30, 30, 22, 20,
    ],
  },
  {
    slug: "nova-pulsar",
    label: "Pulsar",
    desc: "rapidly rotating neutron star emitting precise beams",
    pattern: [
      15, 30, 15, 30, 15, 30, 15, 30, 15, 28, 15, 28, 15, 26, 15, 26,
      15, 24, 15, 24, 15, 22, 15, 22, 15, 20, 15, 20,
    ],
  },
  {
    slug: "nova-comet",
    label: "Comet",
    desc: "icy body trailing luminous tail across the sky",
    pattern: [
      40, 5, 35, 8, 30, 10, 25, 12, 20, 15, 15, 18, 12, 22, 8, 28,
      5, 35, 3, 45, 2, 55, 2, 70,
    ],
  },
  {
    slug: "nova-singularity",
    label: "Singularity",
    desc: "matter compressed to infinite density",
    pattern: [
      30, 50, 28, 45, 26, 40, 24, 35, 22, 30, 20, 25, 18, 20, 16, 15,
      14, 10, 12, 8, 10, 5, 8, 3, 100, 3, 80, 5, 60, 8,
    ],
  },
];

const grades: Grade[] = [
  { slug: "dim", label: "Dim", vib: 0.55, gap: 1.9 },
  { slug: "glow", label: "Glow", vib: 0.75, gap: 1.4 },
  { slug: "shine", label: "Shine", vib: 1.0, gap: 1.0 },
  { slug: "flare", label: "Flare", vib: 1.3, gap: 0.75 },
  { slug: "blaze", label: "Blaze", vib: 1.7, gap: 0.55 },
  { slug: "inferno", label: "Inferno", vib: 2.2, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.02 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const novaPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `nov-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
