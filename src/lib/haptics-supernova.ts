import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "black_hole", slug: "singularity", label: "Singularity", desc: "gravitational collapse beyond event horizon" },
  { category: "black_hole", slug: "accretion", label: "Accretion Disk", desc: "superheated matter spiraling inward" },
  { category: "pulsar", slug: "magnetar", label: "Magnetar", desc: "ultra-magnetic neutron star pulse" },
  { category: "pulsar", slug: "millisecond", label: "Millisecond Pulsar", desc: "impossibly fast rotating beacon" },
  { category: "solar_flare", slug: "prominence", label: "Prominence", desc: "massive plasma arc eruption" },
  { category: "solar_flare", slug: "coronal-mass", label: "Coronal Mass", desc: "billion-ton plasma cloud ejection" },
  { category: "asteroid_belt", slug: "tumble", label: "Tumble", desc: "chaotic asteroid rotation and collision" },
  { category: "asteroid_belt", slug: "mining-blast", label: "Mining Blast", desc: "explosive resource extraction" },
  { category: "warp_drive", slug: "engage", label: "Warp Engage", desc: "spacetime bubble formation and launch" },
  { category: "warp_drive", slug: "drop-out", label: "Warp Drop", desc: "violent return to normal space" },
];

const motifs: M[] = [
  {
    slug: "sn-star-death", label: "Star Death", desc: "massive star collapsing into supernova explosion",
    pattern: [
      // Stable star — steady fusion
      15, 30, 12, 35, 15, 28, 18, 25, 15, 30, 12, 35,
      // Core running out of fuel — instability
      20, 22, 18, 25, 22, 20, 25, 18, 20, 22, 28, 15,
      // Iron core forming — death sentence
      30, 12, 25, 15, 32, 10, 28, 12, 35, 8, 30, 10,
      // Electron degeneracy failing
      38, 6, 32, 8, 40, 5, 35, 6, 42, 4, 38, 5,
      // CORE COLLAPSE — fraction of a second
      50, 2, 60, 2, 70, 2, 80, 2, 90, 2, 100, 2, 110, 2, 120, 2,
      // Bounce — neutron star forming
      140, 2, 130, 2, 120, 3, 100, 3,
      // SUPERNOVA EXPLOSION — outward shockwave
      150, 2, 130, 3, 140, 2, 120, 3, 130, 2, 110, 3, 120, 3,
      // Expanding nebula — debris cloud
      80, 5, 60, 8, 50, 10, 40, 15, 30, 20, 20, 30, 15, 40,
      // New elements seeding the cosmos
      10, 50, 8, 60, 5, 80, 3, 100, 2, 150,
    ],
  },
  {
    slug: "sn-black-hole-merge", label: "Black Hole Merger", desc: "two black holes spiraling into catastrophic collision",
    pattern: [
      // Distant orbit — slow gravitational dance
      20, 80, 18, 85, 20, 75, 22, 70, 20, 78,
      // Orbital decay — speeding up
      22, 60, 20, 65, 25, 55, 22, 58, 28, 50, 25, 52,
      // Closer — gravitational waves intensifying
      30, 40, 28, 42, 32, 35, 30, 38, 35, 30, 32, 32,
      // Inspiral — faster and faster
      35, 22, 32, 25, 38, 18, 35, 20, 40, 15, 38, 16,
      // Final plunge — screaming spacetime
      42, 10, 45, 8, 48, 6, 50, 5, 55, 4, 58, 3, 60, 2,
      // MERGER — spacetime itself ringing
      100, 2, 90, 3, 110, 2, 85, 3, 105, 2, 80, 3, 95, 2,
      // Ringdown — new black hole settling
      70, 5, 55, 8, 45, 12, 35, 18, 25, 25, 18, 35,
      // Gravitational wave propagating across universe
      12, 50, 8, 70, 5, 100, 3, 150, 2, 200,
    ],
  },
  {
    slug: "sn-warp-jump", label: "Warp Jump", desc: "engaging faster-than-light drive through folded spacetime",
    pattern: [
      // Pre-jump calculations — systems charging
      5, 30, 8, 25, 5, 32, 10, 20, 8, 28, 12, 18,
      // Warp core spooling — energy buildup
      15, 15, 18, 12, 22, 10, 25, 8, 30, 6, 35, 5,
      // Spacetime bubble forming — reality distortion
      38, 4, 35, 5, 42, 3, 38, 4, 45, 3, 40, 4, 48, 2,
      // ENGAGE — explosive acceleration
      80, 2, 90, 2, 100, 2, 110, 2, 120, 2, 130, 2,
      // In warp — reality streaking
      60, 3, 55, 4, 60, 3, 50, 5, 55, 4, 60, 3, 50, 5,
      // Turbulence — subspace distortions
      40, 3, 50, 2, 35, 4, 55, 2, 30, 5, 45, 3, 50, 2,
      // Approaching destination — deceleration
      45, 4, 40, 5, 35, 6, 30, 8, 25, 10, 20, 15,
      // DROP OUT — violent return to normal space
      100, 2, 80, 3, 60, 5, 40, 8, 25, 15,
      // Systems normalizing
      15, 20, 10, 30, 8, 40, 5, 50, 3, 80,
    ],
  },
  {
    slug: "sn-pulsar-beacon", label: "Pulsar Beacon", desc: "neutron star rotating with lighthouse precision for eternity",
    pattern: [
      // Spin-up from formation
      5, 50, 8, 45, 5, 52, 10, 40, 8, 48, 12, 35,
      // Accelerating rotation
      15, 28, 12, 32, 18, 22, 15, 28, 20, 18, 18, 22,
      // Approaching radio frequency
      22, 14, 20, 16, 25, 10, 22, 12, 28, 8, 25, 10,
      // Stable pulse — metronomic perfection
      30, 12, 30, 12, 30, 12, 30, 12, 30, 12, 30, 12, 30, 12, 30, 12,
      // Glitch — sudden spin-up event
      35, 8, 35, 8, 40, 5, 40, 5, 45, 3, 35, 8,
      // Return to stable
      32, 10, 30, 12, 30, 12, 30, 12, 30, 12,
      // Magnetospheric emission — particle jets
      50, 3, 30, 12, 50, 3, 30, 12, 50, 3, 30, 12,
      // Gradual slowdown over millennia
      28, 14, 25, 16, 22, 18, 20, 22, 18, 25, 15, 30,
      // Final fading — death of a lighthouse
      12, 35, 8, 45, 5, 60, 3, 80, 2, 120,
    ],
  },
  {
    slug: "sn-solar-storm", label: "Solar Storm", desc: "coronal mass ejection striking planetary magnetosphere",
    pattern: [
      // Solar surface — granulation bubbling
      10, 15, 12, 12, 10, 18, 15, 10, 12, 15, 10, 18,
      // Sunspot forming — magnetic field tangling
      18, 12, 15, 15, 20, 10, 18, 12, 22, 8, 20, 10,
      // Magnetic reconnection — SNAP
      5, 3, 40, 2, 55, 2, 70, 2, 85, 2,
      // CME launch — billion-ton plasma
      90, 3, 80, 4, 95, 2, 85, 3, 100, 2, 90, 3,
      // Traveling through solar system — 3 days
      50, 10, 45, 12, 50, 10, 42, 14, 48, 10, 45, 12,
      // Magnetosphere compression — shield bending
      55, 5, 50, 6, 60, 4, 55, 5, 65, 3, 58, 4,
      // IMPACT — geomagnetic storm
      80, 2, 70, 3, 85, 2, 65, 4, 75, 3, 60, 4,
      // Aurora — charged particles cascading
      20, 10, 25, 8, 18, 12, 22, 10, 28, 6, 20, 10, 25, 8,
      // Storm subsiding
      15, 15, 12, 20, 10, 25, 8, 30, 5, 40, 3, 60,
    ],
  },
  {
    slug: "sn-asteroid-collision", label: "Asteroid Collision", desc: "planet-killer asteroid impact extinction event",
    pattern: [
      // Detection — faint dot in telescope
      3, 100, 5, 80, 3, 110, 5, 75,
      // Tracking — orbit calculations
      8, 40, 10, 35, 8, 42, 12, 30, 10, 38,
      // Confirmation — it's coming
      15, 20, 18, 18, 22, 15, 25, 12, 30, 10,
      // Entering atmosphere — fireball
      35, 6, 40, 5, 45, 4, 50, 3, 55, 3, 60, 2, 65, 2,
      // Air burst shockwave
      80, 2, 70, 3, 75, 2, 65, 3,
      // GROUND IMPACT — beyond comprehension
      150, 2, 140, 2, 150, 2, 130, 2, 140, 2, 120, 2,
      // Ejecta curtain — material thrown into space
      100, 3, 80, 4, 90, 3, 70, 5, 80, 4, 60, 6,
      // Seismic waves circling the globe
      50, 8, 45, 10, 50, 8, 42, 12, 48, 8, 40, 12,
      // Firestorm — atmosphere igniting
      35, 5, 40, 4, 30, 6, 38, 5, 28, 7, 35, 5,
      // Impact winter — silence falling
      20, 20, 15, 30, 10, 40, 8, 50, 5, 70, 3, 100, 2, 150,
    ],
  },
  {
    slug: "sn-nebula-birth", label: "Nebula Birth", desc: "stellar nursery collapsing into new star formation",
    pattern: [
      // Gas cloud — vast and diffuse
      3, 60, 5, 50, 3, 65, 5, 48, 8, 40, 5, 55,
      // Shockwave trigger — nearby supernova
      30, 5, 25, 8, 35, 4, 28, 6, 40, 3,
      // Compression wave — density increasing
      10, 35, 12, 30, 15, 25, 12, 32, 18, 20, 15, 25,
      // Fragmentation — clumps forming
      20, 15, 18, 18, 22, 12, 20, 15, 25, 10, 22, 12,
      // Gravitational collapse — protostar forming
      28, 8, 25, 10, 30, 6, 28, 8, 35, 5, 30, 6,
      // Accretion disk — matter spiraling
      20, 6, 25, 5, 20, 6, 28, 4, 22, 6, 30, 4, 25, 5,
      // T Tauri phase — violent stellar youth
      40, 4, 35, 5, 45, 3, 38, 4, 50, 3, 42, 4,
      // Protoplanetary disk — worlds forming
      15, 12, 18, 10, 15, 14, 20, 8, 18, 10, 22, 8,
      // Hydrogen ignition — a star is born
      55, 3, 50, 4, 60, 2, 55, 3, 65, 2, 60, 3, 70, 2,
      // Stable fusion — new sun shining
      30, 15, 25, 18, 20, 22, 15, 28, 10, 35, 8, 45,
    ],
  },
  {
    slug: "sn-gamma-burst", label: "Gamma Burst", desc: "most energetic explosion in the universe since big bang",
    pattern: [
      // Hypernova core collapse — milliseconds
      10, 2, 20, 2, 30, 2, 40, 2, 50, 2, 60, 2, 70, 2, 80, 2,
      // Relativistic jet forming
      90, 2, 100, 2, 110, 2, 120, 2, 130, 2, 140, 2,
      // JET BREAKOUT — piercing the star
      150, 2, 140, 2, 150, 2, 130, 2, 140, 2, 120, 2,
      // Gamma ray beam — crossing galaxies
      100, 3, 110, 2, 105, 3, 115, 2, 100, 3,
      // Afterglow — X-ray to radio
      80, 4, 70, 5, 60, 6, 50, 8, 40, 10,
      // Expanding remnant — weeks later
      30, 12, 25, 15, 20, 18, 15, 22, 12, 28,
      // Interstellar medium illuminated
      10, 35, 8, 40, 5, 50, 3, 65,
      // Echo light — reaching distant worlds
      5, 80, 3, 100, 5, 70, 3, 90, 2, 120,
      // Cosmic silence returns
      2, 150, 2, 200,
    ],
  },
  {
    slug: "sn-dyson-activate", label: "Dyson Activation", desc: "megastructure surrounding a star powering up for first time",
    pattern: [
      // Final panel placement — construction complete
      15, 30, 18, 25, 15, 32, 20, 22, 18, 28,
      // Systems initializing — cascade boot
      8, 15, 10, 12, 12, 10, 15, 8, 18, 6, 22, 5, 25, 4,
      // Energy collectors aligning — focusing
      30, 8, 28, 10, 32, 6, 30, 8, 35, 5, 32, 6,
      // First energy capture — trickle becoming river
      20, 10, 25, 8, 30, 6, 35, 5, 40, 4, 45, 3, 50, 3,
      // Power grid activating — civilization-scale energy
      55, 3, 50, 4, 58, 2, 52, 3, 60, 2, 55, 3, 62, 2,
      // Full operational capacity — Type II civilization
      65, 2, 60, 3, 68, 2, 62, 3, 70, 2, 65, 2,
      // Energy beam transmission — powering worlds
      45, 5, 50, 4, 45, 5, 55, 3, 48, 5, 52, 4,
      // Stable operation — eternal harvest
      35, 10, 30, 12, 35, 10, 30, 12, 35, 10, 30, 12,
      // Power fluctuation — star hiccup
      50, 3, 30, 8, 55, 2, 25, 10, 35, 6,
      // Restabilization — perfect harmony with star
      30, 12, 25, 15, 20, 18, 15, 22, 10, 30, 8, 40,
    ],
  },
  {
    slug: "sn-time-dilation", label: "Time Dilation", desc: "approaching event horizon where time itself stops",
    pattern: [
      // Normal time — regular heartbeat
      20, 30, 20, 30, 20, 30, 20, 30,
      // Approaching gravity well — subtle stretching
      20, 32, 20, 35, 20, 38, 20, 42,
      // Time slowing noticeably
      20, 48, 20, 55, 20, 65, 20, 78,
      // Extreme dilation — moments becoming hours
      20, 95, 20, 120, 20, 150,
      // Spaghettification — tidal forces
      25, 100, 15, 50, 30, 80, 10, 40, 35, 60,
      // Crossing event horizon — point of no return
      40, 30, 45, 25, 50, 20, 55, 15, 60, 10,
      // Inside — time has no meaning
      70, 5, 60, 8, 75, 4, 55, 10, 80, 3, 50, 12,
      // Approaching singularity
      90, 2, 80, 3, 100, 2, 75, 4, 110, 2, 70, 5,
      // Unknown — beyond physics
      120, 2, 100, 3, 130, 2, 90, 4, 140, 2,
      // ... 
      3, 200, 2, 300,
    ],
  },
];

const grades: G[] = [
  { slug: "photon", label: "Photon", vib: 0.45, gap: 2.0 },
  { slug: "plasma", label: "Plasma", vib: 0.72, gap: 1.4 },
  { slug: "fusion", label: "Fusion", vib: 1.0, gap: 1.0 },
  { slug: "quasar", label: "Quasar", vib: 1.5, gap: 0.6 },
  { slug: "hypernova", label: "Hypernova", vib: 2.3, gap: 0.3 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.014 + mi * 0.013;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const supernovaPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `sn-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} — ${theme.desc} — ${grade.label.toLowerCase()} intensity`,
    }))
  )
);
