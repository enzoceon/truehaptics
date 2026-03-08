import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * ZENITH COLLECTION — 504 unique haptic presets
 * 12 themes × 7 motifs × 6 intensity grades = 504 presets
 * Cinematic, narrative-driven patterns with extraordinary depth.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; vib: number; gap: number };

const themes: Theme[] = [
  { category: "space", slug: "nebula", label: "Nebula", desc: "stellar gas cloud birth" },
  { category: "festival", slug: "firework", label: "Firework", desc: "pyrotechnic sky bursts" },
  { category: "cinematic", slug: "heist", label: "Heist", desc: "tension-ridden caper sequences" },
  { category: "nature", slug: "avalanche", label: "Avalanche", desc: "mountain snow cascade" },
  { category: "horror", slug: "phantom", label: "Phantom", desc: "ghostly manifestation terror" },
  { category: "games", slug: "combo", label: "Combo Chain", desc: "fighting game hit streaks" },
  { category: "dance", slug: "drum-n-bass", label: "Drum & Bass", desc: "breakbeat jungle rhythms" },
  { category: "wellness", slug: "chakra", label: "Chakra", desc: "energy center alignment flow" },
  { category: "sci_fi", slug: "mech", label: "Mech Suit", desc: "power armor activation sequence" },
  { category: "retro", slug: "dial-up", label: "Dial-Up", desc: "90s modem handshake nostalgia" },
  { category: "sports", slug: "knockout", label: "Knockout", desc: "boxing final round drama" },
  { category: "mechanical", slug: "piston", label: "Piston", desc: "steam engine firing cycles" },
];

const motifs: Motif[] = [
  {
    slug: "maelstrom",
    label: "Maelstrom",
    desc: "spinning vortex pulling everything inward then releasing",
    pattern: [
      // Outer rim
      8, 40, 10, 35, 12, 30, 15, 25, 18, 22, 22, 18,
      // Spiral tightening
      28, 14, 32, 12, 38, 10, 44, 8, 50, 6, 58, 5, 65, 4,
      // Eye of the storm — silence
      3, 100,
      // Violent release
      120, 3, 100, 4, 130, 3, 110, 4, 140, 3, 120, 5,
      // Debris scatter
      50, 15, 35, 20, 25, 28, 15, 35, 8, 50, 4, 80,
    ],
  },
  {
    slug: "heartbeat",
    label: "Heartbeat",
    desc: "human heart rhythm accelerating to panic then calming",
    pattern: [
      // Resting BPM 60
      40, 80, 20, 200, 40, 80, 20, 200, 40, 80, 20, 200,
      // Elevated BPM 90
      40, 60, 20, 140, 40, 60, 20, 140, 40, 60, 20, 140,
      // Panic BPM 150
      45, 30, 25, 80, 45, 30, 25, 80, 50, 25, 30, 70, 50, 25, 30, 70,
      // Peak BPM 180
      55, 20, 30, 55, 55, 20, 30, 55, 55, 20, 30, 55,
      // Calming down
      45, 35, 25, 100, 40, 50, 20, 140, 35, 70, 18, 200,
    ],
  },
  {
    slug: "cathedral",
    label: "Cathedral",
    desc: "vast echoing space with bell tolls and choir swells",
    pattern: [
      // Footsteps entering
      12, 40, 12, 40, 12, 40, 12, 45, 12, 50,
      // Space awareness — echoes
      8, 80, 5, 60, 3, 90, 5, 70,
      // Bell toll 1
      80, 5, 40, 60, 20, 80,
      // Bell toll 2
      85, 5, 42, 55, 22, 75,
      // Bell toll 3
      90, 5, 45, 50, 25, 70,
      // Choir swell
      15, 10, 20, 8, 28, 6, 38, 5, 50, 4, 65, 4, 80, 5, 70, 6, 55, 8, 40, 12,
      // Reverb decay
      25, 25, 15, 40, 8, 60, 4, 100, 2, 150,
    ],
  },
  {
    slug: "sandstorm",
    label: "Sandstorm",
    desc: "desert wind building to blinding fury then passing",
    pattern: [
      // First gusts
      5, 25, 3, 30, 6, 20, 4, 28, 8, 18, 5, 25,
      // Wind building
      12, 12, 10, 15, 15, 10, 12, 12, 18, 8, 15, 10, 22, 7,
      // Full storm — chaotic
      25, 5, 18, 6, 30, 4, 20, 5, 35, 3, 22, 5, 28, 4, 38, 3, 25, 5,
      // Peak fury
      45, 3, 30, 3, 50, 3, 35, 3, 55, 3, 40, 3, 50, 3,
      // Subsiding
      35, 8, 25, 12, 20, 15, 15, 20, 10, 28, 8, 35, 5, 45, 3, 60,
    ],
  },
  {
    slug: "resurrection",
    label: "Resurrection",
    desc: "flatline silence broken by electric revival and triumphant return",
    pattern: [
      // Flatline
      2, 150, 2, 150, 2, 150,
      // Defibrillator charge
      5, 10, 8, 8, 12, 6, 18, 5, 25, 4, 35, 3,
      // SHOCK 1
      100, 5, 60, 80,
      // Still flat
      2, 120,
      // SHOCK 2
      120, 5, 70, 60,
      // First heartbeat!
      45, 60, 25, 140,
      // Heart stabilizing
      40, 50, 20, 120, 40, 45, 20, 110, 40, 40, 20, 100,
      // Full recovery
      50, 8, 60, 6, 75, 5, 90, 4, 80, 6, 65, 10, 45, 20, 30, 35, 15, 60,
    ],
  },
  {
    slug: "avalanche",
    label: "Avalanche",
    desc: "crack of ice, thundering descent, and buried silence",
    pattern: [
      // Silence on the mountain
      3, 100, 2, 120,
      // Ice CRACK
      80, 3, 50, 8,
      // First chunks falling
      15, 20, 20, 15, 18, 18, 25, 12, 22, 15,
      // Full slide
      35, 8, 40, 6, 50, 5, 55, 4, 65, 4, 75, 3, 85, 3, 95, 3, 105, 3,
      // Massive impact — valley floor
      140, 4, 120, 5, 140, 3, 110, 5, 130, 4,
      // Snow settling
      60, 15, 40, 25, 25, 35, 15, 50, 8, 70, 4, 100,
      // Buried — muffled
      3, 80, 2, 100, 3, 80, 2, 120,
    ],
  },
  {
    slug: "ignition",
    label: "Ignition",
    desc: "spacecraft countdown, engine ignition, and launch into orbit",
    pattern: [
      // Countdown clicks
      15, 60, 15, 60, 15, 60, 15, 60, 15, 60,
      // Engine spool
      8, 15, 10, 12, 14, 10, 18, 8, 24, 6, 32, 5, 42, 4,
      // IGNITION
      80, 3, 90, 3, 100, 3, 110, 3, 120, 3, 130, 3,
      // Full thrust — sustained
      140, 5, 130, 3, 140, 4, 135, 3, 140, 4, 130, 4,
      // Max-Q vibration
      100, 3, 110, 3, 100, 3, 105, 3, 100, 3,
      // Engine cutoff — orbit achieved
      80, 8, 55, 15, 35, 25, 20, 40, 10, 60, 5, 100, 2, 200,
    ],
  },
];

const grades: Grade[] = [
  { slug: "mist", label: "Mist", vib: 0.55, gap: 1.8 },
  { slug: "breeze", label: "Breeze", vib: 0.75, gap: 1.35 },
  { slug: "gale", label: "Gale", vib: 1.0, gap: 1.0 },
  { slug: "storm", label: "Storm", vib: 1.3, gap: 0.78 },
  { slug: "tempest", label: "Tempest", vib: 1.75, gap: 0.6 },
  { slug: "cataclysm", label: "Cataclysm", vib: 2.3, gap: 0.42 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.02 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const zenithPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `zen-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
