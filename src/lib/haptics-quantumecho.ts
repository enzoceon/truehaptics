import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * QUANTUMECHO COLLECTION - 196 unique haptic presets
 * 7 themes x 7 motifs x 4 grades = 196 (28/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "quantum_entangle" as any, slug: "entangle_pair", label: "Entangle Pair", desc: "paired particle bond" },
  { category: "quantum_superpos" as any, slug: "super_state", label: "Superposition", desc: "multiple states at once" },
  { category: "quantum_tunnel_fx" as any, slug: "tunnel_pass", label: "Tunnel Pass", desc: "barrier penetration" },
  { category: "quantum_decohere" as any, slug: "deco_collapse", label: "Decoherence", desc: "wave function collapse" },
  { category: "quantum_spin" as any, slug: "spin_flip", label: "Spin Flip", desc: "particle orientation" },
  { category: "quantum_foam" as any, slug: "foam_bubble", label: "Foam Bubble", desc: "spacetime fluctuation" },
  { category: "quantum_leap_fx" as any, slug: "leap_jump", label: "Quantum Leap", desc: "discrete energy jump" },
];

const motifs: M[] = [
  { slug: "collapse-q", label: "Collapse", desc: "wavefunction resolving", pattern: [5,40,30,5,20,10,12,15,8,20] },
  { slug: "interfere-q", label: "Interfere", desc: "wave overlap pattern", pattern: [8,12,5,15,8,12,5,18,8,12,5,22] },
  { slug: "tunnel-q", label: "Tunnel", desc: "passing through barrier", pattern: [3,25,5,22,8,18,12,15,18,10] },
  { slug: "observe", label: "Observe", desc: "measurement effect", pattern: [2,50,35,3,25,8,15,12] },
  { slug: "entangle-q", label: "Entangle", desc: "instant connection", pattern: [10,5,10,5,10,5,10,5,30,20,30,20] },
  { slug: "fluctuate", label: "Fluctuate", desc: "random variation", pattern: [5,18,8,12,3,25,12,8,5,22,10,10] },
  { slug: "coherent", label: "Coherent", desc: "phase alignment", pattern: [10,20,10,20,10,20,10,20,10,20] },
];

const grades: G[] = [
  { slug: "planck", label: "Planck", vib: 0.45, gap: 2 },
  { slug: "qubit", label: "Qubit", vib: 0.78, gap: 1.48 },
  { slug: "quantum-g", label: "Quantum", vib: 1.15, gap: 1.02 },
  { slug: "singularity-q", label: "Singularity", vib: 1.65, gap: 0.58 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const quantumEchoPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `qte-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
