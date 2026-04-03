import type { HapticCategory, HapticPreset } from "./haptics";

type T = { category: HapticCategory; slug: string; label: string; desc: string };
type M = { slug: string; label: string; pattern: number[]; desc: string };
type G = { slug: string; label: string; vib: number; gap: number };

const themes: T[] = [
  { category: "subway", slug: "platform", label: "Platform", desc: "underground station hum" },
  { category: "subway", slug: "tunnel", label: "Tunnel", desc: "train through tunnel" },
  { category: "skyscraper", slug: "elevator", label: "Elevator", desc: "high-speed lift" },
  { category: "skyscraper", slug: "wind-floor", label: "Wind Floor", desc: "high altitude wind sway" },
  { category: "neon_city", slug: "billboard", label: "Billboard", desc: "neon sign flicker" },
  { category: "neon_city", slug: "rain-gutter", label: "Rain Gutter", desc: "city rain drainage" },
  { category: "harbor", slug: "foghorn", label: "Foghorn", desc: "deep harbor warning" },
  { category: "harbor", slug: "dock-crane", label: "Dock Crane", desc: "cargo crane operation" },
  { category: "bazaar", slug: "crowd-murmur", label: "Crowd Murmur", desc: "busy market noise" },
  { category: "bazaar", slug: "haggle", label: "Haggle", desc: "price negotiation energy" },
  { category: "rooftop", slug: "antenna", label: "Antenna", desc: "radio tower hum" },
];

const motifs: M[] = [
  { slug: "met-siren", label: "Siren", desc: "emergency vehicle pass", pattern: [25, 15, 30, 12, 25, 15, 30, 12, 25, 15] },
  { slug: "met-jack", label: "Jackhammer", desc: "construction drilling", pattern: [8, 5, 8, 5, 8, 5, 10, 4, 10, 4, 10, 4] },
  { slug: "met-brake", label: "Train Brake", desc: "screeching metal halt", pattern: [40, 5, 35, 8, 30, 10, 25, 15, 20, 20] },
  { slug: "met-crosswalk", label: "Crosswalk", desc: "pedestrian signal beep", pattern: [5, 25, 5, 25, 5, 25, 5, 25, 5, 25, 5, 25] },
  { slug: "met-steam-vent", label: "Steam Vent", desc: "underground steam burst", pattern: [3, 10, 8, 8, 20, 5, 35, 3, 20, 5, 8, 8] },
  { slug: "met-taxi", label: "Taxi Horn", desc: "short horn blast", pattern: [30, 40, 25, 45, 35, 35] },
  { slug: "met-escalator", label: "Escalator", desc: "moving stairway hum", pattern: [5, 8, 5, 8, 6, 7, 6, 7, 7, 6, 7, 6, 8, 5] },
  { slug: "met-manhole", label: "Manhole Clank", desc: "iron cover stepped on", pattern: [45, 5, 20, 40, 8, 15] },
  { slug: "met-traffic", label: "Traffic Flow", desc: "moving vehicle stream", pattern: [10, 12, 12, 10, 14, 8, 16, 6, 14, 8, 12, 10] },
  { slug: "met-neon-buzz", label: "Neon Buzz", desc: "electric sign hum", pattern: [3, 5, 3, 5, 4, 4, 4, 4, 5, 3, 5, 3, 6, 2] },
  { slug: "met-shutter", label: "Metal Shutter", desc: "shop closing rattle", pattern: [15, 8, 12, 10, 15, 8, 12, 10, 18, 6, 20, 5] },
];

const grades: G[] = [
  { slug: "dawn", label: "Dawn", vib: 0.48, gap: 1.92 },
  { slug: "daytime", label: "Daytime", vib: 0.75, gap: 1.38 },
  { slug: "rush-hour", label: "Rush Hour", vib: 1.0, gap: 1.0 },
  { slug: "midnight", label: "Midnight", vib: 1.42, gap: 0.65 },
  { slug: "blackout", label: "Blackout", vib: 2.05, gap: 0.38 },
];

const clamp = (v: number) => Math.max(2, Math.min(10000, Math.round(v)));
const build = (base: number[], vib: number, gap: number, ti: number, mi: number): number[] =>
  base.map((ms, i) => {
    const drift = 1 + ti * 0.013 + mi * 0.016;
    return clamp(ms * (i % 2 === 0 ? vib : gap) * drift);
  });

export const metropolisPresets: HapticPreset[] = themes.flatMap((theme, ti) =>
  motifs.flatMap((motif, mi) =>
    grades.map((grade) => ({
      type: `met-${theme.slug}-${motif.slug}-${grade.slug}`,
      label: `${theme.label} ${motif.label} ${grade.label}`,
      category: theme.category,
      pattern: build(motif.pattern, grade.vib, grade.gap, ti, mi),
      description: `${motif.desc} × ${theme.desc} × ${grade.label.toLowerCase()} energy`,
    }))
  )
);
