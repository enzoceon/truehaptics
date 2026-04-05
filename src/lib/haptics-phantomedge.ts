import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PHANTOMEDGE COLLECTION - 1620 presets (180/category)
 * 9 themes × 9 motifs × 20 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "phan_blade" as any, slug: "blad", label: "Phantom Blade", desc: "invisible cutting edge" },
  { category: "phan_mirror" as any, slug: "mirr", label: "Phantom Mirror", desc: "reflected ghost image" },
  { category: "phan_echo_edge" as any, slug: "echo", label: "Phantom Echo", desc: "delayed repeat pulse" },
  { category: "phan_fade" as any, slug: "fade", label: "Phantom Fade", desc: "dissolving presence" },
  { category: "phan_flicker" as any, slug: "flik", label: "Phantom Flicker", desc: "unstable ghost light" },
  { category: "phan_trace" as any, slug: "trac", label: "Phantom Trace", desc: "lingering ghost path" },
  { category: "phan_wisp" as any, slug: "wisp", label: "Phantom Wisp", desc: "thin ghost tendril" },
  { category: "phan_veil" as any, slug: "veil", label: "Phantom Veil", desc: "sheer ghost curtain" },
  { category: "phan_shard" as any, slug: "shrd", label: "Phantom Shard", desc: "broken ghost fragment" },
];

const motifs: M[] = [
  { slug: "specterslice", label: "Specter Slice", pattern: [25,26,47,5,14,19,36,33,3,12,25,26], desc: "a ghost edge cutting with no visible blade" },
  { slug: "veildrift", label: "Veil Drift", pattern: [38,35,5,14,27,28,49,7,16,21,38,35,5,14,27], desc: "thin haunting veil moving across the frame" },
  { slug: "mirrorglitch", label: "Mirror Glitch", pattern: [51,9,18,23,40,37,7,16,29,30,51,9], desc: "reflection shuddering between present and absent" },
  { slug: "wispcut", label: "Wisp Cut", pattern: [9,18,31,32,53,11,20,25,42,4,9,18,31,32,53], desc: "threadlike apparition snapping across the dark" },
  { slug: "aftertrace", label: "After Trace", pattern: [22,27,44,6,11,20,33,34,55,13,22,27], desc: "lingering path left after the phantom passes" },
  { slug: "hollowflicker", label: "Hollow Flicker", pattern: [35,36,57,15,24,29,46,8,13,22,35,36,57,15,24], desc: "empty light blinking from inside the void" },
  { slug: "echofracture", label: "Echo Fracture", pattern: [48,10,15,24,37,38,4,17,26,31,48,10], desc: "split ghost echo breaking into scattered shards" },
  { slug: "shadepierce", label: "Shade Pierce", pattern: [6,19,28,33,50,12,17,26,39,5,6,19,28,33,50], desc: "narrow strike piercing a band of shadow" },
  { slug: "goneglint", label: "Gone Glint", pattern: [19,28,41,7,8,21,30,35,52,14,19,28], desc: "brief shine that vanishes before it lands" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.637 },
  { slug: "g2", label: "Feather", scale: 0.774 },
  { slug: "g3", label: "Light", scale: 0.911 },
  { slug: "g4", label: "Soft", scale: 1.047 },
  { slug: "g5", label: "Gentle", scale: 1.184 },
  { slug: "g6", label: "Mild", scale: 1.321 },
  { slug: "g7", label: "Moderate", scale: 1.458 },
  { slug: "g8", label: "Medium", scale: 1.595 },
  { slug: "g9", label: "Standard", scale: 1.732 },
  { slug: "g10", label: "Balanced", scale: 1.868 },
  { slug: "g11", label: "Firm", scale: 2.005 },
  { slug: "g12", label: "Strong", scale: 2.142 },
  { slug: "g13", label: "Heavy", scale: 2.279 },
  { slug: "g14", label: "Intense", scale: 2.416 },
  { slug: "g15", label: "Powerful", scale: 2.553 },
  { slug: "g16", label: "Deep", scale: 2.689 },
  { slug: "g17", label: "Massive", scale: 2.826 },
  { slug: "g18", label: "Colossal", scale: 2.963 },
  { slug: "g19", label: "Extreme", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const phantomedgePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `phe-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);