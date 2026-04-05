import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * CRYSTALDEPTH COLLECTION - 1680 presets (168/category)
 * 10 themes × 12 motifs × 14 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "crys_geode" as any, slug: "geod", label: "Crystal Geode", desc: "hollow crystal sphere" },
  { category: "crys_vug" as any, slug: "vug", label: "Crystal Vug", desc: "cavity crystal growth" },
  { category: "crys_druse" as any, slug: "drus", label: "Crystal Druse", desc: "coating crystal layer" },
  { category: "crys_phantom" as any, slug: "phan", label: "Phantom Crystal", desc: "ghost inclusion form" },
  { category: "crys_scepter" as any, slug: "scep", label: "Crystal Scepter", desc: "crowned crystal point" },
  { category: "crys_twin" as any, slug: "twin", label: "Crystal Twin", desc: "mirror crystal pair" },
  { category: "crys_cluster" as any, slug: "clus", label: "Crystal Cluster", desc: "grouped crystal mass" },
  { category: "crys_needle" as any, slug: "need", label: "Crystal Needle", desc: "thin crystal spike" },
  { category: "crys_plate" as any, slug: "plat", label: "Crystal Plate", desc: "flat crystal sheet" },
  { category: "crys_window" as any, slug: "wind", label: "Crystal Window", desc: "transparent crystal face" },
];

const motifs: M[] = [
  { slug: "geodering", label: "Geode Ring", pattern: [41,16,8,30,30,9,52,23,19,37,41], desc: "resonance moving around a hollow crystal shell" },
  { slug: "vugspark", label: "Vug Spark", pattern: [54,25,21,4,43,18,10,32,32,11,54,25,21,4], desc: "tiny cavity crystals igniting in sequence" },
  { slug: "druseshiver", label: "Druse Shiver", pattern: [12,34,34,13,56,27,23,6,45,20,12], desc: "fine crystal coating trembling in place" },
  { slug: "phantomfacet", label: "Phantom Facet", pattern: [25,8,47,22,14,36,36,15,3,29,25,8,47,22], desc: "hidden growth lines flashing through the face" },
  { slug: "scepterrise", label: "Scepter Rise", pattern: [38,17,5,31,27,10,49,24,16,38,38], desc: "crowned crystal point lifting with pressure" },
  { slug: "twinharmonic", label: "Twin Harmonic", pattern: [51,26,18,5,40,19,7,33,29,12,51,26,18,5], desc: "paired crystals vibrating in sympathetic balance" },
  { slug: "clusterfall", label: "Cluster Fall", pattern: [9,35,31,14,53,28,20,7,42,21,9], desc: "dense crystal group cascading in staggered pulses" },
  { slug: "needleping", label: "Needle Ping", pattern: [22,9,44,23,11,37,33,16,55,30,22,9,44,23], desc: "sharp needle points firing quick reflections" },
  { slug: "plateglide", label: "Plate Glide", pattern: [35,18,57,32,24,11,46,25,13,4,35], desc: "flat crystal sheet sliding on a clean plane" },
  { slug: "windowflare", label: "Window Flare", pattern: [48,27,15,6,37,20,4,34,26,13,48,27,15,6], desc: "clear crystal face catching and releasing light" },
  { slug: "prismecho", label: "Prism Echo", pattern: [6,36,28,15,50,29,17,8,39,22,6], desc: "split reflections returning from multiple angles" },
  { slug: "latticebloom", label: "Lattice Bloom", pattern: [19,10,41,24,8,38,30,17,52,31,19,10,41,24], desc: "ordered crystal grid opening into full resonance" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.7 },
  { slug: "g2", label: "Feather", scale: 0.9 },
  { slug: "g3", label: "Light", scale: 1.1 },
  { slug: "g4", label: "Soft", scale: 1.3 },
  { slug: "g5", label: "Gentle", scale: 1.5 },
  { slug: "g6", label: "Mild", scale: 1.7 },
  { slug: "g7", label: "Moderate", scale: 1.9 },
  { slug: "g8", label: "Medium", scale: 2.1 },
  { slug: "g9", label: "Standard", scale: 2.3 },
  { slug: "g10", label: "Balanced", scale: 2.5 },
  { slug: "g11", label: "Firm", scale: 2.7 },
  { slug: "g12", label: "Strong", scale: 2.9 },
  { slug: "g13", label: "Heavy", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const crystaldepthPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `crd2-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);