import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * STARWEAVE2 COLLECTION - 1512 presets (168/category)
 * 9 themes × 14 motifs × 12 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "star_loom" as any, slug: "loom", label: "Star Loom", desc: "cosmic thread weave" },
  { category: "star_thread" as any, slug: "thrd", label: "Star Thread", desc: "light string pull" },
  { category: "star_tapestry" as any, slug: "taps", label: "Star Tapestry", desc: "woven night sky" },
  { category: "star_knot" as any, slug: "knot", label: "Star Knot", desc: "tied light bundle" },
  { category: "star_shuttle" as any, slug: "shut", label: "Star Shuttle", desc: "weaving tool pulse" },
  { category: "star_warp_beam" as any, slug: "warp", label: "Star Warp", desc: "stretched light array" },
  { category: "star_bobbin" as any, slug: "bobb", label: "Star Bobbin", desc: "wound thread spin" },
  { category: "star_heddle" as any, slug: "hedd", label: "Star Heddle", desc: "light separation frame" },
  { category: "star_selvage" as any, slug: "selv", label: "Star Selvage", desc: "edge border finish" },
];

const motifs: M[] = [
  { slug: "m0", label: "Surge", pattern: [27,26,49,5,16,19,38,33,5,12,27], desc: "surge variation 1" },
  { slug: "m1", label: "Glide", pattern: [40,35,7,14,29,28,51,7,18,21,40,35,7,14], desc: "glide variation 2" },
  { slug: "m2", label: "Rumble", pattern: [53,9,20,23,42,37,9,16,31,30,53], desc: "rumble variation 3" },
  { slug: "m3", label: "Cascade", pattern: [11,18,33,32,55,11,22,25,44,4,11,18,33,32], desc: "cascade variation 4" },
  { slug: "m4", label: "Spiral", pattern: [24,27,46,6,13,20,35,34,57,13,24], desc: "spiral variation 5" },
  { slug: "m5", label: "Snap", pattern: [37,36,4,15,26,29,48,8,15,22,37,36,4,15], desc: "snap variation 6" },
  { slug: "m6", label: "Swell", pattern: [50,10,17,24,39,38,6,17,28,31,50], desc: "swell variation 7" },
  { slug: "m7", label: "Fade", pattern: [8,19,30,33,52,12,19,26,41,5,8,19,30,33], desc: "fade variation 8" },
  { slug: "m8", label: "Pulse", pattern: [21,28,43,7,10,21,32,35,54,14,21], desc: "pulse variation 9" },
  { slug: "m9", label: "Wave", pattern: [34,37,56,16,23,30,45,9,12,23,34,37,56,16], desc: "wave variation 10" },
  { slug: "m10", label: "Strike 10", pattern: [47,11,14,25,36,4,3,18,25,32,47], desc: "strike variation 11" },
  { slug: "m11", label: "Drift 11", pattern: [5,20,27,34,49,13,16,27,38,6,5,20,27,34], desc: "drift variation 12" },
  { slug: "m12", label: "Echo 12", pattern: [18,29,40,8,7,22,29,36,51,15,18], desc: "echo variation 13" },
  { slug: "m13", label: "Bloom 13", pattern: [31,38,53,17,20,31,42,10,9,24,31,38,53,17], desc: "bloom variation 14" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.736 },
  { slug: "g2", label: "Feather", scale: 0.973 },
  { slug: "g3", label: "Light", scale: 1.209 },
  { slug: "g4", label: "Soft", scale: 1.445 },
  { slug: "g5", label: "Gentle", scale: 1.682 },
  { slug: "g6", label: "Mild", scale: 1.918 },
  { slug: "g7", label: "Moderate", scale: 2.155 },
  { slug: "g8", label: "Medium", scale: 2.391 },
  { slug: "g9", label: "Standard", scale: 2.627 },
  { slug: "g10", label: "Balanced", scale: 2.864 },
  { slug: "g11", label: "Firm", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const starweave2Presets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sw2-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);