import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * BLOODTIDE COLLECTION - 1408 presets (176/category)
 * 8 themes × 8 motifs × 22 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "blood_surge" as any, slug: "srge", label: "Blood Surge", desc: "crimson wave rush" },
  { category: "blood_moon_rise" as any, slug: "mnrs", label: "Blood Moon Rise", desc: "red lunar ascent" },
  { category: "blood_current" as any, slug: "curr", label: "Blood Current", desc: "flowing red stream" },
  { category: "blood_vessel" as any, slug: "vess", label: "Blood Vessel", desc: "vein pulse rhythm" },
  { category: "blood_iron_hemo" as any, slug: "iron", label: "Blood Iron", desc: "hemoglobin beat" },
  { category: "blood_plasma" as any, slug: "plas", label: "Blood Plasma", desc: "fluid carrier wave" },
  { category: "blood_oath" as any, slug: "oath", label: "Blood Oath", desc: "sacred bond pulse" },
  { category: "blood_ruby" as any, slug: "ruby", label: "Blood Ruby", desc: "crimson gem glow" },
];

const motifs: M[] = [
  { slug: "arterythrob", label: "Artery Throb", pattern: [11,36,33,15,55,29,22,8,44,22,11,36], desc: "deep heartbeat through heavy vessels" },
  { slug: "crimsonwash", label: "Crimson Wash", pattern: [24,10,46,24,13,38,35,17,57,31,24,10,46,24,13], desc: "broad red wave sweeping outward" },
  { slug: "hemecrest", label: "Heme Crest", pattern: [37,19,4,33,26,12,48,26,15,5,37,19], desc: "iron-rich pulse peaking at the surface" },
  { slug: "pulsefever", label: "Pulse Fever", pattern: [50,28,17,7,39,21,6,35,28,14,50,28,17,7,39], desc: "heated pressure spike racing through the flow" },
  { slug: "veinrush", label: "Vein Rush", pattern: [8,37,30,16,52,30,19,9,41,23,8,37], desc: "fast current charging through branching veins" },
  { slug: "clotbreak", label: "Clot Break", pattern: [21,11,43,25,10,4,32,18,54,32,21,11,43,25,10], desc: "sudden release after hardened resistance" },
  { slug: "scarletundertow", label: "Scarlet Undertow", pattern: [34,20,56,34,23,13,45,27,12,6,34,20], desc: "dense red undertow pulling from beneath" },
  { slug: "oathseal", label: "Oath Seal", pattern: [47,29,14,8,36,22,3,36,25,15,47,29,14,8,36], desc: "ritual blood pact tightening into a bind" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.624 },
  { slug: "g2", label: "Feather", scale: 0.748 },
  { slug: "g3", label: "Light", scale: 0.871 },
  { slug: "g4", label: "Soft", scale: 0.995 },
  { slug: "g5", label: "Gentle", scale: 1.119 },
  { slug: "g6", label: "Mild", scale: 1.243 },
  { slug: "g7", label: "Moderate", scale: 1.367 },
  { slug: "g8", label: "Medium", scale: 1.49 },
  { slug: "g9", label: "Standard", scale: 1.614 },
  { slug: "g10", label: "Balanced", scale: 1.738 },
  { slug: "g11", label: "Firm", scale: 1.862 },
  { slug: "g12", label: "Strong", scale: 1.986 },
  { slug: "g13", label: "Heavy", scale: 2.11 },
  { slug: "g14", label: "Intense", scale: 2.233 },
  { slug: "g15", label: "Powerful", scale: 2.357 },
  { slug: "g16", label: "Deep", scale: 2.481 },
  { slug: "g17", label: "Massive", scale: 2.605 },
  { slug: "g18", label: "Colossal", scale: 2.729 },
  { slug: "g19", label: "Extreme", scale: 2.852 },
  { slug: "g20", label: "Ultra", scale: 2.976 },
  { slug: "g21", label: "Mega", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const bloodtidePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `blt-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);