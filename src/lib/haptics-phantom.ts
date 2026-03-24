import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PHANTOM COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Ethereal, otherworldly patterns inspired by the unseen.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "aurora", slug: "borealis", label: "Borealis", desc: "northern lights dancing across the sky" },
  { category: "crystal", slug: "geode", label: "Geode", desc: "crystalline formations deep underground" },
  { category: "ocean_deep", slug: "abyss", label: "Abyss", desc: "crushing pressure of the deep ocean" },
  { category: "volcanic", slug: "magma", label: "Magma", desc: "molten rock flowing beneath the earth" },
  { category: "quantum", slug: "entangle", label: "Entangle", desc: "quantum particle entanglement" },
  { category: "tribal", slug: "shaman", label: "Shaman", desc: "ancient shamanic ritual drumming" },
  { category: "arctic", slug: "glacier", label: "Glacier", desc: "ice continent shifting and cracking" },
  { category: "jungle", slug: "canopy", label: "Canopy", desc: "dense jungle canopy atmosphere" },
  { category: "aurora", slug: "solstice", label: "Solstice", desc: "midsummer celestial event" },
  { category: "crystal", slug: "prism", label: "Prism", desc: "light refracting through crystal" },
  { category: "ocean_deep", slug: "leviathan", label: "Leviathan", desc: "ancient sea creature stirring" },
  { category: "volcanic", slug: "caldera", label: "Caldera", desc: "supervolcano chamber collapse" },
];

const motifs: Motif[] = [
  {
    slug: "phantom-drift",
    label: "Drift",
    desc: "weightless floating through void space",
    pattern: [3, 60, 5, 50, 8, 40, 12, 35, 8, 45, 5, 55, 3, 70, 5, 50, 8, 40, 5, 60, 3, 80],
  },
  {
    slug: "phantom-pulse",
    label: "Pulse",
    desc: "deep rhythmic pulsation from unknown source",
    pattern: [30, 80, 15, 120, 30, 80, 15, 120, 45, 60, 20, 100, 50, 50, 25, 90, 55, 40, 30, 80],
  },
  {
    slug: "phantom-fractal",
    label: "Fractal",
    desc: "self-similar pattern repeating at decreasing scales",
    pattern: [60, 30, 40, 20, 25, 15, 15, 10, 10, 8, 6, 5, 4, 4, 3, 3, 60, 30, 40, 20, 25, 15, 15, 10],
  },
  {
    slug: "phantom-echo",
    label: "Echo",
    desc: "sound bouncing through infinite caverns",
    pattern: [50, 40, 35, 55, 25, 70, 18, 85, 12, 100, 8, 120, 5, 140, 3, 160, 2, 200],
  },
  {
    slug: "phantom-weave",
    label: "Weave",
    desc: "threads of energy intertwining and separating",
    pattern: [8, 15, 12, 12, 18, 10, 12, 12, 8, 15, 20, 10, 15, 12, 10, 15, 25, 8, 18, 10, 12, 15, 8, 20],
  },
  {
    slug: "phantom-bloom",
    label: "Bloom",
    desc: "energy blossoming outward from a single point",
    pattern: [3, 80, 5, 60, 8, 45, 12, 35, 18, 25, 25, 18, 35, 12, 48, 8, 60, 5, 45, 10, 30, 15, 18, 25, 10, 40],
  },
  {
    slug: "phantom-shatter",
    label: "Shatter",
    desc: "reality fracturing into a thousand pieces",
    pattern: [80, 5, 40, 8, 20, 5, 10, 3, 5, 5, 3, 8, 5, 5, 3, 3, 8, 5, 5, 3, 3, 8, 80, 5, 50, 10, 25, 8, 12, 5],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.5, gap: 2.0 },
  { slug: "murmur", label: "Murmur", vib: 0.7, gap: 1.5 },
  { slug: "voice", label: "Voice", vib: 1.0, gap: 1.0 },
  { slug: "shout", label: "Shout", vib: 1.35, gap: 0.75 },
  { slug: "roar", label: "Roar", vib: 1.8, gap: 0.55 },
  { slug: "thunder", label: "Thunder", vib: 2.4, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.015;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const phantomPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `pht-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
