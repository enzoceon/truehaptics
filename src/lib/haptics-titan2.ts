import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "thundergod", slug: "thg", label: "Thundergod", desc: "divine storm power" },
  { category: "earthshaker", slug: "esh", label: "Earthshaker", desc: "tectonic plate disruption" },
  { category: "skyforge", slug: "skf", label: "Skyforge", desc: "celestial metallurgy" },
  { category: "ironclad", slug: "icl", label: "Ironclad", desc: "armored fortress impact" },
  { category: "stormcaller", slug: "stc", label: "Stormcaller", desc: "weather invocation" },
  { category: "frostbite", slug: "frb", label: "Frostbite", desc: "cryogenic freeze snap" },
];

const motifs: Motif[] = [
  { slug: "anvil", label: "Anvil Strike", pattern: [50, 12, 40, 14, 30, 16, 20, 18, 10, 20, 6, 22, 4, 24, 2], desc: "forge anvil impact" },
  { slug: "tremor", label: "Tremor Wave", pattern: [14, 10, 18, 10, 22, 10, 26, 10, 30, 10, 26, 10, 22, 10, 18], desc: "seismic tremor wave" },
  { slug: "bolt", label: "Bolt Crack", pattern: [2, 6, 60, 8, 30, 10, 15, 12, 8, 14, 4, 16, 2, 18, 2], desc: "lightning bolt crack" },
  { slug: "glacier", label: "Glacier Grind", pattern: [20, 30, 24, 28, 28, 26, 32, 24, 36, 22, 32, 24, 28, 26, 24], desc: "grinding ice mass" },
  { slug: "forge", label: "Forge Hammer", pattern: [44, 20, 44, 20, 44, 20, 44, 20, 44, 20, 44, 20, 44, 20, 44], desc: "rhythmic forge hammering" },
  { slug: "gale", label: "Gale Force", pattern: [6, 8, 10, 8, 16, 8, 24, 8, 34, 8, 46, 8, 60, 8, 46], desc: "escalating gale" },
  { slug: "rampart", label: "Rampart Boom", pattern: [60, 16, 40, 18, 60, 16, 40, 18, 60, 16, 40, 18, 60, 16, 40], desc: "fortress wall boom" },
  { slug: "permafrost", label: "Permafrost Snap", pattern: [3, 40, 8, 36, 3, 40, 12, 32, 3, 40, 16, 28, 3, 40, 20], desc: "ice cracking snap" },
  { slug: "magma", label: "Magma Flow", pattern: [16, 14, 20, 14, 26, 14, 34, 14, 44, 14, 34, 14, 26, 14, 20], desc: "flowing magma pulse" },
  { slug: "siege", label: "Siege Ram", pattern: [70, 30, 70, 30, 70, 30, 50, 20, 50, 20, 50, 20, 30, 10, 30], desc: "battering ram assault" },
  { slug: "hail", label: "Hail Barrage", pattern: [4, 6, 6, 6, 4, 6, 8, 6, 4, 6, 6, 6, 10, 6, 4], desc: "hailstone barrage" },
  { slug: "thunder", label: "Thunder Roll", pattern: [8, 12, 16, 12, 28, 12, 44, 12, 64, 12, 44, 12, 28, 12, 16], desc: "rolling thunder" },
  { slug: "shield", label: "Shield Bash", pattern: [40, 10, 20, 30, 40, 10, 20, 30, 40, 10, 20, 30, 40, 10, 20], desc: "shield bash impact" },
  { slug: "blizzard", label: "Blizzard Howl", pattern: [10, 20, 14, 18, 18, 16, 22, 14, 26, 12, 22, 14, 18, 16, 14], desc: "howling blizzard" },
  { slug: "eruption", label: "Eruption Blast", pattern: [4, 8, 8, 8, 16, 8, 32, 8, 64, 10, 48, 12, 32, 14, 16], desc: "volcanic eruption blast" },
];

const grades: Grade[] = [
  { slug: "whisper", label: "Whisper", scale: 0.6 },
  { slug: "feather", label: "Feather", scale: 0.72 },
  { slug: "light", label: "Light", scale: 0.84 },
  { slug: "soft", label: "Soft", scale: 0.92 },
  { slug: "gentle", label: "Gentle", scale: 1.0 },
  { slug: "mild", label: "Mild", scale: 1.08 },
  { slug: "moderate", label: "Moderate", scale: 1.18 },
  { slug: "medium", label: "Medium", scale: 1.3 },
  { slug: "standard", label: "Standard", scale: 1.42 },
  { slug: "balanced", label: "Balanced", scale: 1.56 },
  { slug: "firm", label: "Firm", scale: 1.7 },
  { slug: "strong", label: "Strong", scale: 1.86 },
  { slug: "heavy", label: "Heavy", scale: 2.04 },
  { slug: "intense", label: "Intense", scale: 2.24 },
  { slug: "powerful", label: "Powerful", scale: 2.48 },
  { slug: "deep", label: "Deep", scale: 2.74 },
  { slug: "massive", label: "Massive", scale: 3.02 },
  { slug: "colossal", label: "Colossal", scale: 3.34 },
  { slug: "extreme", label: "Extreme", scale: 3.7 },
  { slug: "ultra", label: "Ultra", scale: 4.1 },
  { slug: "mega", label: "Mega", scale: 4.56 },
  { slug: "supreme", label: "Supreme", scale: 5.08 },
  { slug: "legendary", label: "Legendary", scale: 5.66 },
];

const clamp = (v: number) => Math.max(2, Math.min(1400, Math.round(v)));
const scale = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0 : f * 0.04))));

export const titan2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `tt2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: scale(m.pattern, g.scale + ti * 0.025 + mi * 0.004),
      description: `${m.desc} — ${t.desc}`,
    }))
  )
);
