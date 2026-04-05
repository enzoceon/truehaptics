import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ASHWIND COLLECTION - 1771 presets (161/category)
 * 11 themes × 7 motifs × 23 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "ash_drift_wind" as any, slug: "drft", label: "Ash Drift", desc: "floating ash particles" },
  { category: "ash_plume" as any, slug: "plum", label: "Ash Plume", desc: "rising ash column" },
  { category: "ash_settle" as any, slug: "sett", label: "Ash Settle", desc: "falling ash layer" },
  { category: "ash_swirl" as any, slug: "swrl", label: "Ash Swirl", desc: "spinning ash vortex" },
  { category: "ash_cloud" as any, slug: "clud", label: "Ash Cloud", desc: "dense ash formation" },
  { category: "ash_rain" as any, slug: "rain", label: "Ash Rain", desc: "falling ash drops" },
  { category: "ash_blanket" as any, slug: "blnk", label: "Ash Blanket", desc: "covering ash sheet" },
  { category: "ash_ember_wind" as any, slug: "embr", label: "Ash Ember", desc: "glowing ash carried" },
  { category: "ash_grit" as any, slug: "grit", label: "Ash Grit", desc: "rough ash texture" },
  { category: "ash_haze" as any, slug: "haze", label: "Ash Haze", desc: "thin ash screen" },
  { category: "ash_fallout" as any, slug: "fout", label: "Ash Fallout", desc: "dispersing ash field" },
];

const motifs: M[] = [
  { slug: "gustfront", label: "Gust Front", pattern: [50,11,17,25,39,4,6,18,28,32,50,11,17], desc: "leading wall of ash wind" },
  { slug: "sootswirl", label: "Soot Swirl", pattern: [8,20,30,34,52,13,19,27,41,6,8,20,30,34,52,13], desc: "circling soot caught in the updraft" },
  { slug: "emberlift", label: "Ember Lift", pattern: [21,29,43,8,10,22,32,36,54,15,21,29,43], desc: "glowing cinders rising through hot air" },
  { slug: "falloutveil", label: "Fallout Veil", pattern: [34,38,56,17,23,31,45,10,12,24,34,38,56,17,23,31], desc: "settling ash curtain drifting over the ground" },
  { slug: "gritline", label: "Grit Line", pattern: [47,12,14,26,36,5,3,19,25,33,47,12,14], desc: "abrasive streak of volcanic grit" },
  { slug: "cindereddies", label: "Cinder Eddies", pattern: [5,21,27,35,49,14,16,28,38,7,5,21,27,35,49,14], desc: "small rotating pockets of hot cinder" },
  { slug: "plumebreak", label: "Plume Break", pattern: [18,30,40,9,7,23,29,37,51,16,18,30,40], desc: "collapsing edge of an ash plume" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.618 },
  { slug: "g2", label: "Feather", scale: 0.736 },
  { slug: "g3", label: "Light", scale: 0.855 },
  { slug: "g4", label: "Soft", scale: 0.973 },
  { slug: "g5", label: "Gentle", scale: 1.091 },
  { slug: "g6", label: "Mild", scale: 1.209 },
  { slug: "g7", label: "Moderate", scale: 1.327 },
  { slug: "g8", label: "Medium", scale: 1.445 },
  { slug: "g9", label: "Standard", scale: 1.564 },
  { slug: "g10", label: "Balanced", scale: 1.682 },
  { slug: "g11", label: "Firm", scale: 1.8 },
  { slug: "g12", label: "Strong", scale: 1.918 },
  { slug: "g13", label: "Heavy", scale: 2.036 },
  { slug: "g14", label: "Intense", scale: 2.155 },
  { slug: "g15", label: "Powerful", scale: 2.273 },
  { slug: "g16", label: "Deep", scale: 2.391 },
  { slug: "g17", label: "Massive", scale: 2.509 },
  { slug: "g18", label: "Colossal", scale: 2.627 },
  { slug: "g19", label: "Extreme", scale: 2.745 },
  { slug: "g20", label: "Ultra", scale: 2.864 },
  { slug: "g21", label: "Mega", scale: 2.982 },
  { slug: "g22", label: "Titan", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const ashwindPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `asw-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);