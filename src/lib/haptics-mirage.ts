import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "illusion", slug: "mirage-lake", label: "Mirage Lake", desc: "shimmering false water on hot road" },
  { category: "illusion", slug: "double-vision", label: "Double Vision", desc: "reality splitting into two images" },
  { category: "shimmer_vis", slug: "heat-ripple", label: "Heat Ripple", desc: "air distortion over hot surface" },
  { category: "shimmer_vis", slug: "aurora-shimmer", label: "Aurora Shimmer", desc: "iridescent light curtain" },
  { category: "haze_atmo", slug: "morning-fog", label: "Morning Fog", desc: "dense dawn mist rolling in" },
  { category: "haze_atmo", slug: "smog-layer", label: "Smog Layer", desc: "thick atmospheric haze band" },
  { category: "phantom_heat", slug: "sun-dog", label: "Sun Dog", desc: "bright spots flanking the sun" },
  { category: "phantom_heat", slug: "corona-refr", label: "Corona Refraction", desc: "light bending around obstacle" },
  { category: "fata_morgana", slug: "floating-city", label: "Floating City", desc: "city hovering above horizon line" },
  { category: "fata_morgana", slug: "ghost-ship", label: "Ghost Ship", desc: "phantom vessel above the waves" },
];

const motifs: M[] = [
  { slug: "mrg-flicker", label: "Flicker", desc: "reality flickering in and out", pattern: [5, 30, 3, 35, 5, 30, 3, 40, 5, 30, 3, 35, 5, 30] },
  { slug: "mrg-dissolve", label: "Dissolve", desc: "image slowly dissolving away", pattern: [30, 10, 25, 15, 20, 20, 15, 25, 10, 30, 8, 35, 5, 40, 3, 50] },
  { slug: "mrg-refract", label: "Refract", desc: "light bending through medium", pattern: [8, 20, 12, 18, 18, 14, 12, 18, 8, 22, 12, 18, 18, 14] },
  { slug: "mrg-warp", label: "Warp", desc: "space-time distortion effect", pattern: [10, 15, 15, 12, 22, 10, 32, 8, 45, 6, 32, 8, 22, 10, 15, 12] },
  { slug: "mrg-phantom-touch", label: "Phantom Touch", desc: "feeling something that isn't there", pattern: [3, 60, 2, 70, 3, 60, 5, 50, 3, 60, 2, 80] },
  { slug: "mrg-doppel", label: "Doppelgänger", desc: "encountering your double", pattern: [15, 20, 15, 20, 8, 40, 15, 20, 15, 20, 8, 40, 15, 20] },
  { slug: "mrg-vanish", label: "Vanish Point", desc: "object disappearing at distance", pattern: [40, 10, 32, 14, 25, 18, 18, 22, 12, 28, 8, 34, 5, 42, 3, 50] },
  { slug: "mrg-aberration", label: "Aberration", desc: "chromatic color fringing", pattern: [6, 12, 8, 10, 12, 8, 6, 12, 8, 10, 12, 8, 6, 12, 8, 10] },
  { slug: "mrg-echo-sight", label: "Echo Sight", desc: "seeing delayed afterimage", pattern: [20, 30, 15, 35, 12, 40, 8, 50, 5, 60, 3, 80, 2, 100] },
  { slug: "mrg-parallax", label: "Parallax", desc: "depth shifting with perspective change", pattern: [10, 22, 14, 18, 10, 22, 18, 16, 10, 22, 22, 14, 10, 22, 14, 18] },
];

const grades: G[] = [
  { slug: "faint", label: "Faint", vib: 0.48, gap: 1.95 },
  { slug: "hazy", label: "Hazy", vib: 0.72, gap: 1.42 },
  { slug: "clear", label: "Clear", vib: 1.0, gap: 1.0 },
  { slug: "vivid", label: "Vivid", vib: 1.45, gap: 0.65 },
  { slug: "blinding", label: "Blinding", vib: 2.1, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const miragePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mrg-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
