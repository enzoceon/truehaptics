import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * SOLARFLUX COLLECTION - 240 unique haptic presets
 * 6 themes x 8 motifs x 5 grades = 240 (40/category)
 */

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "solar_corona_fx" as any, slug: "corona_burst", label: "Corona Burst", desc: "solar atmosphere eruption" },
  { category: "solar_prominence" as any, slug: "prom_arc", label: "Prominence Arc", desc: "plasma loop rise" },
  { category: "solar_spot" as any, slug: "spot_cycle", label: "Spot Cycle", desc: "sunspot magnetic field" },
  { category: "solar_granule" as any, slug: "gran_boil", label: "Granule Boil", desc: "convection cell churn" },
  { category: "solar_filament" as any, slug: "fil_thread", label: "Filament Thread", desc: "magnetic rope structure" },
  { category: "solar_spicule" as any, slug: "spic_jet", label: "Spicule Jet", desc: "chromosphere jet" },
];

const motifs: M[] = [
  { slug: "flare-s", label: "Solar Flare", desc: "radiation burst", pattern: [5,20,15,15,30,10,50,8,30,12,15,18] },
  { slug: "wind-s", label: "Solar Wind", desc: "particle stream", pattern: [3,12,5,10,8,8,12,6,15,5,18,4,22,3] },
  { slug: "pulse-s", label: "Solar Pulse", desc: "magnetic heartbeat", pattern: [25,50,30,45,25,50,30,45] },
  { slug: "eruption", label: "Eruption", desc: "mass ejection", pattern: [8,30,20,20,40,12,60,8,40,15,20,22] },
  { slug: "cycle", label: "Cycle", desc: "11-year rhythm", pattern: [5,25,10,22,15,18,20,15,25,12,30,8] },
  { slug: "magnetic", label: "Magnetic", desc: "field reversal", pattern: [15,20,12,22,10,25,8,28,6,30,5,35] },
  { slug: "photon", label: "Photon", desc: "light particle stream", pattern: [2,15,2,15,3,14,3,14,4,12,5,10] },
  { slug: "plasma-s", label: "Plasma", desc: "ionized gas flow", pattern: [10,8,15,6,20,5,25,4,30,3,35,2,40,2] },
];

const grades: G[] = [
  { slug: "dim", label: "Dim", vib: 0.45, gap: 2 },
  { slug: "glow-s", label: "Glow", vib: 0.75, gap: 1.5 },
  { slug: "blaze", label: "Blaze", vib: 1.1, gap: 1.1 },
  { slug: "inferno-s", label: "Inferno", vib: 1.5, gap: 0.75 },
  { slug: "supernova-s", label: "Supernova", vib: 2, gap: 0.4 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.018 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const solarFluxPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sfl-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
