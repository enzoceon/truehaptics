import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * Extraordinary haptic presets x 504 unique, lengthy, immersive patterns.
 * Generated from 12 themes x 7 motifs x 6 intensity profiles.
 * Each base motif is a long, hand-crafted sequence designed to feel cinematic.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Intensity = { slug: string; label: string; scale: number; gapScale: number };

const themes: Theme[] = [
  { category: "cinematic", slug: "film", label: "Film Score", desc: "cinematic narrative arcs" },
  { category: "nature", slug: "wild", label: "Wilderness", desc: "raw nature immersion" },
  { category: "sci_fi", slug: "cyber", label: "Cyberpunk", desc: "neon-lit digital pulses" },
  { category: "horror", slug: "dread", label: "Dread", desc: "creeping tension and shock" },
  { category: "wellness", slug: "zen", label: "Zen Flow", desc: "meditative tranquility" },
  { category: "games", slug: "boss", label: "Boss Fight", desc: "high-stakes combat intensity" },
  { category: "weather", slug: "storm", label: "Storm Cell", desc: "atmospheric fury patterns" },
  { category: "dance", slug: "rave", label: "Rave Floor", desc: "euphoric dance energy" },
  { category: "sports", slug: "arena", label: "Arena", desc: "crowd roar and athletic power" },
  { category: "retro", slug: "arcade", label: "Arcade", desc: "8-bit nostalgia sequences" },
  { category: "songs", slug: "vocal", label: "Vocal", desc: "voice-like melodic contours" },
  { category: "mechanical", slug: "forge", label: "Forge", desc: "industrial machine rhythms" },
];

const motifs: Motif[] = [
  {
    slug: "odyssey",
    label: "Odyssey",
    desc: "epic multi-chapter voyage",
    pattern: [
      // Act 1 x Departure
      5, 80, 8, 60, 12, 50, 18, 40, 25, 35, 35, 30, 45, 25, 55, 20,
      // Act 2 x Rising tension
      60, 15, 70, 12, 80, 10, 90, 8, 100, 6, 90, 10, 75, 15,
      // Act 3 x Climax
      120, 8, 100, 5, 120, 5, 100, 5, 130, 5, 110, 5, 140, 10,
      // Act 4 x Resolution
      80, 30, 60, 40, 40, 50, 25, 60, 15, 80, 8, 120, 5, 200,
    ],
  },
  {
    slug: "cascade",
    label: "Cascade",
    desc: "tumbling waterfall of sensations",
    pattern: [
      // Upper falls
      30, 10, 25, 12, 20, 14, 28, 10, 35, 8, 30, 10, 22, 14, 18, 16,
      // Mid drop
      45, 6, 55, 5, 65, 4, 75, 4, 85, 3, 95, 3, 85, 4, 70, 5, 55, 6,
      // Pool impact
      110, 15, 80, 20, 60, 25, 40, 30, 25, 40,
      // Spray mist
      5, 15, 3, 18, 5, 12, 3, 20, 5, 15, 3, 18, 5, 12, 3, 25, 2, 30,
      // Gentle stream out
      8, 40, 6, 50, 4, 60, 3, 80, 2, 100,
    ],
  },
  {
    slug: "labyrinth",
    label: "Labyrinth",
    desc: "winding maze with dead-ends and breakthroughs",
    pattern: [
      // Entry corridor
      15, 30, 15, 30, 15, 30, 20, 25, 20, 25,
      // First turn
      35, 10, 10, 50,
      // Narrow passage
      8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 10, 6, 12, 6, 14, 6, 16, 6,
      // Dead end x impact
      60, 80,
      // Backtrack
      16, 6, 14, 6, 12, 6, 10, 8, 8, 10,
      // Discovery corridor
      20, 20, 25, 18, 30, 15, 40, 12, 50, 10, 65, 8,
      // Breakthrough
      80, 5, 100, 5, 120, 5, 100, 5, 80, 5, 60, 10, 40, 20, 20, 40, 10, 80,
    ],
  },
  {
    slug: "supernova",
    label: "Supernova",
    desc: "stellar collapse and explosive rebirth",
    pattern: [
      // Star shimmer
      3, 40, 5, 35, 3, 45, 5, 30, 7, 25, 5, 35, 3, 40,
      // Gravitational crush
      10, 20, 15, 18, 20, 15, 28, 12, 38, 10, 50, 8, 65, 6, 80, 5, 95, 4, 110, 3,
      // EXPLOSION
      150, 3, 140, 2, 150, 2, 130, 3, 150, 2, 120, 3, 100, 4,
      // Shockwave rings
      60, 30, 50, 40, 40, 50, 30, 60, 20, 70, 12, 80, 8, 100,
      // Nebula glow
      5, 60, 8, 50, 5, 70, 3, 80, 5, 60, 3, 100, 2, 150,
    ],
  },
  {
    slug: "leviathan",
    label: "Leviathan",
    desc: "deep sea creature awakening from the abyss",
    pattern: [
      // Deep ocean hum
      40, 120, 35, 100, 45, 110, 40, 90,
      // Something stirs
      15, 60, 20, 50, 30, 40, 20, 60, 10, 80,
      // Eye opens
      5, 200,
      // Massive movement
      70, 15, 80, 12, 90, 10, 100, 8, 110, 6, 120, 5, 130, 4, 140, 3,
      // Roar
      150, 5, 130, 3, 150, 3, 120, 4, 140, 3, 150, 5,
      // Dive
      100, 10, 80, 15, 60, 20, 45, 30, 30, 40, 20, 60, 10, 80, 5, 120,
      // Silence returns
      3, 200, 2, 300,
    ],
  },
  {
    slug: "phoenix",
    label: "Phoenix",
    desc: "death, ashes, and glorious rebirth from flames",
    pattern: [
      // Final flight
      25, 20, 30, 18, 35, 15, 40, 12, 45, 10, 50, 8,
      // Fall
      55, 5, 50, 8, 40, 12, 30, 18, 20, 25, 10, 40, 5, 60,
      // Ashes x barely there
      2, 80, 2, 100, 2, 120, 2, 150, 2, 200,
      // Ember sparks
      5, 40, 8, 35, 5, 45, 10, 30, 8, 40, 12, 25,
      // Ignition
      15, 15, 20, 12, 30, 10, 45, 8, 60, 6, 80, 5, 100, 4,
      // REBIRTH x full power
      120, 5, 130, 4, 140, 3, 150, 3, 140, 4, 120, 5, 100, 8,
      // Soaring
      80, 15, 60, 20, 45, 25, 35, 30, 25, 40, 15, 60, 10, 100,
    ],
  },
  {
    slug: "colosseum",
    label: "Colosseum",
    desc: "gladiatorial combat spectacle from crowd to clash",
    pattern: [
      // Crowd rumble
      10, 10, 12, 8, 10, 10, 15, 8, 12, 10, 10, 12, 15, 8, 18, 8, 20, 6,
      // Gates open
      50, 30, 30, 40,
      // Footsteps approach
      20, 25, 20, 25, 20, 25, 20, 25,
      // First clash
      80, 5, 60, 15, 40, 20,
      // Rapid exchange
      30, 8, 40, 6, 35, 8, 50, 5, 30, 10, 45, 6, 35, 8,
      // Heavy blow
      100, 10, 70, 20,
      // Recovery
      15, 30, 20, 25, 25, 20,
      // Final strike
      120, 5, 90, 8, 60, 15,
      // Crowd erupts
      25, 5, 30, 5, 25, 5, 35, 5, 30, 5, 40, 5, 35, 5, 45, 5, 50, 5, 40, 10, 30, 15,
    ],
  },
];

const intensities: Intensity[] = [
  { slug: "whisper", label: "Whisper", scale: 0.7, gapScale: 1.6 },
  { slug: "gentle", label: "Gentle", scale: 0.85, gapScale: 1.3 },
  { slug: "standard", label: "Standard", scale: 1.0, gapScale: 1.0 },
  { slug: "intense", label: "Intense", scale: 1.4, gapScale: 0.8 },
  { slug: "extreme", label: "Extreme", scale: 1.9, gapScale: 0.65 },
  { slug: "legendary", label: "Legendary", scale: 2.5, gapScale: 0.5 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const buildPattern = (
  base: number[],
  vibScale: number,
  gapScale: number,
  themeOffset: number,
  motifOffset: number
): number[] =>
  base.map((ms, i) => {
    const isVib = i % 2 === 0;
    const jitter = 1 + (themeOffset * 0.02) + (motifOffset * 0.01);
    if (isVib) return clamp(ms * vibScale * jitter);
    return clamp(ms * gapScale * jitter);
  });

export const extraordinaryPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    intensities.map((intensity) => {
      const pattern = buildPattern(motif.pattern, intensity.scale, intensity.gapScale, ti, mi);
      return {
        type: `xtra-${theme.slug}-${motif.slug}-${intensity.slug}`,
        label: `${theme.label} ${motif.label} ${intensity.label}`,
        category: theme.category,
        pattern,
        description: `${motif.desc} x ${theme.desc} x ${intensity.label.toLowerCase()} intensity`,
      };
    })
  )
);
