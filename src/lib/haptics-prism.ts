import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PRISM COLLECTION — 456 unique haptic presets
 * 19 themes × 4 motifs × 6 intensity grades = 456 presets
 * Eclectic, adventurous, and boundary-pushing patterns.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "pirate", slug: "cutlass", label: "Cutlass", desc: "sword clash on ship deck" },
  { category: "pirate", slug: "cannon", label: "Cannon", desc: "broadside cannon barrage" },
  { category: "typhoon", slug: "eye-wall", label: "Eye Wall", desc: "hurricane eye wall destruction" },
  { category: "typhoon", slug: "storm-surge", label: "Storm Surge", desc: "wall of water rushing inland" },
  { category: "cipher", slug: "encrypt", label: "Encrypt", desc: "data scrambling into cipher" },
  { category: "cipher", slug: "decrypt", label: "Decrypt", desc: "code breaking into clarity" },
  { category: "wraith", slug: "haunt", label: "Haunt", desc: "ghostly presence manifesting" },
  { category: "wraith", slug: "banshee", label: "Banshee", desc: "spectral wail piercing the veil" },
  { category: "origami", slug: "crane", label: "Crane", desc: "paper folding into crane shape" },
  { category: "origami", slug: "blossom", label: "Blossom", desc: "paper flower opening delicately" },
  { category: "magnet", slug: "attract", label: "Attract", desc: "magnetic force pulling objects together" },
  { category: "magnet", slug: "repel", label: "Repel", desc: "opposing magnetic field push" },
  { category: "safari_wild", slug: "savanna", label: "Savanna", desc: "African plains wildlife movement" },
  { category: "safari_wild", slug: "migration", label: "Migration", desc: "great migration thundering across plains" },
  { category: "spectrum_vis", slug: "rainbow", label: "Rainbow", desc: "full spectrum light refraction" },
  { category: "spectrum_vis", slug: "prism-split", label: "Prism Split", desc: "white light separating into colors" },
  { category: "matrix_dig", slug: "red-pill", label: "Red Pill", desc: "reality glitch awakening" },
  { category: "matrix_dig", slug: "bullet-time", label: "Bullet Time", desc: "time slowing to frozen moment" },
  { category: "blueprint", slug: "draft", label: "Draft", desc: "architectural plan materializing" },
];

const motifs: Motif[] = [
  {
    slug: "prz-refract",
    label: "Refract",
    desc: "energy bending and splitting through prism",
    pattern: [5, 30, 8, 25, 12, 20, 18, 15, 25, 12, 18, 15, 12, 20, 8, 25, 5, 30],
  },
  {
    slug: "prz-kaleidoscope",
    label: "Kaleidoscope",
    desc: "symmetrical patterns rotating and shifting",
    pattern: [10, 20, 15, 18, 20, 15, 25, 12, 20, 15, 15, 18, 10, 20, 15, 18, 20, 15, 25, 12],
  },
  {
    slug: "prz-diffraction",
    label: "Diffraction",
    desc: "waves bending around obstacles creating interference",
    pattern: [3, 40, 5, 35, 8, 30, 5, 35, 3, 40, 8, 30, 12, 25, 8, 30, 5, 35, 3, 40],
  },
  {
    slug: "prz-illuminate",
    label: "Illuminate",
    desc: "sudden brilliant clarity after darkness",
    pattern: [3, 80, 3, 60, 5, 40, 8, 25, 80, 5, 60, 8, 40, 12, 25, 18, 15, 25],
  },
];

const grades: Grade[] = [
  { slug: "tint", label: "Tint", vib: 0.5, gap: 1.9 },
  { slug: "hue", label: "Hue", vib: 0.73, gap: 1.42 },
  { slug: "shade", label: "Shade", vib: 1.0, gap: 1.0 },
  { slug: "vivid", label: "Vivid", vib: 1.33, gap: 0.74 },
  { slug: "saturate", label: "Saturate", vib: 1.76, gap: 0.53 },
  { slug: "ultra-vivid", label: "Ultra Vivid", vib: 2.3, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.012 + mi * 0.015;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const prismPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `prz-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
