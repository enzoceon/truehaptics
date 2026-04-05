import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * RUNEFLAME COLLECTION - 1496 presets (187/category)
 * 8 themes × 11 motifs × 17 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "rune_fire_glyph" as any, slug: "glyp", label: "Fire Glyph", desc: "burning rune symbol" },
  { category: "rune_ember_mark" as any, slug: "mark", label: "Ember Mark", desc: "smoldering rune trace" },
  { category: "rune_blaze_seal" as any, slug: "seal", label: "Blaze Seal", desc: "flame sealed rune" },
  { category: "rune_ash_script" as any, slug: "scri", label: "Ash Script", desc: "written in ash" },
  { category: "rune_spark_word" as any, slug: "word", label: "Spark Word", desc: "electric rune flash" },
  { category: "rune_cinder_line" as any, slug: "line", label: "Cinder Line", desc: "charred rune stroke" },
  { category: "rune_flame_bind" as any, slug: "bind", label: "Flame Bind", desc: "fire binding spell" },
  { category: "rune_heat_ward" as any, slug: "ward", label: "Heat Ward", desc: "protective heat rune" },
];

const motifs: M[] = [
  { slug: "glyphflare", label: "Glyph Flare", pattern: [57,6,24,20,46,34,13,13,35,27,57,6,24,20,46,34], desc: "a rune igniting in a sudden bright stroke" },
  { slug: "sigilscar", label: "Sigil Scar", pattern: [15,15,37,29,4,8,26,22,48,36,15,15,37], desc: "burn mark left by a completed seal" },
  { slug: "wardpulse", label: "Ward Pulse", pattern: [28,24,50,38,17,17,39,31,6,10,28,24,50,38,17,17], desc: "protective rune sending out a measured wave" },
  { slug: "cinderchant", label: "Cinder Chant", pattern: [41,33,8,12,30,26,52,5,19,19,41,33,8], desc: "embers answering the cadence of a spell" },
  { slug: "brazierscript", label: "Brazier Script", pattern: [54,7,21,21,43,35,10,14,32,28,54,7,21,21,43,35], desc: "living letters drawn above a heated bowl" },
  { slug: "ashhex", label: "Ash Hex", pattern: [12,16,34,30,56,9,23,23,45,37,12,16,34], desc: "powdered remains arranged into a binding curse" },
  { slug: "sparkedict", label: "Spark Edict", pattern: [25,25,47,4,14,18,36,32,3,11,25,25,47,4,14,18], desc: "commanding rune line issued in quick sparks" },
  { slug: "sealburn", label: "Seal Burn", pattern: [38,34,5,13,27,27,49,6,16,20,38,34,5], desc: "closed symbol pressing heat into the surface" },
  { slug: "runecrack", label: "Rune Crack", pattern: [51,8,18,22,40,36,7,15,29,29,51,8,18,22,40,36], desc: "enchanted mark splitting with stored force" },
  { slug: "hearthoath", label: "Hearth Oath", pattern: [9,17,31,31,53,10,20,24,42,38,9,17,31], desc: "sworn promise anchored to the fire pit" },
  { slug: "kindlemark", label: "Kindle Mark", pattern: [22,26,44,5,11,19,33,33,55,12,22,26,44,5,11,19], desc: "small living sign waking a larger flame" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.662 },
  { slug: "g2", label: "Feather", scale: 0.825 },
  { slug: "g3", label: "Light", scale: 0.988 },
  { slug: "g4", label: "Soft", scale: 1.15 },
  { slug: "g5", label: "Gentle", scale: 1.313 },
  { slug: "g6", label: "Mild", scale: 1.475 },
  { slug: "g7", label: "Moderate", scale: 1.637 },
  { slug: "g8", label: "Medium", scale: 1.8 },
  { slug: "g9", label: "Standard", scale: 1.963 },
  { slug: "g10", label: "Balanced", scale: 2.125 },
  { slug: "g11", label: "Firm", scale: 2.288 },
  { slug: "g12", label: "Strong", scale: 2.45 },
  { slug: "g13", label: "Heavy", scale: 2.613 },
  { slug: "g14", label: "Intense", scale: 2.775 },
  { slug: "g15", label: "Powerful", scale: 2.938 },
  { slug: "g16", label: "Deep", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const runeflamePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `rnf-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);