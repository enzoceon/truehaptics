import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "raptor_bird", slug: "falcon", label: "Falcon", desc: "peregrine dive speed" },
  { category: "raptor_bird", slug: "osprey", label: "Osprey", desc: "fish-hunting strike" },
  { category: "big_cat", slug: "panther", label: "Panther", desc: "silent shadow stalker" },
  { category: "big_cat", slug: "cheetah", label: "Cheetah", desc: "explosive sprint burst" },
  { category: "apex_shark", slug: "hammerhead", label: "Hammerhead", desc: "wide-scan hunter" },
  { category: "apex_shark", slug: "mako", label: "Mako", desc: "fastest ocean predator" },
  { category: "wolf_pack", slug: "alpha", label: "Alpha", desc: "pack leader command" },
  { category: "wolf_pack", slug: "pursuit", label: "Pursuit", desc: "coordinated pack chase" },
  { category: "viper_strike", slug: "rattler", label: "Rattler", desc: "warning rattle shake" },
  { category: "viper_strike", slug: "cobra-fan", label: "Cobra Fan", desc: "hood spread display" },
  { category: "raptor_dino", slug: "veloci", label: "Veloci", desc: "velociraptor claw tap" },
  { category: "raptor_dino", slug: "trex", label: "T-Rex", desc: "thundering footfall" },
];

const motifs: M[] = [
  { slug: "prd-stalk", label: "Stalk", desc: "silent approach", pattern: [5, 60, 5, 55, 5, 50, 8, 45, 8, 40] },
  { slug: "prd-pounce", label: "Pounce", desc: "explosive leap attack", pattern: [3, 15, 5, 10, 45, 5, 60, 3] },
  { slug: "prd-bite", label: "Bite Force", desc: "crushing jaw pressure", pattern: [60, 8, 70, 6, 80, 4, 70, 6] },
  { slug: "prd-chase", label: "Chase Run", desc: "pursuit acceleration", pattern: [12, 15, 14, 13, 16, 11, 18, 9, 20, 7, 22, 5] },
  { slug: "prd-growl", label: "Low Growl", desc: "threatening rumble", pattern: [30, 10, 28, 12, 32, 8, 35, 6, 30, 10] },
  { slug: "prd-claw", label: "Claw Swipe", desc: "razor claw slash", pattern: [3, 8, 25, 5, 3, 8, 30, 5] },
  { slug: "prd-ambush", label: "Ambush", desc: "sudden attack burst", pattern: [2, 100, 50, 5, 40, 8, 30, 12] },
  { slug: "prd-territorial", label: "Territory", desc: "dominance display", pattern: [20, 30, 25, 25, 30, 20, 35, 15, 40, 10] },
  { slug: "prd-pack", label: "Pack Signal", desc: "coordinated hunt call", pattern: [15, 40, 15, 40, 20, 35, 20, 35, 25, 30] },
];

const grades: G[] = [
  { slug: "prowl", label: "Prowl", vib: 0.5, gap: 1.85 },
  { slug: "hunt", label: "Hunt", vib: 0.78, gap: 1.32 },
  { slug: "strike-g", label: "Strike", vib: 1.0, gap: 1.0 },
  { slug: "frenzy", label: "Frenzy", vib: 1.48, gap: 0.6 },
  { slug: "apex-g", label: "Apex", vib: 2.1, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.016 + mi * 0.015;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const predatorPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `prd-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} force`,
    }))
  )
);
