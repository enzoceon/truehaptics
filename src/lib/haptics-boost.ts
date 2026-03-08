import type { HapticCategory, HapticPreset } from "./haptics";

/**
 * BOOST COLLECTION — 499 additional presets spread across 22 original categories.
 * Each category gets ~22-23 unique presets generated from category-specific motifs
 * with intensity variations applied procedurally.
 */

type CatDef = {
  category: HapticCategory;
  slug: string;
  label: string;
  motifs: { slug: string; label: string; desc: string; pattern: number[] }[];
};

const cats: CatDef[] = [
  {
    category: "basic", slug: "basic", label: "Basic",
    motifs: [
      { slug: "nudge", label: "Nudge", desc: "gentle directional push", pattern: [6, 20, 12, 25, 6] },
      { slug: "pulse-wave", label: "Pulse Wave", desc: "smooth pulse oscillation", pattern: [4, 15, 8, 15, 12, 15, 8, 15, 4] },
      { slug: "bump", label: "Bump", desc: "soft physical bump", pattern: [15, 10, 25, 10, 15] },
      { slug: "feather-touch", label: "Feather Touch", desc: "barely perceptible contact", pattern: [2, 30, 3, 25, 2, 35, 3] },
    ],
  },
  {
    category: "ui", slug: "ui", label: "UI",
    motifs: [
      { slug: "chip-dismiss", label: "Chip Dismiss", desc: "chip removal feedback", pattern: [8, 10, 5, 15, 3] },
      { slug: "progress-tick", label: "Progress Tick", desc: "progress step completed", pattern: [5, 20, 8, 20, 12] },
      { slug: "scroll-bounce", label: "Scroll Bounce", desc: "overscroll rubber band", pattern: [10, 8, 15, 8, 20, 12, 10] },
      { slug: "date-pick", label: "Date Pick", desc: "date selected feedback", pattern: [6, 25, 10, 20, 6] },
    ],
  },
  {
    category: "alerts", slug: "alert", label: "Alert",
    motifs: [
      { slug: "gentle-chime", label: "Gentle Chime", desc: "soft notification chime", pattern: [8, 40, 12, 35, 8] },
      { slug: "priority", label: "Priority", desc: "high-priority notification", pattern: [30, 20, 40, 20, 50, 20, 40] },
      { slug: "cascade-alert", label: "Cascade Alert", desc: "escalating alert sequence", pattern: [10, 30, 15, 25, 20, 20, 30, 15, 40] },
      { slug: "dismiss-ack", label: "Dismiss Ack", desc: "alert dismissed acknowledgement", pattern: [12, 15, 8, 20, 5] },
    ],
  },
  {
    category: "gestures", slug: "gest", label: "Gesture",
    motifs: [
      { slug: "arc-swipe", label: "Arc Swipe", desc: "curved gesture arc", pattern: [3, 10, 6, 10, 10, 10, 15, 10, 10, 10, 6] },
      { slug: "squeeze", label: "Squeeze", desc: "squeeze and release", pattern: [5, 10, 10, 8, 20, 8, 30, 10, 20, 15, 10] },
      { slug: "tilt", label: "Tilt", desc: "device tilt feedback", pattern: [8, 15, 12, 15, 8, 20, 5] },
      { slug: "cradle", label: "Cradle", desc: "rocking cradle motion", pattern: [10, 25, 8, 30, 10, 25, 8, 30, 10] },
    ],
  },
  {
    category: "rhythms", slug: "rhythm", label: "Rhythm",
    motifs: [
      { slug: "jazz-waltz", label: "Jazz Waltz", desc: "jazzy 3/4 time", pattern: [25, 50, 12, 40, 15, 60] },
      { slug: "afro-pulse", label: "Afro Pulse", desc: "African polyrhythmic pulse", pattern: [18, 15, 10, 15, 18, 30, 12, 15, 18, 15, 10, 15, 18] },
      { slug: "latin-groove", label: "Latin Groove", desc: "Latin dance groove", pattern: [20, 20, 12, 20, 20, 40, 12, 20, 20, 20, 25] },
      { slug: "shuffle-beat", label: "Shuffle Beat", desc: "swing shuffle pattern", pattern: [15, 40, 8, 20, 15, 40, 8, 20, 20] },
    ],
  },
  {
    category: "effects", slug: "effect", label: "Effect",
    motifs: [
      { slug: "pixelate", label: "Pixelate", desc: "digital pixelation effect", pattern: [3, 8, 5, 8, 3, 8, 8, 8, 3, 8, 12, 8, 3] },
      { slug: "gravity-well", label: "Gravity Well", desc: "gravitational pull effect", pattern: [5, 30, 8, 25, 12, 20, 18, 15, 28, 10, 40] },
      { slug: "plasma-wave", label: "Plasma Wave", desc: "plasma energy wave", pattern: [10, 10, 15, 10, 25, 10, 40, 10, 25, 10, 15, 10, 10] },
      { slug: "echo-chamber", label: "Echo Chamber", desc: "reverberating echo effect", pattern: [30, 15, 22, 20, 16, 25, 12, 30, 8, 40, 5, 50, 3] },
    ],
  },
  {
    category: "music", slug: "music", label: "Music",
    motifs: [
      { slug: "marimba", label: "Marimba", desc: "wooden marimba melody", pattern: [8, 18, 8, 18, 12, 18, 8, 18, 8, 18, 12, 30] },
      { slug: "bass-walk", label: "Bass Walk", desc: "walking bass progression", pattern: [25, 20, 15, 20, 25, 20, 30, 40, 15, 20, 25] },
      { slug: "horn-section", label: "Horn Section", desc: "brass horn stabs", pattern: [20, 10, 20, 10, 30, 30, 20, 10, 20, 10, 30] },
      { slug: "synth-pad", label: "Synth Pad", desc: "ambient synth texture", pattern: [5, 15, 10, 15, 18, 15, 25, 15, 18, 15, 10, 15, 5] },
    ],
  },
  {
    category: "games", slug: "game", label: "Game",
    motifs: [
      { slug: "loot-drop", label: "Loot Drop", desc: "legendary loot acquired", pattern: [5, 15, 8, 15, 12, 15, 18, 15, 25, 30, 35, 20, 45] },
      { slug: "skill-cast", label: "Skill Cast", desc: "ability activation", pattern: [8, 10, 12, 10, 18, 10, 28, 10, 40, 15, 25] },
      { slug: "block", label: "Block", desc: "shield block impact", pattern: [35, 8, 20, 8, 35, 15, 20] },
      { slug: "revive", label: "Revive", desc: "teammate revived", pattern: [3, 20, 5, 18, 8, 15, 12, 12, 18, 10, 25, 20, 30] },
    ],
  },
  {
    category: "communication", slug: "comm", label: "Comm",
    motifs: [
      { slug: "ping", label: "Ping", desc: "quick ping notification", pattern: [10, 30, 5, 30, 10] },
      { slug: "wave-hello", label: "Wave Hello", desc: "friendly greeting", pattern: [8, 15, 8, 15, 8, 15, 12, 25, 8] },
      { slug: "delivered", label: "Delivered", desc: "message delivered confirmation", pattern: [5, 20, 8, 20, 15] },
      { slug: "channel-join", label: "Channel Join", desc: "joined a channel", pattern: [5, 15, 8, 15, 12, 15, 18, 30, 12] },
    ],
  },
  {
    category: "nature", slug: "nature", label: "Nature",
    motifs: [
      { slug: "leaf-fall", label: "Leaf Fall", desc: "autumn leaf drifting down", pattern: [3, 25, 5, 30, 3, 35, 5, 40, 3, 45, 2] },
      { slug: "tide-pool", label: "Tide Pool", desc: "gentle tidal pool wash", pattern: [8, 20, 12, 18, 18, 15, 12, 18, 8, 25, 5] },
      { slug: "hawk-cry", label: "Hawk Cry", desc: "hawk soaring overhead", pattern: [5, 10, 15, 10, 25, 10, 35, 10, 25, 10, 15, 10, 5] },
      { slug: "cave-drip", label: "Cave Drip", desc: "water dripping in cave", pattern: [5, 60, 5, 50, 5, 70, 5, 55, 5] },
    ],
  },
  {
    category: "mechanical", slug: "mech", label: "Mech",
    motifs: [
      { slug: "piston", label: "Piston", desc: "hydraulic piston action", pattern: [20, 12, 25, 12, 20, 12, 25, 12, 30] },
      { slug: "conveyor", label: "Conveyor", desc: "conveyor belt movement", pattern: [8, 10, 8, 10, 8, 10, 8, 10, 8, 10, 8, 10, 12] },
      { slug: "turbine", label: "Turbine", desc: "turbine spinning up", pattern: [3, 8, 5, 8, 8, 8, 12, 8, 18, 8, 25, 8, 35] },
      { slug: "press-stamp", label: "Press Stamp", desc: "industrial press stamp", pattern: [5, 30, 50, 10, 20, 30, 5] },
    ],
  },
  {
    category: "navigation", slug: "nav", label: "Nav",
    motifs: [
      { slug: "route-turn", label: "Route Turn", desc: "navigation turn signal", pattern: [10, 20, 15, 20, 10] },
      { slug: "arrive", label: "Arrive", desc: "destination reached", pattern: [8, 15, 12, 15, 18, 25, 25] },
      { slug: "breadcrumb-trail", label: "Breadcrumb Trail", desc: "path breadcrumb feedback", pattern: [3, 12, 5, 12, 8, 12, 5, 12, 3] },
      { slug: "anchor-scroll", label: "Anchor Scroll", desc: "scrolled to anchor", pattern: [5, 10, 8, 10, 12, 15, 8] },
    ],
  },
  {
    category: "songs", slug: "song", label: "Song",
    motifs: [
      { slug: "waltz-melody", label: "Waltz Melody", desc: "classic waltz tune", pattern: [15, 30, 10, 30, 10, 50, 15, 30, 10, 30, 10, 50, 20] },
      { slug: "march-tune", label: "March Tune", desc: "military march melody", pattern: [20, 20, 20, 20, 30, 40, 15, 20, 20, 20, 30, 40, 20] },
      { slug: "lullaby", label: "Lullaby", desc: "gentle lullaby melody", pattern: [10, 30, 8, 30, 12, 40, 10, 30, 8, 30, 12, 40, 15] },
      { slug: "anthem-riff", label: "Anthem Riff", desc: "rock anthem guitar riff", pattern: [20, 15, 20, 15, 30, 30, 15, 15, 20, 15, 30, 30, 25] },
    ],
  },
  {
    category: "cinematic", slug: "cine", label: "Cine",
    motifs: [
      { slug: "reveal-slow", label: "Reveal Slow", desc: "gradual dramatic reveal", pattern: [3, 40, 5, 35, 8, 30, 12, 25, 18, 20, 25, 15, 35] },
      { slug: "tension-build", label: "Tension Build", desc: "escalating suspense", pattern: [5, 25, 5, 22, 8, 20, 8, 18, 12, 15, 15, 12, 20, 10, 28] },
      { slug: "epic-hit", label: "Epic Hit", desc: "massive cinematic impact", pattern: [80, 10, 50, 15, 30, 20, 15, 30, 8] },
      { slug: "dolly-zoom", label: "Dolly Zoom", desc: "vertigo dolly zoom effect", pattern: [8, 15, 12, 12, 18, 10, 25, 8, 35, 6, 50, 5, 35, 8, 25, 12, 18] },
    ],
  },
  {
    category: "retro", slug: "retro", label: "Retro",
    motifs: [
      { slug: "8bit-jump", label: "8-Bit Jump", desc: "classic 8-bit jump sound", pattern: [5, 8, 8, 8, 12, 8, 18, 8, 12, 8, 8] },
      { slug: "pixel-coin", label: "Pixel Coin", desc: "retro coin pickup", pattern: [8, 12, 12, 12, 18] },
      { slug: "chiptune-arp", label: "Chiptune Arp", desc: "chiptune arpeggio", pattern: [5, 10, 5, 10, 8, 10, 5, 10, 5, 10, 8, 15, 12] },
      { slug: "crt-static", label: "CRT Static", desc: "old TV static burst", pattern: [2, 5, 3, 5, 2, 5, 3, 5, 2, 5, 3, 5, 2, 5, 8] },
    ],
  },
  {
    category: "wellness", slug: "well", label: "Wellness",
    motifs: [
      { slug: "deep-breath", label: "Deep Breath", desc: "deep breathing guide", pattern: [5, 15, 10, 15, 18, 15, 25, 80, 25, 15, 18, 15, 10, 15, 5] },
      { slug: "heartcohere", label: "Heart Cohere", desc: "heart coherence rhythm", pattern: [20, 60, 30, 200, 20, 60, 30] },
      { slug: "zen-bell", label: "Zen Bell", desc: "meditation bell strike", pattern: [25, 30, 18, 40, 12, 50, 8, 60, 5] },
      { slug: "scan-pulse", label: "Scan Pulse", desc: "body scan progressive pulse", pattern: [5, 40, 8, 40, 12, 40, 15, 40, 12, 40, 8, 40, 5] },
    ],
  },
  {
    category: "sports", slug: "sport", label: "Sport",
    motifs: [
      { slug: "crowd-wave", label: "Crowd Wave", desc: "stadium wave pattern", pattern: [8, 15, 12, 12, 18, 10, 25, 8, 18, 10, 12, 15, 8] },
      { slug: "sprint-burst", label: "Sprint Burst", desc: "explosive sprint start", pattern: [5, 5, 8, 5, 15, 5, 25, 5, 40, 5, 60] },
      { slug: "catch", label: "Catch", desc: "ball catch feedback", pattern: [20, 10, 12, 20, 8] },
      { slug: "referee-call", label: "Referee Call", desc: "referee decision signal", pattern: [30, 30, 30, 30, 20, 20, 30] },
    ],
  },
  {
    category: "dance", slug: "dance", label: "Dance",
    motifs: [
      { slug: "groove-lock", label: "Groove Lock", desc: "locked-in dance groove", pattern: [20, 20, 12, 20, 20, 40, 12, 20, 20, 20, 15] },
      { slug: "body-roll", label: "Body Roll", desc: "smooth body roll motion", pattern: [5, 12, 8, 12, 12, 12, 18, 12, 25, 12, 18, 12, 12] },
      { slug: "drop-bounce", label: "Drop Bounce", desc: "bass drop with bounce", pattern: [5, 5, 5, 5, 50, 15, 30, 15, 50, 15, 30] },
      { slug: "spin-move", label: "Spin Move", desc: "dance spin sequence", pattern: [8, 10, 8, 10, 10, 10, 12, 10, 15, 10, 20, 10, 15, 10, 10] },
    ],
  },
  {
    category: "weather", slug: "weather", label: "Weather",
    motifs: [
      { slug: "cloud-burst", label: "Cloud Burst", desc: "sudden heavy rain burst", pattern: [3, 15, 5, 12, 8, 10, 12, 8, 18, 6, 12, 8, 8, 10, 5] },
      { slug: "wind-gust", label: "Wind Gust", desc: "sudden wind gust", pattern: [5, 10, 10, 10, 20, 10, 35, 10, 50, 15, 35, 15, 20] },
      { slug: "ice-crystal", label: "Ice Crystal", desc: "ice crystal formation", pattern: [3, 25, 3, 20, 3, 30, 3, 18, 3, 35, 3, 15, 3] },
      { slug: "mist-roll", label: "Mist Roll", desc: "rolling morning mist", pattern: [5, 30, 8, 30, 5, 30, 8, 30, 5, 30, 8] },
    ],
  },
  {
    category: "emoji", slug: "emoji", label: "Emoji",
    motifs: [
      { slug: "confetti", label: "🎊 Confetti", desc: "confetti celebration burst", pattern: [3, 8, 5, 8, 3, 8, 5, 8, 8, 8, 3, 8, 5, 8, 12] },
      { slug: "sparkle-eyes", label: "🤩 Sparkle Eyes", desc: "star-struck sparkle", pattern: [5, 15, 8, 15, 12, 20, 15, 15, 12, 15, 8] },
      { slug: "mind-spiral", label: "🌀 Spiral", desc: "spiraling dizzy motion", pattern: [8, 12, 10, 12, 12, 12, 15, 12, 18, 12, 22, 12, 18] },
      { slug: "rainbow-arc", label: "🌈 Rainbow", desc: "rainbow appearing across sky", pattern: [5, 15, 8, 15, 12, 15, 16, 15, 20, 15, 16, 15, 12, 15, 8] },
    ],
  },
  {
    category: "sci_fi", slug: "scifi", label: "Sci-Fi",
    motifs: [
      { slug: "quantum-shift", label: "Quantum Shift", desc: "quantum state change", pattern: [3, 10, 5, 10, 3, 10, 8, 10, 3, 10, 12, 10, 3, 10, 18] },
      { slug: "ion-drive", label: "Ion Drive", desc: "ion engine activation", pattern: [5, 8, 8, 8, 12, 8, 18, 8, 25, 8, 35, 8, 25, 8, 18] },
      { slug: "neural-link", label: "Neural Link", desc: "brain-computer interface connect", pattern: [2, 12, 4, 12, 8, 12, 15, 12, 25, 12, 40, 20, 25] },
      { slug: "phase-shift", label: "Phase Shift", desc: "matter phase transition", pattern: [15, 10, 12, 12, 10, 15, 8, 18, 6, 22, 5, 28, 3, 35] },
    ],
  },
  {
    category: "horror", slug: "horror", label: "Horror",
    motifs: [
      { slug: "dread-pulse", label: "Dread Pulse", desc: "slow dread building", pattern: [5, 50, 8, 45, 5, 55, 10, 40, 5, 60, 15] },
      { slug: "cellar-creak", label: "Cellar Creak", desc: "old cellar door creaking", pattern: [10, 20, 15, 20, 20, 20, 25, 20, 15, 30, 10] },
      { slug: "insect-swarm", label: "Insect Swarm", desc: "swarm of insects approaching", pattern: [2, 5, 2, 5, 3, 5, 3, 5, 5, 5, 5, 5, 8, 5, 8, 5, 12, 5, 15] },
      { slug: "blood-drip", label: "Blood Drip", desc: "blood slowly dripping", pattern: [8, 80, 8, 70, 8, 90, 8, 75, 8] },
    ],
  },
];

// Intensity profiles — 6 levels for good variety
const profiles = [
  { slug: "xs", label: "XS", scale: 0.7 },
  { slug: "sm", label: "SM", scale: 0.85 },
  { slug: "md", label: "MD", scale: 1.0 },
  { slug: "lg", label: "LG", scale: 1.3 },
  { slug: "xl", label: "XL", scale: 1.7 },
  { slug: "xxl", label: "XXL", scale: 2.2 },
];

// 22 categories × 4 motifs × 6 profiles = 528 possible. We take exactly 499.

const clamp = (v: number) => Math.max(2, Math.min(2000, Math.round(v)));

const scalePattern = (pattern: number[], scale: number, catIdx: number, motifIdx: number): number[] => {
  const jitter = 1 + catIdx * 0.015 + motifIdx * 0.008;
  return pattern.map((ms, i) => {
    const factor = i % 2 === 0 ? scale * jitter : (scale * 0.9 + 0.1) * jitter;
    return clamp(ms * factor);
  });
};

const allCombos: HapticPreset[] = [];

for (let ci = 0; ci < cats.length; ci++) {
  const cat = cats[ci];
  for (let mi = 0; mi < cat.motifs.length; mi++) {
    const motif = cat.motifs[mi];
    for (let pi = 0; pi < profiles.length; pi++) {
      const profile = profiles[pi];
      const pattern = scalePattern(motif.pattern, profile.scale, ci, mi);
      allCombos.push({
        type: `boost-${cat.slug}-${motif.slug}-${profile.slug}`,
        label: `${cat.label} ${motif.label} ${profile.label}`,
        category: cat.category,
        pattern,
        description: `${motif.desc} — ${profile.label.toLowerCase()} intensity`,
      });
    }
  }
}

// Take exactly 499
export const boostPresets: HapticPreset[] = allCombos.slice(0, 499);
