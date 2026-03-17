import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "medusa", slug: "mds", label: "Medusa", desc: "stone gaze petrify" },
  { category: "titan_fall", slug: "tfl", label: "Titan Fall", desc: "giant collapse tremor" },
  { category: "wyrm", slug: "wrm", label: "Wyrm", desc: "dragon serpent fire" },
  { category: "djinn", slug: "djn", label: "Djinn", desc: "arabian spirit wish" },
  { category: "fenrir", slug: "fnr", label: "Fenrir", desc: "wolf god unleashed" },
];

const motifs: Motif[] = [
  { slug: "petrify", label: "Petrify", pattern: [4, 12, 8, 12, 14, 12, 22, 12, 32, 12, 44, 12, 58, 12, 44], desc: "stone gaze freeze" },
  { slug: "collapse", label: "Collapse", pattern: [60, 8, 48, 10, 36, 12, 26, 14, 18, 16, 12, 18, 8, 20, 4], desc: "titan fall descent" },
  { slug: "serpentfire", label: "Serpent Fire", pattern: [6, 6, 10, 6, 6, 6, 14, 6, 6, 6, 20, 6, 6, 6, 28], desc: "wyrm flame breath" },
  { slug: "wishgrant", label: "Wish Grant", pattern: [2, 20, 4, 18, 8, 16, 14, 14, 22, 12, 32, 10, 44, 8, 32], desc: "wish manifest pulse" },
  { slug: "jawsnap", label: "Jaw Snap", pattern: [50, 4, 50, 40, 50, 4, 50, 40, 50, 4, 50, 40, 50, 4, 50], desc: "fenrir jaw crush" },
  { slug: "gazestone", label: "Gaze Stone", pattern: [3, 16, 6, 14, 10, 12, 16, 10, 24, 8, 34, 6, 24, 8, 16], desc: "petrification spread" },
  { slug: "crumble", label: "Crumble", pattern: [40, 10, 30, 12, 22, 14, 16, 16, 10, 18, 6, 20, 4, 22, 2], desc: "structure collapse decay" },
  { slug: "flamecurl", label: "Flame Curl", pattern: [8, 8, 12, 8, 18, 8, 26, 8, 36, 8, 26, 8, 18, 8, 12], desc: "spiraling flame coil" },
  { slug: "smokerift", label: "Smoke Rift", pattern: [2, 14, 4, 14, 8, 14, 4, 14, 2, 14, 6, 14, 10, 14, 6], desc: "magical smoke portal" },
  { slug: "chainfree", label: "Chain Free", pattern: [20, 10, 16, 10, 20, 10, 16, 10, 30, 6, 40, 4, 50, 4, 60], desc: "chains breaking loose" },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", scale: 0.55 },
  { slug: "feather", label: "Feather", scale: 0.64 },
  { slug: "light", label: "Light", scale: 0.73 },
  { slug: "soft", label: "Soft", scale: 0.82 },
  { slug: "gentle", label: "Gentle", scale: 0.91 },
  { slug: "mild", label: "Mild", scale: 1.0 },
  { slug: "moderate", label: "Moderate", scale: 1.1 },
  { slug: "medium", label: "Medium", scale: 1.21 },
  { slug: "standard", label: "Standard", scale: 1.33 },
  { slug: "balanced", label: "Balanced", scale: 1.46 },
  { slug: "firm", label: "Firm", scale: 1.6 },
  { slug: "strong", label: "Strong", scale: 1.76 },
  { slug: "heavy", label: "Heavy", scale: 1.93 },
  { slug: "intense", label: "Intense", scale: 2.12 },
  { slug: "powerful", label: "Powerful", scale: 2.33 },
  { slug: "deep", label: "Deep", scale: 2.56 },
  { slug: "massive", label: "Massive", scale: 2.81 },
  { slug: "colossal", label: "Colossal", scale: 3.09 },
  { slug: "extreme", label: "Extreme", scale: 3.4 },
  { slug: "ultra", label: "Ultra", scale: 3.74 },
  { slug: "mega", label: "Mega", scale: 4.11 },
  { slug: "supreme", label: "Supreme", scale: 4.52 },
  { slug: "legendary", label: "Legendary", scale: 4.97 },
  { slug: "mythic", label: "Mythic", scale: 5.47 },
  { slug: "godlike", label: "Godlike", scale: 6.02 },
];

const clamp = (v: number) => Math.max(2, Math.min(1400, Math.round(v)));
const sc = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0.018 : f * 0.028))));

export const astral2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `as2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: sc(m.pattern, g.scale + ti * 0.017 + mi * 0.005),
      description: `${m.desc} — ${t.desc}`,
    }))
  )
);
