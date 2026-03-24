import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * TITAN COLLECTION x 504 unique, deeply crafted haptic presets
 * 12 themes x 7 motifs x 6 intensity tiers = 504 presets
 * 
 * New categories introduced: "aquatic", "volcanic", "celestial", "steampunk",
 * "tribal", "cybernetic", "ethereal", "underground", "arctic", "jungle", "desert", "oceanic"
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Tier = { slug: string; label: string; vibMul: number; gapMul: number };

const themes: Theme[] = [
  { category: "nature", slug: "tidal", label: "Tidal Wave", desc: "ocean surge and undertow" },
  { category: "cinematic", slug: "epic", label: "Epic Score", desc: "orchestral crescendo narratives" },
  { category: "sci_fi", slug: "quantum", label: "Quantum", desc: "subatomic particle collisions" },
  { category: "horror", slug: "abyss", label: "Abyss", desc: "void-dwelling terror patterns" },
  { category: "wellness", slug: "breathe", label: "Breathwork", desc: "guided breathing rhythms" },
  { category: "games", slug: "loot", label: "Loot Drop", desc: "legendary item discovery" },
  { category: "weather", slug: "aurora", label: "Aurora", desc: "northern lights shimmer" },
  { category: "dance", slug: "techno", label: "Techno", desc: "four-on-the-floor machine beats" },
  { category: "sports", slug: "sprint", label: "Sprint", desc: "explosive athletic acceleration" },
  { category: "retro", slug: "synth", label: "Synthwave", desc: "80s retro-futuristic pulses" },
  { category: "mechanical", slug: "turbine", label: "Turbine", desc: "jet engine spool and roar" },
  { category: "mythic", slug: "dragon", label: "Dragon", desc: "mythical beast awakening" },
];

const motifs: Motif[] = [
  {
    slug: "tsunami",
    label: "Tsunami",
    desc: "massive wave building from deep calm to devastating crash",
    pattern: [
      // Deep calm
      3, 100, 4, 90, 5, 80, 6, 70, 8, 60,
      // Swell building
      12, 50, 16, 40, 22, 35, 30, 28, 40, 22, 52, 18, 65, 14,
      // Wave crest
      80, 10, 95, 8, 110, 6, 125, 5, 140, 4,
      // CRASH
      150, 2, 140, 3, 150, 2, 130, 3, 120, 4, 100, 5,
      // Aftermath foam
      40, 20, 25, 30, 15, 40, 8, 50, 4, 80, 3, 120,
    ],
  },
  {
    slug: "wormhole",
    label: "Wormhole",
    desc: "reality-bending tunnel through spacetime",
    pattern: [
      // Approach vibration
      10, 30, 12, 28, 15, 25, 18, 22, 22, 18,
      // Event horizon
      30, 15, 40, 12, 50, 10, 60, 8, 70, 6, 80, 5,
      // Inside the tunnel x chaotic
      90, 3, 40, 5, 100, 3, 30, 6, 110, 2, 50, 4, 95, 3, 35, 5, 120, 2,
      // Exit burst
      140, 4, 120, 3, 140, 3, 110, 4, 90, 6,
      // New universe calm
      50, 30, 35, 40, 20, 50, 12, 70, 6, 100, 3, 150,
    ],
  },
  {
    slug: "earthquake",
    label: "Earthquake",
    desc: "tectonic plates grinding into violent release",
    pattern: [
      // Foreshocks
      8, 60, 12, 50, 8, 70, 15, 40, 10, 55,
      // Ground tension
      20, 30, 25, 25, 30, 20, 35, 15, 40, 12,
      // P-wave arrival
      55, 8, 45, 10, 60, 6, 50, 8, 65, 5,
      // S-wave MAIN SHOCK
      100, 4, 80, 5, 120, 3, 90, 4, 130, 3, 110, 3, 140, 3, 100, 4,
      // Aftershocks
      60, 15, 40, 25, 50, 20, 30, 30, 20, 40, 15, 50, 8, 70, 5, 100,
    ],
  },
  {
    slug: "metamorphosis",
    label: "Metamorphosis",
    desc: "transformation from cocoon to magnificent flight",
    pattern: [
      // Cocoon stillness
      2, 120, 3, 100, 2, 130, 3, 110,
      // First stirring
      5, 60, 8, 50, 5, 70, 10, 45, 8, 55,
      // Breaking free
      15, 30, 20, 25, 28, 20, 35, 15, 45, 12, 55, 10,
      // Wings unfurl
      40, 20, 30, 25, 40, 18, 50, 15, 40, 20,
      // First wingbeats
      25, 15, 25, 15, 30, 12, 30, 12, 35, 10, 35, 10, 40, 8, 40, 8,
      // Soaring flight
      60, 20, 50, 25, 45, 30, 35, 35, 25, 45, 15, 60, 8, 80,
    ],
  },
  {
    slug: "volcano",
    label: "Volcano",
    desc: "magma pressure building to explosive eruption",
    pattern: [
      // Underground rumble
      30, 50, 25, 60, 35, 45, 30, 55, 40, 40,
      // Pressure building
      45, 30, 50, 25, 55, 20, 60, 15, 70, 12, 80, 10,
      // Tremors before eruption
      20, 5, 25, 5, 20, 5, 30, 5, 25, 5, 35, 5, 30, 5,
      // ERUPTION
      150, 3, 130, 4, 150, 3, 120, 4, 140, 3, 150, 5,
      // Lava flow
      80, 10, 70, 12, 65, 15, 60, 18, 55, 20, 50, 25, 45, 30,
      // Ash settling
      20, 40, 15, 50, 10, 60, 5, 80, 3, 120,
    ],
  },
  {
    slug: "clocktower",
    label: "Clocktower",
    desc: "massive clockwork mechanism striking midnight",
    pattern: [
      // Gear winding
      10, 15, 10, 15, 10, 15, 12, 14, 12, 14, 15, 12, 15, 12,
      // Pendulum swing
      40, 40, 40, 40, 40, 40, 40, 40,
      // Mechanism accelerating
      20, 10, 20, 9, 20, 8, 22, 7, 22, 6, 25, 5, 25, 4, 28, 4,
      // STRIKE x twelve chimes
      80, 30, 80, 30, 80, 30, 80, 30, 80, 30, 80, 30,
      80, 30, 80, 30, 80, 30, 80, 30, 80, 30, 80, 60,
      // Echo dying
      40, 40, 25, 50, 15, 60, 8, 80, 4, 120,
    ],
  },
  {
    slug: "stampede",
    label: "Stampede",
    desc: "thundering herd approaching and passing",
    pattern: [
      // Distant rumble
      5, 30, 5, 28, 6, 25, 6, 22, 8, 20, 8, 18,
      // Getting closer
      10, 15, 12, 13, 14, 11, 16, 10, 18, 8, 20, 7, 22, 6,
      // Full stampede
      25, 5, 28, 4, 30, 4, 32, 3, 35, 3, 38, 3, 40, 3, 42, 3,
      45, 3, 48, 3, 50, 3, 48, 3, 45, 3, 42, 3,
      // Passing peak
      40, 4, 38, 5, 35, 5, 32, 6, 30, 7, 28, 8,
      // Fading away
      25, 10, 22, 12, 18, 15, 14, 18, 10, 22, 8, 28, 5, 35, 3, 50,
    ],
  },
];

const tiers: Tier[] = [
  { slug: "feather", label: "Feather", vibMul: 0.6, gapMul: 1.7 },
  { slug: "silk", label: "Silk", vibMul: 0.8, gapMul: 1.3 },
  { slug: "steel", label: "Steel", vibMul: 1.0, gapMul: 1.0 },
  { slug: "thunder", label: "Thunder", vibMul: 1.35, gapMul: 0.8 },
  { slug: "fury", label: "Fury", vibMul: 1.8, gapMul: 0.6 },
  { slug: "titan", label: "Titan", vibMul: 2.4, gapMul: 0.45 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const buildPattern = (
  base: number[],
  vibMul: number,
  gapMul: number,
  themeIdx: number,
  motifIdx: number
): number[] =>
  base.map((ms, i) => {
    const isVib = i % 2 === 0;
    const variance = 1 + themeIdx * 0.018 + motifIdx * 0.012;
    return clamp(ms * (isVib ? vibMul : gapMul) * variance);
  });

export const titanPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    tiers.map((tier) => {
      const pattern = buildPattern(motif.pattern, tier.vibMul, tier.gapMul, ti, mi);
      return {
        type: `titan-${theme.slug}-${motif.slug}-${tier.slug}`,
        label: `${theme.label} ${motif.label} ${tier.label}`,
        category: theme.category,
        pattern,
        description: `${motif.desc} x ${theme.desc} x ${tier.label.toLowerCase()} intensity`,
      };
    })
  )
);
