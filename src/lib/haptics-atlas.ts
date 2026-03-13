import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "cartography", slug: "contour", label: "Contour", desc: "elevation contour line tracing" },
  { category: "cartography", slug: "legend-key", label: "Legend Key", desc: "map legend symbol activation" },
  { category: "topology", slug: "manifold", label: "Manifold", desc: "surface bending in n-dimensions" },
  { category: "topology", slug: "mobius", label: "Möbius", desc: "single-sided surface traversal" },
  { category: "meridian_map", slug: "prime-line", label: "Prime Line", desc: "prime meridian zero longitude" },
  { category: "meridian_map", slug: "date-line", label: "Date Line", desc: "international date line crossing" },
  { category: "latitude_zone", slug: "equator", label: "Equator", desc: "zero latitude circumnavigation" },
  { category: "latitude_zone", slug: "tropic", label: "Tropic", desc: "tropic of Cancer/Capricorn" },
  { category: "longitude_zone", slug: "time-zone", label: "Time Zone", desc: "longitudinal time boundary" },
  { category: "longitude_zone", slug: "great-circle", label: "Great Circle", desc: "shortest path on sphere surface" },
];

const motifs: M[] = [
  { slug: "atl-survey", label: "Survey", desc: "systematic terrain measurement", pattern: [10, 20, 15, 18, 10, 20, 15, 18, 10, 20, 15, 18, 10, 20] },
  { slug: "atl-triangulate", label: "Triangulate", desc: "position fixing from three points", pattern: [20, 15, 5, 30, 20, 15, 5, 30, 20, 15, 5, 30] },
  { slug: "atl-compass-spin", label: "Compass Spin", desc: "magnetic compass needle seeking north", pattern: [8, 12, 10, 10, 14, 8, 18, 6, 14, 8, 10, 10, 8, 12, 10, 10] },
  { slug: "atl-expedition", label: "Expedition", desc: "long journey across unknown terrain", pattern: [15, 22, 18, 20, 22, 18, 25, 15, 22, 18, 18, 20, 15, 22, 18, 20, 22, 18] },
  { slug: "atl-waypoint", label: "Waypoint", desc: "checkpoint reached on route", pattern: [5, 40, 25, 5, 40, 5, 40, 25, 5, 40, 5, 40] },
  { slug: "atl-cartograph", label: "Cartograph", desc: "detailed map drawing stroke", pattern: [3, 15, 5, 12, 8, 10, 12, 8, 18, 6, 12, 8, 8, 10, 5, 12, 3, 15] },
  { slug: "atl-projection", label: "Projection", desc: "sphere to flat map transformation", pattern: [20, 10, 18, 12, 15, 14, 12, 16, 10, 18, 12, 16, 15, 14, 18, 12, 20, 10] },
  { slug: "atl-sextant", label: "Sextant", desc: "celestial navigation angle measurement", pattern: [5, 30, 8, 25, 12, 22, 18, 18, 12, 22, 8, 25, 5, 30] },
  { slug: "atl-terrain", label: "Terrain", desc: "ground surface texture reading", pattern: [12, 10, 8, 14, 15, 8, 10, 12, 18, 6, 8, 14, 12, 10, 10, 12] },
  { slug: "atl-discovery", label: "Discovery", desc: "new land or feature found", pattern: [3, 50, 5, 35, 10, 25, 18, 15, 30, 10, 45, 8, 60, 5, 45, 8, 30, 12] },
];

const grades: G[] = [
  { slug: "sketch", label: "Sketch", vib: 0.5, gap: 1.88 },
  { slug: "draft", label: "Draft", vib: 0.74, gap: 1.4 },
  { slug: "survey", label: "Survey", vib: 1.0, gap: 1.0 },
  { slug: "precise", label: "Precise", vib: 1.4, gap: 0.7 },
  { slug: "master", label: "Master", vib: 2.0, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const atlasPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `atl-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
