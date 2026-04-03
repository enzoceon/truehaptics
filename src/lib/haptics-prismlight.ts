import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * PRISMLIGHT COLLECTION - 192 unique haptic presets
 * 8 themes x 6 motifs x 4 grades = 192 (24/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "prism_red" as any, slug: "red_beam", label: "Red Beam", desc: "longest wavelength" },
  { category: "prism_orange" as any, slug: "orange_ray", label: "Orange Ray", desc: "warm spectral band" },
  { category: "prism_yellow" as any, slug: "yellow_flash", label: "Yellow Flash", desc: "bright spectral peak" },
  { category: "prism_green_beam" as any, slug: "green_wave", label: "Green Wave", desc: "nature wavelength" },
  { category: "prism_blue_beam" as any, slug: "blue_arc", label: "Blue Arc", desc: "cool spectral band" },
  { category: "prism_indigo" as any, slug: "indigo_deep", label: "Indigo Deep", desc: "deep violet edge" },
  { category: "prism_violet" as any, slug: "violet_tip", label: "Violet Tip", desc: "shortest visible wave" },
  { category: "prism_uv" as any, slug: "uv_edge", label: "UV Edge", desc: "beyond visible" },
];

const motifs: M[] = [
  { slug: "refract", label: "Refract", desc: "light bending", pattern: [5,20,10,18,15,15,20,12,25,10,30,8] },
  { slug: "disperse", label: "Disperse", desc: "splitting white", pattern: [3,10,5,12,8,14,12,16,18,18,25,20] },
  { slug: "reflect", label: "Reflect", desc: "light bouncing", pattern: [15,25,15,25,12,28,12,28,10,30] },
  { slug: "absorb", label: "Absorb", desc: "light consumed", pattern: [20,15,18,18,15,20,12,22,10,25,8,28] },
  { slug: "emit", label: "Emit", desc: "light released", pattern: [3,35,8,30,15,25,25,18,38,12] },
  { slug: "interfere", label: "Interfere", desc: "wave overlap", pattern: [8,10,5,15,8,10,5,18,8,10,5,22] },
];

const grades: G[] = [
  { slug: "photon-p", label: "Photon", vib: 0.5, gap: 1.88 },
  { slug: "ray-p", label: "Ray", vib: 0.82, gap: 1.4 },
  { slug: "beam-p", label: "Beam", vib: 1.18, gap: 0.98 },
  { slug: "laser-p", label: "Laser", vib: 1.62, gap: 0.6 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const prismLightPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `prl-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
