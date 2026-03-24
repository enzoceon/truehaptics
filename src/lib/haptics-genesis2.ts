import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "banshee", slug: "bns", label: "Banshee", desc: "celtic spirit wail" },
  { category: "chimera", slug: "chm", label: "Chimera", desc: "hybrid beast fusion" },
  { category: "oracle_vis", slug: "orc", label: "Oracle", desc: "prophecy vision" },
  { category: "valkyrie", slug: "vlk", label: "Valkyrie", desc: "warrior maiden flight" },
  { category: "minotaur", slug: "mnt", label: "Minotaur", desc: "labyrinth beast charge" },
];

const motifs: Motif[] = [
  { slug: "wail", label: "Wail", pattern: [4, 14, 10, 12, 20, 10, 34, 8, 50, 12, 34, 16, 20, 20, 10], desc: "spectral wail cry" },
  { slug: "fusion", label: "Fusion", pattern: [8, 6, 12, 6, 8, 6, 16, 6, 8, 6, 20, 6, 8, 6, 24], desc: "creature form merge" },
  { slug: "prophecy", label: "Prophecy", pattern: [2, 30, 6, 26, 12, 22, 20, 18, 30, 14, 42, 10, 30, 14, 20], desc: "future sight reveal" },
  { slug: "wingbeat", label: "Wing Beat", pattern: [16, 20, 24, 18, 16, 20, 24, 18, 16, 20, 24, 18, 16, 20, 24], desc: "divine wing pulse" },
  { slug: "labcharge", label: "Lab Charge", pattern: [30, 8, 30, 8, 30, 8, 40, 12, 50, 12, 60, 8, 70, 6, 80], desc: "labyrinth bull charge" },
  { slug: "howl", label: "Howl", pattern: [6, 10, 10, 10, 18, 10, 28, 10, 40, 10, 54, 10, 40, 10, 28], desc: "monstrous howl echo" },
  { slug: "spliceform", label: "Splice Form", pattern: [4, 8, 8, 6, 4, 8, 12, 6, 4, 8, 18, 6, 4, 8, 24], desc: "genetic splice shift" },
  { slug: "visionpulse", label: "Vision Pulse", pattern: [10, 40, 8, 36, 6, 32, 4, 28, 4, 24, 4, 20, 6, 16, 8], desc: "prophetic vision pulse" },
  { slug: "soar", label: "Soar", pattern: [4, 12, 8, 12, 14, 12, 22, 12, 32, 12, 44, 12, 32, 12, 22], desc: "skyward ascent flight" },
  { slug: "hornrush", label: "Horn Rush", pattern: [12, 6, 18, 6, 26, 6, 36, 6, 48, 6, 62, 8, 48, 10, 36], desc: "minotaur horn assault" },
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
const sc = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0.03 : f * 0.025))));

export const genesis2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `gn2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: sc(m.pattern, g.scale + ti * 0.016 + mi * 0.004),
      description: `${m.desc} x ${t.desc}`,
    }))
  )
);
