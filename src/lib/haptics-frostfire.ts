import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * FROSTFIRE COLLECTION - 1782 presets (162/category)
 * 11 themes × 9 motifs × 18 grades
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; scale: number };

const themes: T[] = [
  { category: "ff_blaze" as any, slug: "blz", label: "Frost Blaze", desc: "ice fire collision" },
  { category: "ff_glacier_burn" as any, slug: "glb", label: "Glacier Burn", desc: "frozen flame pulse" },
  { category: "ff_permafrost" as any, slug: "pmf", label: "Permafrost", desc: "eternal frozen ground" },
  { category: "ff_magma_ice" as any, slug: "mgi", label: "Magma Ice", desc: "lava meets glacier" },
  { category: "ff_cinder_snow" as any, slug: "cns", label: "Cinder Snow", desc: "ash on white snow" },
  { category: "ff_boreal_flame" as any, slug: "brf", label: "Boreal Flame", desc: "northern fire glow" },
  { category: "ff_ice_ember" as any, slug: "ice", label: "Ice Ember", desc: "frozen burning coal" },
  { category: "ff_thaw_spark" as any, slug: "ths", label: "Thaw Spark", desc: "melting ice ignition" },
  { category: "ff_frozen_torch" as any, slug: "frt", label: "Frozen Torch", desc: "ice covered fire" },
  { category: "ff_steam_crystal" as any, slug: "stc", label: "Steam Crystal", desc: "vapor ice formation" },
  { category: "ff_aurora_flame" as any, slug: "afl", label: "Aurora Flame", desc: "northern light fire" },
];

const motifs: M[] = [
  { slug: "glacialflare", label: "Glacial Flare", pattern: [4,6,26,20,48,34,15,13,37,27,4,6,26,20,48], desc: "cold light swelling from a frozen ignition" },
  { slug: "thawfracture", label: "Thaw Fracture", pattern: [17,15,39,29,6,8,28,22,50,36,17,15], desc: "ice shell cracking as heat forces through" },
  { slug: "cinderfrost", label: "Cinder Frost", pattern: [30,24,52,38,19,17,41,31,8,10,30,24,52,38,19], desc: "embers biting into a sheet of rime" },
  { slug: "vaporburst", label: "Vapor Burst", pattern: [43,33,10,12,32,26,54,5,21,19,43,33], desc: "steam flashing outward where fire meets ice" },
  { slug: "aurorakindling", label: "Aurora Kindling", pattern: [56,7,23,21,45,35,12,14,34,28,56,7,23,21,45], desc: "northern light glow feeding a bright flame" },
  { slug: "sleethiss", label: "Sleet Hiss", pattern: [14,16,36,30,3,9,25,23,47,37,14,16], desc: "icy pellets vanishing on heated stone" },
  { slug: "icechar", label: "Ice Char", pattern: [27,25,49,4,16,18,38,32,5,11,27,25,49,4,16], desc: "blackened frost carrying a scorched edge" },
  { slug: "meltglow", label: "Melt Glow", pattern: [40,34,7,13,29,27,51,6,18,20,40,34], desc: "soft light spilling through thawing crystal" },
  { slug: "rimesurge", label: "Rime Surge", pattern: [53,8,20,22,42,36,9,15,31,29,53,8,20,22,42], desc: "hard frost charging across a heated seam" },
];

const grades: G[] = [
  { slug: "g0", label: "Faint", scale: 0.5 },
  { slug: "g1", label: "Whisper", scale: 0.653 },
  { slug: "g2", label: "Feather", scale: 0.806 },
  { slug: "g3", label: "Light", scale: 0.959 },
  { slug: "g4", label: "Soft", scale: 1.112 },
  { slug: "g5", label: "Gentle", scale: 1.265 },
  { slug: "g6", label: "Mild", scale: 1.418 },
  { slug: "g7", label: "Moderate", scale: 1.571 },
  { slug: "g8", label: "Medium", scale: 1.724 },
  { slug: "g9", label: "Standard", scale: 1.876 },
  { slug: "g10", label: "Balanced", scale: 2.029 },
  { slug: "g11", label: "Firm", scale: 2.182 },
  { slug: "g12", label: "Strong", scale: 2.335 },
  { slug: "g13", label: "Heavy", scale: 2.488 },
  { slug: "g14", label: "Intense", scale: 2.641 },
  { slug: "g15", label: "Powerful", scale: 2.794 },
  { slug: "g16", label: "Deep", scale: 2.947 },
  { slug: "g17", label: "Massive", scale: 3.1 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], scale: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.011;
    return clamp(ms * scale * drift * (i % 2 === 0 ? 1.02 : 0.98));
  });

export const frostfirePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `frf-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.scale, ti, mi),
      description: `${motif.desc} x ${theme.desc}`,
    }))
  )
);