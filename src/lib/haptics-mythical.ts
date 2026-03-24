import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * MYTHICAL COLLECTION x 504 unique haptic presets
 * 12 themes x 7 motifs x 6 intensity grades = 504 presets
 * Futuristic, elemental, and crafted material patterns.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "hologram", slug: "holo-flicker", label: "Holo Flicker", desc: "holographic image stabilizing" },
  { category: "hologram", slug: "holo-project", label: "Holo Project", desc: "3D projection materializing" },
  { category: "meridian", slug: "chi-flow", label: "Chi Flow", desc: "energy flowing through meridian lines" },
  { category: "meridian", slug: "acupoint", label: "Acupoint", desc: "pressure point activation pulse" },
  { category: "chrome", slug: "liquid-metal", label: "Liquid Metal", desc: "molten chrome flowing and hardening" },
  { category: "chrome", slug: "mirror-finish", label: "Mirror Finish", desc: "perfect reflective surface polish" },
  { category: "ember", slug: "dying-fire", label: "Dying Fire", desc: "last embers of a great fire" },
  { category: "ember", slug: "coal-walk", label: "Coal Walk", desc: "walking across hot coals ritual" },
  { category: "silk", slug: "silk-ribbon", label: "Silk Ribbon", desc: "smooth silk unraveling in wind" },
  { category: "silk", slug: "weave-loom", label: "Weave Loom", desc: "rhythmic loom weaving fabric" },
  { category: "dragon", slug: "fire-breath", label: "Fire Breath", desc: "dragon breathing fire blast" },
  { category: "dragon", slug: "wing-beat", label: "Wing Beat", desc: "massive dragon wings flapping" },
];

const motifs: Motif[] = [
  {
    slug: "myt-legend",
    label: "Legend",
    desc: "ancient tale unfolding through vibration",
    pattern: [10, 40, 15, 35, 22, 28, 30, 22, 40, 15, 50, 10, 40, 15, 30, 22, 20, 30],
  },
  {
    slug: "myt-enchant",
    label: "Enchant",
    desc: "magical spell weaving into being",
    pattern: [3, 30, 5, 25, 8, 20, 12, 15, 8, 20, 5, 25, 3, 30, 8, 20, 15, 12, 22, 8],
  },
  {
    slug: "myt-forge-strike",
    label: "Forge Strike",
    desc: "mythical weapon being crafted on anvil",
    pattern: [60, 20, 50, 25, 60, 20, 45, 30, 60, 20, 50, 25, 70, 15, 55, 20, 80, 10],
  },
  {
    slug: "myt-summon",
    label: "Summon",
    desc: "creature being called from another realm",
    pattern: [5, 80, 8, 60, 12, 45, 18, 35, 25, 25, 35, 18, 50, 12, 70, 8, 90, 5, 70, 10],
  },
  {
    slug: "myt-relic",
    label: "Relic",
    desc: "ancient artifact pulsing with power",
    pattern: [20, 50, 15, 55, 20, 50, 18, 52, 22, 48, 20, 50, 25, 45, 20, 50, 30, 40],
  },
  {
    slug: "myt-prophecy",
    label: "Prophecy",
    desc: "future vision cascading into present",
    pattern: [3, 100, 5, 80, 8, 60, 12, 45, 18, 35, 25, 25, 18, 35, 12, 45, 8, 60],
  },
  {
    slug: "myt-guardian",
    label: "Guardian",
    desc: "protective spirit shield activation",
    pattern: [15, 20, 15, 20, 15, 20, 30, 15, 30, 15, 30, 15, 50, 10, 50, 10, 50, 10, 30, 15],
  },
];

const grades: Grade[] = [
  { slug: "myth", label: "Myth", vib: 0.48, gap: 1.95 },
  { slug: "saga", label: "Saga", vib: 0.7, gap: 1.45 },
  { slug: "epic", label: "Epic", vib: 1.0, gap: 1.0 },
  { slug: "heroic", label: "Heroic", vib: 1.35, gap: 0.72 },
  { slug: "titan", label: "Titan", vib: 1.8, gap: 0.5 },
  { slug: "immortal", label: "Immortal", vib: 2.4, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.012;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const mythicalPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `mth-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
