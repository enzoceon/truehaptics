import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ECLIPSE COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Shadow and light interplay x dramatic contrast patterns.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "samurai", slug: "katana", label: "Katana", desc: "swift blade draw and strike" },
  { category: "alchemy", slug: "transmute", label: "Transmute", desc: "matter transformation ritual" },
  { category: "noir", slug: "detective", label: "Detective", desc: "rain-soaked midnight investigation" },
  { category: "carnival", slug: "carousel", label: "Carousel", desc: "spinning carnival ride" },
  { category: "samurai", slug: "bushido", label: "Bushido", desc: "warrior code meditation" },
  { category: "alchemy", slug: "elixir", label: "Elixir", desc: "potion brewing and bubbling" },
  { category: "noir", slug: "chase", label: "Chase", desc: "dark alley pursuit sequence" },
  { category: "carnival", slug: "fireworks", label: "Fireworks", desc: "night sky celebration burst" },
  { category: "samurai", slug: "dojo", label: "Dojo", desc: "training hall discipline" },
  { category: "alchemy", slug: "crucible", label: "Crucible", desc: "intense heat metal fusion" },
  { category: "noir", slug: "gunshot", label: "Gunshot", desc: "sudden violent report" },
  { category: "carnival", slug: "roller", label: "Roller Coaster", desc: "extreme ride acceleration" },
];

const motifs: Motif[] = [
  {
    slug: "eclipse-shadow",
    label: "Shadow",
    desc: "darkness slowly consuming light then releasing",
    pattern: [
      30, 15, 25, 20, 20, 25, 15, 30, 10, 40, 8, 50, 5, 65, 3, 80,
      3, 80, 5, 65, 8, 50, 10, 40, 15, 30, 20, 25, 25, 20, 30, 15,
    ],
  },
  {
    slug: "eclipse-corona",
    label: "Corona",
    desc: "brilliant ring of fire around darkness",
    pattern: [
      3, 40, 5, 35, 8, 30, 12, 25, 18, 20, 25, 15, 35, 12, 50, 10,
      35, 12, 25, 15, 18, 20, 12, 25, 8, 30, 5, 35, 3, 40,
    ],
  },
  {
    slug: "eclipse-penumbra",
    label: "Penumbra",
    desc: "partial shadow creating eerie half-light",
    pattern: [
      15, 30, 10, 25, 15, 30, 12, 28, 18, 25, 14, 22, 20, 20, 16, 18,
      22, 16, 18, 14, 24, 12, 20, 10, 26, 8, 22, 12,
    ],
  },
  {
    slug: "eclipse-totality",
    label: "Totality",
    desc: "complete darkness in the middle of day",
    pattern: [
      40, 20, 35, 25, 30, 30, 25, 40, 20, 50, 15, 65, 10, 80, 5, 100,
      3, 150, 5, 100, 10, 80, 15, 65, 20, 50, 25, 40,
    ],
  },
  {
    slug: "eclipse-diamond",
    label: "Diamond Ring",
    desc: "brilliant flash as sun reappears at eclipse edge",
    pattern: [
      3, 80, 3, 60, 5, 40, 3, 30, 5, 20,
      100, 3, 80, 5, 60, 8,
      5, 20, 3, 30, 5, 40, 3, 60, 3, 80,
    ],
  },
  {
    slug: "eclipse-twilight",
    label: "Twilight",
    desc: "magical hour between day and night",
    pattern: [
      20, 40, 18, 38, 16, 36, 14, 34, 12, 36, 10, 38, 8, 40, 10, 42,
      12, 44, 14, 46, 16, 44, 18, 42, 20, 40,
    ],
  },
  {
    slug: "eclipse-flare",
    label: "Solar Flare",
    desc: "violent eruption from the sun surface",
    pattern: [
      5, 10, 8, 8, 12, 6, 18, 5, 28, 4, 40, 3, 55, 3, 75, 3, 100, 3,
      130, 5, 100, 8, 70, 10, 45, 15, 25, 20, 12, 30, 5, 50,
    ],
  },
];

const grades: Grade[] = [
  { slug: "dusk", label: "Dusk", vib: 0.52, gap: 1.9 },
  { slug: "twilight", label: "Twilight", vib: 0.74, gap: 1.4 },
  { slug: "midnight", label: "Midnight", vib: 1.0, gap: 1.0 },
  { slug: "umbra", label: "Umbra", vib: 1.32, gap: 0.74 },
  { slug: "void", label: "Void", vib: 1.78, gap: 0.54 },
  { slug: "abyss", label: "Abyss", vib: 2.3, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.017 + mi * 0.016;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const eclipsePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `ecl-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
