import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MECHCORE COLLECTION - 224 unique haptic presets
 * 8 themes x 7 motifs x 4 grades = 224 (28/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "mech_piston" as any, slug: "piston_fire", label: "Piston Fire", desc: "engine piston stroke" },
  { category: "mech_turbine" as any, slug: "turb_spin", label: "Turbine Spin", desc: "rotary engine whirl" },
  { category: "mech_hydraulic" as any, slug: "hydr_press", label: "Hydraulic Press", desc: "fluid pressure force" },
  { category: "mech_gear_train" as any, slug: "gear_mesh", label: "Gear Mesh", desc: "interlocking teeth" },
  { category: "mech_crankshaft" as any, slug: "crank_turn", label: "Crank Turn", desc: "rotational energy" },
  { category: "mech_flywheel_core" as any, slug: "fly_spin", label: "Flywheel Spin", desc: "energy storage wheel" },
  { category: "mech_cam" as any, slug: "cam_lobe", label: "Cam Lobe", desc: "eccentric rotation" },
  { category: "mech_spring" as any, slug: "spring_coil", label: "Spring Coil", desc: "elastic rebound" },
];

const motifs: M[] = [
  { slug: "engage", label: "Engage", desc: "mechanism activation", pattern: [15,10,20,8,25,6,30,5,35,4] },
  { slug: "cycle-m", label: "Cycle", desc: "repetitive motion", pattern: [10,20,10,20,10,20,10,20,10,20] },
  { slug: "torque", label: "Torque", desc: "rotational force", pattern: [5,15,10,12,18,10,28,8,40,5] },
  { slug: "clutch", label: "Clutch", desc: "engagement snap", pattern: [3,30,25,5,3,30,25,5] },
  { slug: "rev", label: "Rev Up", desc: "increasing speed", pattern: [5,20,8,18,12,15,18,12,25,8,35,5] },
  { slug: "idle", label: "Idle", desc: "steady running", pattern: [8,30,8,30,8,30,8,30,8,30] },
  { slug: "overload", label: "Overload", desc: "beyond capacity", pattern: [30,5,25,8,30,5,25,8,35,4,30,6] },
];

const grades: G[] = [
  { slug: "micro-m", label: "Micro", vib: 0.5, gap: 1.9 },
  { slug: "standard-m", label: "Standard", vib: 0.85, gap: 1.35 },
  { slug: "heavy-m", label: "Heavy", vib: 1.25, gap: 0.88 },
  { slug: "industrial", label: "Industrial", vib: 1.75, gap: 0.5 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mechCorePresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mch-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
