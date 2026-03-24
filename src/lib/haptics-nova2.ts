import type { HapticCategory, HapticPreset } from "./haptics";

type Theme = { category: HapticCategory; slug: string; label: string; desc: string };
type Motif = { slug: string; label: string; pattern: number[]; desc: string };
type Grade = { slug: string; label: string; scale: number };

const themes: Theme[] = [
  { category: "starweaver", slug: "stw", label: "Starweaver", desc: "stellar fabric weaving" },
  { category: "moonrise", slug: "mnr", label: "Moonrise", desc: "lunar ascension glow" },
  { category: "sunburst", slug: "snb", label: "Sunburst", desc: "solar corona eruption" },
  { category: "dawnbreak", slug: "dwn", label: "Dawnbreak", desc: "first light emergence" },
  { category: "twilight_zone", slug: "twz", label: "Twilight Zone", desc: "liminal boundary shift" },
  { category: "cosmic_dust", slug: "csd", label: "Cosmic Dust", desc: "interstellar particle drift" },
];

const motifs: Motif[] = [
  { slug: "corona", label: "Corona Flare", pattern: [4, 10, 8, 10, 16, 10, 32, 10, 50, 14, 38, 18, 26, 22, 14], desc: "solar corona expansion" },
  { slug: "nebula", label: "Nebula Drift", pattern: [12, 24, 16, 22, 20, 20, 24, 18, 28, 16, 24, 18, 20, 20, 16], desc: "nebula cloud drift" },
  { slug: "pulsar", label: "Pulsar Ping", pattern: [6, 40, 6, 38, 6, 36, 6, 34, 6, 32, 6, 30, 6, 28, 6], desc: "pulsar radio ping" },
  { slug: "aurora", label: "Aurora Curtain", pattern: [10, 16, 14, 16, 20, 16, 28, 16, 20, 16, 14, 16, 10, 16, 14], desc: "aurora curtain shimmer" },
  { slug: "comet", label: "Comet Tail", pattern: [40, 8, 34, 10, 28, 12, 22, 14, 16, 16, 10, 18, 6, 20, 4], desc: "comet tail debris" },
  { slug: "eclipse", label: "Eclipse Shadow", pattern: [4, 20, 8, 18, 14, 16, 22, 14, 34, 12, 22, 14, 14, 16, 8], desc: "eclipse shadow crossing" },
  { slug: "meteor", label: "Meteor Shower", pattern: [8, 8, 12, 8, 8, 8, 16, 8, 8, 8, 20, 8, 8, 8, 24], desc: "meteor shower burst" },
  { slug: "horizon", label: "Horizon Glow", pattern: [6, 14, 10, 14, 16, 14, 24, 14, 34, 14, 24, 14, 16, 14, 10], desc: "horizon line glow" },
  { slug: "gravity", label: "Gravity Well", pattern: [4, 12, 6, 12, 10, 12, 16, 12, 24, 12, 36, 12, 50, 12, 68], desc: "gravity well pull" },
  { slug: "tide", label: "Tidal Surge", pattern: [14, 20, 18, 18, 24, 16, 32, 14, 24, 16, 18, 18, 14, 20, 10], desc: "gravitational tidal surge" },
  { slug: "prism", label: "Prism Refract", pattern: [6, 10, 10, 10, 6, 10, 14, 10, 6, 10, 18, 10, 6, 10, 22], desc: "light prism refraction" },
  { slug: "quasar", label: "Quasar Jet", pattern: [2, 6, 4, 6, 8, 6, 16, 6, 32, 6, 64, 8, 48, 10, 32], desc: "quasar jet emission" },
  { slug: "zenith", label: "Zenith Peak", pattern: [8, 14, 14, 14, 22, 14, 34, 14, 48, 14, 34, 14, 22, 14, 14], desc: "zenith peak crescendo" },
  { slug: "void", label: "Void Silence", pattern: [20, 40, 16, 44, 12, 48, 8, 52, 4, 56, 2, 60, 2, 64, 2], desc: "descent into void" },
  { slug: "radiance", label: "Radiance Bloom", pattern: [2, 12, 6, 12, 12, 12, 20, 12, 30, 12, 42, 12, 56, 12, 42], desc: "radiance bloom expansion" },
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
const sc = (p: number[], f: number) => p.map((ms, i) => clamp(ms * (f + (i % 2 === 0 ? 0.02 : f * 0.03))));

export const nova2Presets: HapticPreset[] = themes.flatMap((t, ti) =>
  motifs.flatMap((m, mi) =>
    grades.map((g) => ({
      type: `nv2-${t.slug}-${m.slug}-${g.slug}`,
      label: `${t.label} ${m.label} ${g.label}`,
      category: t.category,
      pattern: sc(m.pattern, g.scale + ti * 0.018 + mi * 0.006),
      description: `${m.desc} x ${t.desc}`,
    }))
  )
);
