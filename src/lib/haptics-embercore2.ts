import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * EMBERCORE2 COLLECTION - 1485 presets (165/category)
 * 9 themes × 11 motifs × 15 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "ember_heart" as any, slug: "ehrt", label: "Ember Heart", desc: "glowing core pulse" },
  { category: "ember_spark_core" as any, slug: "esprk", label: "Ember Spark", desc: "flying ember flick" },
  { category: "ember_ash_core" as any, slug: "eash", label: "Ember Ash", desc: "dying fire remains" },
  { category: "ember_coal" as any, slug: "ecol", label: "Ember Coal", desc: "hot coal glow" },
  { category: "ember_flame_core" as any, slug: "eflm", label: "Ember Flame", desc: "small fire dance" },
  { category: "ember_smoke_core" as any, slug: "esmk", label: "Ember Smoke", desc: "rising heat haze" },
  { category: "ember_cinder_core" as any, slug: "ecnd", label: "Ember Cinder", desc: "burned fragment float" },
  { category: "ember_warmth" as any, slug: "ewrm", label: "Ember Warmth", desc: "gentle heat radiate" },
  { category: "ember_glow_core" as any, slug: "eglw", label: "Ember Glow", desc: "soft orange light" },
];

const motifs: M[] = [
  { slug: "m0", label: "Fade", pattern: [16,31,38,10,5,24,27,38,49,17,16,31,38,10,5,24], desc: "fade variation 1" },
  { slug: "m1", label: "Pulse", pattern: [29,5,51,19,18,33,40,12,7,26,29,5,51], desc: "pulse variation 2" },
  { slug: "m2", label: "Wave", pattern: [42,14,9,28,31,7,53,21,20,35,42,14,9,28,31,7], desc: "wave variation 3" },
  { slug: "m3", label: "Strike", pattern: [55,23,22,37,44,16,11,30,33,9,55,23,22], desc: "strike variation 4" },
  { slug: "m4", label: "Drift", pattern: [13,32,35,11,57,25,24,4,46,18,13,32,35,11,57,25], desc: "drift variation 5" },
  { slug: "m5", label: "Echo", pattern: [26,6,48,20,15,34,37,13,4,27,26,6,48], desc: "echo variation 6" },
  { slug: "m6", label: "Bloom", pattern: [39,15,6,29,28,8,50,22,17,36,39,15,6,29,28,8], desc: "bloom variation 7" },
  { slug: "m7", label: "Crash", pattern: [52,24,19,38,41,17,8,31,30,10,52,24,19], desc: "crash variation 8" },
  { slug: "m8", label: "Flow", pattern: [10,33,32,12,54,26,21,5,43,19,10,33,32,12,54,26], desc: "flow variation 9" },
  { slug: "m9", label: "Burst", pattern: [23,7,45,21,12,35,34,14,56,28,23,7,45], desc: "burst variation 10" },
  { slug: "m10", label: "Tremor 10", pattern: [36,16,3,30,25,9,47,23,14,37,36,16,3,30,25,9], desc: "tremor variation 11" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.686 },
  { slug: "g2", label: "Feather", scale: 0.871 },
  { slug: "g3", label: "Light", scale: 1.057 },
  { slug: "g4", label: "Soft", scale: 1.243 },
  { slug: "g5", label: "Gentle", scale: 1.429 },
  { slug: "g6", label: "Mild", scale: 1.614 },
  { slug: "g7", label: "Moderate", scale: 1.8 },
  { slug: "g8", label: "Medium", scale: 1.986 },
  { slug: "g9", label: "Standard", scale: 2.171 },
  { slug: "g10", label: "Balanced", scale: 2.357 },
  { slug: "g11", label: "Firm", scale: 2.543 },
  { slug: "g12", label: "Strong", scale: 2.729 },
  { slug: "g13", label: "Heavy", scale: 2.914 },
  { slug: "g14", label: "Intense", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const embercore2Presets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `emc-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);