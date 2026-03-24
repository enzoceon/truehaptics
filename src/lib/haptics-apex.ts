import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * Apex haptic presets x 500 unique, meticulously crafted patterns.
 * Generated from 10 themes x 10 motifs x 5 intensity profiles.
 * Each motif is a distinct, hand-designed vibration sequence with narrative structure.
 */

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Profile = { slug: string; label: string; vibScale: number; gapScale: number };

const themes: Theme[] = [
  { category: "nature", slug: "glacier", label: "Glacier", desc: "ice sheet movement and cracking" },
  { category: "cinematic", slug: "noir", label: "Noir", desc: "shadowy suspense and revelation" },
  { category: "space", slug: "pulsar", label: "Pulsar", desc: "neutron star radio bursts" },
  { category: "mythic", slug: "titan", label: "Titan", desc: "ancient colossal power" },
  { category: "weather", slug: "monsoon", label: "Monsoon", desc: "tropical deluge and wind" },
  { category: "festival", slug: "carnival", label: "Carnival", desc: "parade energy and fireworks" },
  { category: "mechanical", slug: "clockwork", label: "Clockwork", desc: "precision gear mechanisms" },
  { category: "biometric", slug: "neural", label: "Neural", desc: "synaptic firing patterns" },
  { category: "transport", slug: "hyperspeed", label: "Hyperspeed", desc: "faster-than-light transit" },
  { category: "productivity", slug: "flow", label: "Deep Flow", desc: "peak focus state rhythms" },
];

const motifs: Motif[] = [
  {
    slug: "fracture",
    label: "Fracture",
    desc: "splitting tension that shatters into fragments",
    pattern: [
      // Tension build
      8, 60, 12, 50, 18, 40, 25, 30, 35, 20,
      // Fracture point
      50, 5, 3, 15, 5, 12, 3, 18, 8, 10, 3, 20,
      // Shards scattering
      15, 8, 10, 12, 8, 15, 5, 20, 3, 30, 2, 40,
      // Settling dust
      5, 50, 3, 70, 2, 100,
    ],
  },
  {
    slug: "tidal",
    label: "Tidal",
    desc: "oceanic push-pull with undertow currents",
    pattern: [
      // Incoming tide
      10, 30, 18, 25, 28, 20, 40, 15, 55, 12, 65, 10,
      // Peak wash
      75, 8, 60, 10, 45, 12,
      // Undertow pull
      30, 15, 20, 18, 12, 22, 8, 30,
      // Next wave approach
      5, 40, 10, 30, 20, 22, 35, 15, 50, 10,
      // Foam retreat
      25, 20, 15, 30, 8, 40, 3, 60,
    ],
  },
  {
    slug: "ignition",
    label: "Ignition",
    desc: "spark to roaring flame sequence",
    pattern: [
      // Spark attempts
      3, 80, 3, 60, 5, 50, 3, 40,
      // Catch
      8, 25, 12, 20, 18, 15,
      // Flame growing
      25, 12, 35, 10, 45, 8, 55, 6, 65, 5,
      // Roar
      80, 4, 90, 3, 100, 3, 90, 4, 80, 5,
      // Sustained burn
      60, 8, 50, 10, 60, 8, 50, 10,
      // Cooling embers
      35, 15, 25, 20, 15, 30, 8, 50, 3, 80,
    ],
  },
  {
    slug: "vortex",
    label: "Vortex",
    desc: "spiraling inward to a singularity core",
    pattern: [
      // Outer rim
      10, 40, 10, 38, 12, 35, 12, 32,
      // Spiraling in
      15, 28, 18, 25, 22, 20, 28, 16, 35, 12,
      // Accelerating
      42, 10, 50, 8, 60, 6, 72, 5, 85, 4,
      // Core impact
      100, 3, 110, 3, 120, 3,
      // Ejection
      80, 5, 55, 8, 35, 12, 20, 18, 10, 30, 5, 50,
    ],
  },
  {
    slug: "aurora",
    label: "Aurora",
    desc: "shimmering curtains of dancing light",
    pattern: [
      // First shimmer
      5, 35, 8, 30, 12, 25, 8, 35, 5, 40,
      // Curtain wave
      15, 20, 22, 18, 30, 15, 38, 12, 30, 15, 22, 18, 15, 22,
      // Bright pulse
      45, 10, 55, 8, 45, 10, 35, 15,
      // Gentle fade
      20, 22, 12, 30, 8, 40, 5, 50,
      // Second curtain
      10, 28, 18, 22, 28, 18, 35, 14, 28, 18, 18, 22, 10, 35,
      // Dissolve
      5, 45, 3, 60, 2, 80,
    ],
  },
  {
    slug: "monolith",
    label: "Monolith",
    desc: "towering presence emerging from silence",
    pattern: [
      // Silence approach
      2, 120, 3, 100, 5, 80,
      // Ground tremor
      20, 40, 30, 30, 40, 25, 50, 20,
      // Rising mass
      60, 15, 70, 12, 80, 10, 90, 8,
      // Full reveal
      100, 5, 100, 5, 100, 5, 100, 5,
      // Resonance hum
      60, 15, 70, 12, 60, 15, 70, 12, 60, 15,
      // Awe settling
      45, 20, 30, 30, 20, 40, 10, 60, 5, 100,
    ],
  },
  {
    slug: "ricochet",
    label: "Ricochet",
    desc: "bouncing impacts with diminishing energy",
    pattern: [
      // Initial strike
      80, 10,
      // First bounce
      60, 30, 50, 25,
      // Second bounce
      40, 20, 35, 18,
      // Rapid bounces
      28, 15, 22, 12, 18, 10, 14, 8, 10, 8, 8, 8, 6, 8, 5, 10,
      // Rolling
      3, 6, 3, 6, 3, 6, 3, 6, 3, 6, 3, 6, 3, 6,
      // Settle
      5, 15, 3, 25, 2, 40, 2, 60,
    ],
  },
  {
    slug: "cathedral",
    label: "Cathedral",
    desc: "reverberant echoes in vast stone chambers",
    pattern: [
      // Footstep
      25, 80,
      // Echo 1
      15, 60, 10, 50, 8, 45,
      // Bell strike
      60, 10, 45, 15, 35, 20, 25, 25, 18, 30, 12, 40, 8, 50, 5, 60,
      // Second bell
      55, 12, 40, 18, 30, 22, 22, 28, 15, 35, 10, 45, 6, 55,
      // Organ swell
      10, 15, 15, 12, 22, 10, 30, 8, 40, 8, 50, 8, 40, 10, 30, 12, 20, 15,
      // Silence returns
      8, 40, 5, 60, 3, 80, 2, 120,
    ],
  },
  {
    slug: "stampede",
    label: "Stampede",
    desc: "thundering herd approaching and passing",
    pattern: [
      // Distant rumble
      5, 30, 5, 28, 8, 25, 8, 22,
      // Approaching
      12, 18, 15, 15, 18, 12, 22, 10, 28, 8,
      // Full stampede
      35, 6, 30, 5, 38, 5, 32, 5, 40, 4, 35, 5, 42, 4, 38, 5,
      // Peak intensity
      45, 4, 40, 4, 48, 3, 42, 4, 50, 3, 45, 4,
      // Passing
      38, 5, 32, 6, 28, 8, 22, 10, 18, 12,
      // Fading
      12, 18, 8, 25, 5, 35, 3, 50, 2, 80,
    ],
  },
  {
    slug: "prism",
    label: "Prism",
    desc: "light refracting into spectral components",
    pattern: [
      // Single beam entry
      30, 20, 25, 18,
      // Refraction split
      5, 8, 8, 12, 12, 8, 5, 15,
      8, 10, 15, 8, 5, 12, 10, 10,
      // Color bands diverging
      20, 15, 15, 18, 10, 22, 8, 25,
      25, 12, 18, 16, 12, 20, 8, 28,
      // Rainbow arc
      3, 20, 5, 18, 8, 16, 12, 14, 18, 12, 25, 10, 35, 8, 45, 6,
      // Convergence
      35, 8, 25, 10, 18, 12, 12, 14, 8, 16, 5, 20, 3, 30,
      // Single beam exit
      30, 15, 20, 25, 10, 40,
    ],
  },
];

const profiles: Profile[] = [
  { slug: "feather", label: "Feather", vibScale: 0.65, gapScale: 1.5 },
  { slug: "silk", label: "Silk", vibScale: 0.85, gapScale: 1.2 },
  { slug: "steel", label: "Steel", vibScale: 1.0, gapScale: 1.0 },
  { slug: "thunder", label: "Thunder", vibScale: 1.5, gapScale: 0.75 },
  { slug: "titan", label: "Titan", vibScale: 2.2, gapScale: 0.55 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));

const buildPattern = (
  base: number[],
  vibScale: number,
  gapScale: number,
  themeIdx: number,
  motifIdx: number
): number[] =>
  base.map((ms, i) => {
    const isVib = i % 2 === 0;
    // Subtle per-combo variation so no two combinations are identical
    const variation = 1 + themeIdx * 0.018 + motifIdx * 0.012;
    return clamp(ms * (isVib ? vibScale : gapScale) * variation);
  });

export const apexPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    profiles.map((profile) => {
      const pattern = buildPattern(motif.pattern, profile.vibScale, profile.gapScale, ti, mi);
      return {
        type: `apex-${theme.slug}-${motif.slug}-${profile.slug}`,
        label: `${theme.label} ${motif.label} ${profile.label}`,
        category: theme.category,
        pattern,
        description: `${motif.desc} x ${theme.desc} x ${profile.label.toLowerCase()} weight`,
      };
    })
  )
);
