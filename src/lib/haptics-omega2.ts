import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "ragnarok", slug: "rgn", label: "Ragnarok", desc: "norse end of days" },
  { category: "olympus", slug: "olm", label: "Olympus", desc: "divine mountain power" },
  { category: "shogun", slug: "shg", label: "Shogun", desc: "warrior command strike" },
  { category: "atlantis", slug: "atl", label: "Atlantis", desc: "sunken city pulse" },
  { category: "pharaoh", slug: "phr", label: "Pharaoh", desc: "dynasty golden reign" },
];

const motifs: Motif[] = [
  { slug: "thunderclash", label: "Thunderclash", pattern: [6, 12, 14, 10, 28, 8, 44, 6, 60, 10, 44, 14, 28, 18, 14], desc: "thunder strike clash" },
  { slug: "bifrost", label: "Bifrost Bridge", pattern: [4, 8, 8, 8, 14, 8, 22, 8, 32, 8, 44, 8, 32, 8, 22], desc: "rainbow bridge crossing" },
  { slug: "einherjar", label: "Einherjar March", pattern: [20, 16, 20, 16, 20, 16, 30, 24, 20, 16, 20, 16, 20, 16, 30], desc: "warrior march cadence" },
  { slug: "worldtree", label: "World Tree", pattern: [2, 20, 6, 18, 12, 16, 20, 14, 30, 12, 42, 10, 56, 8, 42], desc: "yggdrasil root spread" },
  { slug: "chainbreak", label: "Chain Break", pattern: [40, 6, 30, 8, 20, 10, 12, 12, 8, 14, 4, 16, 2, 18, 2], desc: "shackle burst free" },
  { slug: "serpentcoil", label: "Serpent Coil", pattern: [8, 14, 12, 12, 18, 10, 26, 8, 36, 8, 26, 10, 18, 12, 12], desc: "jormungandr coil" },
  { slug: "stormhammer", label: "Storm Hammer", pattern: [50, 10, 8, 30, 50, 10, 8, 30, 50, 10, 8, 30, 50, 10, 8], desc: "mjolnir lightning strike" },
  { slug: "ashfall", label: "Ashfall", pattern: [3, 18, 5, 16, 3, 20, 7, 14, 3, 22, 5, 12, 3, 24, 5], desc: "volcanic ash descent" },
  { slug: "doomhorn", label: "Doom Horn", pattern: [10, 8, 20, 8, 34, 8, 50, 8, 68, 8, 50, 8, 34, 8, 20], desc: "gjallarhorn blast" },
  { slug: "runecarve", label: "Rune Carve", pattern: [6, 10, 6, 10, 6, 10, 6, 10, 6, 10, 6, 10, 6, 10, 6], desc: "rune inscription etch" },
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
const sc = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0.02 : f * 0.03))));

export const omega2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `om2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: sc(m.pattern, g.scale + ti * 0.015 + mi * 0.005),
      description: `${m.desc} x ${t.desc}`,
    }))
  )
);
