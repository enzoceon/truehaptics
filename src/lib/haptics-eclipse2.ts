import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "sphinx_riddle", slug: "spx", label: "Sphinx", desc: "riddle enigma stone" },
  { category: "poseidon", slug: "psd", label: "Poseidon", desc: "ocean god trident" },
  { category: "hydra", slug: "hyd", label: "Hydra", desc: "multi-headed serpent" },
  { category: "griffin", slug: "grf", label: "Griffin", desc: "eagle-lion guardian" },
  { category: "cerberus", slug: "crb", label: "Cerberus", desc: "hellgate guardian" },
];

const motifs: Motif[] = [
  { slug: "riddle", label: "Riddle", pattern: [8, 20, 4, 18, 8, 16, 4, 14, 12, 12, 4, 10, 16, 8, 4], desc: "enigmatic puzzle" },
  { slug: "trident", label: "Trident Strike", pattern: [40, 12, 40, 12, 40, 60, 20, 10, 20, 10, 20, 60, 10, 8, 10], desc: "trident thrust" },
  { slug: "regenerate", label: "Regenerate", pattern: [4, 16, 8, 14, 4, 16, 12, 12, 4, 16, 18, 10, 4, 16, 24], desc: "head regrowth cycle" },
  { slug: "talon", label: "Talon Dive", pattern: [6, 8, 10, 8, 16, 8, 24, 8, 36, 8, 50, 6, 36, 8, 24], desc: "aerial talon strike" },
  { slug: "guardsnarl", label: "Guard Snarl", pattern: [20, 6, 20, 6, 20, 30, 30, 6, 30, 6, 30, 30, 40, 6, 40], desc: "triple-head growl" },
  { slug: "enigma", label: "Enigma", pattern: [2, 24, 6, 22, 10, 20, 6, 18, 2, 24, 6, 22, 10, 20, 6], desc: "mysterious pattern" },
  { slug: "tidewave", label: "Tide Wave", pattern: [10, 14, 16, 14, 24, 14, 34, 14, 46, 14, 34, 14, 24, 14, 16], desc: "ocean tide crash" },
  { slug: "headstrike", label: "Head Strike", pattern: [30, 8, 30, 8, 30, 8, 30, 8, 30, 8, 30, 8, 30, 8, 30], desc: "multi-head attack" },
  { slug: "skydive", label: "Sky Dive", pattern: [4, 6, 6, 6, 10, 6, 16, 6, 24, 6, 34, 6, 46, 6, 60], desc: "aerial plunge" },
  { slug: "hellgate", label: "Hell Gate", pattern: [14, 18, 20, 16, 28, 14, 38, 12, 50, 10, 38, 12, 28, 14, 20], desc: "underworld gate open" },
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
const sc = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0.025 : f * 0.02))));

export const eclipse2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `ec2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: sc(m.pattern, g.scale + ti * 0.014 + mi * 0.006),
      description: `${m.desc} — ${t.desc}`,
    }))
  )
);
