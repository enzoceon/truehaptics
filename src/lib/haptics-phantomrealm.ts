import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PHANTOM REALM COLLECTION - 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "phantom_realm_cat" as any, slug: "ghostlight", label: "Ghostlight", desc: "flickering spectral orb" },
  { category: "phantom_realm_cat" as any, slug: "banshee_wail", label: "Banshee Wail", desc: "death foretelling cry" },
  { category: "phantom_realm_cat" as any, slug: "shadow_meld", label: "Shadow Meld", desc: "dissolving into dark" },
  { category: "phantom_realm_cat" as any, slug: "ectoplasm_drip", label: "Ectoplasm Drip", desc: "paranormal residue" },
  { category: "phantom_realm_cat" as any, slug: "cold_spot", label: "Cold Spot", desc: "localized temperature drop" },
  { category: "phantom_realm_cat" as any, slug: "poltergeist_throw", label: "Poltergeist Throw", desc: "object hurled by force" },
  { category: "phantom_realm_cat" as any, slug: "spirit_knock", label: "Spirit Knock", desc: "rapping from beyond" },
  { category: "phantom_realm_cat" as any, slug: "apparition_fade", label: "Apparition Fade", desc: "ghostly form dissolve" },
  { category: "phantom_realm_cat" as any, slug: "seance", label: "Seance Circle", desc: "channeling connection" },
  { category: "phantom_realm_cat" as any, slug: "grave_whisper", label: "Grave Whisper", desc: "cemetery voice" },
  { category: "phantom_realm_cat" as any, slug: "death_rattle", label: "Death Rattle", desc: "final breath echo" },
  { category: "phantom_realm_cat" as any, slug: "phantom_touch", label: "Phantom Touch", desc: "unseen hand contact" },
];

const motifs: Motif[] = [
  {
    slug: "cascade",
    label: "Cascade",
    desc: "flowing energy descent through layers",
    pattern: [5, 90, 118, 5, 109, 8, 119, 8, 44, 8, 50, 5, 73, 5, 10, 22, 26, 23, 15, 12, 19, 14, 10, 23],
  },
  {
    slug: "pulse",
    label: "Pulse",
    desc: "rhythmic heartbeat of power",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31, 48, 22],
  },
  {
    slug: "shatter",
    label: "Shatter",
    desc: "explosive fragmentation burst",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
  {
    slug: "bloom",
    label: "Bloom",
    desc: "organic growth and expansion",
    pattern: [44, 10, 49, 23, 10, 24, 21, 34, 9, 7, 37, 28, 58, 34, 19, 14, 21, 9, 30, 34, 35, 48, 22, 28, 43, 37, 58, 38],
  },
  {
    slug: "tremor",
    label: "Tremor",
    desc: "deep underground vibration building",
    pattern: [9, 42, 14, 32, 17, 49, 22, 41, 30, 21, 15, 18, 15, 39, 36, 8, 46, 33, 49, 4, 54, 4, 81, 17, 76, 8, 61, 31],
  },
  {
    slug: "spiral",
    label: "Spiral",
    desc: "matter rotating inward with velocity",
    pattern: [5, 59, 19, 50, 23, 40, 35, 28, 43, 52, 39, 23, 27, 23, 31, 20, 58, 10, 44, 25, 84, 3, 91, 26, 92, 3, 82, 3, 83, 3],
  },
  {
    slug: "impact",
    label: "Impact",
    desc: "sudden collision and aftermath",
    pattern: [20, 40, 39, 38, 53, 32, 59, 24, 56, 15, 43, 25, 25, 33, 34, 38, 50, 39, 59, 37, 58, 31],
  },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", vib: 0.58, gap: 1.94 },
  { slug: "murmur", label: "Murmur", vib: 0.93, gap: 1.67 },
  { slug: "steady", label: "Steady", vib: 1.44, gap: 1.33 },
  { slug: "surge", label: "Surge", vib: 1.91, gap: 0.98 },
  { slug: "fury", label: "Fury", vib: 2.17, gap: 0.78 },
  { slug: "apex", label: "Apex", vib: 2.39, gap: 0.36 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const phantom_realmPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `pha-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} - ${theme.desc} - ${grade.label.toLowerCase()} intensity`,
    })))
  )
);