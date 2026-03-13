import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "tesla_coil", slug: "arc-gap", label: "Arc Gap", desc: "electricity jumping between electrodes" },
  { category: "tesla_coil", slug: "resonator", label: "Resonator", desc: "electromagnetic resonance coil" },
  { category: "alternator", slug: "ac-wave", label: "AC Wave", desc: "alternating current waveform" },
  { category: "alternator", slug: "phase-shift", label: "Phase Shift", desc: "electrical phase rotation" },
  { category: "turbine", slug: "steam-blade", label: "Steam Blade", desc: "turbine blades driven by steam" },
  { category: "turbine", slug: "jet-rotor", label: "Jet Rotor", desc: "high-speed jet turbine spin" },
  { category: "piston_mech", slug: "cylinder", label: "Cylinder", desc: "piston firing in cylinder" },
  { category: "piston_mech", slug: "crankshaft", label: "Crankshaft", desc: "rotary motion from linear force" },
  { category: "flywheel", slug: "spin-mass", label: "Spin Mass", desc: "heavy disc storing kinetic energy" },
  { category: "flywheel", slug: "gyro-lock", label: "Gyro Lock", desc: "gyroscopic stabilization engaged" },
];

const motifs: M[] = [
  { slug: "dyn-charge", label: "Charge", desc: "energy storage building up", pattern: [3, 20, 5, 18, 8, 15, 12, 12, 18, 10, 25, 8, 35, 5, 48, 3] },
  { slug: "dyn-discharge", label: "Discharge", desc: "stored energy releasing rapidly", pattern: [65, 3, 45, 5, 30, 8, 20, 12, 12, 18, 8, 25, 5, 35] },
  { slug: "dyn-oscillate", label: "Oscillate", desc: "rhythmic back and forth motion", pattern: [15, 12, 20, 10, 15, 12, 20, 10, 15, 12, 20, 10, 15, 12] },
  { slug: "dyn-rev-up", label: "Rev Up", desc: "engine increasing RPM", pattern: [8, 20, 10, 18, 12, 15, 15, 12, 18, 10, 22, 8, 28, 6, 35, 4] },
  { slug: "dyn-idle", label: "Idle", desc: "engine at rest speed", pattern: [10, 15, 12, 14, 10, 15, 12, 14, 10, 15, 12, 14, 10, 15] },
  { slug: "dyn-overload", label: "Overload", desc: "system exceeding capacity", pattern: [20, 8, 25, 6, 30, 5, 40, 4, 50, 3, 65, 2, 80, 3, 65, 4, 50, 5] },
  { slug: "dyn-spark-plug", label: "Spark Plug", desc: "precisely timed ignition spark", pattern: [3, 30, 45, 3, 30, 3, 45, 3, 30, 3, 45, 3, 30] },
  { slug: "dyn-torque", label: "Torque", desc: "rotational force application", pattern: [20, 10, 25, 10, 30, 10, 35, 10, 40, 10, 35, 10, 30, 10] },
  { slug: "dyn-feedback", label: "Feedback Loop", desc: "output feeding back to input", pattern: [10, 15, 12, 13, 15, 11, 18, 10, 15, 11, 12, 13, 10, 15, 12, 13] },
  { slug: "dyn-powerline", label: "Power Line", desc: "high voltage transmission hum", pattern: [8, 8, 8, 8, 10, 6, 10, 6, 12, 5, 12, 5, 10, 6, 10, 6, 8, 8] },
];

const grades: G[] = [
  { slug: "watt", label: "Watt", vib: 0.52, gap: 1.85 },
  { slug: "volt", label: "Volt", vib: 0.76, gap: 1.38 },
  { slug: "amp", label: "Amp", vib: 1.0, gap: 1.0 },
  { slug: "kilowatt", label: "Kilowatt", vib: 1.45, gap: 0.65 },
  { slug: "megawatt", label: "Megawatt", vib: 2.15, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const dynamoPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `dyn-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
