import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * TYPHOON EYE COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "typhoon_eye_cat" as any, slug: "eye_wall", label: "Eye Wall", desc: "maximum wind barrier" },
  { category: "typhoon_eye_cat" as any, slug: "rain_band", label: "Rain Band", desc: "spiral arm precipitation" },
  { category: "typhoon_eye_cat" as any, slug: "surge_wave", label: "Surge Wave", desc: "coastal flooding push" },
  { category: "typhoon_eye_cat" as any, slug: "debris_fly", label: "Debris Flight", desc: "airborne object" },
  { category: "typhoon_eye_cat" as any, slug: "pressure_drop", label: "Pressure Drop", desc: "barometric plunge" },
  { category: "typhoon_eye_cat" as any, slug: "wind_shear", label: "Wind Shear", desc: "directional change" },
  { category: "typhoon_eye_cat" as any, slug: "spiral_arm", label: "Spiral Arm", desc: "rotating band" },
  { category: "typhoon_eye_cat" as any, slug: "feeder_band", label: "Feeder Band", desc: "moisture supply" },
  { category: "typhoon_eye_cat" as any, slug: "eye_calm", label: "Eye Calm", desc: "deceptive peace" },
  { category: "typhoon_eye_cat" as any, slug: "re_entry", label: "Re-entry", desc: "second wall hit" },
  { category: "typhoon_eye_cat" as any, slug: "dissipation", label: "Dissipation", desc: "weakening fade" },
  { category: "typhoon_eye_cat" as any, slug: "landfall", label: "Landfall", desc: "coast impact" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [5, 94, 106, 8, 42, 4, 97, 3, 115, 4, 29, 10, 35, 15, 39, 14, 34, 17, 39, 26],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [28, 6, 23, 32, 36, 28, 34, 5, 57, 48, 20, 37, 11, 50, 21, 38, 11, 6, 6, 18, 6, 9, 35, 19, 23, 19, 55, 46, 18, 6, 13, 4],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [9, 30, 15, 30, 19, 33, 24, 40, 20, 18, 48, 27, 28, 24, 28, 20, 45, 14, 53, 3, 83, 3, 92, 15, 67, 33, 74, 3],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [7, 33, 15, 55, 24, 45, 20, 48, 24, 37, 42, 28, 21, 25, 26, 33, 63, 6, 59, 3, 32, 13, 42, 3, 63, 3, 84, 3, 45, 17],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [55, 10, 58, 27, 8, 48, 42, 24, 43, 28, 5, 43, 60, 20, 39, 36, 45, 3, 16, 33, 22, 25, 23, 46],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [52, 32, 8, 26, 11, 27, 27, 11, 5, 27, 31, 12, 39, 8, 41, 42, 59, 26, 48, 5, 44, 8, 55, 43, 34, 34, 59, 22, 42, 26],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [6, 30, 11, 44, 20, 39, 21, 28, 26, 36, 24, 30, 32, 33, 25, 3, 60, 29, 32, 24, 40, 12, 62, 3, 111, 21, 42, 3, 90, 3],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.56, gap: 1.75 },
  { slug: "murmur", label: "Murmur", vib: 0.96, gap: 1.49 },
  { slug: "steady", label: "Steady", vib: 1.27, gap: 1.15 },
  { slug: "surge", label: "Surge", vib: 1.75, gap: 0.85 },
  { slug: "fury", label: "Fury", vib: 2.08, gap: 0.65 },
  { slug: "apex", label: "Apex", vib: 2.81, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const typhoon_eyePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `typ-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    })))
  )
);