import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "abyssal", slug: "hadal", label: "Hadal Zone", desc: "deepest ocean trench pressure" },
  { category: "abyssal", slug: "midnight", label: "Midnight Zone", desc: "perpetual darkness crushing weight" },
  { category: "kraken", slug: "tentacle", label: "Tentacle", desc: "massive tentacle strike and coil" },
  { category: "kraken", slug: "ink-cloud", label: "Ink Cloud", desc: "defensive ink burst and dispersal" },
  { category: "deep_trench", slug: "mariana", label: "Mariana", desc: "deepest point on earth vibrations" },
  { category: "deep_trench", slug: "vent-plume", label: "Vent Plume", desc: "hydrothermal vent mineral geyser" },
  { category: "coral_reef", slug: "reef-pulse", label: "Reef Pulse", desc: "living coral polyp rhythms" },
  { category: "coral_reef", slug: "tide-wash", label: "Tide Wash", desc: "tidal water flowing over reef" },
  { category: "bioluminescent", slug: "deep-glow", label: "Deep Glow", desc: "anglerfish lure flickering" },
  { category: "bioluminescent", slug: "jelly-drift", label: "Jelly Drift", desc: "jellyfish bioluminescent pulsing cascade" },
];

const motifs: M[] = [
  {
    slug: "lev-descent", label: "Descent", desc: "five-minute descent from surface to abyss",
    pattern: [
      // Surface calm x gentle lapping
      8, 60, 6, 70, 8, 60, 10, 55, 8, 65, 6, 75, 8, 60, 10, 50,
      // Thermocline crossing x temperature shift
      12, 45, 15, 40, 12, 48, 18, 35, 15, 42, 12, 50, 18, 35, 20, 30,
      // Twilight zone x light fading
      22, 28, 18, 35, 25, 25, 20, 30, 28, 22, 22, 28, 30, 20, 25, 25,
      // Pressure building x deep compression
      32, 18, 28, 22, 35, 15, 30, 20, 38, 14, 32, 18, 40, 12, 35, 16,
      // Midnight zone x crushing darkness
      42, 10, 35, 15, 45, 8, 38, 12, 48, 8, 40, 10, 50, 6, 42, 10,
      // Abyssal plains x vast empty expanse
      30, 40, 25, 50, 20, 60, 25, 45, 30, 35, 20, 55, 15, 70, 20, 50,
      // Hydrothermal vents x superheated eruption
      55, 5, 45, 8, 60, 4, 50, 6, 65, 3, 55, 5, 70, 3, 60, 5, 55, 6,
      // Hadal zone x absolute bottom
      80, 3, 60, 8, 80, 3, 55, 10, 75, 4, 50, 12, 70, 5, 45, 15,
      // Ancient stillness
      25, 80, 20, 90, 15, 100, 10, 120, 8, 140, 5, 160, 3, 200,
    ],
  },
  {
    slug: "lev-awakening", label: "Awakening", desc: "ancient leviathan stirring from million-year slumber",
    pattern: [
      // Geological stillness x eons of silence
      3, 200, 2, 250, 3, 180, 2, 220, 3, 200,
      // First tremor x tectonic shift
      5, 150, 8, 120, 5, 160, 10, 100, 8, 130,
      // Eye opening x awareness returning
      12, 80, 8, 100, 15, 70, 10, 90, 18, 60, 12, 80,
      // Limb stirring x massive body shifting
      20, 50, 25, 45, 18, 55, 28, 40, 22, 48, 30, 35, 25, 42,
      // Rising from seabed x sediment explosion
      35, 30, 28, 38, 40, 25, 32, 32, 45, 20, 38, 28, 50, 18,
      // Full body movement x ocean displacement
      55, 15, 45, 20, 60, 12, 50, 18, 65, 10, 55, 15, 70, 8,
      // ROAR x submarine bellow shaking the ocean
      90, 5, 80, 6, 95, 4, 85, 5, 100, 3, 90, 4, 105, 3, 95, 4, 110, 3,
      // Shockwave propagating through water
      120, 2, 100, 4, 110, 3, 90, 5, 100, 4, 80, 6, 90, 5, 70, 8,
      // Ocean settling x massive wake
      50, 15, 40, 20, 35, 25, 30, 30, 25, 35, 20, 40, 15, 50, 10, 70, 5, 100,
    ],
  },
  {
    slug: "lev-hunt", label: "Hunt", desc: "apex predator stalking through submarine canyon",
    pattern: [
      // Scanning x sonar-like pulses
      15, 80, 12, 90, 15, 80, 18, 70, 15, 85, 12, 95,
      // Target detected x heartbeat accelerating
      20, 60, 22, 55, 25, 50, 28, 45, 30, 40, 35, 35, 40, 30,
      // Stalking approach x controlled power
      25, 35, 30, 30, 25, 38, 35, 28, 28, 35, 38, 25, 30, 32,
      // Burst acceleration x explosive speed
      45, 15, 50, 12, 55, 10, 60, 8, 65, 6, 70, 5, 75, 4, 80, 3,
      // STRIKE x jaws closing
      100, 2, 80, 3, 110, 2, 85, 3, 120, 2, 90, 3,
      // Thrashing x prey struggling
      70, 5, 60, 6, 80, 4, 55, 7, 75, 5, 50, 8, 70, 5,
      // Death roll x spinning
      40, 4, 45, 4, 40, 4, 50, 3, 45, 4, 55, 3, 50, 3, 45, 4,
      // Consuming x deep grinding
      60, 10, 50, 12, 55, 10, 45, 15, 50, 12, 40, 18,
      // Satisfaction x slow deep pulses
      30, 40, 25, 50, 20, 60, 15, 80, 10, 100, 8, 120,
    ],
  },
  {
    slug: "lev-storm-below", label: "Storm Below", desc: "hurricane force waves reaching the deep ocean floor",
    pattern: [
      // Surface chaos reaching down
      5, 20, 8, 18, 12, 15, 8, 20, 15, 12, 10, 18, 18, 10, 12, 15,
      // Mid-water turbulence columns
      20, 25, 25, 20, 30, 18, 22, 22, 28, 18, 35, 15, 25, 20, 32, 16,
      // Deep current shifts x massive slow waves
      40, 30, 35, 35, 45, 25, 38, 30, 50, 22, 40, 28, 48, 24,
      // Submarine landslide triggered
      55, 8, 45, 10, 60, 6, 50, 8, 65, 5, 55, 8, 70, 4, 60, 6,
      // Turbidity current x underwater avalanche
      80, 3, 65, 5, 85, 3, 70, 4, 90, 2, 75, 4, 85, 3, 70, 5,
      // Impact on seabed x massive thud
      100, 2, 80, 4, 100, 2, 75, 5, 95, 3, 70, 6,
      // Sediment cloud x suspended particles
      30, 15, 25, 18, 20, 22, 25, 18, 30, 15, 22, 20, 18, 25,
      // Gradual settling
      15, 30, 12, 35, 10, 40, 8, 50, 6, 60, 5, 70, 3, 90, 2, 120,
    ],
  },
  {
    slug: "lev-whale-song", label: "Whale Song", desc: "blue whale communication across entire ocean basins",
    pattern: [
      // First call x low frequency moan rising
      8, 30, 12, 25, 18, 20, 25, 18, 35, 15, 45, 12, 55, 10, 45, 15, 35, 20,
      // Silence x waiting for response
      5, 120, 3, 150, 5, 100,
      // Response from distance x faint echo
      3, 80, 5, 70, 8, 60, 12, 50, 15, 45, 12, 55, 8, 65, 5, 80,
      // Call and response duet
      25, 30, 20, 35, 30, 25, 18, 40, 35, 20, 22, 30, 40, 18, 25, 28,
      // Harmony x both singing together
      30, 15, 25, 18, 35, 12, 28, 16, 38, 10, 30, 14, 40, 10, 32, 12,
      // Crescendo x pod joining in
      45, 8, 35, 10, 50, 6, 40, 8, 55, 5, 45, 7, 60, 4, 50, 6,
      // Full chorus x magnificent ocean symphony
      65, 4, 55, 5, 70, 3, 60, 4, 75, 3, 65, 4, 70, 3, 60, 5,
      // Fading as pod moves away
      50, 8, 40, 12, 30, 18, 22, 25, 15, 35, 10, 50, 5, 80, 3, 120,
    ],
  },
  {
    slug: "lev-shipwreck", label: "Shipwreck", desc: "massive vessel breaking apart and sinking to ocean floor",
    pattern: [
      // Hull groaning x metal stress
      20, 15, 25, 12, 20, 18, 30, 10, 22, 15, 28, 12, 35, 8,
      // First breach x water rushing in
      40, 5, 30, 8, 45, 4, 35, 6, 50, 3, 40, 5, 55, 3,
      // Bulkheads collapsing x chain reaction
      60, 3, 50, 4, 65, 2, 55, 3, 70, 2, 60, 3, 75, 2, 65, 3,
      // SNAP x keel breaking in half
      100, 2, 120, 2, 100, 3, 80, 4, 100, 2,
      // Two halves separating x grinding
      50, 8, 60, 6, 45, 10, 55, 7, 40, 12, 50, 8, 35, 15,
      // Bow section diving x accelerating descent
      70, 4, 65, 5, 75, 3, 70, 4, 80, 3, 75, 3, 85, 2, 80, 3,
      // IMPACT x hitting seabed
      120, 2, 100, 3, 110, 2, 90, 4, 80, 5, 70, 6,
      // Debris field settling x random clanks
      25, 20, 15, 30, 30, 15, 10, 40, 20, 25, 8, 50, 15, 30,
      // Final silence x ghost ship resting
      5, 60, 3, 80, 5, 50, 3, 100, 2, 150,
    ],
  },
  {
    slug: "lev-biolum-cascade", label: "Bioluminescence Cascade", desc: "chain reaction of deep-sea organisms lighting up",
    pattern: [
      // Single spark x first organism
      3, 100, 2, 120,
      // Nearby organisms responding
      3, 60, 5, 50, 3, 65, 5, 45, 8, 40, 5, 50,
      // Chain reaction spreading
      8, 30, 5, 35, 10, 25, 8, 30, 12, 22, 10, 28, 15, 18, 12, 22,
      // Wave of light propagating
      18, 15, 15, 18, 20, 12, 18, 15, 22, 10, 20, 12, 25, 8, 22, 10,
      // Full bloom x entire area glowing
      28, 8, 25, 10, 30, 6, 28, 8, 32, 5, 30, 6, 35, 5, 32, 6,
      // Pulsing rhythm x synchronized organisms
      25, 15, 25, 15, 25, 15, 30, 12, 30, 12, 30, 12, 25, 15, 25, 15,
      // Color shifting x different species joining
      20, 10, 35, 8, 15, 12, 40, 6, 18, 10, 38, 7, 20, 10, 35, 8,
      // Gradual dimming x energy fading
      25, 12, 20, 15, 18, 18, 15, 22, 12, 28, 10, 35, 8, 40,
      // Last flickers
      5, 50, 3, 70, 5, 45, 3, 80, 2, 100, 3, 60, 2, 120, 2, 150,
    ],
  },
  {
    slug: "lev-pressure-crush", label: "Pressure Crush", desc: "submersible hull failing under extreme depth pressure",
    pattern: [
      // Normal operation x steady hum
      10, 20, 10, 20, 10, 20, 10, 20, 10, 20, 10, 20,
      // First warning creak
      15, 15, 10, 20, 18, 12, 10, 22, 20, 10, 12, 18,
      // Rivets popping x sharp cracks
      35, 8, 10, 25, 40, 6, 8, 30, 45, 5, 10, 22, 38, 7,
      // Viewport cracking x spreading fracture
      25, 5, 30, 4, 25, 5, 35, 3, 28, 5, 40, 3, 30, 4,
      // Hull deformation x metal bending
      50, 4, 45, 5, 55, 3, 48, 4, 60, 3, 52, 4, 65, 2,
      // Emergency alarms x rapid warning
      15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5, 15, 5,
      // IMPLOSION x instantaneous catastrophic failure
      130, 2, 120, 2, 140, 2, 110, 2, 130, 2,
      // Shockwave x debris scatter
      80, 3, 60, 5, 70, 4, 50, 6, 60, 5, 40, 8, 50, 6,
      // Silence of the deep
      20, 30, 10, 50, 5, 80, 3, 120, 2, 200,
    ],
  },
  {
    slug: "lev-migration", label: "Migration", desc: "millions of creatures in synchronized deep-sea migration",
    pattern: [
      // First scouts x sparse movement
      5, 40, 8, 35, 5, 45, 10, 30, 8, 38, 5, 42,
      // Vanguard arriving x building density
      12, 25, 10, 28, 15, 22, 12, 26, 18, 18, 15, 22, 20, 16,
      // Main body x overwhelming numbers
      22, 12, 18, 15, 25, 10, 20, 12, 28, 8, 22, 10, 30, 8, 25, 10,
      // Peak density x wall of life
      32, 6, 28, 8, 35, 5, 30, 6, 38, 4, 32, 5, 40, 4, 35, 5,
      // Current created by mass movement
      42, 4, 38, 5, 45, 3, 40, 4, 48, 3, 42, 4, 45, 3, 40, 4,
      // Predators striking from edges
      60, 2, 35, 6, 55, 3, 38, 5, 65, 2, 32, 6, 58, 3, 35, 5,
      // Thinning x rear guard passing
      30, 8, 25, 10, 28, 8, 22, 12, 25, 10, 20, 14, 22, 12,
      // Stragglers x last few
      15, 20, 10, 28, 12, 22, 8, 30, 10, 25, 5, 40,
      // Empty ocean x eerie silence
      3, 60, 2, 80, 3, 55, 2, 100, 3, 70, 2, 120,
    ],
  },
  {
    slug: "lev-eruption-vent", label: "Black Smoker", desc: "hydrothermal vent eruption creating mineral chimney",
    pattern: [
      // Subsurface rumbling x magma chamber
      15, 30, 18, 25, 15, 32, 20, 22, 18, 28, 22, 20, 20, 25,
      // Pressure fracturing rock
      25, 15, 30, 12, 28, 15, 35, 10, 30, 12, 38, 8, 32, 12,
      // Initial breach x superheated water
      40, 5, 35, 8, 45, 4, 38, 6, 50, 3, 42, 5, 55, 3,
      // Full eruption x 400xC water blasting
      60, 3, 55, 4, 65, 2, 58, 3, 70, 2, 62, 3, 75, 2, 68, 3,
      // Mineral precipitation x chimney forming
      45, 8, 50, 6, 42, 10, 48, 7, 40, 12, 45, 8, 38, 14,
      // Steady state x continuous venting
      35, 10, 30, 12, 35, 10, 32, 11, 35, 10, 30, 12, 35, 10, 32, 11,
      // Chemical reactions x mineral deposits
      20, 15, 25, 12, 18, 18, 22, 14, 20, 16, 25, 12, 18, 18,
      // Ecosystem establishing x life finding heat
      10, 20, 15, 18, 12, 22, 18, 16, 15, 20, 12, 22, 10, 25,
      // Mature vent x rhythmic ancient pulse
      8, 30, 10, 25, 8, 32, 12, 22, 10, 28, 8, 32, 6, 40,
    ],
  },
];

const grades: G[] = [
  { slug: "surface", label: "Surface", vib: 0.5, gap: 1.8 },
  { slug: "mesopelagic", label: "Mesopelagic", vib: 0.75, gap: 1.35 },
  { slug: "bathyal", label: "Bathyal", vib: 1.0, gap: 1.0 },
  { slug: "abyssopelagic", label: "Abyssopelagic", vib: 1.5, gap: 0.6 },
  { slug: "hadopelagic", label: "Hadopelagic", vib: 2.2, gap: 0.35 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.015 + mi * 0.011;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const leviathanPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `lev-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} x ${theme.desc} x ${grade.label.toLowerCase()} depth`,
    }))
  )
);
