import type { HapticPreset } from "./haptics";

/**
 * Ultra-long, extraordinary haptic presets.
 * These are creative, immersive, minute-long vibration experiences.
 */
export const ultraPresets: HapticPreset[] = [

  // ===== EPIC NARRATIVES — Full story arcs told through vibration =====

  {
    type: "epic-sunrise",
    label: "Sunrise",
    category: "nature",
    pattern: [
      2, 500, 3, 400, 5, 350, 8, 300, 12, 280, 16, 260, 20, 240, 25, 220,
      30, 200, 35, 180, 40, 160, 45, 140, 50, 120, 55, 100, 60, 80, 65, 60,
      70, 50, 75, 40, 80, 30, 85, 25, 90, 20, 95, 15, 100, 10, 100, 500,
      80, 200, 60, 200, 40, 200, 20, 500
    ],
    description: "Full sunrise from first light to golden hour — 60s journey"
  },

  {
    type: "epic-thunderstorm",
    label: "Thunderstorm",
    category: "weather",
    pattern: [
      // Rain starts
      3, 30, 3, 25, 3, 35, 3, 20, 3, 40, 3, 25, 3, 30, 3, 35, 3, 20, 3, 25,
      // Rain intensifies
      5, 20, 5, 15, 5, 20, 5, 15, 5, 20, 5, 15, 8, 15, 8, 12, 8, 15, 8, 12,
      // First distant thunder
      3, 800,
      // Crack
      100, 30, 60, 40, 30, 60, 15,
      // More rain
      5, 15, 8, 12, 5, 18, 8, 10, 5, 15, 8, 12, 10, 10, 8, 15,
      // Lightning close
      3, 200,
      // BOOM
      150, 20, 120, 15, 100, 20, 80, 25, 60, 30, 40, 40, 25, 50, 15, 60, 8,
      // Rain continues heavy
      10, 10, 12, 8, 10, 10, 15, 8, 10, 12, 8, 10, 12, 10, 10, 12,
      // Another rumble
      3, 400, 80, 20, 60, 30, 40, 40, 20, 80,
      // Rain easing
      8, 15, 5, 20, 8, 15, 5, 25, 3, 30, 5, 25, 3, 35, 3, 40,
      // Gentle fade
      3, 50, 2, 60, 2, 80, 2, 100, 2, 200
    ],
    description: "Full thunderstorm — distant rumble to downpour to calm — 50s+"
  },

  {
    type: "epic-ocean-meditation",
    label: "Ocean Meditation",
    category: "wellness",
    pattern: [
      // Wave 1 — gentle
      10, 40, 20, 30, 30, 25, 40, 20, 50, 15, 40, 20, 30, 25, 20, 30, 10, 800,
      // Wave 2 — building
      15, 35, 25, 28, 35, 22, 50, 18, 60, 14, 50, 18, 35, 22, 25, 28, 15, 700,
      // Wave 3 — strong
      20, 30, 30, 25, 45, 20, 60, 15, 75, 12, 80, 12, 70, 15, 55, 20, 40, 25, 25, 30, 15, 600,
      // Wave 4 — crashing
      25, 25, 40, 20, 55, 15, 70, 12, 90, 10, 100, 8, 90, 10, 70, 15, 50, 20, 35, 25, 20, 30, 10, 500,
      // Wave 5 — receding
      15, 35, 25, 30, 40, 25, 55, 20, 65, 18, 55, 20, 40, 25, 25, 30, 15, 600,
      // Wave 6 — gentle final
      10, 40, 18, 35, 28, 28, 38, 22, 45, 20, 38, 22, 28, 28, 18, 35, 10, 800,
      // Stillness
      5, 200, 3, 300, 2, 500
    ],
    description: "Six ocean waves building and receding — deep relaxation — 55s"
  },

  {
    type: "epic-rocket-launch",
    label: "Rocket Launch",
    category: "sci_fi",
    pattern: [
      // Countdown beeps
      30, 970,
      30, 970,
      30, 970,
      // Ignition sequence
      5, 100, 8, 80, 12, 60, 18, 50, 25, 40, 35, 30, 45, 25,
      // Engine rumble building
      50, 20, 55, 18, 60, 15, 65, 12, 70, 10, 75, 10, 80, 8, 85, 8,
      // Full thrust — sustained heavy vibration
      90, 8, 95, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5,
      100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5,
      // Max-Q turbulence
      80, 3, 100, 3, 70, 3, 100, 3, 60, 3, 100, 3, 80, 3, 100, 3,
      90, 3, 100, 3, 75, 3, 100, 3, 85, 3, 100, 3, 95, 3, 100, 3,
      // Through atmosphere — smoothing out
      100, 5, 90, 8, 80, 10, 70, 12, 60, 15, 50, 20, 40, 25, 30, 30,
      // Engine cutoff — silence of space
      20, 40, 10, 60, 5, 100, 3, 200, 2, 500,
      // Orbital insertion gentle burn
      15, 50, 15, 50, 15, 50, 15, 50,
      // Coasting — silence
      2, 1000,
      // Mission success confirmation
      20, 80, 30, 80, 50, 200, 30
    ],
    description: "Full rocket launch from countdown to orbit — 60s experience"
  },

  {
    type: "epic-heartbeat-life",
    label: "Heartbeat of Life",
    category: "wellness",
    pattern: [
      // Resting heartbeat — 60bpm
      40, 100, 60, 800,
      40, 100, 60, 800,
      40, 100, 60, 800,
      // Walking — 80bpm
      40, 100, 55, 555,
      40, 100, 55, 555,
      40, 100, 55, 555,
      40, 100, 55, 555,
      // Jogging — 120bpm
      35, 80, 50, 335,
      35, 80, 50, 335,
      35, 80, 50, 335,
      35, 80, 50, 335,
      35, 80, 50, 335,
      35, 80, 50, 335,
      // Sprinting — 170bpm
      30, 60, 45, 218,
      30, 60, 45, 218,
      30, 60, 45, 218,
      30, 60, 45, 218,
      30, 60, 45, 218,
      30, 60, 45, 218,
      30, 60, 45, 218,
      30, 60, 45, 218,
      // Peak — 190bpm
      25, 50, 40, 201,
      25, 50, 40, 201,
      25, 50, 40, 201,
      25, 50, 40, 201,
      25, 50, 40, 201,
      25, 50, 40, 201,
      // Cooling down — 140bpm
      35, 70, 50, 274,
      35, 70, 50, 274,
      35, 70, 50, 274,
      35, 70, 50, 274,
      // Recovery — 90bpm
      40, 90, 55, 482,
      40, 90, 55, 482,
      40, 90, 55, 482,
      // Back to resting
      40, 100, 60, 800,
      40, 100, 60, 800
    ],
    description: "Heartbeat journey from rest to sprint and back — 55s"
  },

  {
    type: "epic-earthquake-full",
    label: "Major Earthquake",
    category: "effects",
    pattern: [
      // P-waves — subtle warning
      3, 200, 3, 150, 5, 120, 5, 100, 8, 80, 8, 60, 10, 50,
      // S-waves arrive — things start shaking
      15, 30, 20, 25, 25, 20, 30, 18, 40, 15, 50, 12, 60, 10,
      // Main quake — intense
      70, 8, 80, 5, 90, 5, 100, 3, 80, 5, 100, 3, 70, 5, 100, 3,
      90, 3, 100, 3, 80, 3, 100, 3, 90, 3, 100, 3, 85, 3, 100, 3,
      // Sustained shaking
      100, 5, 90, 3, 100, 5, 80, 5, 100, 3, 90, 5, 100, 5, 85, 3,
      100, 5, 90, 3, 100, 5, 80, 5, 100, 3, 90, 5, 100, 5, 85, 3,
      // Peak intensity
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      // Subsiding
      90, 5, 80, 8, 70, 10, 60, 12, 50, 15, 40, 20, 30, 25, 20, 30,
      // Aftershock 1
      15, 200,
      60, 10, 70, 8, 60, 10, 50, 15, 40, 20, 30, 30, 20, 40,
      // Silence
      10, 500,
      // Aftershock 2 — smaller
      40, 15, 50, 12, 40, 15, 30, 20, 20, 30, 10, 50,
      // Final settling
      5, 100, 3, 200, 2, 400
    ],
    description: "Full earthquake with P-waves, main shock, and aftershocks — 45s"
  },

  {
    type: "epic-galaxy-birth",
    label: "Galaxy Birth",
    category: "sci_fi",
    pattern: [
      // Void — near silence
      2, 1000, 2, 800, 3, 600,
      // First quantum fluctuations
      3, 200, 2, 300, 5, 150, 3, 250, 5, 180, 8, 120,
      // Matter coalescing
      5, 100, 8, 80, 10, 60, 12, 50, 15, 40, 18, 35, 20, 30,
      // Stellar ignition — first stars
      25, 25, 30, 20, 40, 15, 50, 12, 60, 10,
      // Star formation chain reaction
      70, 8, 60, 5, 80, 8, 50, 5, 90, 8, 40, 5, 100, 8,
      // Supernova explosions
      100, 3, 30, 50, 100, 3, 20, 80, 100, 3, 15, 100,
      // Nebulae forming
      30, 30, 40, 25, 50, 20, 60, 18, 50, 20, 40, 25, 30, 30,
      // Galaxy spinning — rhythmic
      20, 20, 30, 15, 40, 12, 50, 10, 40, 12, 30, 15, 20, 20,
      20, 20, 30, 15, 40, 12, 50, 10, 40, 12, 30, 15, 20, 20,
      // Stabilizing — steady rotation
      25, 18, 35, 14, 45, 12, 35, 14, 25, 18,
      25, 18, 35, 14, 45, 12, 35, 14, 25, 18,
      // Final cosmic harmony
      20, 25, 30, 20, 40, 15, 50, 200,
      30, 100, 20, 200, 10, 500
    ],
    description: "Birth of a galaxy from void to cosmic harmony — 50s"
  },

  {
    type: "epic-dragon-flight",
    label: "Dragon Flight",
    category: "cinematic",
    pattern: [
      // Dragon awakening — deep rumble
      30, 80, 40, 60, 50, 50, 60, 40,
      // Roar
      100, 5, 90, 5, 80, 5, 70, 8, 60, 10, 50, 15, 40, 20, 30, 30,
      // Wing beats — takeoff
      60, 300, 60, 280, 60, 260, 60, 240,
      // Gaining altitude — faster wing beats
      55, 220, 55, 200, 50, 180, 50, 160,
      // Soaring — smooth glide
      15, 100, 20, 80, 25, 60, 30, 50, 25, 60, 20, 80, 15, 100,
      // Dive attack
      20, 30, 30, 25, 40, 20, 50, 15, 60, 12, 70, 10, 80, 8, 90, 5, 100, 5,
      // Fire breath
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      80, 5, 60, 8, 40, 10, 20, 15,
      // Pull up from dive
      80, 10, 70, 12, 60, 15, 50, 20, 40, 25,
      // Gliding calmly
      15, 150, 20, 120, 25, 100, 20, 120, 15, 150,
      // Landing — heavy wing beats
      70, 350, 75, 300, 80, 250,
      // Touchdown
      100, 10, 80, 15, 60, 20, 40, 30, 20, 50, 10, 100,
      // Settling — tail thud
      50, 200, 30, 500
    ],
    description: "Full dragon flight — awakening, soaring, fire breath, landing — 55s"
  },

  {
    type: "epic-deep-dive",
    label: "Deep Ocean Dive",
    category: "nature",
    pattern: [
      // Surface splash
      50, 30, 40, 20, 30, 25, 20, 30,
      // Descending — pressure building slowly
      10, 100, 12, 90, 15, 80, 18, 70, 20, 60, 22, 55, 25, 50,
      // Passing fish schools — light taps
      5, 30, 3, 20, 5, 30, 3, 20, 5, 30,
      // Deeper — creaking pressure
      28, 45, 30, 40, 35, 35, 38, 30, 40, 28,
      // Bioluminescence flickers
      3, 40, 2, 50, 3, 35, 2, 45, 3, 30, 2, 55, 3, 40, 2, 60,
      // Whale song in distance
      20, 200, 30, 150, 40, 100, 50, 80, 40, 100, 30, 150, 20, 200,
      // Abyssal zone — heavy pressure
      50, 25, 55, 22, 60, 20, 65, 18, 70, 15, 75, 12,
      // Hydrothermal vent rumble
      80, 10, 90, 8, 100, 5, 100, 5, 100, 5, 90, 8, 80, 10,
      70, 12, 60, 15, 50, 20,
      // Discovery pulse — finding something ancient
      3, 300,
      100, 10, 80, 15, 100, 10, 80, 15, 100, 10,
      // Ascending slowly
      60, 20, 55, 25, 50, 30, 45, 35, 40, 40, 35, 50, 30, 60,
      25, 70, 20, 80, 15, 100, 10, 120, 8, 150,
      // Surface break
      60, 20, 40, 30, 20, 50, 10, 200
    ],
    description: "Deep sea dive — surface to abyss and back — 50s"
  },

  {
    type: "epic-time-machine",
    label: "Time Machine",
    category: "sci_fi",
    pattern: [
      // Powering up
      3, 100, 5, 80, 8, 60, 10, 50, 15, 40, 20, 30, 25, 25,
      // Temporal field building — oscillating
      30, 20, 10, 20, 30, 20, 10, 20, 30, 20, 10, 20,
      35, 18, 12, 18, 35, 18, 12, 18, 35, 18, 12, 18,
      40, 15, 15, 15, 40, 15, 15, 15, 40, 15, 15, 15,
      // Faster oscillation
      45, 10, 20, 10, 45, 10, 20, 10, 45, 10, 20, 10,
      50, 8, 25, 8, 50, 8, 25, 8, 50, 8, 25, 8,
      // Critical mass
      60, 5, 30, 5, 60, 5, 30, 5, 70, 5, 35, 5, 70, 5, 35, 5,
      80, 3, 40, 3, 80, 3, 40, 3, 90, 3, 45, 3, 90, 3, 45, 3,
      // TIME JUMP — massive burst
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      // Temporal turbulence
      80, 5, 30, 5, 90, 3, 20, 8, 70, 5, 40, 3, 100, 3, 10, 10,
      60, 5, 50, 5, 80, 3, 20, 8, 90, 3, 30, 5, 70, 5,
      // Stabilizing in new era
      50, 10, 40, 15, 30, 20, 25, 30, 20, 40, 15, 50,
      10, 80, 8, 100, 5, 150, 3, 200, 2, 500,
      // Arrival confirmation
      20, 80, 20, 80, 40, 200, 20
    ],
    description: "Time machine activation, temporal jump, and arrival — 50s"
  },

  {
    type: "epic-battle-sequence",
    label: "Battle Sequence",
    category: "games",
    pattern: [
      // War drums approach
      40, 400, 40, 400, 40, 200, 20, 200,
      40, 300, 40, 300, 40, 150, 20, 150,
      40, 200, 40, 200, 40, 100, 20, 100,
      // Charge!
      60, 50, 60, 50, 60, 50, 60, 50,
      // Clash of swords
      80, 10, 30, 20, 80, 10, 20, 30, 80, 10, 40, 15,
      70, 12, 30, 20, 80, 8, 25, 25, 90, 8, 20, 20,
      // Arrows flying
      5, 8, 5, 8, 5, 8, 5, 8, 5, 8, 5, 8, 5, 8, 5, 8,
      // Heavy impacts
      100, 15, 60, 30, 100, 10, 50, 40,
      // Shield blocks
      30, 15, 80, 10, 30, 15, 80, 10, 30, 15, 80, 10,
      // Magic spell charging
      5, 20, 10, 18, 15, 15, 20, 12, 30, 10, 40, 8, 50, 5, 60, 3,
      // Spell explosion
      100, 3, 100, 3, 100, 3, 80, 5, 60, 8, 40, 10, 20, 15,
      // Victory fanfare
      30, 100, 40, 80, 50, 60,
      60, 40, 70, 30, 80, 200,
      50, 100, 30, 200
    ],
    description: "Full medieval battle from war drums to victory — 45s"
  },

  {
    type: "epic-rainstorm-window",
    label: "Rain on Window",
    category: "nature",
    pattern: [
      // Single drops
      3, 300, 3, 250, 3, 400, 3, 200, 3, 350,
      // More frequent
      3, 150, 3, 120, 3, 180, 3, 100, 3, 130, 3, 160, 3, 90, 3, 140,
      // Light rain
      3, 60, 3, 50, 3, 70, 3, 45, 3, 55, 3, 65, 3, 40, 3, 50, 3, 60,
      3, 35, 3, 45, 3, 55, 3, 30, 3, 40, 3, 50, 3, 35, 3, 45,
      // Steady rain
      3, 25, 5, 22, 3, 28, 5, 20, 3, 25, 5, 22, 3, 28, 5, 18,
      3, 25, 5, 20, 3, 22, 5, 25, 3, 20, 5, 22, 3, 25, 5, 20,
      // Heavy — gusts hit window
      8, 15, 5, 18, 8, 12, 5, 20, 10, 10, 5, 15, 8, 12, 10, 10,
      // Wind gust
      15, 8, 12, 10, 15, 8, 10, 12, 15, 8, 12, 10, 8, 15,
      // Easing
      5, 20, 3, 25, 5, 22, 3, 30, 5, 25, 3, 35, 3, 40,
      // Dripping
      3, 80, 3, 120, 3, 150, 3, 200, 3, 300, 3, 500
    ],
    description: "Rain hitting a window — single drops to downpour to dripping — 50s"
  },

  {
    type: "epic-factory-machine",
    label: "Factory Machine",
    category: "mechanical",
    pattern: [
      // Startup sequence
      10, 200, 15, 180, 20, 160, 25, 140,
      // Engine cycling
      30, 120, 35, 100, 40, 80, 45, 60,
      // Machine running — rhythmic
      50, 40, 20, 40, 50, 40, 20, 40,
      50, 40, 20, 40, 50, 40, 20, 40,
      50, 35, 20, 35, 50, 35, 20, 35,
      50, 35, 20, 35, 50, 35, 20, 35,
      // Stamping press
      80, 200, 80, 200, 80, 200, 80, 200,
      // Conveyor belt
      15, 30, 15, 30, 15, 30, 15, 30, 15, 30, 15, 30, 15, 30, 15, 30,
      // Drill sequence
      5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5,
      5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5,
      // Hydraulic press
      10, 30, 15, 25, 20, 20, 30, 15, 50, 10, 80, 5, 100, 200,
      // Cooling down
      80, 10, 60, 15, 50, 20, 40, 30, 30, 40, 20, 60, 15, 80,
      // Shutdown
      10, 100, 8, 150, 5, 200, 3, 400
    ],
    description: "Industrial factory machine — startup to shutdown — 50s"
  },

  {
    type: "epic-campfire",
    label: "Campfire Night",
    category: "nature",
    pattern: [
      // Striking match
      5, 30, 10,
      // Small flame catching
      3, 40, 5, 35, 3, 45, 5, 30, 8, 25,
      // Kindling crackling
      3, 20, 5, 15, 3, 25, 8, 12, 3, 30, 5, 18, 8, 10, 3, 22,
      // Fire growing
      10, 15, 5, 20, 12, 12, 8, 18, 15, 10, 5, 22, 10, 15, 8, 18,
      // Steady burning
      12, 12, 5, 18, 15, 10, 8, 15, 12, 12, 5, 20, 10, 14, 8, 16,
      12, 12, 5, 18, 15, 10, 8, 15, 12, 12, 5, 20, 10, 14, 8, 16,
      // Pop! — log shifting
      30, 60,
      // Crackling continues
      12, 12, 5, 18, 15, 10, 8, 15, 12, 12, 5, 20, 10, 14, 8, 16,
      // Another pop
      25, 80,
      // Embers floating
      3, 30, 2, 40, 3, 35, 2, 45, 3, 50, 2, 60,
      // Fire dying down
      8, 18, 5, 22, 8, 20, 5, 25, 5, 28, 3, 30, 5, 35, 3, 40,
      // Last embers
      3, 50, 2, 60, 3, 70, 2, 80, 2, 100, 2, 150, 2, 200, 2, 400
    ],
    description: "Campfire from match strike to last embers — 45s"
  },

  {
    type: "epic-train-journey",
    label: "Train Journey",
    category: "mechanical",
    pattern: [
      // Whistle
      60, 300, 80, 200,
      // Starting — slow chugging
      30, 200, 20, 200, 30, 180, 20, 180,
      30, 160, 20, 160, 30, 140, 20, 140,
      // Accelerating
      30, 120, 20, 120, 30, 100, 20, 100,
      30, 80, 20, 80, 30, 60, 20, 60,
      // Full speed — rhythmic clacking
      25, 50, 15, 50, 25, 50, 15, 50,
      25, 50, 15, 50, 25, 50, 15, 50,
      25, 50, 15, 50, 25, 50, 15, 50,
      25, 50, 15, 50, 25, 50, 15, 50,
      // Crossing junction — double clack
      35, 30, 35, 50, 15, 50,
      35, 30, 35, 50, 15, 50,
      // Back to normal
      25, 50, 15, 50, 25, 50, 15, 50,
      25, 50, 15, 50, 25, 50, 15, 50,
      // Slowing for station
      25, 60, 15, 60, 25, 70, 15, 70,
      25, 80, 15, 80, 25, 100, 15, 100,
      25, 120, 15, 120, 25, 150, 15, 150,
      // Brakes
      40, 30, 35, 35, 30, 40, 25, 50, 20, 60, 15, 80,
      // Stop
      10, 100, 5, 300,
      // Doors opening
      15, 50, 10, 200
    ],
    description: "Full train journey — departure to arrival — 55s"
  },

  {
    type: "epic-aurora-borealis",
    label: "Aurora Borealis",
    category: "nature",
    pattern: [
      // Faint shimmer begins
      2, 200, 3, 180, 2, 220, 3, 160, 5, 140,
      // Gentle waves of light
      8, 100, 12, 80, 18, 60, 25, 50, 30, 40, 35, 35, 30, 40, 25, 50, 18, 60, 12, 80, 8, 100,
      // Second wave — stronger
      10, 80, 15, 60, 22, 45, 30, 35, 40, 28, 50, 22, 55, 20, 50, 22, 40, 28, 30, 35, 22, 45, 15, 60,
      // Dancing curtains
      20, 30, 35, 20, 20, 30, 40, 18, 20, 30, 45, 15, 20, 30, 40, 18, 20, 30, 35, 20,
      // Intense display
      30, 20, 50, 15, 30, 20, 60, 12, 30, 20, 70, 10, 30, 20, 60, 12, 30, 20, 50, 15,
      // Coronal burst
      80, 8, 60, 10, 80, 8, 50, 12, 80, 8, 40, 15, 80, 8, 50, 12, 80, 8,
      // Fading gracefully
      60, 15, 50, 20, 40, 25, 30, 30, 22, 40, 15, 50, 10, 60, 8, 80, 5, 100,
      // Last flickers
      3, 150, 5, 120, 3, 200, 2, 300, 2, 500
    ],
    description: "Northern lights dancing across the sky — 50s"
  },

  {
    type: "epic-morse-message",
    label: "Morse Code SOS ∞",
    category: "communication",
    pattern: [
      // S: ...
      20, 60, 20, 60, 20,
      140,
      // O: ---
      60, 60, 60, 60, 60,
      140,
      // S: ...
      20, 60, 20, 60, 20,
      420,
      // H: ....
      20, 60, 20, 60, 20, 60, 20,
      140,
      // E: .
      20,
      140,
      // L: .-..
      20, 60, 60, 60, 20, 60, 20,
      140,
      // P: .--.
      20, 60, 60, 60, 60, 60, 20,
      420,
      // S: ...
      20, 60, 20, 60, 20,
      140,
      // O: ---
      60, 60, 60, 60, 60,
      140,
      // S: ...
      20, 60, 20, 60, 20,
      420,
      // Repeat SOS urgent
      20, 40, 20, 40, 20, 100,
      60, 40, 60, 40, 60, 100,
      20, 40, 20, 40, 20, 300,
      // Final desperate SOS
      20, 30, 20, 30, 20, 80,
      60, 30, 60, 30, 60, 80,
      20, 30, 20, 30, 20
    ],
    description: "Morse code: SOS HELP SOS — increasingly urgent — 30s"
  },

  {
    type: "epic-dj-set",
    label: "DJ Set",
    category: "dance",
    pattern: [
      // Intro — build with hi-hats
      3, 60, 3, 60, 3, 60, 3, 60, 3, 60, 3, 60, 3, 60, 3, 60,
      // Adding kick
      30, 60, 3, 60, 15, 60, 3, 60,
      30, 60, 3, 60, 15, 60, 3, 60,
      // Full beat
      30, 40, 3, 40, 15, 40, 3, 40, 30, 40, 3, 40, 15, 40, 3, 40,
      30, 40, 3, 40, 15, 40, 3, 40, 30, 40, 3, 40, 15, 40, 3, 40,
      // Build up — snare roll
      15, 30, 15, 30, 15, 25, 15, 25, 15, 20, 15, 20, 15, 15, 15, 15,
      15, 12, 15, 12, 15, 10, 15, 10, 15, 8, 15, 8, 15, 5, 15, 5,
      // DROP
      100, 5, 80, 40, 3, 40, 15, 40,
      100, 5, 80, 40, 3, 40, 15, 40,
      100, 5, 80, 40, 3, 40, 15, 40,
      100, 5, 80, 40, 3, 40, 15, 40,
      // Breakdown — bass wobble
      50, 20, 30, 20, 50, 20, 30, 20, 60, 18, 35, 18, 60, 18, 35, 18,
      70, 15, 40, 15, 70, 15, 40, 15, 80, 12, 45, 12, 80, 12, 45, 12,
      // Second build
      20, 20, 20, 18, 20, 15, 20, 12, 20, 10, 20, 8, 20, 5, 20, 5,
      // Second DROP — harder
      100, 3, 100, 40, 3, 40, 20, 40,
      100, 3, 100, 40, 3, 40, 20, 40,
      100, 3, 100, 40, 3, 40, 20, 40,
      100, 3, 100, 40, 3, 40, 20, 40,
      // Outro — fading beat
      30, 50, 3, 50, 15, 50, 3, 50,
      25, 60, 3, 60, 12, 60, 3, 60,
      20, 80, 3, 80, 10, 80, 3, 80,
      15, 100, 3, 100, 8, 100, 3, 200
    ],
    description: "Full DJ set — intro, build, drop, breakdown, second drop, outro — 55s"
  },

  {
    type: "epic-volcano-eruption",
    label: "Volcano Eruption",
    category: "effects",
    pattern: [
      // Seismic tremors
      5, 80, 8, 60, 5, 100, 10, 50, 8, 70, 12, 40,
      // Ground shaking more
      15, 30, 20, 25, 15, 35, 25, 20, 20, 30, 30, 18,
      // Rumbling deep
      40, 15, 50, 12, 60, 10, 70, 8, 80, 8, 90, 5,
      // PRE-ERUPTION SURGE
      100, 5, 90, 5, 100, 5, 90, 5, 100, 3, 100, 3, 100, 3,
      // ERUPTION — massive sustained
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      // Lava flow — heavy sustained
      80, 8, 90, 5, 80, 8, 85, 5, 80, 8, 90, 5, 85, 5, 80, 8,
      // Pyroclastic flow
      100, 3, 80, 3, 100, 3, 70, 5, 100, 3, 60, 5, 100, 3, 50, 8,
      // Debris falling
      40, 30, 60, 20, 30, 40, 50, 25, 20, 50, 40, 30,
      // Lava cooling — crackling
      20, 20, 15, 25, 10, 30, 15, 25, 8, 35, 12, 28, 8, 35,
      // Settling
      10, 40, 8, 50, 5, 60, 5, 80, 3, 100, 3, 150, 2, 300
    ],
    description: "Full volcanic eruption — tremors to pyroclastic flow — 45s"
  },

  {
    type: "epic-horror-haunted",
    label: "Haunted House",
    category: "horror",
    pattern: [
      // Creaking door
      5, 30, 8, 25, 12, 20, 15, 18, 12, 25, 8, 30, 5, 40,
      // Silence... footsteps approach
      2, 500,
      10, 300, 10, 280, 10, 260, 10, 240,
      // Something brushes past
      3, 20, 5, 15, 8, 10, 5, 15, 3, 200,
      // Whispers
      2, 30, 3, 25, 2, 35, 3, 20, 2, 40, 3, 25, 2, 50,
      // Heartbeat — scared
      30, 60, 45, 365,
      30, 60, 45, 365,
      30, 60, 45, 365,
      // Door slam!
      100, 10, 60, 20, 30, 50,
      // Running footsteps
      15, 100, 15, 90, 15, 80, 15, 70, 15, 60,
      // Crash — something falls
      80, 10, 50, 15, 30, 20, 15, 40,
      // Breathing heavy
      20, 80, 15, 100, 20, 80, 15, 100,
      // Ghost touch — ice cold
      3, 10, 3, 10, 3, 10, 3, 10, 3, 10, 3, 200,
      // Scream vibration
      100, 3, 90, 3, 80, 5, 70, 5, 60, 8, 50, 10, 40, 15, 30, 20,
      // Escape — door slam behind
      80, 100,
      // Outside — relief heartbeat slowing
      30, 60, 45, 400,
      30, 60, 45, 500,
      25, 70, 40, 600,
      20, 80, 35, 800
    ],
    description: "Full haunted house experience — enter, encounter, escape — 55s"
  },

  {
    type: "epic-symphony-finale",
    label: "Symphony Finale",
    category: "songs",
    pattern: [
      // Soft string intro
      10, 80, 15, 60, 20, 50, 25, 40, 30, 35,
      // Building with horns
      35, 30, 40, 28, 45, 25, 50, 22, 55, 20,
      // Full orchestra swelling
      60, 18, 65, 15, 70, 12, 75, 10, 80, 8,
      // Timpani accents
      80, 50, 60, 50, 80, 50, 60, 50,
      // Strings running passage
      20, 15, 25, 12, 30, 10, 35, 8, 40, 8, 35, 10, 30, 12, 25, 15,
      20, 15, 25, 12, 30, 10, 35, 8, 40, 8, 35, 10, 30, 12, 25, 15,
      // Brass fanfare
      60, 15, 60, 15, 80, 20, 60, 15, 60, 15, 80, 200,
      // Quiet moment — solo
      10, 60, 15, 50, 20, 40, 25, 35, 20, 40, 15, 50, 10, 200,
      // Final build — everything together
      30, 20, 40, 18, 50, 15, 60, 12, 70, 10, 80, 8, 90, 5, 100, 5,
      // Climax — fortissimo
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      // Grand pause
      3, 800,
      // Final chord — massive
      100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5,
      // Decay
      90, 8, 80, 10, 70, 12, 60, 15, 50, 20, 40, 25, 30, 30, 20, 40,
      15, 50, 10, 80, 5, 200
    ],
    description: "Orchestral symphony finale — soft intro to massive climax — 50s"
  },

  {
    type: "epic-boxing-match",
    label: "Boxing Match",
    category: "sports",
    pattern: [
      // Bell dings
      40, 100, 30, 400,
      // Footwork — light bouncing
      5, 30, 5, 30, 5, 30, 5, 30, 5, 30, 5, 30,
      // Jabs
      20, 40, 15, 50, 20, 40,
      // More footwork
      5, 30, 5, 30, 5, 30, 5, 30,
      // Combo — 1-2-3
      25, 20, 30, 15, 50, 40,
      // Opponent swings — dodge
      3, 20, 5, 30,
      // Counter hook
      80, 10, 40, 30,
      // Body shots
      40, 25, 45, 22, 50, 20, 55, 18,
      // Uppercut!
      100, 15, 60, 50,
      // Stagger — opponent wobbling
      20, 40, 25, 35, 20, 40, 25, 35,
      // Clinch — referee separates
      15, 15, 15, 15, 15, 15, 15, 100,
      // Final flurry
      30, 12, 35, 10, 40, 8, 45, 8, 50, 5, 60, 5, 70, 5, 80, 5,
      // KNOCKOUT PUNCH
      100, 3, 100, 200,
      // Body hitting canvas — thud and bounce
      80, 30, 40, 50, 20, 100,
      // Referee counting
      15, 300, 15, 300, 15, 300,
      // Bell — match over
      50, 100, 40, 400,
      // Crowd roar
      20, 10, 25, 8, 30, 8, 35, 5, 40, 5, 45, 5, 50, 5, 55, 5, 60, 200
    ],
    description: "Full boxing round — footwork, combos, knockout — 50s"
  },

  {
    type: "epic-waterfall-approach",
    label: "Waterfall Approach",
    category: "nature",
    pattern: [
      // Distant rumble
      5, 200, 8, 180, 5, 200, 10, 150, 8, 180,
      // Getting closer
      12, 120, 10, 130, 15, 100, 12, 110, 18, 90,
      // Water mist
      3, 30, 3, 25, 3, 35, 3, 20, 3, 30,
      // Closer — louder
      20, 70, 18, 60, 22, 50, 20, 55, 25, 45, 22, 50, 28, 40,
      // Very close — powerful spray
      30, 35, 28, 30, 35, 25, 32, 28, 38, 22, 35, 25, 40, 20,
      // Right at the falls — immersive
      45, 18, 40, 15, 50, 12, 45, 15, 55, 10, 50, 12, 60, 10,
      55, 12, 65, 8, 60, 10, 70, 8, 65, 10, 75, 8,
      // Standing under — full force
      80, 5, 75, 5, 85, 5, 80, 5, 90, 5, 85, 5, 80, 5, 85, 5,
      80, 5, 75, 5, 85, 5, 80, 5, 90, 5, 85, 5, 80, 5, 85, 5,
      // Stepping back
      70, 8, 65, 10, 60, 12, 55, 15, 50, 18, 45, 20,
      40, 25, 35, 28, 30, 32, 25, 38, 20, 45, 15, 55,
      // Walking away
      12, 70, 10, 80, 8, 100, 5, 120, 3, 200, 2, 400
    ],
    description: "Walking toward and standing under a waterfall — 50s"
  },

  {
    type: "epic-typing-frenzy",
    label: "Typing Frenzy",
    category: "mechanical",
    pattern: [
      // Slow start
      5, 100, 5, 120, 5, 80, 5, 110, 5, 90,
      // Warming up
      5, 60, 5, 50, 5, 70, 5, 45, 5, 55, 5, 65, 5, 40,
      // Getting faster
      5, 35, 5, 30, 5, 38, 5, 28, 5, 32, 5, 25, 5, 30, 5, 28,
      // Full speed typing
      5, 20, 5, 18, 5, 22, 5, 15, 5, 20, 5, 18, 5, 25, 5, 15,
      5, 20, 5, 18, 5, 22, 5, 15, 5, 20, 5, 18, 5, 15, 5, 20,
      // Space bar — longer press
      8, 15, 5, 18, 5, 20, 5, 15, 5, 18, 5, 20, 10, 15,
      // Enter key — satisfying
      12, 80,
      // New line — back to typing
      5, 20, 5, 18, 5, 22, 5, 15, 5, 20, 5, 18, 5, 25, 5, 15,
      5, 15, 5, 18, 5, 15, 5, 20, 5, 15, 5, 18, 5, 15, 5, 20,
      // Backspace — correction
      5, 10, 5, 10, 5, 10, 5, 50,
      // Re-typing
      5, 18, 5, 15, 5, 20, 5, 15, 5, 18,
      // Final Enter — done
      15, 50, 10, 200
    ],
    description: "Intense typing session — warm up to full speed — 30s"
  },

  {
    type: "epic-fireworks-show",
    label: "Fireworks Show",
    category: "effects",
    pattern: [
      // Launch 1 — whistle up
      3, 5, 5, 5, 8, 5, 12, 5, 18, 5, 25, 5, 35, 5, 50,
      // Explosion
      100, 5, 80, 8, 60, 10, 40, 15, 20, 25, 10, 50,
      // Pause
      3, 400,
      // Launch 2 — crackler
      3, 5, 5, 5, 8, 5, 12, 5, 18, 5, 25, 5, 35, 5, 45,
      // Crackle explosion
      30, 8, 25, 8, 20, 10, 15, 12, 10, 15, 8, 18, 5, 20, 3, 25,
      // Pause
      3, 300,
      // Double launch
      3, 5, 5, 5, 8, 5, 15, 5, 25, 5, 40, 3, 5, 5, 8, 5, 15, 5, 30,
      // Double explosion
      100, 3, 80, 5, 100, 3, 80, 8, 60, 10, 40, 15, 20, 20, 10, 30,
      // Rapid fire sequence
      3, 200,
      // Launch barrage
      3, 3, 5, 3, 8, 3, 15, 3, 25,
      80, 3, 60, 5, 40, 8,
      3, 100,
      3, 3, 5, 3, 8, 3, 15, 3, 30,
      90, 3, 70, 5, 50, 8,
      3, 80,
      3, 3, 5, 3, 8, 3, 15, 3, 25,
      100, 3, 80, 5, 60, 8,
      // Grand finale — rapid explosions
      3, 30,
      100, 3, 80, 15, 100, 3, 70, 15, 100, 3, 90, 15,
      100, 3, 80, 10, 100, 3, 90, 10, 100, 3, 100, 10,
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      // Final massive burst
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      // Sparkle rain
      20, 15, 15, 18, 10, 22, 8, 25, 5, 30, 3, 40, 2, 50, 2, 80
    ],
    description: "Full fireworks show — singles to grand finale — 50s"
  },

  {
    type: "epic-car-race",
    label: "Formula 1 Lap",
    category: "sports",
    pattern: [
      // Grid — idling
      15, 30, 15, 30, 15, 30, 15, 30,
      // Rev up
      20, 25, 25, 20, 30, 18, 35, 15, 40, 12, 50, 10,
      // Lights out — launch!
      100, 3, 90, 5, 100, 3, 100, 3,
      // Acceleration through gears
      80, 8, 85, 5, 90, 5, 95, 3, 100, 3,
      // Full speed straight
      100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5,
      // Braking zone — downshift
      80, 8, 60, 10, 40, 15, 30, 20,
      // Corner — apex
      20, 25, 25, 20, 30, 18,
      // Accelerate out
      40, 15, 50, 12, 60, 10, 70, 8, 80, 5, 90, 5, 100, 3,
      // Another straight
      100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5,
      // Hard braking — hairpin
      90, 5, 70, 8, 50, 12, 30, 18, 15, 25,
      // Slow corner
      15, 30, 20, 25, 25, 20,
      // Power out
      35, 15, 45, 12, 55, 10, 65, 8, 75, 5, 85, 5, 95, 3, 100, 3,
      // Fast esses — left right left
      80, 8, 60, 10, 80, 8, 60, 10, 80, 8, 60, 10,
      // Final straight — DRS open
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      100, 3, 100, 3, 100, 3, 100, 3,
      // Cross finish line
      100, 200,
      // Celebrating — weaving
      40, 30, 60, 20, 40, 30, 60, 20, 40, 30,
      // Slowdown lap
      30, 50, 25, 60, 20, 80, 15, 100, 10, 200
    ],
    description: "Full Formula 1 racing lap — lights out to chequered flag — 50s"
  },

  {
    type: "epic-breathing-exercise",
    label: "4-7-8 Breathing",
    category: "wellness",
    pattern: [
      // Round 1: Inhale 4s
      10, 100, 15, 100, 20, 100, 25, 100, 30, 100, 35, 100, 40, 100, 45, 100,
      // Hold 7s
      5, 7000,
      // Exhale 8s
      45, 100, 40, 100, 35, 100, 30, 100, 25, 100, 20, 100, 15, 100, 10, 100,
      8, 100, 5, 100, 3, 100, 2, 100, 2, 100, 2, 100, 2, 100, 2, 100,
      // Pause
      2, 500,
      // Round 2: Inhale
      10, 100, 15, 100, 20, 100, 25, 100, 30, 100, 35, 100, 40, 100, 45, 100,
      // Hold
      5, 7000,
      // Exhale
      45, 100, 40, 100, 35, 100, 30, 100, 25, 100, 20, 100, 15, 100, 10, 100,
      8, 100, 5, 100, 3, 100, 2, 100, 2, 100, 2, 100, 2, 100, 2, 100,
      // Final calm
      2, 1000
    ],
    description: "Guided 4-7-8 breathing technique — 2 full rounds — 55s"
  },

  {
    type: "epic-zombie-chase",
    label: "Zombie Chase",
    category: "horror",
    pattern: [
      // Eerie silence
      2, 800,
      // Distant groaning
      10, 100, 8, 120, 12, 80, 8, 150,
      // Shuffling footsteps
      8, 200, 8, 200, 8, 180, 8, 180,
      // They spot you — groaning intensifies
      15, 60, 20, 50, 25, 40, 30, 35,
      // Running — your heartbeat
      30, 50, 45, 300,
      30, 50, 45, 280,
      30, 50, 45, 260,
      // Faster — they're gaining
      30, 40, 45, 200,
      30, 40, 45, 180,
      30, 40, 45, 160,
      // Multiple zombies — impacts
      30, 35, 45, 140,
      60, 20, 30, 30, 45, 120,
      30, 30, 45, 100,
      // Tripping — falling
      100, 10, 60, 20, 30, 40,
      // Scrambling up
      15, 15, 15, 15, 15, 15, 15, 15,
      // Sprint — heartbeat maxed
      25, 30, 40, 120,
      25, 30, 40, 100,
      25, 30, 40, 80,
      // Door slam — safe!
      100, 15, 50, 200,
      // Panting
      15, 80, 12, 100, 15, 80, 12, 100,
      // Zombies banging on door
      60, 200, 50, 250, 60, 200, 50, 300,
      // They give up — silence returns
      40, 400, 20, 500, 10, 800
    ],
    description: "Zombie chase — detection, pursuit, escape, safe room — 55s"
  },

  {
    type: "epic-pinball-game",
    label: "Pinball Game",
    category: "retro",
    pattern: [
      // Coin insert
      15, 50, 10, 200,
      // Plunger pull and release
      5, 10, 8, 10, 12, 10, 18, 10, 25, 10, 35, 10, 50, 5, 80,
      // Ball launches — bouncing off bumpers
      30, 30, 25, 40, 35, 25, 20, 50, 40, 20,
      // Flipper hits
      15, 30, 25, 20, 15, 40, 30, 25, 15, 35,
      // Bumper combo
      20, 15, 20, 15, 20, 15, 20, 15, 20, 15,
      // Ramp shot
      10, 10, 12, 10, 15, 10, 18, 10, 22, 10, 28, 10, 35, 10, 45,
      // Loop
      8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8,
      // Multi-ball activated!
      50, 30, 40, 40, 50, 30,
      // Chaos — multiple balls
      20, 10, 30, 8, 15, 12, 25, 10, 35, 8, 20, 12, 30, 8, 15, 15,
      25, 10, 20, 12, 30, 8, 25, 10, 35, 8, 20, 12, 15, 15, 25, 10,
      // Jackpot!
      100, 5, 80, 5, 100, 5, 80, 5, 100, 5, 80, 30,
      // More play
      15, 25, 25, 18, 20, 22, 30, 15, 15, 30, 25, 20,
      // Drain — ball lost
      30, 15, 25, 18, 20, 25, 15, 40, 10, 60, 5, 100,
      // Tilt buzz
      40, 5, 40, 5, 40, 200,
      // Game over jingle
      20, 40, 25, 35, 30, 30, 35, 25, 40, 20, 50, 100, 30
    ],
    description: "Full pinball game — launch, bumpers, multiball, jackpot — 45s"
  },

  {
    type: "epic-space-walk",
    label: "Space Walk",
    category: "sci_fi",
    pattern: [
      // Airlock depressurizing
      15, 20, 12, 25, 10, 30, 8, 35, 5, 40, 3, 50, 2, 80,
      // Airlock opening — hiss
      20, 10, 15, 15, 10, 20, 8, 25, 5, 40,
      // Silence of space — magnetic boot steps
      2, 800,
      20, 800, 20, 800,
      // Tether detach — floating
      10, 50, 5, 200,
      // Thruster bursts
      15, 30, 10, 200, 15, 30, 10, 200,
      // Solar panel vibration from sunlight
      3, 15, 3, 15, 3, 15, 3, 15, 3, 15, 3, 15, 3, 15, 3, 15,
      // Micrometeorite impact!
      80, 5, 40, 100,
      // Warning alarm
      30, 50, 30, 50, 30, 50, 30, 50,
      // Thruster correction
      20, 20, 15, 200, 20, 20, 15, 200,
      // Grabbing station
      40, 10, 20, 100,
      // Airlock re-entering
      5, 50, 8, 40, 10, 30, 15, 25, 20, 20, 25, 15, 30, 10,
      // Pressurizing
      3, 15, 5, 15, 8, 15, 10, 15, 15, 15, 20, 15, 25, 15, 30, 15,
      // Helmet off — breathing
      40, 100, 35, 120, 30, 150, 25, 200
    ],
    description: "Full EVA space walk — airlock to micrometeorite to return — 50s"
  },

  {
    type: "epic-samurai-duel",
    label: "Samurai Duel",
    category: "cinematic",
    pattern: [
      // Wind blowing — tension
      3, 100, 2, 120, 3, 80, 2, 150, 3, 100, 2, 130,
      // Footstep — stance
      15, 500,
      // Opponent footstep
      15, 500,
      // Drawing blade — shing
      5, 5, 8, 5, 12, 5, 20, 5, 35, 5, 50, 200,
      // Stare down
      2, 1000,
      // STRIKE — clash
      100, 3, 80, 50,
      // Recoil — reposition
      20, 100, 15, 100,
      // Rapid exchange
      80, 8, 30, 15, 80, 8, 25, 18, 80, 8, 30, 15, 80, 8, 20, 20,
      // Block and push
      60, 5, 80, 30, 40, 50,
      // Circling
      5, 60, 5, 60, 5, 60, 5, 60,
      // Final strike sequence
      30, 20, 50, 15, 30, 20, 60, 12, 40, 18,
      // Decisive blow!
      100, 5, 100, 200,
      // Sheathing blade slowly
      40, 30, 35, 35, 30, 40, 25, 45, 20, 50, 15, 60, 10, 80,
      // Opponent falls
      3, 300, 60, 20, 30, 40, 15, 80,
      // Wind returns
      3, 200, 2, 300, 2, 500
    ],
    description: "Traditional samurai duel — tension, clash, decisive blow — 50s"
  },

  {
    type: "epic-piano-moonlight",
    label: "Moonlight Sonata",
    category: "songs",
    pattern: [
      // Triplet arpeggios — haunting
      8, 40, 12, 40, 10, 40, 8, 40, 12, 40, 10, 40,
      8, 40, 12, 40, 10, 40, 8, 40, 12, 40, 10, 40,
      // Melody enters
      25, 35, 12, 40, 10, 40, 30, 35, 12, 40, 10, 40,
      20, 35, 12, 40, 10, 40, 35, 35, 12, 40, 10, 40,
      // Rising phrase
      25, 35, 12, 40, 10, 40, 30, 35, 12, 40, 10, 40,
      35, 35, 12, 40, 10, 40, 40, 35, 12, 40, 10, 40,
      // Emotional peak
      45, 30, 15, 35, 12, 35, 50, 30, 15, 35, 12, 35,
      55, 28, 18, 32, 15, 32, 60, 25, 20, 30, 15, 30,
      // Descending — melancholy
      50, 30, 15, 35, 12, 35, 40, 35, 12, 40, 10, 40,
      30, 35, 12, 40, 10, 40, 20, 40, 10, 45, 8, 45,
      // Quiet resolution
      15, 45, 10, 50, 8, 50, 12, 50, 8, 55, 8, 55,
      10, 60, 8, 60, 8, 80, 5, 100, 5, 150,
      // Final chord — sustain and fade
      30, 10, 25, 10, 20, 200,
      15, 100, 10, 150, 5, 300
    ],
    description: "Beethoven's Moonlight Sonata first movement in vibration — 45s"
  },

  {
    type: "epic-avalanche",
    label: "Avalanche",
    category: "effects",
    pattern: [
      // Crack — snow fracture
      30, 5, 15, 50,
      // Silence... then rumble begins
      2, 300,
      5, 80, 8, 60, 12, 40, 15, 30,
      // Snow mass moving
      20, 25, 25, 20, 30, 18, 35, 15, 40, 12, 45, 10,
      // Building force
      50, 8, 55, 8, 60, 5, 65, 5, 70, 5, 75, 5, 80, 3,
      // Full avalanche — overwhelming
      85, 3, 90, 3, 95, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3, 100, 3,
      100, 5, 100, 5, 100, 5, 100, 5, 100, 5, 100, 5,
      // Trees snapping
      80, 3, 100, 5, 70, 3, 100, 5, 90, 3, 100, 5,
      // Subsiding
      90, 5, 80, 8, 70, 10, 60, 12, 50, 15, 40, 20, 30, 25,
      // Powder cloud settling
      20, 30, 15, 40, 10, 50, 8, 60, 5, 80, 3, 100, 2, 200,
      // Silence returns
      2, 500, 2, 1000
    ],
    description: "Mountain avalanche — crack to full force to silence — 40s"
  },

  {
    type: "epic-cat-purring",
    label: "Cat Purring",
    category: "wellness",
    pattern: [
      // Sustained purr — alternating on/off at ~25Hz
      15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25,
      15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25,
      15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25,
      // Purr gets deeper — contentment
      18, 22, 18, 22, 18, 22, 18, 22, 18, 22, 18, 22, 18, 22, 18, 22,
      18, 22, 18, 22, 18, 22, 18, 22, 18, 22, 18, 22, 18, 22, 18, 22,
      // Stretch — pause — resume
      20, 20, 20, 20, 20, 20, 20, 20,
      3, 500,
      15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25,
      15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25, 15, 25,
      // Fading to sleep
      12, 28, 12, 28, 12, 28, 12, 28,
      10, 30, 10, 30, 10, 30, 10, 30,
      8, 35, 8, 35, 8, 35, 8, 35,
      5, 40, 5, 40, 5, 50, 3, 60, 2, 100
    ],
    description: "Cat purring contentedly then falling asleep — 45s"
  },

  {
    type: "epic-helicopter-ride",
    label: "Helicopter Ride",
    category: "mechanical",
    pattern: [
      // Engine start
      5, 200, 8, 150, 10, 100, 12, 80, 15, 60,
      // Rotor spinning up
      18, 50, 20, 45, 22, 40, 25, 35, 28, 30,
      // Full rotor speed
      30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25,
      // Liftoff — extra vibration
      35, 22, 35, 22, 40, 20, 40, 20, 45, 18, 45, 18,
      // Climbing
      40, 20, 40, 20, 40, 20, 40, 20, 40, 20, 40, 20, 40, 20, 40, 20,
      // Cruising — steady
      30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25,
      30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25,
      // Turbulence
      50, 15, 30, 25, 55, 12, 25, 28, 45, 18, 35, 22, 50, 15, 30, 25,
      // Smooth again
      30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25, 30, 25,
      // Descending
      35, 22, 35, 22, 35, 22, 35, 22, 40, 20, 40, 20,
      // Landing — heavy thud
      50, 15, 45, 18, 40, 20, 80, 30,
      // Rotor winding down
      30, 28, 28, 30, 25, 35, 22, 40, 18, 50, 15, 60, 12, 80, 10, 100,
      8, 150, 5, 200, 3, 400
    ],
    description: "Full helicopter ride — startup, flight, turbulence, landing — 55s"
  },
];
