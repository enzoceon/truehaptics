import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CELESTIALDAWN COLLECTION - 225 unique haptic presets
 * 9 themes x 5 motifs x 5 grades = 225 (25/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "dawn_aurora" as any, slug: "aurora_rise", label: "Aurora Rise", desc: "polar light birth" },
  { category: "dawn_horizon" as any, slug: "horiz_glow", label: "Horizon Glow", desc: "first light edge" },
  { category: "dawn_starfade" as any, slug: "star_dim", label: "Star Fade", desc: "stars disappearing" },
  { category: "dawn_dew" as any, slug: "dew_sparkle", label: "Dew Sparkle", desc: "morning moisture" },
  { category: "dawn_mist" as any, slug: "mist_lift", label: "Mist Lift", desc: "fog clearing" },
  { category: "dawn_chorus" as any, slug: "bird_song", label: "Bird Song", desc: "morning bird chorus" },
  { category: "dawn_warmth" as any, slug: "warm_ray", label: "Warm Ray", desc: "first sunbeam heat" },
  { category: "dawn_frost_melt" as any, slug: "frost_drip", label: "Frost Drip", desc: "ice becoming water" },
  { category: "dawn_cloud" as any, slug: "cloud_gold", label: "Cloud Gold", desc: "golden cloud edges" },
];

const motifs: M[] = [
  { slug: "rise", label: "Rise", desc: "ascending light", pattern: [3,25,5,22,8,18,12,15,18,12,25,8] },
  { slug: "glow-d", label: "Glow", desc: "growing brightness", pattern: [5,30,8,28,12,25,18,22,25,18] },
  { slug: "shimmer-d", label: "Shimmer", desc: "light dancing", pattern: [3,15,5,12,3,18,5,10,3,20,5,8] },
  { slug: "warmth", label: "Warmth", desc: "heat spreading", pattern: [8,20,10,18,12,16,15,14,18,12] },
  { slug: "awaken", label: "Awaken", desc: "world waking", pattern: [2,40,5,35,10,28,18,22,28,15] },
];

const grades: G[] = [
  { slug: "pre-dawn", label: "Pre-Dawn", vib: 0.42, gap: 2.1 },
  { slug: "first-light", label: "First Light", vib: 0.7, gap: 1.55 },
  { slug: "sunrise-g", label: "Sunrise", vib: 1.05, gap: 1.1 },
  { slug: "morning", label: "Morning", vib: 1.45, gap: 0.75 },
  { slug: "full-day", label: "Full Day", vib: 1.9, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const celestialDawnPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `cld-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
