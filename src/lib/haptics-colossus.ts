import type { HapticPreset } from "./haptics";

/**
 * COLOSSUS COLLECTION x 500 extreme-length haptic presets (~60 seconds each)
 * 5 categories x 100 presets = 500 total
 * 
 * Categories:
 *   odyssey    x Epic saga journeys through myth and legend
 *   apocalypse x World-ending cataclysmic destruction sequences
 *   symphony   x Full orchestral movements rendered as vibration
 *   warfare    x Massive battle sequences and military operations
 *   dimension  x Reality-warping interdimensional travel patterns
 */

type ColossusCategory = "odyssey" | "apocalypse" | "symphony" | "warfare" | "dimension";

interface ActTemplate {
  name: string;
  generate: (seed: number) => number[];
}

// xxx Utility helpers xxx

function seededRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function lerp(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

// Pad or trim a pattern to hit exactly targetMs
function normalizeToTarget(pattern: number[], targetMs: number): number[] {
  const sum = pattern.reduce((a, b) => a + b, 0);
  if (sum === targetMs) return pattern;
  if (sum === 0) return [targetMs];

  // Scale proportionally
  const scale = targetMs / sum;
  const scaled = pattern.map(v => Math.max(1, Math.round(v * scale)));
  const newSum = scaled.reduce((a, b) => a + b, 0);
  const diff = targetMs - newSum;
  // Adjust the longest gap/pause element
  if (diff !== 0) {
    // Find the largest element to adjust
    let maxIdx = 0;
    for (let i = 0; i < scaled.length; i++) {
      if (scaled[i] >= scaled[maxIdx]) maxIdx = i;
    }
    scaled[maxIdx] = Math.max(1, scaled[maxIdx] + diff);
  }
  return scaled;
}

// xxx Act generators (each produces ~12000ms raw, will be normalized) xxx

// Slow crescendo build with micro-pulses growing into thunderous hits
function actCrescendoStorm(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  for (let i = 0; i < 40; i++) {
    const intensity = lerp(3, 80, i / 39);
    const gap = lerp(200, 30, i / 39);
    out.push(clamp(intensity + Math.round(r() * 15 - 7), 2, 120));
    out.push(clamp(gap + Math.round(r() * 30 - 15), 10, 400));
  }
  return out;
}

// Heartbeat that accelerates to panic then slows to calm
function actHeartbeatArc(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  for (let i = 0; i < 30; i++) {
    const t = i / 29;
    const bpm = t < 0.5 ? lerp(60, 180, t * 2) : lerp(180, 40, (t - 0.5) * 2);
    const beatGap = Math.round(60000 / bpm / 5);
    const hit1 = clamp(lerp(15, 60, t < 0.5 ? t * 2 : 1 - (t - 0.5) * 2) + Math.round(r() * 10), 5, 80);
    const hit2 = Math.round(hit1 * 0.6);
    out.push(hit1, Math.round(beatGap * 0.3), hit2, beatGap);
  }
  return out;
}

// Waves: smooth sine-like undulations
function actOceanWaves(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const waves = 8 + Math.floor(r() * 5);
  for (let w = 0; w < waves; w++) {
    const amplitude = lerp(20, 70, r());
    const wavelength = lerp(8, 15, r());
    for (let i = 0; i < wavelength; i++) {
      const t = i / (wavelength - 1);
      const sine = Math.sin(t * Math.PI);
      const vib = clamp(Math.round(sine * amplitude), 2, 100);
      const gap = clamp(Math.round((1 - sine) * 60 + 10), 5, 120);
      out.push(vib, gap);
    }
    out.push(1, lerp(80, 200, r())); // wave gap
  }
  return out;
}

// Staccato machine-gun bursts with varying intensity
function actMachineGun(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const bursts = 6 + Math.floor(r() * 6);
  for (let b = 0; b < bursts; b++) {
    const burstLen = 5 + Math.floor(r() * 12);
    const hitStr = lerp(10, 50, r());
    const hitGap = lerp(8, 25, r());
    for (let i = 0; i < burstLen; i++) {
      out.push(clamp(hitStr + Math.round(r() * 10 - 5), 3, 60), hitGap);
    }
    out.push(1, lerp(150, 500, r())); // pause between bursts
  }
  return out;
}

// Earthquake: deep rumbles with sharp aftershocks
function actEarthquake(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // Pre-tremors
  for (let i = 0; i < 8; i++) {
    out.push(lerp(3, 10, r()), lerp(80, 200, r()));
  }
  // Main quake
  for (let i = 0; i < 15; i++) {
    out.push(lerp(40, 100, r()), lerp(10, 40, r()));
  }
  // Aftershocks
  for (let i = 0; i < 12; i++) {
    const decay = 1 - i / 11;
    out.push(clamp(Math.round(70 * decay * r()), 3, 80), lerp(40, 300, 1 - decay));
  }
  return out;
}

// Ethereal shimmer: rapid tiny pulses with dreamy gaps
function actEtherealShimmer(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  for (let i = 0; i < 60; i++) {
    const t = i / 59;
    const phase = Math.sin(t * Math.PI * 4) * 0.5 + 0.5;
    out.push(clamp(Math.round(3 + phase * 20 + r() * 8), 2, 40));
    out.push(clamp(Math.round(20 + (1 - phase) * 80 + r() * 30), 8, 150));
  }
  return out;
}

// Thunder rolls: massive hits with reverberating decay
function actThunderRoll(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const rolls = 4 + Math.floor(r() * 4);
  for (let ro = 0; ro < rolls; ro++) {
    // Buildup
    for (let i = 0; i < 5; i++) {
      out.push(lerp(5, 30, i / 4), lerp(60, 20, i / 4));
    }
    // Strike
    out.push(lerp(80, 120, r()), lerp(5, 15, r()));
    // Reverb decay
    for (let i = 0; i < 8; i++) {
      const decay = 1 - i / 7;
      out.push(clamp(Math.round(60 * decay + r() * 15), 3, 80), lerp(15, 60, 1 - decay));
    }
    // Silence before next
    out.push(1, lerp(100, 400, r()));
  }
  return out;
}

// Morse-code-like narrative pulses
function actMorseNarrative(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const words = 8 + Math.floor(r() * 8);
  const dotLen = lerp(10, 25, r());
  const dashLen = dotLen * 3;
  const elemGap = dotLen;
  const letterGap = dotLen * 3;
  const wordGap = dotLen * 7;
  for (let w = 0; w < words; w++) {
    const letters = 2 + Math.floor(r() * 4);
    for (let l = 0; l < letters; l++) {
      const elems = 1 + Math.floor(r() * 5);
      for (let e = 0; e < elems; e++) {
        out.push(r() > 0.5 ? dashLen : dotLen, elemGap);
      }
      out.push(1, letterGap);
    }
    out.push(1, wordGap);
  }
  return out;
}

// Tribal drums: polyrhythmic percussion
function actTribalDrums(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const measures = 10 + Math.floor(r() * 8);
  for (let m = 0; m < measures; m++) {
    const beats = 3 + Math.floor(r() * 5);
    const baseHit = lerp(15, 50, r());
    const baseGap = lerp(40, 100, r());
    for (let b = 0; b < beats; b++) {
      const accent = b === 0 ? 1.5 : (r() > 0.7 ? 1.2 : 1.0);
      out.push(clamp(Math.round(baseHit * accent), 5, 80));
      // Sub-divisions
      if (r() > 0.6) {
        out.push(Math.round(baseGap * 0.3));
        out.push(clamp(Math.round(baseHit * 0.5), 3, 30));
        out.push(Math.round(baseGap * 0.7));
      } else {
        out.push(baseGap);
      }
    }
    out.push(1, lerp(50, 200, r()));
  }
  return out;
}

// Cosmic pulsar: rhythmic radio burst patterns
function actPulsarBeam(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const rotations = 15 + Math.floor(r() * 15);
  const basePeriod = lerp(100, 250, r());
  for (let i = 0; i < rotations; i++) {
    const t = i / (rotations - 1);
    // Frequency shift (Doppler)
    const period = basePeriod * (1 - 0.4 * Math.sin(t * Math.PI));
    const pulseWidth = lerp(5, 35, 0.5 + 0.5 * Math.sin(t * Math.PI * 3));
    out.push(clamp(pulseWidth + Math.round(r() * 8), 3, 50));
    out.push(clamp(Math.round(period - pulseWidth), 20, 400));
    // Double pulse sometimes
    if (r() > 0.7) {
      out.push(clamp(Math.round(pulseWidth * 0.6), 2, 25), clamp(Math.round(period * 0.3), 10, 100));
    }
  }
  return out;
}

// Volcanic eruption: pressure build then explosive release
function actVolcanicEruption(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // Rumble build
  for (let i = 0; i < 20; i++) {
    const t = i / 19;
    out.push(clamp(lerp(3, 40, t * t) + Math.round(r() * 8), 2, 60));
    out.push(clamp(lerp(100, 15, t) + Math.round(r() * 20), 8, 150));
  }
  // Eruption
  for (let i = 0; i < 10; i++) {
    out.push(lerp(60, 100, r()), lerp(5, 20, r()));
  }
  // Lava flow
  for (let i = 0; i < 15; i++) {
    out.push(lerp(20, 50, r()), lerp(30, 80, r()));
  }
  // Ash settling
  for (let i = 0; i < 10; i++) {
    const decay = 1 - i / 9;
    out.push(clamp(Math.round(30 * decay), 2, 40), lerp(50, 200, 1 - decay));
  }
  return out;
}

// Warp drive: escalating frequency then sudden stop
function actWarpDrive(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // Spin up
  for (let i = 0; i < 25; i++) {
    const t = i / 24;
    out.push(clamp(lerp(5, 30, t) + Math.round(r() * 5), 2, 40));
    out.push(clamp(lerp(120, 8, t * t) + Math.round(r() * 5), 5, 150));
  }
  // Warp sustained
  for (let i = 0; i < 20; i++) {
    out.push(lerp(15, 25, r()), lerp(8, 18, r()));
  }
  // Drop out
  out.push(80, 200, 30, 100, 10, 300);
  return out;
}

// Orchestral swell: strings + brass + percussion layers
function actOrchestralSwell(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // Strings (soft sustained)
  for (let i = 0; i < 15; i++) {
    const t = i / 14;
    out.push(clamp(lerp(5, 25, t) + Math.round(r() * 5), 2, 35));
    out.push(lerp(40, 20, t));
  }
  // Brass entry
  for (let i = 0; i < 10; i++) {
    out.push(lerp(25, 60, i / 9), lerp(30, 15, i / 9));
  }
  // Full tutti
  for (let i = 0; i < 10; i++) {
    out.push(lerp(50, 80, r()), lerp(10, 25, r()));
  }
  // Decrescendo
  for (let i = 0; i < 12; i++) {
    const decay = 1 - i / 11;
    out.push(clamp(Math.round(60 * decay + r() * 10), 3, 70));
    out.push(lerp(15, 80, 1 - decay));
  }
  return out;
}

// Battle charge: war drums building to cavalry charge
function actBattleCharge(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // War drums
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const power = lerp(20, 60, t);
    const gap = lerp(200, 60, t);
    out.push(power, Math.round(gap * 0.4), Math.round(power * 0.5), Math.round(gap * 0.6));
  }
  // Charge! Rapid hits
  for (let i = 0; i < 20; i++) {
    out.push(lerp(30, 50, r()), lerp(15, 35, r()));
  }
  // Clash
  for (let i = 0; i < 5; i++) {
    out.push(lerp(70, 100, r()), lerp(20, 50, r()));
  }
  return out;
}

// Dimensional rift: reality tearing apart
function actDimensionalRift(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // Static buildup
  for (let i = 0; i < 20; i++) {
    out.push(clamp(Math.round(r() * 15 + 2), 2, 20), clamp(Math.round(r() * 40 + 10), 5, 60));
  }
  // Tear
  for (let i = 0; i < 8; i++) {
    out.push(lerp(40, 90, r()), lerp(3, 10, r()), lerp(5, 15, r()), lerp(20, 60, r()));
  }
  // Other side (inverted patterns)
  for (let i = 0; i < 15; i++) {
    const t = i / 14;
    out.push(clamp(Math.round(50 * (1 - t) + r() * 20), 3, 70));
    out.push(clamp(lerp(10, 80, t) + Math.round(r() * 15), 5, 120));
  }
  return out;
}

// Breathing meditation: inhale-hold-exhale cycles
function actBreathingCycle(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const breaths = 5 + Math.floor(r() * 4);
  for (let b = 0; b < breaths; b++) {
    // Inhale (crescendo)
    for (let i = 0; i < 8; i++) {
      out.push(lerp(3, 35, i / 7), lerp(30, 15, i / 7));
    }
    // Hold
    out.push(35, lerp(100, 250, r()));
    // Exhale (decrescendo)
    for (let i = 0; i < 8; i++) {
      out.push(lerp(35, 3, i / 7), lerp(15, 30, i / 7));
    }
    // Rest
    out.push(1, lerp(100, 300, r()));
  }
  return out;
}

// Supernova: stellar collapse then massive explosion
function actSupernova(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  // Collapse (accelerating inward)
  for (let i = 0; i < 15; i++) {
    const t = i / 14;
    out.push(clamp(lerp(10, 50, t * t), 3, 60), clamp(lerp(100, 5, t * t), 3, 120));
  }
  // Singularity (silence)
  out.push(1, lerp(200, 500, r()));
  // Explosion
  out.push(100, 5, 90, 8, 80, 10);
  // Shockwave rings
  for (let i = 0; i < 12; i++) {
    const decay = 1 - i / 11;
    out.push(clamp(Math.round(80 * decay), 3, 80), lerp(20, 120, 1 - decay));
  }
  // Nebula drift
  for (let i = 0; i < 8; i++) {
    out.push(lerp(5, 15, r()), lerp(40, 100, r()));
  }
  return out;
}

// Galloping cavalry
function actCavalryGallop(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  const strides = 20 + Math.floor(r() * 15);
  for (let s = 0; s < strides; s++) {
    const speed = lerp(80, 40, Math.min(s / (strides * 0.6), 1));
    out.push(lerp(15, 35, r()), Math.round(speed * 0.2));
    out.push(lerp(10, 25, r()), Math.round(speed * 0.3));
    out.push(lerp(20, 40, r()), Math.round(speed * 0.5));
  }
  return out;
}

// Glitch: digital corruption artifacts
function actGlitchCorruption(seed: number): number[] {
  const r = seededRand(seed);
  const out: number[] = [];
  for (let i = 0; i < 50; i++) {
    if (r() > 0.7) {
      // Rapid stutter
      const reps = 2 + Math.floor(r() * 6);
      for (let j = 0; j < reps; j++) {
        out.push(clamp(Math.round(r() * 8 + 2), 2, 12), clamp(Math.round(r() * 8 + 2), 2, 12));
      }
    } else if (r() > 0.5) {
      // Long corrupt block
      out.push(lerp(30, 80, r()), lerp(5, 30, r()));
    } else {
      // Silence gap
      out.push(1, lerp(20, 150, r()));
    }
  }
  return out;
}

// The 20 act templates
const allActs: ActTemplate[] = [
  { name: "crescendo_storm", generate: actCrescendoStorm },
  { name: "heartbeat_arc", generate: actHeartbeatArc },
  { name: "ocean_waves", generate: actOceanWaves },
  { name: "machine_gun", generate: actMachineGun },
  { name: "earthquake", generate: actEarthquake },
  { name: "ethereal_shimmer", generate: actEtherealShimmer },
  { name: "thunder_roll", generate: actThunderRoll },
  { name: "morse_narrative", generate: actMorseNarrative },
  { name: "tribal_drums", generate: actTribalDrums },
  { name: "pulsar_beam", generate: actPulsarBeam },
  { name: "volcanic_eruption", generate: actVolcanicEruption },
  { name: "warp_drive", generate: actWarpDrive },
  { name: "orchestral_swell", generate: actOrchestralSwell },
  { name: "battle_charge", generate: actBattleCharge },
  { name: "dimensional_rift", generate: actDimensionalRift },
  { name: "breathing_cycle", generate: actBreathingCycle },
  { name: "supernova", generate: actSupernova },
  { name: "cavalry_gallop", generate: actCavalryGallop },
  { name: "glitch_corruption", generate: actGlitchCorruption },
];

// xxx Category definitions xxx

interface CategoryDef {
  category: ColossusCategory;
  themes: { slug: string; label: string; desc: string; actIndices: number[] }[];
}

const categoryDefs: CategoryDef[] = [
  {
    category: "odyssey",
    themes: [
      { slug: "argonauts", label: "Argonauts", desc: "sailing across mythic seas", actIndices: [2, 1, 8, 16, 5] },
      { slug: "silk-road", label: "Silk Road", desc: "ancient trade route journey", actIndices: [17, 5, 7, 8, 15] },
      { slug: "vikings", label: "Vikings", desc: "Norse voyage through storms", actIndices: [6, 2, 13, 4, 1] },
      { slug: "exodus", label: "Exodus", desc: "epic desert crossing", actIndices: [15, 0, 4, 5, 8] },
      { slug: "magellan", label: "Magellan", desc: "circumnavigation of the globe", actIndices: [2, 6, 9, 17, 15] },
      { slug: "odysseus", label: "Odysseus", desc: "hero's return home", actIndices: [1, 4, 13, 6, 15] },
      { slug: "marco-polo", label: "Marco Polo", desc: "journey to the East", actIndices: [8, 5, 0, 7, 2] },
      { slug: "lewis-clark", label: "Lewis & Clark", desc: "frontier expedition", actIndices: [17, 4, 6, 8, 0] },
      { slug: "kon-tiki", label: "Kon-Tiki", desc: "Pacific raft crossing", actIndices: [2, 2, 6, 1, 15] },
      { slug: "shackleton", label: "Shackleton", desc: "Antarctic survival saga", actIndices: [4, 6, 0, 1, 15] },
    ],
  },
  {
    category: "apocalypse",
    themes: [
      { slug: "meteor", label: "Meteor Strike", desc: "asteroid impact extinction", actIndices: [0, 4, 10, 16, 5] },
      { slug: "supervolcano", label: "Supervolcano", desc: "Yellowstone eruption cascade", actIndices: [10, 4, 6, 0, 15] },
      { slug: "solar-flare", label: "Solar Flare", desc: "coronal mass ejection", actIndices: [9, 0, 18, 5, 1] },
      { slug: "tsunami", label: "Mega Tsunami", desc: "ocean-crossing tidal wave", actIndices: [2, 0, 4, 10, 6] },
      { slug: "nuclear", label: "Nuclear Winter", desc: "atomic chain reaction", actIndices: [0, 16, 4, 18, 15] },
      { slug: "plague", label: "Plague", desc: "civilization-ending pandemic", actIndices: [1, 15, 7, 0, 5] },
      { slug: "quake-chain", label: "Quake Chain", desc: "cascading tectonic failure", actIndices: [4, 4, 10, 6, 4] },
      { slug: "ice-age", label: "Ice Age", desc: "sudden global freeze", actIndices: [5, 15, 0, 2, 1] },
      { slug: "void", label: "The Void", desc: "reality dissolution", actIndices: [14, 5, 18, 9, 15] },
      { slug: "ragnarok", label: "Ragnarxk", desc: "Norse end of all things", actIndices: [6, 13, 4, 16, 8] },
    ],
  },
  {
    category: "symphony",
    themes: [
      { slug: "beethoven", label: "Beethoven's 9th", desc: "Ode to Joy movement", actIndices: [12, 0, 8, 12, 1] },
      { slug: "moonlight", label: "Moonlight Sonata", desc: "melancholic piano arpeggios", actIndices: [5, 15, 12, 5, 1] },
      { slug: "four-seasons", label: "Four Seasons", desc: "Vivaldi's seasonal cycle", actIndices: [5, 0, 8, 6, 15] },
      { slug: "bolero", label: "Bolxro", desc: "Ravel's infinite crescendo", actIndices: [0, 0, 0, 0, 12] },
      { slug: "rite-spring", label: "Rite of Spring", desc: "Stravinsky's primal chaos", actIndices: [8, 3, 4, 13, 8] },
      { slug: "requiem", label: "Requiem", desc: "Mozart's final masterwork", actIndices: [12, 1, 6, 5, 15] },
      { slug: "planets", label: "The Planets", desc: "Holst's cosmic suite", actIndices: [9, 13, 5, 12, 16] },
      { slug: "new-world", label: "New World", desc: "Dvoxxk's American symphony", actIndices: [0, 5, 12, 8, 1] },
      { slug: "firebird", label: "Firebird", desc: "Stravinsky's mythical blaze", actIndices: [10, 5, 0, 12, 16] },
      { slug: "rhapsody", label: "Rhapsody in Blue", desc: "Gershwin's jazz symphony", actIndices: [5, 8, 12, 18, 0] },
    ],
  },
  {
    category: "warfare",
    themes: [
      { slug: "d-day", label: "D-Day", desc: "Normandy beach assault", actIndices: [3, 13, 4, 3, 0] },
      { slug: "thermopylae", label: "Thermopylae", desc: "300 Spartans last stand", actIndices: [8, 13, 3, 1, 0] },
      { slug: "stalingrad", label: "Stalingrad", desc: "brutal urban siege", actIndices: [3, 4, 3, 6, 3] },
      { slug: "samurai", label: "Samurai", desc: "feudal Japanese warfare", actIndices: [8, 17, 13, 3, 15] },
      { slug: "blitzkrieg", label: "Blitzkrieg", desc: "lightning war doctrine", actIndices: [0, 3, 17, 3, 4] },
      { slug: "siege", label: "Castle Siege", desc: "medieval fortress assault", actIndices: [8, 0, 13, 4, 6] },
      { slug: "naval", label: "Naval Battle", desc: "broadside cannon warfare", actIndices: [6, 3, 2, 3, 10] },
      { slug: "trench", label: "Trench War", desc: "WW1 no-man's-land", actIndices: [3, 4, 7, 3, 1] },
      { slug: "air-raid", label: "Air Raid", desc: "strategic bombing run", actIndices: [11, 0, 3, 10, 4] },
      { slug: "gladiator", label: "Gladiator", desc: "Colosseum combat", actIndices: [8, 1, 13, 3, 0] },
    ],
  },
  {
    category: "dimension",
    themes: [
      { slug: "quantum-leap", label: "Quantum Leap", desc: "jumping between parallel realities", actIndices: [14, 18, 11, 5, 14] },
      { slug: "time-loop", label: "Time Loop", desc: "repeating temporal anomaly", actIndices: [7, 14, 7, 14, 7] },
      { slug: "multiverse", label: "Multiverse", desc: "infinite branching realities", actIndices: [14, 9, 18, 14, 5] },
      { slug: "wormhole", label: "Wormhole", desc: "spacetime tunnel transit", actIndices: [11, 14, 9, 5, 11] },
      { slug: "tesseract", label: "Tesseract", desc: "4D hypercube navigation", actIndices: [18, 5, 14, 18, 9] },
      { slug: "astral", label: "Astral Plane", desc: "out-of-body dimension shift", actIndices: [15, 5, 14, 5, 15] },
      { slug: "mirror-dim", label: "Mirror Dimension", desc: "reality folding on itself", actIndices: [14, 12, 14, 12, 18] },
      { slug: "void-walk", label: "Void Walk", desc: "traversing the space between spaces", actIndices: [5, 14, 9, 14, 5] },
      { slug: "phase-shift", label: "Phase Shift", desc: "phasing through matter", actIndices: [11, 18, 5, 11, 18] },
      { slug: "singularity", label: "Singularity", desc: "collapsing into a point of infinity", actIndices: [0, 0, 16, 9, 15] },
    ],
  },
];

// xxx Variation definitions (10 per theme = 100 per category) xxx

interface Variation {
  slug: string;
  label: string;
  desc: string;
  actScales: number[]; // scale factor for each act's vib durations
  gapScales: number[];  // scale factor for gaps
}

const variations: Variation[] = [
  { slug: "origin", label: "Origin", desc: "the beginning", actScales: [1.0, 1.0, 1.0, 1.0, 1.0], gapScales: [1.0, 1.0, 1.0, 1.0, 1.0] },
  { slug: "fury", label: "Fury", desc: "maximum intensity", actScales: [1.4, 1.5, 1.6, 1.5, 1.3], gapScales: [0.6, 0.5, 0.5, 0.6, 0.7] },
  { slug: "whisper", label: "Whisper", desc: "barely perceptible", actScales: [0.5, 0.4, 0.5, 0.4, 0.5], gapScales: [1.5, 1.6, 1.5, 1.6, 1.5] },
  { slug: "crescendo", label: "Crescendo", desc: "rising from silence", actScales: [0.3, 0.6, 0.9, 1.2, 1.5], gapScales: [1.8, 1.4, 1.0, 0.7, 0.5] },
  { slug: "collapse", label: "Collapse", desc: "crumbling to nothing", actScales: [1.5, 1.2, 0.9, 0.6, 0.3], gapScales: [0.5, 0.7, 1.0, 1.4, 1.8] },
  { slug: "staccato", label: "Staccato", desc: "sharp disconnected bursts", actScales: [1.3, 1.3, 1.3, 1.3, 1.3], gapScales: [0.4, 0.4, 0.4, 0.4, 0.4] },
  { slug: "legato", label: "Legato", desc: "flowing and connected", actScales: [0.8, 0.8, 0.8, 0.8, 0.8], gapScales: [1.3, 1.3, 1.3, 1.3, 1.3] },
  { slug: "pulse", label: "Pulse", desc: "rhythmic heartbeat overlay", actScales: [1.0, 0.7, 1.3, 0.7, 1.3], gapScales: [0.8, 1.2, 0.8, 1.2, 0.8] },
  { slug: "chaos", label: "Chaos", desc: "unpredictable madness", actScales: [0.8, 1.6, 0.5, 1.8, 0.6], gapScales: [1.5, 0.3, 1.8, 0.3, 1.5] },
  { slug: "zenith", label: "Zenith", desc: "absolute peak form", actScales: [0.8, 1.0, 1.3, 1.6, 1.8], gapScales: [1.2, 1.0, 0.8, 0.6, 0.4] },
];

const TARGET_MS = 60000; // 1 minute per preset
const ACT_TARGET = 12000; // 5 acts x 12000ms = 60000ms

// Apply variation scaling to a pattern
function applyVariation(pattern: number[], vibScale: number, gapScale: number): number[] {
  return pattern.map((v, i) => {
    const isVib = i % 2 === 0;
    const scale = isVib ? vibScale : gapScale;
    return Math.max(1, Math.round(v * scale));
  });
}

// Generate a single preset's full 60-second pattern
function generatePresetPattern(
  actIndices: number[],
  variation: Variation,
  themeSeed: number,
  varIdx: number
): number[] {
  const fullPattern: number[] = [];

  for (let a = 0; a < 5; a++) {
    const actIdx = actIndices[a] % allActs.length;
    const act = allActs[actIdx];
    const seed = themeSeed * 1000 + varIdx * 100 + a * 17 + actIdx;
    const rawAct = act.generate(seed);
    const scaled = applyVariation(rawAct, variation.actScales[a], variation.gapScales[a]);
    const normalized = normalizeToTarget(scaled, ACT_TARGET);
    fullPattern.push(...normalized);
  }

  // Final normalization to exactly 60000ms
  return normalizeToTarget(fullPattern, TARGET_MS);
}

// xxx Generate all 500 presets xxx

function generateAllColossusPresets(): HapticPreset[] {
  const presets: HapticPreset[] = [];

  for (const catDef of categoryDefs) {
    for (let themeIdx = 0; themeIdx < catDef.themes.length; themeIdx++) {
      const theme = catDef.themes[themeIdx];

      for (let varIdx = 0; varIdx < variations.length; varIdx++) {
        const variation = variations[varIdx];
        const pattern = generatePresetPattern(
          theme.actIndices,
          variation,
          themeIdx * 31 + catDef.category.charCodeAt(0),
          varIdx
        );

        const type = `${catDef.category}-${theme.slug}-${variation.slug}`;
        const label = `${theme.label}: ${variation.label}`;
        const desc = `${variation.desc} x ${theme.desc}`;

        presets.push({
          type,
          label,
          category: catDef.category as any,
          pattern,
          description: desc,
        });
      }
    }
  }

  return presets;
}

export const colossusPresets: HapticPreset[] = generateAllColossusPresets();
