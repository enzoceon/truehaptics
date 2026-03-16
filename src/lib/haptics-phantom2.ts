import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "vapor_trail", slug: "vap", label: "Vapor Trail", desc: "dissipating gas traces" },
  { category: "quicksilver", slug: "qks", label: "Quicksilver", desc: "liquid metal morphing" },
  { category: "antimatter", slug: "atm", label: "Antimatter", desc: "annihilation reactions" },
  { category: "singularity", slug: "sng", label: "Singularity", desc: "event horizon collapse" },
  { category: "wormhole", slug: "wrm", label: "Wormhole", desc: "spacetime tunnel transit" },
  { category: "dark_matter", slug: "dkm", label: "Dark Matter", desc: "invisible mass interaction" },
];

const motifs: Motif[] = [
  { slug: "flicker", label: "Flicker Pulse", pattern: [4, 8, 6, 12, 10, 16, 14, 20, 18, 24, 22, 28, 26, 32, 30], desc: "flickering emergence" },
  { slug: "cascade", label: "Cascade Drop", pattern: [30, 12, 26, 14, 22, 16, 18, 18, 14, 20, 10, 22, 6, 24, 4], desc: "cascading decay" },
  { slug: "twist", label: "Twist Helix", pattern: [8, 20, 16, 20, 24, 20, 16, 20, 8, 20, 16, 20, 24, 20, 16], desc: "helical rotation" },
  { slug: "ripple", label: "Ripple Expand", pattern: [6, 30, 10, 28, 14, 26, 18, 24, 22, 22, 26, 20, 30, 18, 34], desc: "expanding wavefront" },
  { slug: "staccato", label: "Staccato Burst", pattern: [4, 6, 4, 6, 4, 6, 8, 10, 8, 10, 8, 10, 16, 14, 16], desc: "sharp repeated strikes" },
  { slug: "bloom", label: "Bloom Swell", pattern: [2, 14, 4, 14, 8, 14, 14, 14, 22, 14, 32, 14, 44, 14, 56], desc: "organic bloom growth" },
  { slug: "fracture", label: "Fracture Split", pattern: [40, 8, 20, 10, 10, 12, 20, 8, 40, 10, 20, 12, 10, 8, 30], desc: "splitting fracture lines" },
  { slug: "orbit", label: "Orbit Loop", pattern: [10, 18, 14, 16, 18, 14, 22, 12, 18, 14, 14, 16, 10, 18, 14], desc: "orbital cycling" },
  { slug: "ignite", label: "Ignite Flash", pattern: [2, 4, 6, 4, 12, 4, 24, 4, 48, 8, 36, 12, 24, 16, 12], desc: "ignition flash sequence" },
  { slug: "dissolve", label: "Dissolve Fade", pattern: [36, 10, 30, 14, 24, 18, 18, 22, 12, 26, 8, 30, 4, 34, 2], desc: "dissolving into nothing" },
  { slug: "crackle", label: "Crackle Static", pattern: [3, 5, 5, 7, 3, 5, 7, 9, 3, 5, 5, 7, 9, 11, 3], desc: "electric crackling" },
  { slug: "vortex", label: "Vortex Pull", pattern: [6, 10, 8, 10, 12, 10, 18, 10, 26, 10, 36, 10, 48, 10, 60], desc: "vortex suction pull" },
  { slug: "shatter", label: "Shatter Burst", pattern: [50, 6, 8, 8, 6, 10, 4, 12, 3, 14, 2, 16, 2, 18, 2], desc: "explosive shattering" },
  { slug: "weave", label: "Weave Thread", pattern: [8, 14, 12, 14, 16, 14, 12, 14, 8, 14, 12, 14, 16, 14, 12], desc: "interwoven threading" },
  { slug: "quake", label: "Quake Rumble", pattern: [20, 8, 28, 8, 36, 8, 44, 8, 36, 8, 28, 8, 20, 8, 12], desc: "deep rumbling quake" },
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
const scale = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0 : f * 0.05))));

export const phantom2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `ph2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: scale(m.pattern, g.scale + ti * 0.02 + mi * 0.005),
      description: `${m.desc} — ${t.desc}`,
    }))
  )
);
