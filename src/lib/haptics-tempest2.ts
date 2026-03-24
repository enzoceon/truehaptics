import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "storm_surge", slug: "tidal-wall", label: "Tidal Wall", desc: "massive ocean wall approaching shore" },
  { category: "storm_surge", slug: "storm-tide", label: "Storm Tide", desc: "tide pulled by violent storm winds" },
  { category: "hurricane", slug: "eye-wall", label: "Eye Wall", desc: "dense ring of thunderstorms" },
  { category: "hurricane", slug: "cat5-core", label: "Category 5", desc: "maximum strength hurricane core" },
  { category: "tornado_fury", slug: "funnel", label: "Funnel", desc: "tornado funnel touching down" },
  { category: "tornado_fury", slug: "debris-field", label: "Debris Field", desc: "flying debris in rotating winds" },
  { category: "blizzard_core", slug: "whiteout", label: "Whiteout", desc: "zero visibility snow storm" },
  { category: "blizzard_core", slug: "ice-needle", label: "Ice Needle", desc: "sharp ice crystals driven by wind" },
  { category: "hailstorm", slug: "hail-barrage", label: "Hail Barrage", desc: "golf-ball sized hail bombardment" },
  { category: "hailstorm", slug: "ice-cannon", label: "Ice Cannon", desc: "machine-gun rapid hail strikes" },
];

const motifs: M[] = [
  { slug: "tmp2-gust", label: "Gust", desc: "sudden powerful wind burst", pattern: [3, 8, 15, 6, 35, 4, 55, 8, 30, 12, 15, 20] },
  { slug: "tmp2-squall", label: "Squall", desc: "brief violent windstorm", pattern: [40, 10, 30, 15, 50, 8, 35, 12, 60, 6, 40, 10, 25, 18] },
  { slug: "tmp2-downdraft", label: "Downdraft", desc: "air column slamming earthward", pattern: [80, 5, 60, 8, 40, 12, 25, 18, 15, 25, 8, 35, 5, 50] },
  { slug: "tmp2-updraft", label: "Updraft", desc: "powerful rising air column", pattern: [5, 30, 10, 25, 18, 20, 28, 15, 40, 10, 55, 8, 72, 5] },
  { slug: "tmp2-vortex", label: "Vortex", desc: "rotating column of air", pattern: [12, 20, 15, 18, 20, 15, 25, 12, 30, 10, 35, 8, 30, 10, 25, 12, 20, 15] },
  { slug: "tmp2-wall-cloud", label: "Wall Cloud", desc: "ominous rotating cloud base", pattern: [8, 60, 12, 50, 18, 40, 25, 30, 35, 25, 25, 30, 18, 40] },
  { slug: "tmp2-lightning", label: "Lightning Fork", desc: "branching electrical discharge", pattern: [3, 80, 60, 3, 5, 50, 40, 5, 8, 30, 25, 8] },
  { slug: "tmp2-thunder-roll", label: "Thunder Roll", desc: "long rumbling thunder across sky", pattern: [20, 15, 25, 12, 35, 10, 45, 8, 55, 10, 45, 12, 35, 15, 25, 18] },
  { slug: "tmp2-rain-band", label: "Rain Band", desc: "spiral rain bands of hurricane", pattern: [8, 12, 10, 10, 12, 8, 15, 8, 12, 10, 10, 12, 8, 15, 10, 10] },
  { slug: "tmp2-supercell", label: "Supercell", desc: "massive rotating thunderstorm", pattern: [15, 25, 20, 20, 30, 15, 45, 10, 65, 8, 90, 5, 65, 8, 45, 12, 30, 15, 20, 20] },
];

const grades: G[] = [
  { slug: "breeze", label: "Breeze", vib: 0.55, gap: 1.8 },
  { slug: "gale", label: "Gale", vib: 0.78, gap: 1.35 },
  { slug: "storm", label: "Storm", vib: 1.0, gap: 1.0 },
  { slug: "typhoon", label: "Typhoon", vib: 1.4, gap: 0.7 },
  { slug: "cataclysm", label: "Cataclysm", vib: 2.0, gap: 0.45 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.019 + mi * 0.011;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const tempest2Presets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `tmp2-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
